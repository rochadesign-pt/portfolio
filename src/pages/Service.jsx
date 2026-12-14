import Contact from '../components/Contact'
import AreaIcon from '../components/AreaIcon'
import { Button, Eyebrow, Tag, Reveal, ArrowRight, ArrowUpRight } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useRouter } from '../lib/router'
import { useCms } from '../lib/cms'
import { isConcept } from '../lib/disciplines'
import { servicePages } from '../data/servicePages'
import { method, cases as localCases } from '../data/site'
import { Pipeline, Para } from './Case'

/*
  /services/<slug>: one landing page per service, written for search (Portuguese first).
  Same grammar as the home sections (eyebrow column on the left, content on the right).
  The method's four phases each carry one real excerpt from a published case: the text is
  pulled from the case itself (Sanity or local data), never rewritten here.
*/

const T = {
  eyebrow: { en: 'Services', pt: 'Serviços' },
  covers: { en: 'What it covers', pt: 'O que inclui' },
  how: { en: 'How we work', pt: 'Como trabalhamos' },
  howTitle: { en: 'Signal to system.', pt: 'Do sinal ao sistema.' },
  howSub: { en: 'With real work at every phase.', pt: 'Com trabalho real em cada fase.' },
  others: { en: 'Other services', pt: 'Outros serviços' },
  cta: { en: 'Start a project', pt: 'Começar um projeto' },
  viewCase: { en: 'View case', pt: 'Ver caso' },
  allWork: { en: 'All work', pt: 'Todo o trabalho' },
  concept: { en: 'Concept', pt: 'Conceito' },
}

/** Resolve an excerpt reference to { work, text, img, pipeline } or null if the source is gone. */
function useExcerpt(ref) {
  const { t } = useLang()
  const { works, cases } = useCms()
  const work = works.find((w) => w.slug === ref.slug)
  if (!work) return null
  let text = null
  let pipeline = null
  if (ref.cms) {
    const ch = cases[ref.slug]?.chapters.find((c) => c.key === ref.cms)
    text = ch ? t(ch.paras)?.[ref.n] : null
  } else if (ref.local) {
    const lc = localCases[ref.slug]
    if (ref.local === 'intro') text = t(lc?.intro)
    else {
      const b = lc?.beats?.[ref.n] || lc?.chapters?.[ref.n]
      if (b) text = `${t(b.title)} ${t(b.body)}`
      if (ref.pipeline) pipeline = b?.media?.find((m) => m.kind === 'pipeline') || null
    }
  }
  if (!text) return null
  return { work, text, img: ref.img || work.thumb || work.image, pipeline }
}

function Phase({ step, i, ex }) {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  const e = useExcerpt(ex || {})
  const path = e && `/work/${e.work.slug}`
  return (
    <li className="svc-phase">
      <div className="svc-phase-head">
        <span className="label muted">{step.n}</span>
        <h3 className="h1 svc-phase-name">{t(step.name)}</h3>
        <p className="muted">{t(step.line)}</p>
      </div>
      {e && (
        <Reveal className="svc-phase-ex">
          {e.pipeline ? (
            <Pipeline steps={e.pipeline.steps} note={e.pipeline.note} />
          ) : (
            <a className="svc-phase-media" href={href(path)} onClick={(ev) => (ev.preventDefault(), navigate(path))} tabIndex={-1} aria-hidden="true">
              <img src={e.img} alt="" loading="lazy" decoding="async" />
            </a>
          )}
          <p className="label svc-phase-meta">
            <span>{e.work.name}</span>
            <span className="muted">{[isConcept(e.work) && t(T.concept), e.work.year].filter(Boolean).join(' · ')}</span>
          </p>
          <Para text={e.text} />
          <a className="link label svc-phase-link" href={href(path)} onClick={(ev) => (ev.preventDefault(), navigate(path))}>
            {t(T.viewCase)}: {e.work.name} <ArrowUpRight size={14} />
          </a>
        </Reveal>
      )}
    </li>
  )
}

export default function Service({ data }) {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  const others = servicePages.filter((s) => s.slug !== data.slug)
  const go = (path) => (e) => (e.preventDefault(), navigate(path))

  return (
    <>
      <section className="section svc-page" aria-labelledby="svc-title">
        <div className="container">
          <div className="section-head">
            <Eyebrow>
              <span className="svc-eyebrow">
                {t(T.eyebrow)} <AreaIcon kind={data.icon} />
              </span>
            </Eyebrow>
            <h1 id="svc-title" className="display section-title">
              {t(data.title)}
              <br />
              <span className="muted">{t(data.sub)}</span>
            </h1>
          </div>
          <div className="section-head split svc-page-split">
            <p className="label muted svc-covers-label">{t(T.covers)}</p>
            <div className="svc-page-body">
              <Reveal>
                <p className="lead svc-page-intro">{t(data.intro)}</p>
              </Reveal>
              <Reveal delay={0.08} className="svc-page-caps">
                {data.caps.map((c) => (
                  <Tag key={c.en}>{t(c)}</Tag>
                ))}
              </Reveal>
              <Button href={href('/#contact')} onClick={go('/#contact')}>
                {t(T.cta)} <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section svc-how" aria-labelledby="svc-how">
        <div className="container">
          <div className="section-head split">
            <Eyebrow index="01">{t(T.how)}</Eyebrow>
            <Reveal>
              <h2 id="svc-how" className="display section-title">
                {t(T.howTitle)} <span className="muted">{t(T.howSub)}</span>
              </h2>
            </Reveal>
          </div>
          <ol className="svc-phases">
            {method.steps.map((s, i) => (
              <Phase key={s.n} step={s} i={i} ex={data.excerpts?.find((x) => x.phase === i)} />
            ))}
          </ol>
          <a className="link label svc-all" href={href('/work')} onClick={go('/work')}>
            {t(T.allWork)} <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      <section className="section-tight svc-others" aria-labelledby="svc-others">
        <div className="container">
          <div className="section-head split">
            <Eyebrow index="02">
              <span id="svc-others">{t(T.others)}</span>
            </Eyebrow>
            <ul className="svc-others-list">
              {others.map((s) => (
                <li key={s.slug}>
                  <a href={href(`/services/${s.slug}`)} onClick={go(`/services/${s.slug}`)}>
                    <AreaIcon kind={s.icon} size={18} />
                    <span className="svc-others-name">{t(s.title).replace(/\.$/, '')}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
