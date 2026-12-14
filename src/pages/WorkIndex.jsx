import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import WorkCard from '../components/WorkCard'
import { Eyebrow, EASE } from '../components/ui'
import { useLang } from '../lib/i18n'
import { useCms } from '../lib/cms'
import { DISCIPLINES, disciplinesOf } from '../lib/disciplines'

/*
  /work: every project in the same staggered card grid as the home page, with a discipline
  filter on top. One crawlable page linking every case (the prerender shows "All").
*/

const T = {
  eyebrow: { en: 'Work', pt: 'Trabalho' },
  title: { en: 'Everything we have built.', pt: 'Tudo o que construímos.' },
  sub: { en: 'Brand, product, web and automation.', pt: 'Marca, produto, web e automação.' },
  all: { en: 'All', pt: 'Tudo' },
  filter: { en: 'Filter by discipline', pt: 'Filtrar por disciplina' },
}

export default function WorkIndex() {
  const { t } = useLang()
  const { works } = useCms()
  const reduce = useReducedMotion()
  const [pick, setPick] = useState('all')
  const count = (key) => works.filter((w) => disciplinesOf(w).some((d) => d.key === key)).length
  const shown = pick === 'all' ? works : works.filter((w) => disciplinesOf(w).some((d) => d.key === pick))
  const chips = [{ key: 'all', label: T.all, n: works.length }, ...DISCIPLINES.map((d) => ({ ...d, n: count(d.key) })).filter((d) => d.n > 0)]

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
        <div className="wi-filter label" role="group" aria-label={t(T.filter)}>
          {chips.map((c) => (
            <button key={c.key} type="button" className="wi-chip" aria-pressed={pick === c.key} onClick={() => setPick(c.key)}>
              {t(c.label)} <sup>{c.n}</sup>
            </button>
          ))}
        </div>
        <motion.div className="work-grid" layout={!reduce}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((w) => (
              <motion.div
                key={w.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <WorkCard work={w} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
