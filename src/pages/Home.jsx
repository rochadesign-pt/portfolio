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
import { Button, Eyebrow, Tag, Tbc, shown, allShown, Reveal, ArrowRight, ArrowUpRight, EASE, EASE_OUT } from '../components/ui'
import { useRouter } from '../lib/router'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'
import { boot } from '../lib/boot'
import { hero, sections, method, sprint, ui, clients, about, studio, faq, thread, proofStrip, how, offers, services, build, workFaq } from '../data/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Booking link for the sprint (Cal.com or similar). Without it, "Book a sprint" goes to the contact form.
const BOOKING = import.meta.env.VITE_BOOKING_URL

export default function Home() {
  // Seven blocks, one thread (see `thread` in data/site.js): what we do → what we've built →
  // what we build → who you work with (speed) → how to start → let's talk → straight answers.
  return (
    <div id="top">
      <Hero />
      <Proof />
      <Work />
      <How />
      <Studio />
      <Start />
      <Contact />
      <Faq />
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
    // Always dark, in both themes: the portrait only works on black. In light mode the page goes from
    // black to light as you scroll past it (ThemeProvider).
    <section className={`hero dark ${first ? 'hero-intro' : ''}`} aria-labelledby="hero-title">
      {/* Tiago's portrait as a halftone, mirrored to face the headline; it reveals in place from the face. */}
      <SignalField layout="hero" art="portrait" intro="reveal" dark className="hero-field" />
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
        <motion.div className="hi hi-4" {...up(1.05)}>
          <BrandsRow />
        </motion.div>
      </div>
      <motion.div className="hero-brands-wrap container hi hi-5" {...up(1.2)}>
        <BrandsRotator />
      </motion.div>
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
    </section>
  )
}

/* ───────────────────────── Brands (hero) ─────────────────────────
   "Brands that trust us", in the dark corner of the portrait (bottom right). Desktop: two logos at a
   time, the pair changing every few seconds. Mobile: all of them in one small row, slowly moving. */

function BrandsRotator() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const L = clients.logos
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 2) % L.length), 3200)
    return () => clearInterval(id)
  }, [reduce, L.length])
  const pair = [L[i], L[(i + 1) % L.length]]
  return (
    <div className="hero-brands" aria-label={t(clients.trust)}>
      <p className="label hero-brands-label">{t(clients.trust)}</p>
      <div className="hero-brands-slot">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={i}
            className="hero-brands-pair"
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {pair.map((l) => (
              <li key={l.name}><img src={l.src} alt={l.name} style={{ height: l.h }} loading="lazy" decoding="async" /></li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  )
}

function BrandsRow() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const row = (hidden) => (
    <ul className="brands-row" aria-hidden={hidden || undefined}>
      {clients.logos.map((l) => (
        <li key={l.name}><img src={l.src} alt={hidden ? '' : l.name} style={{ height: l.m }} loading="lazy" decoding="async" /></li>
      ))}
    </ul>
  )
  return (
    <div className="hero-brands-m" aria-label={t(clients.trust)}>
      <p className="label hero-brands-label">{t(clients.trust)}</p>
      <div className="brands-track">
        {reduce ? row(false) : (
          <motion.div className="brands-loop" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, ease: 'linear', repeat: Infinity }}>
            {row(false)}
            {row(true)}
          </motion.div>
        )}
      </div>
    </div>
  )
}

/* ───────────────────────── Work ───────────────────────── */

