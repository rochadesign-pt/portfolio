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
import { hero, sections, method, sprint, ui, clients, about, studio, faq, thread, proofStrip, how, offers, services, build, promises, workFaq } from '../data/site'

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
          // Trigger on the text itself (not the section, which also holds the client marquee), so it is
          // fully read while it is still on screen.
          scrollTrigger: { trigger: root.current.querySelector('.statement-text'), start: 'top 85%', end: 'bottom 62%', scrub: 0.6 },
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
  const { works } = useCms()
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
              <WorkCard work={w} />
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
        {/* Services as one big list (after untile.pt): the name large, on hover or focus it moves in and
            what it covers shows on the right. Walks through on its own while in view; always open on touch. */}
        <ol className="svc-list">
          {services.map((sv, i) => (
            <Reveal
              as="li"
              key={sv.icon}
              delay={i * 0.06}
              className={`svc ${active === i ? 'is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <span className="label svc-n">0{i + 1}</span>
              <h3 className="svc-name">{t(sv.name)}</h3>
              <div className="svc-detail">
                <ul>{sv.caps.slice(0, 4).map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="svc-ai"><span className="label">{t(build.labels.ai)}</span> {t(build.ai[i])}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────────────────── Studio ─────────────────────────
   Who you work with: two real photos and one plain line on speed and quality.
   Proof figures count up once with GSAP. (Where AI helps now lives in each method step.) */

function Studio() {
  const { t } = useLang()
  // No big claims here: two real photos and one plain line on speed and quality.
  return (
    <section className="section studio" id="studio" aria-labelledby="studio-title">
      {/* Laid out like the reference: headline left, eyebrow bottom left; two photos right, the paragraph under them. */}
      <div className="container studio-layout">
        <Reveal className="studio-head">
          <Eyebrow index="05">{t(thread.studio)}</Eyebrow>
          <h2 id="studio-title" className="h1 studio-title">
            <span className="muted">{t(about.lead)}</span> {t(about.title)}
          </h2>
        </Reveal>
        <Reveal className="studio-photos">
          <figure><img src="/studio-meeting.webp?v=2" alt="" width="800" height="1000" loading="lazy" decoding="async" /></figure>
          <figure><img src="/studio-laptop-figma.webp?v=2" alt={t(about.photoFigma)} width="900" height="900" loading="lazy" decoding="async" /></figure>
        </Reveal>
        <Reveal delay={0.08} className="studio-text">
          <p>{t(about.studioBody)}</p>
        </Reveal>
      </div>
      {/* How we work: the four promises, each with its proof, as 12px cards on the site grid. */}
      <div className="container promises">
        <div className="sub-head">
          <h3 className="h3">{t(promises.title)} <span className="muted">{t(promises.sub)}</span></h3>
        </div>
        <ol className="promises-grid">
          {promises.items.map((p, i) => (
            <Reveal as="li" key={i} delay={i * 0.06} className="promise-card">
              <span className="label">0{i + 1}</span>
              <p className="promise-name">{t(p.name)}</p>
              <p className="promise-proof"><span className="label">{t(promises.proofLabel)}</span>{t(p.proof)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────────────────── 04 · How to start ─────────────────────────
   The offer ladder, Sprint → Build → Partner, then a few straight answers. */

// The questions people ask before a first call, cut down to four.
const START_FAQ = [sprint.faq[0], workFaq[0], workFaq[1], faq[1], workFaq[2], faq[4], faq[5]]

function Start() {
  const { t } = useLang()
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
        <Offers />
        <FaqList title={t(sections.faq.title)} items={START_FAQ} idPrefix="start-faq" />
      </div>
    </section>
  )
}

/* Offers picker (after designme.agency/pricing): the three offers on the left, the chosen one in full
   on the right. Prices only show once confirmed (tbc stays hidden online). */
function Offers() {
  const { goTo } = useRouter()
  const { t } = useLang()
  const [sel, setSel] = useState(0)
  const o = offers.items[sel]
  const book = sel === 0 && BOOKING
  return (
    <div className="pick">
      <div className="pick-list" role="radiogroup" aria-label={t(offers.title)}>
        {offers.items.map((it, i) => (
          <button
            key={it.name}
            type="button"
            role="radio"
            aria-checked={sel === i}
            className={`pick-opt ${sel === i ? 'is-on' : ''}`}
            onClick={() => setSel(i)}
          >
            <span className="label pick-n">0{i + 1}</span>
            <span className="pick-name">{it.name}</span>
            <span className="label pick-tag">{it.tag ? t(it.tag) : ''}</span>
            <span className="pick-meta">{shown(it.time) ? <Tbc v={it.time} /> : null}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={sel}
          className="pick-panel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: EASE }}
          aria-live="polite"
        >
          <h3 className="pick-title">{o.name}</h3>
          <p className="pick-line">{t(o.line)}</p>
          {/* The price once it is confirmed; until then, how long it takes. */}
          {shown(o.price) ? (
            <p className="pick-big"><Tbc v={o.price} /> {shown(o.time) && <span className="pick-sub">/ <Tbc v={o.time} /></span>}</p>
          ) : shown(o.time) ? (
            <p className="pick-big"><Tbc v={o.time} /></p>
          ) : null}
          <Button
            variant="signal"
            size="lg"
            className="pick-cta"
            href={book || '/#contact'}
            {...(book ? { target: '_blank', rel: 'noreferrer' } : { onClick: (e) => (e.preventDefault(), goTo('#contact')) })}
          >
            {t(o.cta)} <ArrowRight />
          </Button>
          <div className="pick-group">
            <p className="label">{t(offers.labels.for)}</p>
            <p className="pick-for">{t(o.for)}</p>
          </div>
          <div className="pick-group">
            <p className="label">{t(offers.labels.gets)}</p>
            <ul className="pick-gets">
              {o.gets.map((g, k) => (
                <li key={k}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  {t(g)}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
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
