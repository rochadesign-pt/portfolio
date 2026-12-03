import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SignalField from '../components/SignalField'
import WorkCard from '../components/WorkCard'
import Contact from '../components/Contact'
import MethodIcon from '../components/MethodIcon'
import AreaIcon, { AREA_COLORS, GLYPHS } from '../components/AreaIcon'
import DitherArt from '../components/DitherArt'
import Clock from '../components/Clock'
import { Button, Eyebrow, Tag, Tbc, Reveal, ArrowRight, EASE, EASE_OUT } from '../components/ui'
import { useRouter } from '../lib/router'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'
import { boot } from '../lib/boot'
import { hero, statement, sections, services, method, sprint, ui, clients, about, proof, studio, faq } from '../data/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Booking link for the sprint (Cal.com or similar). Without it, "Book a sprint" goes to the contact form.
const BOOKING = import.meta.env.VITE_BOOKING_URL

export default function Home() {
  return (
    <div id="top">
      <Hero />
      <Statement />
      <Clients />
      <Work />
      <Testimonials />
      <Services />
      <Method />
      <Studio />
      <Sprint />
      <Faq />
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
      <SignalField layout="hero" className="hero-field" />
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
        <span className="label avail">
          <span className="avail-dot" aria-hidden="true" />
          <Tbc v={studio.availability} />
        </span>
      </motion.div>
    </section>
  )
}

/* ───────────────────────── Statement ───────────────────────── */

/* Full-width statement that reads itself as you scroll: each word goes from faint to its final
   tone (lead in full foreground, the rest muted), scrubbed by GSAP ScrollTrigger. */
