import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import WorkCard from '../components/WorkCard'
import Contact from '../components/Contact'
import { RiseTitle, LitText, Follow, Marquee, useScrollScenes } from '../components/motion'
import { Button, Tbc, shown, allShown, Reveal, ArrowRight, ArrowUpRight, EASE, EASE_OUT } from '../components/ui'
import { useRouter } from '../lib/router'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'
import { boot } from '../lib/boot'
import { hero, reel, featured, sections, sprint, ui, clients, region, faq, offers, capabilities, workFaq } from '../data/site'

// Booking link for the sprint (Cal.com or similar). Without it, "Book a sprint" goes to the contact form.
const BOOKING = process.env.NEXT_PUBLIC_BOOKING_URL

/*
  Agency home (Jan 2027). The work opens the page, not the founder: the previous version, with Tiago's
  portrait in the hero, is kept in ~/RDS/arquivo/site-estudio-2027-01-01.
  What we do → who trusts us → the work → services → where we are → how to start → contact → answers.
*/
export default function Home() {
  const root = useRef(null)
  useScrollScenes(root)
  return (
    <div id="top" ref={root}>
      <Hero />
      <Clients />
      <Work />
      <Services />
      <Region />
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
  const a = t(hero.title)
  const b = t(hero.place)
  const up = (d) => ({
    initial: first ? false : { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT, delay: d },
  })
  return (
    <section className={`ahero ${first ? 'hero-intro' : ''}`} aria-labelledby="hero-title">
      <div className="container">
        <div className="ahero-top">
        {/* CSS animations (site.css, .hl-*): they run from the prerendered HTML, before any script. */}
        <h1 id="hero-title" className="display-xl ahero-title" key={a} aria-label={`${a} ${b}`}>
          <span className="hl hl-a" aria-hidden="true">
            {a.split(' ').map((w, i, all) => (
              <Fragment key={i}>
                <span className="word-mask"><span className="word" style={{ '--i': i }}>{w}</span></span>
                {i < all.length - 1 && ' '}
              </Fragment>
            ))}
          </span>{' '}
          <span className="hl hl-b" aria-hidden="true">
            {b.split(' ').map((w, i, all) => {
              const before = all.slice(0, i).join(' ').length
              return (
                <Fragment key={i}>
                  <span className="hl-w">{[...w].map((c, k) => <span key={k} className="hl-c" style={{ '--i': before + k }}>{c}</span>)}</span>
                  {i < all.length - 1 && ' '}
                </Fragment>
              )
            })}
          </span>
        </h1>
        <div className="ahero-row">
          <motion.p className="ahero-sub lead hi hi-3" {...up(0.4)}>
            {t(hero.sub)}
          </motion.p>
          <motion.div className="ahero-actions hi hi-4" {...up(0.5)}>
            <Button size="lg" href="/#contact" onClick={(e) => (e.preventDefault(), goTo('#contact'))}>
              {t(ui.cta.start)}
            </Button>
            <Button size="lg" variant="outline" href="/#work" onClick={(e) => (e.preventDefault(), goTo('#work'))}>
              {t(ui.cta.seeWork)}
            </Button>
          </motion.div>
        </div>
        </div>
        <motion.div className="hi hi-4" {...up(0.6)}>
          <Reel />
          <p className="reel-credit">{t(reel.credit)}</p>
        </motion.div>
      </div>
    </section>
  )
}

/* The work as the opening picture: one video, always moving, no tabs or timers. It waits on its first frame
   when the visitor asked for less motion, and the button starts or stops it. */
function Reel() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const box = useRef(null)
  const video = useRef(null)
  const inView = useInView(box, { amount: 0.05 })
  const [choice, setChoice] = useState(null) // null until the visitor presses the button
  const [tall, setTall] = useState(null) // known in the browser only, so one file is downloaded, not two
  const [playing, setPlaying] = useState(false)
  const wanted = choice ?? !reduce

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)')
    const read = () => setTall(mq.matches)
    read()
    mq.addEventListener('change', read)
    return () => mq.removeEventListener('change', read)
  }, [])

  useEffect(() => {
    const v = video.current
    if (!v || tall === null) return
    v.muted = true
    if (wanted && inView) v.play().catch(() => {})
    else v.pause()
  }, [wanted, inView, tall])

  const src = tall ? reel.tall : reel.wide
  return (
    <div className="reel" ref={box}>
      <picture>
        <source media="(max-width: 860px)" srcSet={`${reel.tall}-poster.webp`} />
        <img src={`${reel.wide}-poster.webp`} alt={t(reel.label)} fetchPriority="high" />
      </picture>
      {tall !== null && (
        <video key={src} ref={video} muted loop playsInline preload={wanted ? 'auto' : 'none'} aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src={`${src}.mp4`} type="video/mp4" />
        </video>
      )}
      <button type="button" className="reel-btn" onClick={() => setChoice(!playing)} aria-label={t(playing ? ui.cta.pause : ui.cta.play)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4v16l13-8z" />}
        </svg>
      </button>
    </div>
  )
}