function Work() {
  const { t } = useLang()
  const { works } = useCms()
  const { navigate, href } = useRouter()
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head work-head">
          <Eyebrow index="02">{t(thread.work)}</Eyebrow>
          <Reveal>
            <h2 id="work-title" className="display section-title">
              {t(sections.work.title)}
              <br />
              <span className="muted">{t(sections.work.sub)}</span>
            </h2>
          </Reveal>
          <a className="link work-all label" href={href('/work')} onClick={(e) => (e.preventDefault(), navigate('/work'))}>
            {t({ en: 'All work', pt: 'Todo o trabalho' })} <ArrowUpRight size={14} />
          </a>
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

/* Touch / narrow screens: the row nearest the middle of the screen is the active one, so the list
   lights up row by row as you scroll (there is no hover there). Returns -1 on desktop. */
function useScrollActive(listRef) {
  const [idx, setIdx] = useState(-1)
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (max-width: 860px)')
    let raf = 0
    const pick = () => {
      raf = 0
      const list = listRef.current
      if (!list || !mq.matches) return setIdx(-1)
      const mid = window.innerHeight * 0.5
      let best = -1, bestD = Infinity
      ;[...list.children].forEach((el, i) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < 0 || r.top > window.innerHeight) return
        const d = Math.abs((r.top + r.bottom) / 2 - mid)
        if (d < bestD) { bestD = d; best = i }
      })
      setIdx(best)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(pick) }
    pick()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    mq.addEventListener?.('change', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      mq.removeEventListener?.('change', on)
    }
  }, [listRef])
  return idx
}

/* ───────────────────────── 03 · What we build ─────────────────────────
   The four services in concrete terms, in the layout Tiago picked: tall columns, number and
   icon on top, air, then the name, one line, what you get and where AI helps. The method
   (Signal → Shape → Build → System) is named once in the intro. Walks through while in view. */

const SVC_SLUG = { brand: 'brand', product: 'product', web: 'websites', automation: 'automation' }

function How() {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  const ref = useRef(null)
  const listRef = useRef(null)
  const [cycled, setHover] = useCycle(ref, services.length)
  const scrolled = useScrollActive(listRef)
  const touch = scrolled !== -1 || (typeof window !== 'undefined' && window.matchMedia?.('(hover: none), (max-width: 860px)').matches)
  const active = touch ? scrolled : cycled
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
            what it covers shows on the right. Walks through on its own while in view. Touch: the row in the
            middle of the screen lights up as you scroll. */}
        <ol className="svc-list" ref={listRef}>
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
              <h3 className="svc-name">
                <a href={href(`/services/${SVC_SLUG[sv.icon]}`)} onClick={(e) => (e.preventDefault(), navigate(`/services/${SVC_SLUG[sv.icon]}`))}>
                  {t(sv.name)}
                </a>
              </h3>
              <div className="svc-detail">
                <ul>{sv.caps.slice(0, 4).map((c, k) => <li key={c} style={{ '--k': k }}>{c}</li>)}</ul>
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
          <Eyebrow index="04">{t(thread.studio)}</Eyebrow>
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
          <Eyebrow index="05">{t(thread.start)}</Eyebrow>
          <Reveal>
            <h2 id="start-title" className="display section-title">
              {t(offers.title)} <span className="muted">{t(offers.sub)}</span>
            </h2>
          </Reveal>
        </div>
        {/* Three cards: what it is and how long, who it is for, what you get, the button. Build, the main
            offer, sits in the middle filled in Signal blue with a soft glow. No prices on the page: the quote comes after a call. */}
        <ol className="offers">
          {offers.items.map((o, i) => {
            const book = i === 0 && BOOKING
            const main = i === 1
            return (
              <Reveal as="li" key={o.name} delay={i * 0.06} className={`offer ${main ? 'is-main' : ''}`}>
                <div className="offer-head">
                  <span className="label">0{i + 1}{o.tag && <span className="offer-tag">{t(o.tag)}</span>}</span>
                  <h3 className="offer-name">{o.name}</h3>
                  {shown(o.time) && <p className="label offer-time"><Tbc v={o.time} /></p>}
                  <p className="offer-line">{t(o.line)}</p>
                </div>
                <div className="offer-block">
                  <p className="label">{t(offers.labels.for)}</p>
                  <p>{t(o.for)}</p>
                </div>
                <div className="offer-block">
                  <p className="label">{t(offers.labels.gets)}</p>
                  <ul className="offer-gets">
                    {o.gets.map((g, k) => (
                      <li key={k}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                        {t(g)}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  variant={main ? 'ink' : 'outline'}
                  size="md"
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
      </div>
    </section>
  )
}

/* Straight answers: the last block on the page, after contact. */
function Faq() {
  const { t } = useLang()
  return (
    <section className="section section-faq" aria-label={t(sections.faq.title)}>
      <div className="container">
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
