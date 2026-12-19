// Route handler: POST /api/contact (app/api/contact/route.js)
// Receives the contact form (multipart), checks it, sends it to the studio inbox through Resend
// and, when a webhook is set, hands the same lead to the automation (n8n, CRM…) as signed JSON.
//
// Environment (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY        required. Never in the code.
//   TURNSTILE_SECRET_KEY  required in production: without it the form refuses every message.
//   CONTACT_FROM          optional. Defaults to "Rocha site <site@rochadesign.pt>"; the domain must be verified in Resend.
//   CONTACT_TO            optional. Defaults to tiago@rochadesign.pt.
//   LEAD_WEBHOOK_URL      optional, https only. Gets every accepted lead as JSON (for the funnel automations).
//   LEAD_WEBHOOK_SECRET   optional. Signs the webhook body: header X-Rocha-Signature = sha256=<hex HMAC>.
//
// Checks, in order: same origin, body size, rate limit per IP, honeypot, time trap, captcha,
// fields, links in the message, attachment type by its first bytes. Then email, then webhook.
// Answers JSON: { ok: true } or { ok: false, error: "<code>" } with a 4xx/5xx status.

import { createHmac, randomUUID } from 'node:crypto'

const TO = process.env.CONTACT_TO || 'tiago@rochadesign.pt'
const FROM = process.env.CONTACT_FROM || 'Rocha site <site@rochadesign.pt>'
const DEV = process.env.NODE_ENV !== 'production'
const MAX_FILE = 4 * 1024 * 1024
const MAX_BODY = MAX_FILE + 256 * 1024
const MIN_FILL_MS = 3000 // a person takes longer than this to fill the form
const RATE = { max: 5, windowMs: 10 * 60 * 1000 } // per IP, per server instance
const MAX_LINKS = 3
const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })

// Multi-line text: normalise line breaks, drop control characters.
const text = (v, max) =>
  typeof v === 'string'
    ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max)
    : ''
// One line: no line breaks at all (subject lines, headers).
const line = (v, max) => text(v, max * 2).replace(/\s+/g, ' ').slice(0, max)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Best-effort limit per IP. Each serverless instance keeps its own count, so it stops bursts,
// not a patient attacker: the Vercel Firewall rate-limit rule is the real wall.
const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > RATE.max
}

function sameOrigin(request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  let host
  try {
    host = new URL(origin).host
  } catch {
    return false
  }
  const own = request.headers.get('x-forwarded-host') || request.headers.get('host')
  return host === own
}

// The attachment's first bytes have to match what it says it is.
function fileKind(buf, name) {
  const b = buf.subarray(0, 8)
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'pdf' // %PDF
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png'
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (/\.(md|txt)$/i.test(name) && !buf.includes(0)) {
    try {
      new TextDecoder('utf-8', { fatal: true }).decode(buf)
      return 'text'
    } catch {}
  }
  return null
}

const safeName = (name, kind) => {
  const base = line(name, 80).replace(/[^\w.\- ]+/g, '_').replace(/^\.+/, '') || 'attachment'
  const ext = { pdf: '.pdf', png: '.png', jpg: '.jpg' }[kind]
  return ext && !base.toLowerCase().endsWith(ext) && !(kind === 'jpg' && /\.jpeg$/i.test(base)) ? base + ext : base
}

async function captchaOk(form, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  // In production a missing secret closes the form instead of letting everything through.
  if (!secret) return DEV ? 'ok' : 'not_configured'
  const token = text(form.get('cf-turnstile-response'), 2048)
  if (!token) return 'captcha'
  try {
    const body = new URLSearchParams({ secret, response: token, idempotency_key: randomUUID() })
    if (ip) body.set('remoteip', ip)
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(8000),
    })
    const out = await v.json().catch(() => null)
    return out?.success ? 'ok' : 'captcha'
  } catch (e) {
    console.error('[contact] Turnstile unreachable', e)
    return 'captcha_down'
  }
}

async function sendWebhook(lead) {
  const url = process.env.LEAD_WEBHOOK_URL
  if (!url || !url.startsWith('https://')) return
  const body = JSON.stringify(lead)
  const headers = { 'Content-Type': 'application/json', 'User-Agent': 'rocha-site' }
  const secret = process.env.LEAD_WEBHOOK_SECRET
  if (secret) headers['X-Rocha-Signature'] = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex')
  try {
    const res = await fetch(url, { method: 'POST', headers, body, signal: AbortSignal.timeout(8000) })
    if (!res.ok) console.error('[contact] webhook', res.status)
  } catch (e) {
    // The email already went out: a webhook problem never loses the lead.
    console.error('[contact] webhook unreachable', e)
  }
}