/* ───────────────────────── Clients ───────────────────────── */

function Clients() {
  const { t } = useLang()
  return (
    <section className="clients" aria-label={t(clients.trust)}>
      <div className="container clients-in">
        <p className="label">{t(clients.trust)}</p>
        <Marquee>
          {clients.logos.map((l) => (
            <img key={l.name} src={l.src} alt={l.name} style={{ height: l.h }} decoding="async" />
          ))}
        </Marquee>
      </div>
    </section>
  )
}

/* ───────────────────────── Work ───────────────────────── */

function Work() {
  const { t } = useLang()
  const { works } = useCms()
  const { navigate, href } = useRouter()
  // Client work first, in the order of `featured`; everything else is one click away on /work.
  const list = featured.map((slug) => works.find((w) => w.slug === slug)).filter(Boolean)
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="ahead">
          <RiseTitle id="work-title" className="display section-title" lead={t(sections.work.title)} sub={t(sections.work.sub)} />
          <a className="link ahead-link" href={href('/work')} onClick={(e) => (e.preventDefault(), navigate('/work'))}>
            {t({ en: 'All work', pt: 'Todo o trabalho' })} ({works.length}) <ArrowUpRight size={14} />
          </a>
        </div>
        <Follow className="follow-label" pick={(el) => (el?.closest('.work-frame') ? 'case' : null)} render={() => <>{t(ui.cta.viewCase)} <ArrowUpRight /></>}>
          <div className="mosaic">
            {list.map((w, i) => (
              <Reveal key={w.slug} delay={i % 3 === 1 ? 0.08 : 0} className={`mosaic-${i}`}>
                <WorkCard work={w} />
              </Reveal>
            ))}
          </div>
        </Follow>
      </div>
    </section>
  )
}

/* ───────────────────────── Services ─────────────────────────
   Everything we do, in plain sight: name, one line and the full list. Nothing hidden behind hover. */

function Services() {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  return (
    <section className="section" id="approach" aria-labelledby="services-title">
      <div className="container">
        <div className="ahead">
          <RiseTitle id="services-title" className="display section-title" lead={t(capabilities.title)} sub={t(capabilities.sub)} />
        </div>
        <Follow className="follow-image" pick={(el) => el?.closest('.cap')?.dataset.img || null} render={(src) => <img src={src} alt="" />}>
        <ul className="caps">
          {capabilities.items.map((c) => {
            const path = `/services/${c.slug}`
            return (
              <Reveal as="li" key={c.slug} className="cap" data-img={c.image}>
                <h3 className="cap-name">
                  <a href={href(path)} onClick={(e) => (e.preventDefault(), navigate(path))}>
                    {t(c.name)} <ArrowUpRight size={28} />
                  </a>
                </h3>
                <p className="cap-line">{t(c.line)}</p>
                <ul className="cap-list">
                  {t(c.list).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </ul>
        </Follow>
      </div>
    </section>
  )
}

/* ───────────────────────── Where we are ─────────────────────────
   Ílhavo and Aveiro: the place, the clients from here, and the founder (small, not the headline). */

function Region() {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  return (
    <section className="section region" id="studio" aria-labelledby="region-title">
      <div className="container">
        <div className="ahead">
          <RiseTitle id="region-title" className="display section-title" lead={t(region.title)} sub={t(region.sub)} />
        </div>
        <div className="region-grid">
          <Reveal className="region-photo">
            <div className="region-par"><img src="/studio-meeting.webp?v=2" alt="" width="800" height="1000" loading="lazy" decoding="async" /></div>
          </Reveal>
          <div className="region-side">
            <LitText className="region-body">{t(region.body)}</LitText>
            <Reveal className="region-clients">
              <h3 className="label">{t(region.clientsLabel)}</h3>
              <ul>
                {region.clients.map((c) => (
                  <li key={c.name}>
                    {c.slug ? (
                      <a href={href(`/work/${c.slug}`)} onClick={(e) => (e.preventDefault(), navigate(`/work/${c.slug}`))}>
                        {c.name} <ArrowUpRight size={18} />
                      </a>
                    ) : (
                      <span>{c.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="region-founder">
              <img src="/studio-portrait.webp" alt="" width="800" height="1000" loading="lazy" decoding="async" />
              <div>
                <p>Tiago Rocha</p>
                <p className="muted">{t(region.founderRole)}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── How to start ─────────────────────────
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
        <div className="ahead">
          <RiseTitle id="start-title" className="display section-title" lead={t(offers.title)} sub={t(offers.sub)} />
        </div>
        {/* Three cards, kept short: name and length, one line, three things you get, the button. Build, the main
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
