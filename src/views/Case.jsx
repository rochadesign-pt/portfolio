import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { getLenis } from '../lib/smooth-scroll'
import { useRouter, consumeZoomEntry, HeroMedia, ZOOM_LANDED } from '../lib/router'
import { cases as localCases, ui } from '../data/site'
import { useCms } from '../lib/cms'
import { caseSummaries } from '../data/caseSummaries'
import DotPlate from '../components/DotPlate'
import { useLang } from '../lib/i18n'
import { Eyebrow, Tag, Tbc, shown, Reveal, Button, ArrowRight } from '../components/ui'
import WorkCard from '../components/WorkCard'
import { WorkLoopButton } from '../components/WorkLoop'
import Contact from '../components/Contact'

export default function Case({ slug }) {
  const { t } = useLang()
  const { works, cases } = useCms()
  const work = works.find((w) => w.slug === slug)
  if (!work) return <NotFound />
  const cms = cases[slug]
  const local = !cms ? localCases[slug] : null
  const idx = works.indexOf(work)
  const next = works[(idx + 1) % works.length]

  return (
    <div className="case">
      {work.film ? <CaseFilm work={work} /> : <CaseHero work={work} />}
      <CaseIntro work={work} data={cms || local} />
      {SHOW_SUMMARY && caseSummaries[slug] && <CaseSummary s={caseSummaries[slug]} />}
      {cms ? <CmsBody data={cms} /> : local?.showcase ? <Showcase data={local} /> : local ? <CaseBody work={work} data={local} /> : <CaseSoon />}
      <section className="section next" aria-labelledby="next-title">
        <div className="container">
          <Eyebrow>{t(ui.nextProject)}</Eyebrow>
          <h2 id="next-title" className="sr-only">
            {t(ui.nextProject)}: {next.name}
          </h2>
          <WorkCard work={next} size="lg" headingLevel={3} />
        </div>
      </section>
      <Contact />
    </div>
  )
}

/*
  Hero: full viewport, same media as the zoom overlay, so the overlay lands exactly on it.
  When we arrive through the zoom, the hero text waits for "rds:zoomlanded" (fallback 1.4 s),
  then staggers in (GSAP, 0.9 s power3.out, 0.12 s apart), as on V2.
*/
function CaseHero({ work }) {
  const { t } = useLang()
  const root = useRef(null)
  const [viaZoom] = useState(() => consumeZoomEntry())
  const [ready, setReady] = useState(!viaZoom)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 140])

  useEffect(() => {
    if (!viaZoom) return
    const on = () => setReady(true)
    window.addEventListener(ZOOM_LANDED, on)
    const t = setTimeout(on, 1400)
    return () => {
      window.removeEventListener(ZOOM_LANDED, on)
      clearTimeout(t)
    }
  }, [viaZoom])

  useGSAP(
    () => {
      if (!ready || !viaZoom) return // direct visits use the CSS intro (.case-hero-intro)
      const items = root.current.querySelectorAll('[data-hero]')
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return gsap.set(items, { opacity: 1, y: 0 })
      gsap.fromTo(items, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: viaZoom ? 0 : 0.2 })
    },
    { dependencies: [ready], scope: root }
  )

  return (
    <section className={`case-hero ${viaZoom ? 'is-pending' : 'case-hero-intro'}`} ref={root} aria-labelledby="case-title">
      <motion.div className="case-hero-media" style={{ y }}>
        <HeroMedia image={work.image} alt={`${work.name}, project overview`} />
      </motion.div>
      <div className="case-hero-content container">
        <div data-hero className="case-hero-eyebrow">
          <Eyebrow>
            {work.concept ? t({ en: 'Concept', pt: 'Conceito' }) : t(ui.caseStudy)} · {work.year}
          </Eyebrow>
        </div>
        <h1 id="case-title" className="display-xl case-title" data-hero>
          {work.name}.
        </h1>
        <p className="h2 case-result" data-hero>
          {t(work.result)}
        </p>
      </div>
    </section>
  )
}