function Statement() {
  const { t, lang } = useLang()
  const root = useRef(null)
  const words = [
    ...t(statement.lead).split(' ').map((w) => ({ w, muted: false })),
    ...t(statement.text).split(' ').map((w) => ({ w, muted: true })),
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
    <section className="section statement" ref={root}>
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
    <section className="clients" aria-label={t(clients.label)}>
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
    </section>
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
          <Eyebrow index="02">{t(sections.work.eyebrow)}</Eyebrow>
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

/* ───────────────────────── Testimonials ───────────────────────── */

function Testimonials() {
  const { t } = useLang()
  const { quotes: testimonials } = useCms()
  return (
    <section className="section-tight testimonials" aria-labelledby="quotes-title">
      <div className="container">
        <h2 id="quotes-title" className="sr-only">
          {t(sections.testimonials.eyebrow)}
        </h2>
        <Eyebrow>{t(sections.testimonials.eyebrow)}</Eyebrow>
        <div className="quotes">
          {testimonials.map((q, i) => (
            <Reveal as="figure" key={i} delay={i * 0.08} className="quote-card">
              <blockquote className="h2">
                <Tbc v={q.quote} />
              </blockquote>
              <figcaption>
                <span className="quote-name">
                  <Tbc v={q.name} />
                </span>
                <span className="muted">{t(q.role)}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Services ─────────────────────────
   Same language as "Signal to system": four cells on a 2×2 grid, each with its own dot icon,
   the name, one line and what it covers. The active cell (hover/focus, or walking through
   on its own while in view) lights its icon and draws the Signal bar along its top edge. */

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

function Services() {
  const { t } = useLang()
  const ref = useRef(null)
  // Hover/focus only (no auto cycle here): the drawings are always visible, hover adds the colour.
  const [active, setHover] = useState(null)
  return (
    <section className="section services" id="services" aria-labelledby="services-title" ref={ref}>
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="03">{t(sections.services.eyebrow)}</Eyebrow>
          <Reveal>
            <h2 id="services-title" className="display section-title">
              {t(sections.services.title)} <span className="muted">{t(sections.services.sub)}</span>
            </h2>
          </Reveal>
        </div>

        <ol className="disc">
          {services.map((sv, i) => (
            <Reveal
              as="li"
              key={i}
              delay={(i % 2) * 0.08}
              className={`disc-item ${active === i ? 'is-active' : ''}`}
              style={{ '--area': AREA_COLORS[sv.icon] }}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              {/* Area glyph top-right inside a soft, always-on dot grid; on hover only the glyph takes the area colour. */}
              <span className="disc-mark" aria-hidden="true">
                <DitherArt cells={GLYPHS[sv.icon]} className="disc-art" />
                <span className="disc-glyph">
                  <AreaIcon kind={sv.icon} size={28} />
                </span>
              </span>
              <h3 className="disc-name">{t(sv.name)}.</h3>
              <p className="muted disc-line">{t(sv.line)}</p>
              <div className="disc-caps">
                <p className="label disc-caps-label">{t({ en: 'Includes', pt: 'Inclui' })}</p>
                <ul>
                  {sv.caps.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <span className="step-bar" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────────────────── Method ───────────────────────── */

function Method() {
  const { t } = useLang()
  const ref = useRef(null)
  // Walk through the four steps while the section is on screen and nobody is hovering.
  const [active, setHover] = useCycle(ref, 4)

  return (
    <section className="section method" id="approach" aria-labelledby="method-title" ref={ref}>
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="04">{t(sections.method.eyebrow)}</Eyebrow>
          <div>
            <Reveal>
              <h2 id="method-title" className="display section-title">
                {t(method.title)}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead muted method-intro">{t(method.intro)}</p>
            </Reveal>
          </div>
        </div>
        <ol className="steps">
          {method.steps.map((st, i) => (
            <Reveal
              as="li"
              key={st.n}
              delay={i * 0.12}
              className={`step ${active === i ? 'is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <div className="step-top">
                <MethodIcon kind={st.icon} active={active === i} />
                <span className="label">{st.n}</span>
              </div>
              <h3 className="step-name">{t(st.name)}</h3>
              <p className="muted">{t(st.line)}</p>
              <span className="step-bar" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ───────────────────────── Studio ─────────────────────────
   Who is behind it (founder photo, short body, proof figures), then three concrete places
   where AI is used. Proof figures count up once with GSAP. */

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
          <Eyebrow index="05">{t(about.eyebrow)}</Eyebrow>
          <Reveal>
            <h2 id="studio-title" className="display section-title">
              <span className="muted">{t(about.lead)}</span> {t(about.title)}
            </h2>
          </Reveal>
        </div>
        <div className="studio-grid">
          <Reveal className="studio-person">
            <img src="/tiago.webp" alt={t(about.founder)} width="88" height="88" loading="lazy" />
            <div>
              <p className="lead">{t(about.body)}</p>
              <p className="label studio-founder">{t(about.founder)}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} as="dl" className="studio-proof">
            {proof.map((p, i) => {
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
        <div className="studio-ai">
          <p className="label">{t(about.aiTitle)}</p>
          <ol className="ai-list">
            {about.ai.map((a, i) => (
              <Reveal as="li" key={i} delay={i * 0.08}>
                <span className="label">0{i + 1}</span>
                <h3 className="h3">{t(a.name)}</h3>
                <p className="muted">{t(a.line)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Sprint ───────────────────────── */

function Sprint() {
  const { goTo } = useRouter()
  const { t } = useLang()
  return (
    <section className="section sprint" id="sprint" aria-labelledby="sprint-title">
      <div className="container">
        <Reveal className="sprint-card">
          <div className="sprint-main">
            <Eyebrow index="06">{t(sections.sprint.eyebrow)}</Eyebrow>
            <h2 id="sprint-title" className="display section-title">
              {sprint.name}. <span className="muted">{t(sprint.line)}</span>
            </h2>
            <div className="sprint-actions">
              <Button
                variant="ink"
                size="lg"
                href={BOOKING || '/#contact'}
                {...(BOOKING ? { target: '_blank', rel: 'noreferrer' } : { onClick: (e) => (e.preventDefault(), goTo('#contact')) })}
              >
                {t(ui.cta.bookSprint)} <ArrowRight />
              </Button>
            </div>
          </div>
          <dl className="sprint-facts">
            <div>
              <dt className="label">{t(sprint.labels.duration)}</dt>
              <dd className="h3">{t(sprint.duration)}</dd>
            </div>
            <div>
              <dt className="label">{t(sprint.labels.price)}</dt>
              <dd className="h3">
                <Tbc v={sprint.price} />
              </dd>
            </div>
            <div className="sprint-includes">
              <dt className="label">{t(sprint.labels.includes)}</dt>
              <dd>
                <ul>
                  {sprint.includes.map((x, i) => (
                    <li key={i}>{t(x)}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
        <FaqList title={t(sprint.faqTitle)} items={sprint.faq} idPrefix="sprint-faq" />
      </div>
    </section>
  )
}

/** General FAQ, before the contact form. Same accordion as the sprint one. */
function Faq() {
  const { t } = useLang()
  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head split">
          <Eyebrow index="07">{t(sections.faq.eyebrow)}</Eyebrow>
          <Reveal>
            <h2 id="faq-title" className="display section-title">
              {t(sections.faq.title)} <span className="muted">{t(sections.faq.sub)}</span>
            </h2>
          </Reveal>
        </div>
        <FaqList items={faq} idPrefix="faq" />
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
        {items.map((f, i) => {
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
