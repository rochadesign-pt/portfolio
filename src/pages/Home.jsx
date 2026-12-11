import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SignalField from '../components/SignalField'
import WorkCard from '../components/WorkCard'
import Contact from '../components/Contact'
import MethodIcon from '../components/MethodIcon'
import AreaIcon from '../components/AreaIcon'
import Clock from '../components/Clock'
import { Button, Eyebrow, Tag, Tbc, shown, allShown, Reveal, ArrowRight, EASE, EASE_OUT } from '../components/ui'
import { useRouter } from '../lib/router'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'
import { boot } from '../lib/boot'
import { hero, sections, method, sprint, ui, clients, about, proof, studio, faq, thread, proofStrip, how, offers, studioNote, services, build, promises, workFaq } from '../data/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Booking link for the sprint (Cal.com or similar). Without it, "Book a sprint" goes to the contact form.
const BOOKING = import.meta.env.VITE_BOOKING_URL

export default function Home() {
  // Seven blocks, one thread (see `thread` in data/site.js): what we do → what we've built →
  // how we build it → how to start → who you work with → let's talk.
  return (
    <div id="top">
      <Hero />
      <Proof />
      <Work />
      <How />
      <Start />
      <Studio />
      <Contact />
    </div>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const { goTo } = useRouter()
  const { t } = useLang()
  const reduce = useReducedMotion()
  // First view: the CSS intro (.hero-intro) animates from the HTML; Motion takes over on later visits.
  const [first] = useState(() => !boot.hydrated)
  const words = t(hero.title).split(' ')
  const up = (d) => ({
    initial: first ? false : { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT, delay: d },
  })
  return (
    <section className={`hero ${first ? 'hero-intro' : ''}`} aria-labelledby="hero-title">
      {/* Tiago's portrait as a halftone, mirrored to face the headline; it reveals in place from the face. */}
      <SignalField layout="hero" art="portrait" intro="reveal" className="hero-field" />
      <div className="hero-content container">
        <motion.div className="hi hi-1" {...up(0.2)}>
          <Eyebrow index="01">{t(hero.eyebrow)}</Eyebrow>
        </motion.div>
        <h1 id="hero-title" className="display-xl hero-title">
          {words.map((w, i) => (
            <Fragment key={`${w}-${i}`}>
              <span className="word-mask">
                <motion.span
                  className="word"
                  initial={first ? false : { y: reduce ? 0 : '105%', opacity: reduce ? 0 : 1 }}
                  style={first ? { '--i': i } : undefined}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.07 }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && ' '}
            </Fragment>
          ))}
        </h1>
        <motion.p className="hero-sub lead hi hi-3" {...up(0.8)}>
          {t(hero.sub)}
        </motion.p>
        <motion.div className="hero-actions hi hi-4" {...up(0.95)}>
          <Button size="lg" href="/#work" onClick={(e) => (e.preventDefault(), goTo('#work'))}>
            {t(ui.cta.seeWork)}
          </Button>
          <Button size="lg" variant="outline" href="/#contact" onClick={(e) => (e.preventDefault(), goTo('#contact'))}>
            {t(ui.cta.start)}
          </Button>
        </motion.div>
      </div>
      <motion.div className="hero-foot container hi hi-5" {...up(1.2)}>
        <Clock className="label" />
        {shown(studio.availability) && (
          <span className="label avail">
            <span className="avail-dot" aria-hidden="true" />
            <Tbc v={studio.availability} />
          </span>
        )}
      </motion.div>
    </section>
  )
}

/* ───────────────────────── 02 · Proof: the statement and the client names, one strip ───────────────────────── */

/* Full-width statement that reads itself as you scroll: each word goes from faint to its final
   tone (lead in full foreground, the rest muted), scrubbed by GSAP ScrollTrigger. */
function Proof() {
  const { t, lang } = useLang()
  const root = useRef(null)
  const words = [
    ...t(proofStrip.lead).split(' ').map((w) => ({ w, muted: false })),
    ...t(proofStrip.text).split(' ').map((w) => ({ w, muted: true })),
  ]
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        root.current.querySelectorAll('.sw'),
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
        }
      )
    },
    { scope: root, dependencies: [lang] }
  )
  return (
    <section className="section statement" ref={root} aria-label={t(clients.label)}>
      <div className="container">
        <p className="statement-text">
          {words.map(({ w, muted }, i) => (
            <Fragment key={`${lang}-${i}`}>
              <span className={`sw ${muted ? 'muted' : ''}`}>{w}</span>{' '}
            </Fragment>
          ))}
        </p>
      </div>
      <Clients />
    </section>
  )
}

/* ───────────────────────── Clients ─────────────────────────
   One slow marquee of client names (Framer Motion loop; static wrapped row with reduced motion). */