/* Opening film, whole and with nothing over it; the title comes right below and shows on the first screen. */
function CaseFilm({ work }) {
  const { t } = useLang()
  const [stopped, setStopped] = useState(false)
  const [cut, setCut] = useState(null) // known in the browser only, so a single file is downloaded
  useEffect(() => setCut(window.matchMedia('(max-width: 640px)').matches ? 'alto' : 'largo'), [])
  return (
    <section className="case-film" aria-labelledby="case-title">
      <div className="container">
        <div className="case-film-frame" style={{ '--film': work.filmColor }}>
          {cut && <LoopVideo src={`${work.film}-${cut}.mp4`} poster={`${work.film}-${cut}-poster.webp`} label={t({ en: `${work.name}: the project on film`, pt: `${work.name}: o projeto em vídeo` })} stopped={stopped} />}
          <WorkLoopButton stopped={stopped} toggle={() => setStopped((s) => !s)} name={work.name} />
        </div>
        <div className="case-hero-intro case-film-title">
          <div data-hero>
            <Eyebrow>
              {t(ui.caseStudy)} · {work.year}
            </Eyebrow>
          </div>
          <h1 id="case-title" className="display case-title" data-hero>
            {work.name}.
          </h1>
          <p className="h2 case-result" data-hero>
            {t(work.result)}
          </p>
        </div>
      </div>
    </section>
  )
}

