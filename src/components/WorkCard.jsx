import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useRouter } from '../lib/router'
import { ArrowUpRight, EASE } from './ui'
import DotPlate from './DotPlate'
import { useWorkLoop, WorkLoopVideo, WorkLoopButton } from './WorkLoop'
import { useLang } from '../lib/i18n'
import { ui, loops, squareLoops } from '../data/site'
import { disciplinesOf, isConcept } from '../lib/disciplines'

/**
 * Work thumbnail. On hover, "View case" appears in the top-left corner of the image. Below the
 * image: disciplines and year on one quiet line, then the name and a short line. Clicking zooms the image
 * frame into the case page hero (fixed overlay + GSAP, see lib/router.jsx).
 */
export default function WorkCard({ work, size = 'md', headingLevel = 3 }) {
  const { navigate, href: localHref } = useRouter()
  const frame = useRef(null)
  const reduce = useReducedMotion()
  const { t } = useLang()
  const path = `/work/${work.slug}`
  const href = localHref(path)
  const H = `h${headingLevel}`
  const loop = useWorkLoop(work.image ? loops[work.slug] : null, squareLoops.includes(work.slug))

  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    // A case that opens with a film has no full-screen cover to zoom into
    navigate(path, work.film ? {} : { sourceEl: frame.current, image: work.image })
  }

  const card = (
    <motion.a href={href} onClick={open} className={`work-card work-card-${size}`} initial="rest" whileHover="hover" animate="rest">
      <div className="work-frame" ref={frame} data-work-img={work.slug}>
        {work.image ? (
          <div className="work-par" ref={loop.box}>
            <motion.img
              src={work.thumb || work.image}
              srcSet={work.srcSet}
              sizes={size === 'lg' ? '100vw' : '(max-width: 860px) 100vw, 50vw'}
              alt={`${work.name} project`}
              loading="lazy"
              decoding="async"
              variants={{ rest: { scale: 1 }, hover: { scale: reduce ? 1 : 1.04 } }}
              transition={{ duration: 0.8, ease: EASE }}
            />
            {loop.src && <WorkLoopVideo src={loop.src} play={loop.play} />}
          </div>
        ) : (
          <DotPlate seed={7} label={`${work.name}: ${t(ui.imageSoon)}`} />
        )}

        <motion.div
          className="work-ov"
          aria-hidden="true"
          variants={{ rest: { opacity: 0, y: reduce ? 0 : 8 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <span className="work-label">
            {t(ui.cta.viewCase)} <ArrowUpRight />
          </span>
        </motion.div>
      </div>
      <div className="work-meta">
        <p className="work-facts label">
          <span>{disciplinesOf(work).map((d) => t(d.label)).join(' · ')}</span>
          <span>{[isConcept(work) && t({ en: 'Concept', pt: 'Conceito' }), work.year].filter(Boolean).join(' · ')}</span>
        </p>
        <H className="work-line">
          <span className="work-name">{work.name}.</span> <span className="muted">{t(work.teaser || work.result)}</span>
        </H>
        {work.credit && <p className="work-credit">{t(work.credit.with)}</p>}
      </div>
    </motion.a>
  )
  // The pause button sits beside the link, not inside it: a button can't live in a link.
  if (!loops[work.slug]) return card
  return (
    <div className="work-wrap">
      {card}
      {loop.src && <WorkLoopButton stopped={loop.stopped} toggle={loop.toggle} name={work.name} />}
    </div>
  )
}
