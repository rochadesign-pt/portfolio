// Route handler: POST /api/contact (app/api/contact/route.js)
// Receives the contact form (multipart), checks it, and sends it to the studio inbox through Resend.
//
// Environment (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required. Never in the code.
//   CONTACT_FROM    optional. Defaults to "Rocha site <site@rochadesign.pt>"; the domain must be verified in Resend.
//   CONTACT_TO      optional. Defaults to tiago@rochadesign.pt.
//   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret. When set, every message needs a valid captcha token.
//
// Answers JSON: { ok: true } or { ok: false, error: "<code>" } with a 4xx/5xx status.

const TO = process.env.CONTACT_TO || 'tiago@rochadesign.pt'
const FROM = process.env.CONTACT_FROM || 'Rocha site <site@rochadesign.pt>'
const MAX_FILE = 4 * 1024 * 1024
const FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'text/markdown', 'text/plain']
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

const clean = (v, max) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(request) {
  let form
  try {
    form = await request.formData()
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400)
  }

  // Honeypot: people never see this field, bots fill it. Answer as if sent and drop it.
  if (clean(form.get('website'), 200)) return json({ ok: true })

  // Captcha (Cloudflare Turnstile): checked with Cloudflare before anything else is read.
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (secret) {
    const token = clean(form.get('cf-turnstile-response'), 2048)
    if (!token) return json({ ok: false, error: 'captcha' }, 403)
    try {
      const body = new URLSearchParams({ secret, response: token })
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      if (ip) body.set('remoteip', ip)
      const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
      const out = await v.json().catch(() => null)
      if (!out?.success) return json({ ok: false, error: 'captcha' }, 403)
    } catch (e) {
      console.error('[contact] Turnstile unreachable', e)
      return json({ ok: false, error: 'captcha' }, 503)
    }
  }

  const f = {
    name: clean(form.get('name'), 120),
    email: clean(form.get('email'), 200),
    company: clean(form.get('company'), 160),
    heard: clean(form.get('c-heard'), 80),
    need: clean(form.get('c-need'), 120),
    message: clean(form.get('message'), 5000),
    budget: clean(form.get('c-budget'), 60),
    when: clean(form.get('when'), 200),
    news: form.get('news') ? 'yes' : 'no',
    language: clean(form.get('language'), 5),
    page: clean(form.get('page'), 300),
  }

  const missing = ['name', 'email', 'need', 'message', 'budget'].filter((k) => !f[k])
  if (missing.length) return json({ ok: false, error: 'missing_fields', fields: missing }, 422)
  if (!EMAIL_RE.test(f.email)) return json({ ok: false, error: 'invalid_email', fields: ['email'] }, 422)

  const attachments = []
  const file = form.get('file')
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > MAX_FILE) return json({ ok: false, error: 'file_too_big' }, 413)
    const okType = FILE_TYPES.includes(file.type) || /\.(pdf|png|jpe?g|md)$/i.test(file.name || '')
    if (!okType) return json({ ok: false, error: 'file_type' }, 415)
    const buf = Buffer.from(await file.arrayBuffer())
    attachments.push({ filename: clean(file.name, 120) || 'attachment', content: buf.toString('base64') })
  }

  const key = process.env.RESEND_API_KEY
  if (!key) return json({ ok: false, error: 'not_configured' }, 503)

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
  ].filter(([, v]) => v)

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${f.message}`
  const html =
    `<table cellpadding="4" style="font:14px/1.4 sans-serif">${rows.map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>` +
    `<p style="font:15px/1.5 sans-serif;white-space:pre-wrap">${esc(f.message)}</p>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: f.email,
        subject: `New enquiry: ${f.name}${f.company ? ` (${f.company})` : ''}`,
        text,
        html,
        ...(attachments.length ? { attachments } : {}),
      }),
    })
    if (!res.ok) {
      console.error('[contact] Resend', res.status, await res.text().catch(() => ''))
      return json({ ok: false, error: 'send_failed' }, 502)
    }
  } catch (e) {
    console.error('[contact] Resend unreachable', e)
    return json({ ok: false, error: 'send_failed' }, 502)
  }

  return json({ ok: true })
}

export function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405)
}
