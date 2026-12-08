import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useRouter } from '../lib/router'
import { ArrowUpRight, EASE, Tbc, shown } from './ui'
import DotPlate from './DotPlate'
import AreaIcon, { areaKind, AREA_COLORS } from './AreaIcon'
import { useLang } from '../lib/i18n'
import { ui } from '../data/site'

/**
 * Work thumbnail. On hover, "View case" appears in the top-left corner of the image (screens sit
 * right and low in the covers), with the project's areas as
 * small tickets under it (dot glyph + name). Below the image only the name and a short line. Clicking zooms the image frame into
 * the case page hero (fixed overlay + GSAP, see lib/router.jsx).
 */
export default function WorkCard({ work, size = 'md', headingLevel = 3, quote }) {
  const { navigate, href: localHref } = useRouter()
  const frame = useRef(null)
  const reduce = useReducedMotion()
  const { t } = useLang()
  const path = `/work/${work.slug}`
  const href = localHref(path)
  const H = `h${headingLevel}`
  const tags = work.tags.filter((tg) => tg !== 'Concept')

  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    navigate(path, { sourceEl: frame.current, image: work.image })
  }

  return (
    <motion.a href={href} onClick={open} className={`work-card work-card-${size}`} initial="rest" whileHover="hover" animate="rest">
      <div className="work-frame" ref={frame} data-work-img={work.slug}>
        {work.image ? (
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
          {tags.length > 0 && (
            <span className="work-tickets">
              {tags.slice(0, 3).map((tg) => (
                <span key={tg} className="ticket" style={areaKind(tg) ? { '--area': AREA_COLORS[areaKind(tg)] } : undefined}>
                  {areaKind(tg) && (
                    <span className="ticket-ic">
                      <AreaIcon kind={areaKind(tg)} />
                    </span>
                  )}
                  <span className="ticket-tx">{tg}</span>
                </span>
              ))}
            </span>
          )}
        </motion.div>
      </div>
      <div className="work-meta">
        <H className="work-line">
          <span className="work-name">{work.name}.</span> <span className="muted">{t(work.teaser || work.result)}</span>
        </H>
        {/* Sector · what we did · country, as on the case page (CMS fields, local fallback). */}
        {(work.sector || work.country) && (
          <p className="work-facts">
            {work.sector && <span>{t(work.sector)}</span>}
            <span>{(work.category || tags.join(' & ')).replace(/^Concept\s*·\s*/i, '')}</span>
            {shown(work.country) && <span><Tbc v={work.country} /></span>}
          </p>
        )}
        {/* The client's words, under their own project (home only). */}
        {quote && shown(quote.quote) && (
          <figure className="work-quote">
            <blockquote><Tbc v={quote.quote} /></blockquote>
            <figcaption className="label"><Tbc v={quote.name} /> · {t(quote.role)}</figcaption>
          </figure>
        )}
      </div>
    </motion.a>
  )
}