function CaseIntro({ work, data }) {
  const { t } = useLang()
  const F = ui.facts
  return (
    <section className="section case-intro" aria-label="Overview">
      <div className="container case-intro-grid">
        <Reveal>
          {data?.intro ? <p className="h2 case-lede">{t(data.intro)}</p> : <p className="h2 case-lede muted">{t(work.result)}</p>}
        </Reveal>
        <Reveal delay={0.08} className="case-aside">
          <dl className="facts">
            {data && (
              <>
                <div>
                  <dt className="label">{t(F.client)}</dt>
                  <dd>{data.client}</dd>
                </div>
                {data.sector && (
                  <div>
                    <dt className="label">{t(F.sector)}</dt>
                    <dd>{t(data.sector)}</dd>
                  </div>
                )}
                {data.platform && (
                  <div>
                    <dt className="label">{t(F.platform)}</dt>
                    <dd>{data.platform}</dd>
                  </div>
                )}
                {data.country && (
                  <div>
                    <dt className="label">{t({ en: 'Country', pt: 'País' })}</dt>
                    <dd>{data.country}</dd>
                  </div>
                )}
              </>
            )}
            {work.credit && (
              <div>
                <dt className="label">{t({ en: 'Partnership', pt: 'Parceria' })}</dt>
                <dd>
                  {t(work.credit.with)}. {t(work.credit.role)}.
                </dd>
              </div>
            )}
            <div>
              <dt className="label">{t(F.year)}</dt>
              <dd>{work.year}</dd>
            </div>
            <div>
              <dt className="label">{t(F.services)}</dt>
              <dd className="facts-tags">
                {(data?.services || work.tags).map((tg) => (
                  <Tag key={tg}>{tg}</Tag>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* Three lines for people who skim: problem, what we did, result.
   Off (Tiago, Dec 2026): it repeated the text and spread the case thin. Set to true to bring it back. */
const SHOW_SUMMARY = false
const SUMMARY = [
  ['problem', { en: 'The problem', pt: 'O problema' }],
  ['did', { en: 'What we did', pt: 'O que fizemos' }],
  ['result', { en: 'The result', pt: 'O resultado' }],
]
function CaseSummary({ s }) {
  const { t } = useLang()
  return (
    <section className="section-tight case-summary" aria-label={t({ en: 'In short', pt: 'Em resumo' })}>
      <div className="container">
        <ol className="case-summary-list">
          {SUMMARY.map(([k, label], i) => (
            <Reveal as="li" key={k} delay={i * 0.06}>
              <span className="label muted">0{i + 1} · {t(label)}</span>
              <p className="case-summary-text">{t(s[k])}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* A quiet call to action halfway through a case, for the reader who is already convinced. */
function MidCta() {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  return (
    <section className="case-cta" aria-label={t({ en: 'Start a project', pt: 'Começar um projeto' })}>
      <div className="container">
        <Reveal className="case-cta-inner">
          <p className="h2 case-cta-text">
            {t({ en: 'Need something like this?', pt: 'Precisa de algo assim?' })}{' '}
            <span className="muted">{t({ en: 'Tell us what you are building.', pt: 'Diga-nos o que está a construir.' })}</span>
          </p>
          <Button href={href('/#contact')} onClick={(e) => (e.preventDefault(), navigate('/#contact'))}>
            {t({ en: 'Start a project', pt: 'Começar um projeto' })} <ArrowRight />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

const NUMBERS = { en: 'In numbers', pt: 'Em números' }
// Stat cards are off for now (Tiago, 11 Dec 2026). Set to true to bring the numbers back.
const SHOW_NUMBERS = false
const CHAPTERS = { en: 'Chapters', pt: 'Capítulos' }

/* Sticky chapter index (as on V2): a rail with one dot per chapter; the one in view turns Signal,
   the rail fills down to it. Click scrolls there through Lenis. Hidden under 1024px. */
function Toc({ items }) {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(els.indexOf(e.target))),
      { rootMargin: '-35% 0px -60% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])
  const go = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el, { offset: -120 })
    else el?.scrollIntoView({ behavior: 'smooth' })
  }
  const fill = items.length > 1 ? (active / (items.length - 1)) * 100 : 0
  return (
    <nav className="toc" aria-label={t(CHAPTERS)}>
      <p className="label toc-label">{t(CHAPTERS)}</p>
      <ol className="toc-list" style={{ '--fill': `${fill}%` }}>
        {items.map((it, i) => (
          <li key={it.id} className={i === active ? 'is-active' : i < active ? 'is-past' : ''}>
            <a href={`#${it.id}`} onClick={(e) => go(e, it.id)} aria-current={i === active ? 'true' : undefined}>
              <span className="toc-dot" aria-hidden="true" />
              <span className="toc-n">0{i + 1}</span>
              <span>{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/*
  Local cases: each chapter can carry `media`, a list of blocks shown under the text.
  kinds: screen (16:10 capture), pair (two screens), phones (three phone captures),
  frames (two 16:9 frames), posters (4:5 grid), pipeline (the weekly flow diagram).
*/
function Shot({ src, cap, kind = 'screen' }) {
  return (
    <figure className={`shot shot-${kind}`}>
      <img src={src} alt={cap} loading="lazy" />
      <figcaption className="label shot-cap">{cap}</figcaption>
    </figure>
  )
}

function ChapterMedia({ items }) {
  const { t } = useLang()
  if (!items?.length) return null
  const cap = (c) => (typeof c === 'string' ? c : t(c))
  return items.map((m, k) => {
    if (m.kind === 'screen')
      return (
        <Reveal className="gallery" key={k}>
          <Shot src={m.src} cap={cap(m.cap)} />
        </Reveal>
      )
    if (m.kind === 'pipeline') return <Pipeline key={k} steps={m.steps} note={m.note} />
    const cls = { pair: 'gallery-2', frames: 'gallery-2', phones: 'gallery-3', posters: 'gallery-posters' }[m.kind]
    const shot = { pair: 'screen', frames: 'frame', phones: 'phone', posters: 'poster' }[m.kind]
    return (
      <div className={`gallery ${cls}`} key={k}>
        {m.items.map((it, j) => (
          <Reveal key={it.src} delay={(j % 4) * 0.06}>
            <Shot src={it.src} cap={cap(it.cap)} kind={shot} />
          </Reveal>
        ))}
      </div>
    )
  })
}

/* The weekly flow as numbered steps. The step marked `human` is where a person checks. */
export function Pipeline({ steps, note }) {
  const { t } = useLang()
  return (
    <Reveal className="gallery">
      <figure className="pipeline">
        <ol className="pipeline-steps">
          {steps.map((s, i) => (
            <li key={i} className={`pipeline-step ${s.human ? 'is-human' : ''} ${s.ai ? 'is-ai' : ''}`}>
              <span className="label pipeline-n">{String(i + 1).padStart(2, '0')}{s.ai ? ' · ' + t({ en: 'AI', pt: 'IA' }) : s.human ? ' · ' + t({ en: 'Person', pt: 'Pessoa' }) : ''}</span>
              <strong className="pipeline-title">{t(s.title)}</strong>
              <span className="muted pipeline-text">{t(s.text)}</span>
            </li>
          ))}
        </ol>
        {note && <figcaption className="label pipeline-note">{t(note)}</figcaption>}
      </figure>
    </Reveal>
  )
}

function CaseBody({ work, data }) {
  const { t } = useLang()
  const items = [...(SHOW_NUMBERS ? [{ id: 'ch-numbers', label: t(NUMBERS) }] : []), ...data.chapters.map((c, i) => ({ id: `ch-${i + 1}`, label: t(c.eyebrow) }))]
  const base = SHOW_NUMBERS ? 2 : 1
  return (
    <>
      <div className="container case-layout">
        <aside className="case-aside-toc">
          <Toc items={items} />
        </aside>
        <div className="case-main">
          {SHOW_NUMBERS && <section className="section-tight results" id="ch-numbers" aria-label={t(NUMBERS)}>
            <Eyebrow index="01">{t(NUMBERS)}</Eyebrow>
            <ul className="results-grid">
              {data.results.filter((r) => shown(r.value)).map((r, i) => (
                <Reveal as="li" key={i} delay={i * 0.08} className={`result ${r.signal ? 'is-signal' : ''}`}>
                  <span className="display result-value">
                    <Tbc v={r.value} />
                  </span>
                  <span className="muted">{t(r.label)}</span>
                </Reveal>
              ))}
            </ul>
          </section>}

          {data.chapters.map((c, i) => (
            <section className="section-tight chapter" key={i} id={`ch-${i + 1}`}>
              <Eyebrow index={`0${i + base}`}>{t(c.eyebrow)}</Eyebrow>
              <Reveal>
                <h2 className="h1 chapter-title">{t(c.title)}</h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="lead muted chapter-body">{t(c.body)}</p>
              </Reveal>
              <ChapterMedia items={c.media} />
            </section>
          ))}
        </div>
      </div>

      {data.quote && <section className="section quote">
        <div className="container">
          <Reveal>
            {/* Studio line, not a client quote. Swap for a real client quote if one exists. */}
            <p className="display quote-text">
              <span className="muted">{t(data.quote.lead)}</span> {t(data.quote.text)}
            </p>
          </Reveal>
        </div>
      </section>}
    </>
  )
}

/*
  Showcase case (Illiabum first): short text beats, big media. No chapter rail, so the media gets
  the full container. Media kinds: stage (video in a browser frame on a coloured panel), full
  (one wide image), pair, row (four posters), phones (three phones on a panel, the middle one a
  video), pipeline. Videos are muted loops that only play in view; reduced motion shows the poster.
*/
const SAFARI = typeof navigator !== 'undefined' && /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(navigator.userAgent)

function LoopVideo({ src, webm, poster, label, stopped = false }) {
  const ref = useRef(null)
  // Case videos play like GIFs, also with Reduce Motion on (Tiago's call: they are the product, short
  // and silent). If the phone still refuses (iPhone in Low Power Mode), Safari gets the MP4 as an
  // animated image and other browsers get the controls, instead of a still that looks broken.
  const [manual, setManual] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true // iOS only autoplays muted video, and React does not always set the attribute
    v.defaultMuted = true
    if (stopped) return v.pause()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return v.pause()
        const p = v.play()
        if (p) p.then(() => setManual(false)).catch(() => setManual(SAFARI ? 'img' : true))
      },
      { threshold: 0.25 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [stopped])
  // Safari plays an MP4 inside <img> like a GIF (no sound, loops, ignores Low Power Mode), at video
  // quality and size. Used only when it refused to autoplay the <video>.
  if (manual === 'img') return <img src={src} alt={label} className="loop-img" />
  // MP4 (H.264) first: every browser plays it, Safari included; the WebM is the fallback.
  return (
    <video ref={ref} poster={poster} muted loop playsInline autoPlay={false} controls={manual} preload="metadata" aria-label={label}>
      <source src={src} type="video/mp4" />
      {webm && <source src={webm} type="video/webm" />}
    </video>
  )
}

function Media({ it, cls = '' }) {
  const { t } = useLang()
  const cap = typeof it.cap === 'string' ? it.cap : it.cap ? t(it.cap) : ''
  return (
    <figure className={`sc-media ${cls}`} style={it.ratio ? { aspectRatio: it.ratio } : undefined}>
      {it.video ? <LoopVideo src={it.video} poster={it.poster} label={cap} /> : <img src={it.src} alt={cap} loading="lazy" decoding="async" />}
      {cap && <figcaption className="sr-only">{cap}</figcaption>}
    </figure>
  )
}

function ShowcaseMedia({ m, stage }) {
  const { t } = useLang()
  if (m.kind === 'pipeline') return <Pipeline steps={m.steps} note={m.note} />
  if (m.kind === 'stage')
    return (
      <Reveal className={`sc-stage tone-${m.tone} ${m.blur ? 'has-blur' : ''}`} style={m.tone === 'club' ? { '--stage': stage, ...(m.blur && { '--stage-img': `url(${m.blur})` }) } : undefined}>
        <div className="sc-browser">
          <div className="sc-browser-bar" aria-hidden="true"><i /><i /><i /><span className="label">{m.cap}</span></div>
          <LoopVideo src={m.video} poster={m.poster} label={m.cap} />
        </div>
      </Reveal>
    )
  if (m.kind === 'full')
    return (
      <Reveal>
        <Media it={m} />
      </Reveal>
    )
  if (m.kind === 'phones')
    return (
      <Reveal className={`sc-stage sc-phones tone-${m.tone} ${m.blur ? 'has-blur' : ''}`} style={m.blur ? { '--stage-img': `url(${m.blur})` } : undefined}>
        {m.items.map((it, j) => (
          <Media key={j} it={it} cls={`sc-phone ${j === 1 ? 'is-center' : ''}`} />
        ))}
      </Reveal>
    )
  return (
    <div className={`sc-grid sc-${m.kind}`}>
      {m.items.map((it, j) => (
        <Reveal key={j} delay={(j % 4) * 0.06}>
          <Media it={it} />
        </Reveal>
      ))}
    </div>
  )
}

function Showcase({ data }) {
  const { t } = useLang()
  return (
    <>
      {data.beats.map((b, i) => (
        <Fragment key={i}>
        {i === Math.ceil(data.beats.length / 2) && <MidCta />}
        <section className="sc-beat" aria-labelledby={`beat-${i}`}>
          <div className="container">
            <div className="sc-text">
              <Eyebrow index={`0${i + 1}`}>{t(b.eyebrow)}</Eyebrow>
              <div>
                <Reveal>
                  <h2 id={`beat-${i}`} className="h1 sc-title">{t(b.title)}</h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="lead muted sc-body">{t(b.body)}</p>
                </Reveal>
              </div>
            </div>
            <div className="sc-media-list">
              {b.media.map((m, k) => (
                <ShowcaseMedia key={k} m={m} stage={data.stage} />
              ))}
            </div>
          </div>
        </section>
        </Fragment>
      ))}
      {data.quote && (
        <section className="section quote">
          <div className="container">
            <Reveal>
              <p className="display quote-text">
                <span className="muted">{t(data.quote.lead)}</span> {t(data.quote.text)}
              </p>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}

/* Case body from Sanity: numbers, then Challenge / Approach / Outcome, then the gallery blocks
   (image + note, half images pair up, colour palettes), then the client quote. */

// "The platform. Shopify was…" → lead phrase in foreground, rest muted (emphasis by tone only).
export function Para({ text }) {
  const m = text.match(/^([^.?!]{2,48}[.?!])\s+(.*)$/s)
  return m ? (
    <p className="lead chapter-p">
      <span className="chapter-lead">{m[1]}</span> <span className="muted">{m[2]}</span>
    </p>
  ) : (
    <p className="lead muted chapter-p">{text}</p>
  )
}

function Block({ b }) {
  const { t } = useLang()
  const note = (b.heading || b.caption) && (
    <figcaption className="block-note">
      {b.heading && <span className="block-heading">{t(b.heading)}</span>} {b.caption && <span className="muted">{t(b.caption)}</span>}
    </figcaption>
  )
  if (b.kind === 'palette')
    return (
      <figure className="block block-full block-palette">
        <div className="swatches">
          {b.swatches.map((s) => (
            <div key={s.hex} className="swatch">
              <span className="swatch-chip" style={{ background: s.hex }} />
              <span className="label">{s.name}</span>
              <span className="label swatch-hex">{s.hex}</span>
            </div>
          ))}
        </div>
        {note}
      </figure>
    )
  return (
    <figure className={`block block-${b.width} block-${b.aspect}`}>
      <div className="block-media">
        {b.video ? <LoopVideo src={b.video} webm={b.webm} poster={b.poster} label={b.heading ? t(b.heading) : ''} /> : b.src ? <img src={b.src} srcSet={b.srcSet} sizes={b.width === 'half' ? '(max-width: 860px) 100vw, 40vw' : '(max-width: 860px) 100vw, 80vw'} alt={b.heading ? t(b.heading) : ''} loading="lazy" decoding="async" /> : <DotPlate seed={b.key?.length || 5} label={t(ui.imageSoon)} />}
      </div>
      {note}
    </figure>
  )
}

/* "The platform. Shopify was…" → ['The platform.', 'Shopify was…']; null when there is no short lead. */
const leadOf = (text) => {
  const m = text.match(/^([^.?!]{2,60}[.?!])\s+(.*)$/s)
  return m ? [m[1], m[2]] : null
}

const STOP = new Set(['the', 'that', 'this', 'with', 'without', 'from', 'into', 'your', 'their', 'each', 'every', 'what', 'when', 'where', 'more', 'than', 'many', 'small', 'large', 'real', 'time', 'heart', 'glance', 'decides', 'world', 'noise', 'point', 'starting'])
const words = (s) => new Set(((typeof s === 'string' ? s : '') .toLowerCase().match(/[a-z0-9]+/g) || []).map((w) => (w.length > 4 ? w.replace(/s$/, '') : w)).filter((w) => (w.length > 3 || w === 'ai') && !STOP.has(w)))

/* The paragraph a gallery heading is about: shared words, three points in a lead ("The proof."), one in the
   body of an Approach paragraph (body words elsewhere are too loose to place an image on). */
function matchPara(heading, chapters) {
  const want = words(heading)
  if (!want.size) return null
  let best = null
  chapters.forEach((c, ci) =>
    (c.paras.en || []).forEach((p, pi) => {
      const lead = leadOf(p)
      const lw = words(lead?.[0]), bw = words(lead ? lead[1] : p)
      let score = 0
      want.forEach((w) => (score += lw.has(w) ? 3 : bw.has(w) && c.key === 'approach' ? 1 : 0))
      if (score > (best?.score || 0)) best = { ci, pi, score }
    })
  )
  return best
}

function CmsBody({ data }) {
  const { t } = useLang()
  // A new beat starts at each chapter and at each paragraph with a short lead ("The platform.");
  // paragraphs without one join the beat before them.
  // Images placed after a given paragraph (`after: { ch, p }`) also start a new beat right after it,
  // so the text breaks around them.
  const chIndex = (key) => data.chapters.findIndex((c) => c.key === key)
  const breaks = new Set(data.blocks.filter((b) => b.after).map((b) => `${chIndex(b.after.ch)}:${b.after.p + 1}`))
  // A new beat starts at each chapter, at each paragraph with a short lead ("The platform.") and after a
  // placed image; other paragraphs join the beat before them.
  const beats = []
  data.chapters.forEach((c, ci) =>
    t(c.paras).forEach((p, pi) => {
      const lead = leadOf(p)
      if (pi === 0 || lead || breaks.has(`${ci}:${pi}`)) beats.push({ ch: c, ci, first: pi === 0, title: lead?.[0] || null, paras: [lead ? lead[1] : p], from: pi })
      else beats[beats.length - 1].paras.push(p)
    })
  )
  const beatOf = (ci, pi) => beats.findLastIndex((b) => b.ci === ci && b.from <= pi)
  const media = data.blocks.filter((b) => b.kind === 'palette' || b.src || b.video)
  const loose = media.filter((b) => !b.after)
  // Placed images go after their paragraph. The rest go to the paragraph their heading talks about (matched on
  // the English text, so it holds in every language); images with no match are spread evenly from the second beat on.
  const at = {}
  media.forEach((b) => {
    const hit = b.after ? { ci: chIndex(b.after.ch), pi: b.after.p } : matchPara(b.heading?.en || b.heading, data.chapters)
    const k = hit && hit.ci >= 0 ? beatOf(hit.ci, hit.pi) : Math.min(beats.length - 1, Math.floor(((loose.indexOf(b) + 1) * beats.length) / (loose.length + 1)))
    ;(at[k] = at[k] || []).push(b)
  })
  const ctaBefore = beats.findIndex((b) => b.first && b.ci === Math.min(data.chapters.length - 1, Math.ceil(data.chapters.length / 2)))
  return (
    <>
      {beats.map((b, i) => {
        return (
          <Fragment key={i}>
            {i === ctaBefore && i > 0 && <MidCta />}
            <section className={`sc-beat ${b.first ? '' : 'is-cont'}`} id={b.first ? `ch-${b.ch.key}` : undefined} aria-labelledby={`beat-${i}`}>
              <div className="container">
                <div className="sc-text">
                  {b.first ? <Eyebrow index={`0${b.ci + 1}`}>{t(b.ch.eyebrow)}</Eyebrow> : <span aria-hidden="true" />}
                  <div>
                    {b.title && (
                      <Reveal>
                        <h2 id={`beat-${i}`} className="h1 sc-title">{b.title}</h2>
                      </Reveal>
                    )}
                    {b.paras.map((p, k) => (
                      <Reveal key={k} delay={0.08}>
                        <p id={!b.title && k === 0 ? `beat-${i}` : undefined} className={`lead sc-body ${b.title || k > 0 ? 'muted' : 'sc-open'}`}>{p}</p>
                      </Reveal>
                    ))}
                  </div>
                </div>
                {at[i] && (
                  <div className="sc-media-list blocks">
                    {at[i].map((m, k) => (
                      <Reveal key={m.key || k} className={`block-wrap block-wrap-${m.kind === 'palette' ? 'full' : m.width}`}>
                        <Block b={m} />
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </Fragment>
        )
      })}

      {data.quote && (
        <section className="section quote">
          <div className="container">
            <Reveal as="figure" className="quote-fig">
              <blockquote className="display quote-text">“{t(data.quote.text)}”</blockquote>
              <figcaption className="label">
                {data.quote.author}
                {data.quote.role ? `, ${t(data.quote.role)}` : ''}
              </figcaption>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}

function CaseSoon() {
  const { navigate } = useRouter()
  const { t } = useLang()
  return (
    <section className="section-tight">
      <div className="container case-soon">
        <p className="lead muted">{t(ui.caseSoon)}</p>
        <Button variant="outline" href="/" onClick={(e) => (e.preventDefault(), navigate('/'))}>
          {t(ui.cta.back)} <ArrowRight />
        </Button>
      </div>
    </section>
  )
}

function NotFound() {
  const { navigate } = useRouter()
  return (
    <div className="section container" style={{ paddingTop: 200 }}>
      <h1 className="display">Not found.</h1>
      <Button href="/" onClick={(e) => (e.preventDefault(), navigate('/'))}>
        Go home
      </Button>
    </div>
  )
}