export async function POST(request) {
  if (!DEV && !sameOrigin(request)) return json({ ok: false, error: 'forbidden' }, 403)
  const size = Number(request.headers.get('content-length') || 0)
  if (size > MAX_BODY) return json({ ok: false, error: 'file_too_big' }, 413)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || ''
  if (ip && limited(ip)) return json({ ok: false, error: 'rate_limited' }, 429)

  let form
  try {
    form = await request.formData()
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400)
  }

  // Honeypot and time trap: people never see the field and take more than a few seconds.
  // Answer as if sent and drop it, so the bot learns nothing.
  if (text(form.get('website'), 200)) return json({ ok: true })
  const elapsed = Number(form.get('elapsed'))
  if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < MIN_FILL_MS) return json({ ok: true })

  const captcha = await captchaOk(form, ip)
  if (captcha === 'not_configured') return json({ ok: false, error: 'not_configured' }, 503)
  if (captcha === 'captcha_down') return json({ ok: false, error: 'captcha' }, 503)
  if (captcha !== 'ok') return json({ ok: false, error: 'captcha' }, 403)

  const f = {
    name: line(form.get('name'), 120),
    email: line(form.get('email'), 200).toLowerCase(),
    company: line(form.get('company'), 160),
    heard: line(form.get('c-heard'), 80),
    need: line(form.get('c-need'), 120),
    message: text(form.get('message'), 5000),
    budget: line(form.get('c-budget'), 60),
    when: line(form.get('when'), 200),
    news: form.get('news') ? 'yes' : 'no',
    language: line(form.get('language'), 5),
    page: line(form.get('page'), 300),
  }

  const missing = ['name', 'email', 'need', 'message', 'budget'].filter((k) => !f[k])
  if (missing.length) return json({ ok: false, error: 'missing_fields', fields: missing }, 422)
  if (!EMAIL_RE.test(f.email)) return json({ ok: false, error: 'invalid_email', fields: ['email'] }, 422)
  if ((f.message.match(/https?:\/\/|www\./gi) || []).length > MAX_LINKS)
    return json({ ok: false, error: 'too_many_links', fields: ['message'] }, 422)

  // Where the lead came from (first page of the visit, referrer, UTM tags). Kept in memory on the
  // page only, never stored on the device; see src/lib/attribution.js.
  const source = {
    landing: line(form.get('src_landing'), 300),
    referrer: line(form.get('src_referrer'), 300),
    utm_source: line(form.get('utm_source'), 100),
    utm_medium: line(form.get('utm_medium'), 100),
    utm_campaign: line(form.get('utm_campaign'), 100),
    utm_term: line(form.get('utm_term'), 100),
    utm_content: line(form.get('utm_content'), 100),
  }

  const attachments = []
  const file = form.get('file')
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > MAX_FILE) return json({ ok: false, error: 'file_too_big' }, 413)
    const buf = Buffer.from(await file.arrayBuffer())
    const kind = fileKind(buf, file.name || '')
    if (!kind) return json({ ok: false, error: 'file_type' }, 415)
    attachments.push({ filename: safeName(file.name || '', kind), content: buf.toString('base64') })
  }

  const key = process.env.RESEND_API_KEY
  if (!key) return json({ ok: false, error: 'not_configured' }, 503)

  const id = randomUUID()
  const rows = [
    ['Name', f.name],
    ['Email', f.email],
    ['Company', f.company],
    ['Heard about us', f.heard],
    ['Looking for', f.need],
    ['Budget', f.budget],
    ['Start / dates', f.when],
    ['Studio notes', f.news],
    ['Language', f.language],
    ['Page', f.page],
    ['First page', source.landing],
    ['Referrer', source.referrer],
    ['UTM', [source.utm_source, source.utm_medium, source.utm_campaign, source.utm_term, source.utm_content].filter(Boolean).join(' / ')],
    ['Lead id', id],
  ].filter(([, v]) => v)

  const plain = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${f.message}`
  const html =
    `<table cellpadding="4" style="font:14px/1.4 sans-serif">${rows.map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>` +
    `<p style="font:15px/1.5 sans-serif;white-space:pre-wrap">${esc(f.message)}</p>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': id },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: f.email,
        subject: `New enquiry: ${f.name}${f.company ? ` (${f.company})` : ''}`,
        text: plain,
        html,
        ...(attachments.length ? { attachments } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) {
      console.error('[contact] Resend', res.status, await res.text().catch(() => ''))
      return json({ ok: false, error: 'send_failed' }, 502)
    }
  } catch (e) {
    console.error('[contact] Resend unreachable', e)
    return json({ ok: false, error: 'send_failed' }, 502)
  }

  await sendWebhook({
    id,
    received_at: new Date().toISOString(),
    contact: { name: f.name, email: f.email, company: f.company },
    need: f.need,
    budget: f.budget,
    when: f.when,
    heard: f.heard,
    message: f.message,
    newsletter: f.news === 'yes',
    language: f.language,
    page: f.page,
    source,
    has_attachment: attachments.length > 0,
  })

  return json({ ok: true })
}

export function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405)
}
