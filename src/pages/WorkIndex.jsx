import WorkCard from '../components/WorkCard'
import { Eyebrow, Reveal } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'

/*
  /work: every project in the same staggered card grid as the home page.
  One crawlable page linking every case.
*/

const T = {
  eyebrow: { en: 'Work', pt: 'Trabalho' },
  title: { en: 'Everything we have built.', pt: 'Tudo o que construímos.' },
  sub: { en: 'Brand, product, web and automation.', pt: 'Marca, produto, web e automação.' },
}

export default function WorkIndex() {
  const { t } = useLang()
  const { works } = useCms()
  return (
    <section className="section work work-index" aria-labelledby="wi-title">
      <div className="container">
        <div className="section-head">
          <Eyebrow>{t(T.eyebrow)}</Eyebrow>
          <h1 id="wi-title" className="display section-title">
            {t(T.title)}
            <br />
            <span className="muted">{t(T.sub)}</span>
          </h1>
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
