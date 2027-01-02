import { useEffect, useRef, useState } from 'react'
import { attributionFields } from '../lib/attribution'
import { AnimatePresence, motion } from 'framer-motion'
import SignalField from './SignalField'
import { Button, Eyebrow, Reveal, Tbc, raw, shown, ArrowRight, EASE, NoBreak } from './ui'
import { useLang } from '../lib/i18n'
import { useRouter } from '../lib/router'
import { contact, studio, ui, sections, services, thread } from '../data/site'

/*
  Contact, after pixelmatters.com/get-in-touch: what happens next on the left (three numbered
  steps on a rail, the founder's face), a sectioned form card on the right (About you / Your
  project / Budget and timing), a file pill inside the message box, and a footer strip.
*/

const T = {
  steps: [
    {
      title: { en: 'Tell us what you need', pt: 'Diga-nos o que precisa' },
      line: { en: 'Goals, scope, timing and budget. A few lines are enough.', pt: 'Objetivos, âmbito, prazo e orçamento. Umas linhas chegam.' },
    },
    {
      title: { en: 'We read it properly', pt: 'Lemos com atenção' },
      line: { en: 'We check the fit and ask if something is missing.', pt: 'Vemos se faz sentido e perguntamos se faltar alguma coisa.' },
    },
    {
      title: { en: 'You hear back from us', pt: 'Respondemos-lhe' },
      line: { en: 'Within', pt: 'Em' },
    },
  ],
  founder: { en: 'Tiago Rocha, founder', pt: 'Tiago Rocha, fundador' },
  orWrite: { en: 'Or write directly', pt: 'Ou escreva diretamente' },
  about: { en: 'About you', pt: 'Sobre si' },
  project: { en: 'Your project', pt: 'O projeto' },
  money: { en: 'Budget and timing', pt: 'Orçamento e prazo' },
  name: { en: 'Name', pt: 'Nome' },
  email: { en: 'Work email', pt: 'Email profissional' },
  company: { en: 'Company', pt: 'Empresa' },
  heard: { en: 'How did you hear about us?', pt: 'Como nos conheceu?' },
  heardOpts: { en: ['Referral', 'LinkedIn', 'Instagram', 'Search', 'Our work', 'Other'], pt: ['Recomendação', 'LinkedIn', 'Instagram', 'Pesquisa', 'O nosso trabalho', 'Outro'] },
  need: { en: 'What are you looking for?', pt: 'O que procura?' },
  msg: { en: 'Tell us about the project or the problem', pt: 'Fale-nos do projeto ou do problema' },
  msgPh: { en: 'What you’re building, for whom, and what is in the way.', pt: 'O que está a construir, para quem, e o que está a travar.' },
  attach: { en: 'Attach file', pt: 'Anexar ficheiro' },
  attachHint: { en: 'PDF, PNG, JPEG or .md · 4 MB', pt: 'PDF, PNG, JPEG ou .md · 4 MB' },
  budget: { en: 'Budget, if you have one in mind', pt: 'Orçamento, se já tiver uma ideia' },
  when: { en: 'Ideal start or key dates', pt: 'Início ideal ou datas importantes' },
  whenPh: { en: 'For example, launch before summer', pt: 'Por exemplo, lançar antes do verão' },
  select: { en: 'Select an option', pt: 'Escolha uma opção' },
  optional: { en: 'optional', pt: 'opcional' },
  news: { en: 'Send me the occasional note from the studio.', pt: 'Quero receber uma nota do estúdio de vez em quando.' },
  submit: { en: 'Start the conversation', pt: 'Começar a conversa' },
  legal: { en: ['By sending, you agree to our ', 'privacy policy', '. We only use your details to reply.'], pt: ['Ao enviar, aceita a nossa ', 'política de privacidade', '. Só usamos os seus dados para responder.'] },
  sending: { en: 'Sending…', pt: 'A enviar…' },
  tooBig: { en: 'That file is over 4 MB. Try a smaller one.', pt: 'Esse ficheiro tem mais de 4 MB. Experimente um mais pequeno.' },
  error: { en: 'The message was not sent. Try again, or write to', pt: 'A mensagem não foi enviada. Tente outra vez ou escreva para' },
  captcha: { en: 'We could not confirm you are not a bot. Wait a moment and try again, or write to', pt: 'Não conseguimos confirmar que não é um robô. Espere um momento e tente outra vez, ou escreva para' },
  links: { en: 'The message has too many links. Keep three at most and try again.', pt: 'A mensagem tem demasiados links. Deixe no máximo três e tente outra vez.' },
  rate: { en: 'Too many tries in a short time. Wait a few minutes and try again, or write to', pt: 'Demasiadas tentativas seguidas. Espere uns minutos e tente outra vez, ou escreva para' },
  invalid: { en: 'Check the fields marked with * and try again.', pt: 'Confirme os campos marcados com * e tente outra vez.' },
  sentReal: { en: 'Thanks. Your message is with us and we will reply soon.', pt: 'Obrigado. A mensagem chegou e respondemos em breve.' },
  remove: { en: 'Remove file', pt: 'Remover ficheiro' },
}

