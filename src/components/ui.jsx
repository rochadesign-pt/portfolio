import { motion, useReducedMotion } from 'framer-motion'
import logoSvg from './rocha-logo.js'
import { useLang } from '../lib/i18n'

export const EASE = [0.32, 0.72, 0, 1]
export const EASE_OUT = [0.25, 1, 0.5, 1]

/** ROCHA® wordmark with DESIGN STUDIO, in currentColor (Paper on Ink). */
export function Logo({ className = '', label = 'Rocha Design Studio' }) {
  return <span className={`logo ${className}`} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: logoSvg }} />
}

/** Square mono label. Eyebrows and tags only. */
export function Eyebrow({ children, index, className = '', as: Tag = 'p' }) {
  return (
    <Tag className={`eyebrow ${className}`}>
      {index && <span className="eyebrow-index">[{index}]</span>}
      {children}
    </Tag>
  )
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>
}

/** Button: sans, sentence case, 8px radius. variant: primary | outline | signal | ghost */
export function Button({ variant = 'primary', size, href, onClick, children, className = '', type = 'button', ...rest }) {
  const cls = `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : ''} ${className}`
  if (href)
    return (
      <a className={cls} href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  return (
    <button type={type} className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

export function ArrowRight({ size = 16 }) {
  // Lucide arrow-right, 1.5 stroke
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
export function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}

/**
 * Value that the studio has not confirmed (see tbc() in data/site.js).
 * Renders the value with a dashed outline + "TBC" in dev builds so nobody mistakes it for final.
 */
/* Unconfirmed values (tbc) show with a TBC mark in local dev only. Any build (Vercel previews,
   production) leaves them out, and the element that holds them is hidden too (see shown()). */
export const SHOW_TBC = (process.env.NODE_ENV !== 'production')
export const isTbc = (v) => !!(v && typeof v === 'object' && v.tbc)
export const shown = (v) => v != null && (SHOW_TBC || !isTbc(v))
export const allShown = (parts) => (Array.isArray(parts) ? parts : [parts]).every((p) => SHOW_TBC || !isTbc(p))

export function Tbc({ v, className = '' }) {
  const { t } = useLang()
  if (!shown(v)) return null
  if (typeof v !== 'object' || !v.tbc) return <>{t(v)}</>
  return (
    <span className={`tbc ${className}`} title={`Placeholder: ${v.note || 'to be confirmed'}`} data-tbc>
      {t(v.value)}
      <sup className="tbc-mark" aria-hidden="true">TBC</sup>
    </span>
  )
}
export const raw = (v) => (v && typeof v === 'object' && v.tbc ? v.value : v)

/** Scroll reveal: 24px up + fade, once. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: reduce ? 0.1 : 0.7, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Two-tone headline: lead-in in muted, statement in foreground. */
export function TwoTone({ lead, children, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={className}>
      {lead && <span className="muted">{lead} </span>}
      {children}
    </Tag>
  )
}

/** Keeps hyphenated words (e.g. "Diga-nos") on one line. */
export function NoBreak({ children }) {
  if (typeof children !== 'string') return children
  return children.split(/(\S*-\S*)/).map((part, i) =>
    part.includes('-') ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    )
  )
}