function Clients() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const row = (hidden) => (
    <ul className="clients-row" aria-hidden={hidden || undefined}>
      {clients.names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  )
  return (
    <div className="clients">
      <div className="container">
        <p className="label clients-label">{t(clients.label)}</p>
      </div>
      {reduce ? (
        <div className="container">{row(false)}</div>
      ) : (
        <div className="clients-track">
          <motion.div className="clients-loop" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 38, ease: 'linear', repeat: Infinity }}>
            {row(false)}
            {row(true)}
          </motion.div>
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── Work ───────────────────────── */

function Work() {
  const { t } = useLang()
  const { works, quotes } = useCms()
  // Each client quote sits under the project it belongs to (matched by the client name in the role).
  const quoteFor = (w) => quotes.find((q) => (q.role?.en || q.role || '').includes(w.name.split(' ')[0]))
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <Eyebrow index="02">{t(thread.work)}</Eyebrow>
          <Reveal>
            <h2 id="work-title" className="display section-title">
              {t(sections.work.title)}
              <br />
              <span className="muted">{t(sections.work.sub)}</span>
            </h2>
          </Reveal>
        </div>
        <div className="work-grid">
          {works.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.08}>
              <WorkCard work={w} quote={quoteFor(w)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Cycles 0..n-1 every `ms` while the element is in view and nothing is hovered. */
function useCycle(ref, n, ms = 2400) {
  const inView = useInView(ref, { margin: '-20% 0px' })
  const [hover, setHover] = useState(null)
  const [auto, setAuto] = useState(0)
  useEffect(() => {
    if (!inView || hover !== null) return
    const id = setInterval(() => setAuto((a) => (a + 1) % n), ms)
    return () => clearInterval(id)
  }, [inView, hover, n, ms])
  return [hover ?? (inView ? auto : -1), setHover]
}

/* ───────────────────────── 03 · What we build ─────────────────────────
   The four services in concrete terms, in the layout Tiago picked: tall columns, number and
   icon on top, air, then the name, one line, what you get and where AI helps. The method
   (Signal → Shape → Build → System) is named once in the intro. Walks through while in view. */

function How() {
  const { t } = useLang()
  const ref = useRef(null)
  const [active, setHover] = useCycle(ref, services.length)
  return (
    <section className="section method" id="approach" aria-labelledby="method-title" ref={ref}>
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="03">{t(thread.how)}</Eyebrow>
          <div>
            <Reveal>
              <h2 id="method-title" className="display section-title">
                {t(build.title)} <span className="muted">{t(build.sub)}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead muted method-intro">{t(build.intro)}</p>
            </Reveal>
          </div>
        </div>
        <ol className="steps">
          {services.map((sv, i) => (
            <Reveal
              as="li"
              key={sv.icon}
              delay={i * 0.1}
              className={`step ${active === i ? 'is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <span className="label step-n">0{i + 1}</span>
              <span className="step-icon" aria-hidden="true"><AreaIcon kind={sv.icon} size={32} /></span>
              <div className="step-body">
                <h3 className="step-name">{t(sv.name)}</h3>
                <p className="muted step-line">{t(sv.line)}</p>
                <p className="step-ai"><span className="label">{t(build.labels.ai)}</span> {t(build.ai[i])}</p>
                {/* Last and collapsed: on hover it opens and, as the body sits at the bottom of the column,
                    the text above rises (as in portfolio-rouge). Always open on touch screens. */}
                <div className="step-gets">
                  <div>
                    <p className="label">{t(build.labels.gets)}</p>
                    <ul>{sv.caps.slice(0, 4).map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                </div>
              </div>
              <span className="step-bar" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────────────────── Studio ─────────────────────────
   Who you work with: the portrait in dots again, Tiago's note and the proof figures.
   Proof figures count up once with GSAP. (Where AI helps now lives in each method step.) */

function Studio() {
  const { t } = useLang()
  const root = useRef(null)
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      root.current.querySelectorAll('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 1,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = Math.round(o.v)),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })
    },
    { scope: root }
  )
  return (
    <section className="section studio" id="studio" aria-labelledby="studio-title" ref={root}>
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="05">{t(thread.studio)}</Eyebrow>
          <Reveal>
            <h2 id="studio-title" className="display section-title">
              <span className="muted">{t(about.lead)}</span> {t(about.title)}
            </h2>
          </Reveal>
        </div>
        <div className="studio-grid">
          <Reveal className="studio-person">
            {/* A real photo, cut out, fading into the page at the waist. */}
            <figure className="studio-photo">
              <img src="/tiago.webp" alt={t(about.founder)} width="682" height="1024" loading="lazy" decoding="async" />
            </figure>
            <div>
              {shown(studioNote) && (
                <blockquote className="lead studio-note">
                  <Tbc v={studioNote} />
                </blockquote>
              )}
              <p className="label studio-founder">{t(about.founder)}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} as="dl" className="studio-proof">
            {proof.filter((p) => p.value == null || shown(p.value)).map((p, i) => {
              const v = p.value && typeof p.value === 'object' && p.value.tbc ? p.value.value : p.value
              return (
                <div key={i}>
                  <dt className="label">{t(p.label)}</dt>
                  <dd className="h1">
                    {p.value != null ? (
                      <span className={p.value.tbc ? 'tbc' : ''} title={p.value.tbc ? `Placeholder: ${p.value.note}` : undefined}>
                        <span data-count={v}>{v}</span>
                        {p.suffix}
                        {p.value.tbc && <sup className="tbc-mark" aria-hidden="true">TBC</sup>}
                      </span>
                    ) : (
                      t(p.text)
                    )}
                  </dd>
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── 04 · How to start ─────────────────────────
   The offer ladder, Sprint → Build → Partner, then a few straight answers. */

// The questions people ask before a first call, cut down to four.
const START_FAQ = [sprint.faq[0], workFaq[0], workFaq[1], faq[1], workFaq[2], faq[4], faq[5]]

function Start() {
  const { goTo } = useRouter()
  const { t } = useLang()
  const toContact = (e) => (e.preventDefault(), goTo('#contact'))
  return (
    <section className="section start" id="sprint" aria-labelledby="start-title">
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="04">{t(thread.start)}</Eyebrow>
          <Reveal>
            <h2 id="start-title" className="display section-title">
              {t(offers.title)} <span className="muted">{t(offers.sub)}</span>
            </h2>
          </Reveal>
        </div>
        <ol className="offers">
          {offers.items.map((o, i) => {
            const book = i === 0 && BOOKING
            return (
              <Reveal as="li" key={o.name} delay={i * 0.08} className={`offer ${i === 0 ? 'is-first' : ''}`}>
                <div className="offer-top">
                  <span className="label">0{i + 1}</span>
                  {o.tag && <span className="label offer-tag">{t(o.tag)}</span>}
                </div>
                <h3 className="offer-name">{o.name}</h3>
                {shown(o.time) && <p className="label offer-time"><Tbc v={o.time} /></p>}
                <p className="offer-line">{t(o.line)}</p>
                <dl className="offer-facts">
                  <div><dt className="label">{t(offers.labels.for)}</dt><dd>{t(o.for)}</dd></div>
                  <div>
                    <dt className="label">{t(offers.labels.gets)}</dt>
                    <dd><ul>{o.gets.map((g, k) => <li key={k}>{t(g)}</li>)}</ul></dd>
                  </div>
                  {shown(o.price) && <div><dt className="label">{t(offers.labels.price)}</dt><dd><Tbc v={o.price} /></dd></div>}
                </dl>
                <Button
                  variant={i === 0 ? 'ink' : 'outline'}
                  size="lg"
                  className="offer-cta"
                  href={book || '/#contact'}
                  {...(book ? { target: '_blank', rel: 'noreferrer' } : { onClick: toContact })}
                >
                  {t(o.cta)} <ArrowRight />
                </Button>
              </Reveal>
            )
          })}
        </ol>
        {/* How we work: each promise with its proof, so it can be checked. */}
        <div className="promises">
          <Reveal as="h3" className="h3 promises-title">
            {t(promises.title)} <span className="muted">{t(promises.sub)}</span>
          </Reveal>
          <ol className="promises-list">
            {promises.items.map((p, i) => (
              <Reveal as="li" key={i} delay={i * 0.06} className="promise">
                <span className="label promise-n">0{i + 1}</span>
                <p className="promise-name">{t(p.name)}</p>
                <p className="promise-proof"><span className="label">{t(promises.proofLabel)}</span> {t(p.proof)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <FaqList title={t(sections.faq.title)} items={START_FAQ} idPrefix="start-faq" />
      </div>
    </section>
  )
}

/** Accordion: one open at a time, height through Framer Motion (no max-height tricks). */
function FaqList({ title, items, idPrefix }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(0)
  return (
    <div className={`faq ${title ? '' : 'faq-solo'}`}>
      {title && <h3 className="h3 faq-title">{title}</h3>}
      <ul className="faq-list">
        {items.filter((f) => allShown(f.a)).map((f, i) => {
          const isOpen = open === i
          const id = `${idPrefix}-${i}`
          return (
            <li key={i} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{t(f.q)}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    className="faq-a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                  >
                    <p className="muted">
                      {(Array.isArray(f.a) ? f.a : [f.a]).map((part, k) => (
                        <Tbc key={k} v={part} />
                      ))}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