// The form posts (multipart) to /api/contact (src/server/contact.js), which sends it through Resend.
// NEXT_PUBLIC_FORM_ENDPOINT can point it elsewhere. If sending fails, the form says so and shows the email.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '/api/contact'
const MAX_FILE = 4 * 1024 * 1024

// Anti-spam captcha: Cloudflare Turnstile, invisible unless Cloudflare has doubts about the visitor.
// The site key is public. In dev, Cloudflare's test key (always passes) is used when none is set.
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ((process.env.NODE_ENV !== 'production') ? '1x00000000000000000000AA' : '')
let turnstileLoad
const loadTurnstile = () =>
  (turnstileLoad ||= new Promise((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile)
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.onload = () => resolve(window.turnstile)
    s.onerror = (e) => ((turnstileLoad = null), reject(e))
    document.head.appendChild(s)
  }))

function Captcha({ widgetRef, lang }) {
  const box = useRef(null)
  useEffect(() => {
    if (!TURNSTILE_KEY) return
    let id, gone = false
    loadTurnstile()
      .then((ts) => {
        if (gone || !box.current) return
        id = ts.render(box.current, {
          sitekey: TURNSTILE_KEY,
          appearance: 'interaction-only',
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          language: lang === 'pt' ? 'pt-PT' : 'en',
        })
        widgetRef.current = id
      })
      .catch(() => {})
    return () => {
      gone = true
      if (id !== undefined) window.turnstile?.remove(id)
      widgetRef.current = null
    }
  }, [lang, widgetRef])
  return TURNSTILE_KEY ? <div ref={box} className="form-captcha" /> : null
}

const Req = () => <span className="req" aria-hidden="true">*</span>

function Select({ id, label, placeholder, options, required, optional }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label} {required ? <Req /> : <span className="muted">({optional})</span>}
      </label>
      <div className="select">
        <select id={id} name={id} required={required} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}

export default function Contact() {
  const { t, lang } = useLang()
  const { navigate } = useRouter()
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [fileTooBig, setFileTooBig] = useState(false)
  const [file, setFile] = useState(null)
  const fileRef = useRef(null)
  const captchaRef = useRef(null)
  // Time trap: when the form appeared. A submit a few seconds later is a bot (checked on the server).
  const openedAt = useRef(0)
  useEffect(() => {
    openedAt.current = Date.now()
  }, [])
  const needs = [...services.map((s) => t(s.name)), 'Product sprint', t({ en: 'Not sure yet', pt: 'Ainda não sei' })]

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      {/* The hands from the Creation of Adam, reaching for each other under the headline: the left one in the
          text column, the right one behind the form, the fingertips in the gap between the two. */}
      <SignalField layout="contact" intro="reveal" className="contact-field" />
      <div className="container contact-inner">
        <div className="contact-copy">
          <Eyebrow>{t(thread.contact)}</Eyebrow>
          <Reveal>
            <h2 id="contact-title" className="display">
              <span className="muted">{t(contact.lead)}</span> <NoBreak>{t(contact.title)}</NoBreak>
            </h2>
          </Reveal>
          {/* Room for the hands (SignalField reads this box): the fingertips meet in the gap between the columns. */}
          <div className="contact-hands" aria-hidden="true" />
          <Reveal delay={0.12} className="contact-person">
            <img src="/tiago-sm.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
            <div>
              <p className="next-title">{t(T.founder)}</p>
              {shown(studio.email) && (
                <p className="muted">
                  {t(T.orWrite)}:{' '}
                  <a className="link" href={`mailto:${raw(studio.email)}`}>
                    <Tbc v={studio.email} />
                  </a>
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="contact-form-wrap">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                className="form-card contact-sent"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                role="status"
              >
                <span className="status-dot" aria-hidden="true" />
                <p className="h2">{t(T.sentReal)}</p>
                <Button variant="outline" onClick={() => (setSent(false), setFile(null))}>
                  {t(ui.cta.writeAgain)}
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="form-card"
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={async (e) => {
                  e.preventDefault()
                  const data = new FormData(e.currentTarget)
                  data.set('language', lang)
                  data.set('page', window.location.href)
                  data.set('elapsed', String(Date.now() - openedAt.current))
                  for (const [k, v] of Object.entries(attributionFields())) data.set(k, v)
                  if (file && file.size <= MAX_FILE) data.set('file', file)
                  else data.delete('file')
                  setStatus('sending')
                  try {
                    const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
                    const out = await res.json().catch(() => null)
                    // Only a clear yes from the server counts as sent; anything else shows the error.
                    if (!res.ok || !out?.ok) {
                      // A captcha token works once: get a fresh one for the next try.
                      if (captchaRef.current != null) window.turnstile?.reset(captchaRef.current)
                      return setStatus(
                        out?.error === 'too_many_links' ? 'links'
                        : res.status === 422 ? 'invalid'
                        : res.status === 429 ? 'rate'
                        : out?.error === 'captcha' ? 'captcha'
                        : 'error'
                      )
                    }
                    setStatus('idle')
                    setSent(true)
                  } catch {
                    setStatus('error')
                  }
                }}
              >
                {/* Honeypot: hidden from people and screen readers; bots fill it and the server drops the message. */}
                <div className="hp" aria-hidden="true">
                  <label htmlFor="c-website">Website</label>
                  <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="form-body">
                  <fieldset className="form-group">
                    <legend className="form-legend">{t(T.about)}</legend>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="c-name" className="field-label">
                          {t(T.name)} <Req />
                        </label>
                        <input id="c-name" name="name" autoComplete="name" maxLength={120} required />
                      </div>
                      <div className="field">
                        <label htmlFor="c-email" className="field-label">
                          {t(T.email)} <Req />
                        </label>
                        <input id="c-email" name="email" type="email" autoComplete="email" maxLength={200} required />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="c-company" className="field-label">
                          {t(T.company)} <span className="muted">({t(T.optional)})</span>
                        </label>
                        <input id="c-company" name="company" autoComplete="organization" maxLength={160} />
                      </div>
                      <Select id="c-heard" label={t(T.heard)} placeholder={t(T.select)} options={t(T.heardOpts)} optional={t(T.optional)} />
                    </div>
                  </fieldset>

                  <fieldset className="form-group">
                    <legend className="form-legend">{t(T.project)}</legend>
                    <Select id="c-need" label={t(T.need)} placeholder={t(T.select)} options={needs} required />
                    <div className="field">
                      <label htmlFor="c-msg" className="field-label">
                        {t(T.msg)} <Req />
                      </label>
                      <div className="textarea-wrap">
                        <textarea id="c-msg" name="message" rows={5} maxLength={5000} placeholder={t(T.msgPh)} required />
                        <div className="attach">
                          <input
                            ref={fileRef}
                            id="c-file"
                            name="file"
                            type="file"
                            className="sr-only"
                            accept=".pdf,.png,.jpg,.jpeg,.md"
                            onChange={(e) => {
                              const f = e.target.files?.[0] || null
                              setFileTooBig(!!f && f.size > MAX_FILE)
                              if (f && f.size > MAX_FILE) {
                                e.target.value = ''
                                return setFile(null)
                              }
                              setFile(f)
                            }}
                          />
                          {file ? (
                            <span className="attach-pill is-file">
                              <span className="attach-name">{file.name}</span>
                              <button
                                type="button"
                                aria-label={t(T.remove)}
                                onClick={() => {
                                  setFile(null)
                                  if (fileRef.current) fileRef.current.value = ''
                                }}
                              >
                                ×
                              </button>
                            </span>
                          ) : (
                            <label htmlFor="c-file" className="attach-pill">
                              {/* Lucide paperclip */}
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                              </svg>
                              {t(T.attach)}
                              <span className="attach-opt">{t(T.optional)}</span>
                            </label>
                          )}
                          <span className="attach-hint" role={fileTooBig ? 'alert' : undefined} style={fileTooBig ? { color: 'var(--destructive)' } : undefined}>
                            {fileTooBig ? t(T.tooBig) : t(T.attachHint)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="form-group">
                    <legend className="form-legend">{t(T.money)}</legend>
                    {/* Open and optional: no figures on the site (Tiago, 1 Jan 2027). */}
                    <div className="field">
                      <label htmlFor="c-budget" className="field-label">
                        {t(T.budget)} <span className="muted">({t(T.optional)})</span>
                      </label>
                      <input id="c-budget" name="c-budget" maxLength={60} />
                    </div>
                    <div className="field">
                      <label htmlFor="c-when" className="field-label">
                        {t(T.when)} <span className="muted">({t(T.optional)})</span>
                      </label>
                      <input id="c-when" name="when" placeholder={t(T.whenPh)} maxLength={200} />
                    </div>
                  </fieldset>
                </div>

                <Captcha widgetRef={captchaRef} lang={lang} />
                <div className="form-foot">
                  <label className="check">
                    <input type="checkbox" name="news" />
                    <span className="check-box" aria-hidden="true" />
                    <span>
                      {t(T.news)} <span className="muted">({t(T.optional)})</span>
                    </span>
                  </label>
                  <Button type="submit" variant="signal" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? t(T.sending) : t(T.submit)} {status !== 'sending' && <ArrowRight />}
                  </Button>
                </div>
                {status === 'error' && (
                  <p className="form-error" role="alert">
                    {t(T.error)}{' '}
                    <a className="link" href={`mailto:${raw(studio.email)}`}>{raw(studio.email)}</a>.
                  </p>
                )}
                {status === 'captcha' && (
                  <p className="form-error" role="alert">
                    {t(T.captcha)}{' '}
                    <a className="link" href={`mailto:${raw(studio.email)}`}>{raw(studio.email)}</a>.
                  </p>
                )}
                {status === 'rate' && (
                  <p className="form-error" role="alert">
                    {t(T.rate)}{' '}
                    <a className="link" href={`mailto:${raw(studio.email)}`}>{raw(studio.email)}</a>.
                  </p>
                )}
                {status === 'links' && (
                  <p className="form-error" role="alert">{t(T.links)}</p>
                )}
                {status === 'invalid' && (
                  <p className="form-error" role="alert">{t(T.invalid)}</p>
                )}
                <p className="form-legal">
                  {t(T.legal)[0]}
                  <a
                    className="link"
                    href="/privacy"
                    onClick={(e) => {
                      e.preventDefault()
                      navigate('/privacy')
                    }}
                  >
                    {t(T.legal)[1]}
                  </a>
                  {t(T.legal)[2]}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
