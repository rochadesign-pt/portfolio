import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useRouter } from '../lib/router'
import { useLang } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { getLenis } from '../lib/smooth-scroll'
import { Logo, Button, Tbc, raw, EASE } from './ui'
import { AnimatePresence, motion } from 'framer-motion'
import Clock from './Clock'
import { studio, ui } from '../data/site'

/*
  Desktop: links in the header. Mobile (≤860px): the V2 push menu, where the whole page (".page-shell") slides left as a rounded card with a shadow,
  revealing the menu panel fixed on the right (36% desktop, 72% mobile). A round close button
  sits on the page edge; clicking the page also closes. Esc closes, focus returns, Lenis pauses.
*/

const MenuCtx = createContext(null)
export const useMenu = () => useContext(MenuCtx)

export function MenuProvider({ children }) {
  const [open, setOpen] = useState(false)
  const { path } = useRouter()
  const lastFocus = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((o) => !o), [])

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    getLenis()?.stop()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      getLenis()?.start()
      window.removeEventListener('keydown', onKey)
      lastFocus.current?.focus?.()
    }
  }, [open])

  return <MenuCtx.Provider value={{ open, toggle, close }}>{children}</MenuCtx.Provider>
}

/** Wraps the page content; slides left when the menu is open. */
export function PageShell({ children }) {
  const { open, close } = useMenu()
  const { t } = useLang()
  return (
    <div id="content" tabIndex={-1} className={`page-shell ${open ? 'is-open' : ''}`}>
      {open && <button className="page-shell-cover" aria-label={t(ui.nav.closeMenu)} onClick={close} />}
      {children}
    </div>
  )
}

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
]

/** Language dropdown: trigger shows the current code, popover lists the languages. */
export function LangSelect({ up = false }) {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e) => !root.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), root.current?.querySelector('button')?.focus())
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div className={`lang ${up ? 'is-up' : ''}`} ref={root}>
      <button type="button" className="lang-trigger" aria-haspopup="listbox" aria-expanded={open} aria-label={t(ui.nav.language)} onClick={() => setOpen((o) => !o)}>
        {/* Lucide globe */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
        </svg>
        <span>{lang.toUpperCase()}</span>
        <svg className="lang-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang-pop"
            role="listbox"
            aria-label={t(ui.nav.language)}
            initial={{ opacity: 0, y: up ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: up ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            {LANGS.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === l.code}
                  onClick={() => {
                    setOpen(false)
                    setLang(l.code)
                  }}
                >
                  <span>{l.label}</span>
                  <span className="lang-code">{l.code.toUpperCase()}</span>
                  {lang === l.code && <span className="lang-dot" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { lang } = useLang()
  const label = theme === 'dark' ? (lang === 'pt' ? 'Mudar para tema claro' : 'Switch to light theme') : lang === 'pt' ? 'Mudar para tema escuro' : 'Switch to dark theme'
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? (
        // Lucide sun
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        // Lucide moon
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  )
}

const LINKS = [
  { label: ui.nav.work, hash: '#work' },
  { label: ui.nav.services, hash: '#services' },
  { label: ui.nav.approach, hash: '#approach' },
  { label: ui.nav.studio, hash: '#studio' },
  { label: ui.nav.sprint, hash: '#sprint' },
]

export default function Header() {
  const { navigate, goTo, path } = useRouter()
  const { open, toggle } = useMenu()
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`nav ${scrolled && !open ? 'is-scrolled' : ''} ${open ? 'is-menu' : ''}`}>
      <div className="nav-inner container">
        <div className="nav-brand">
          <a
            href="/"
            className="nav-logo"
            aria-label="Rocha Design Studio"
            onClick={(e) => {
              e.preventDefault()
              if (path === '/') goTo('#top')
              else navigate('/')
            }}
          >
            <Logo />
          </a>
        </div>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.hash}
              href={`/${l.hash}`}
              onClick={(e) => {
                e.preventDefault()
                goTo(l.hash)
              }}
            >
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <Button
            className="nav-cta"
            href="/#contact"
            onClick={(e) => {
              e.preventDefault()
              goTo('#contact')
            }}
          >
            {t(ui.cta.start)}
          </Button>
          <button type="button" className="menu-btn" onClick={toggle} aria-expanded={open} aria-controls="menu-panel" aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}>
            <span className="menu-btn-label">{t(ui.nav.menu)}</span>
            <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export function MenuPanel() {
  const { open, close } = useMenu()
  const { goTo, navigate, path } = useRouter()
  const { t } = useLang()
  const items = [
    { label: ui.nav.home, hash: '#top' },
    { label: ui.nav.work, hash: '#work' },
    { label: ui.nav.services, hash: '#services' },
    { label: ui.nav.approach, hash: '#approach' },
    { label: ui.nav.studio, hash: '#studio' },
    { label: ui.nav.sprint, hash: '#sprint' },
    { label: ui.nav.contact, hash: '#contact' },
  ]
  const go = (e, hash) => {
    e.preventDefault()
    close()
    // Let the page slide back before scrolling.
    setTimeout(() => (hash === '#top' && path !== '/' ? navigate('/') : goTo(hash)), 350)
  }
  const tab = open ? 0 : -1
  return (
    <>
      <button type="button" onClick={close} aria-label={t(ui.nav.closeMenu)} tabIndex={tab} className={`menu-close ${open ? 'is-open' : ''}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <aside id="menu-panel" className={`menu-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="menu-links" aria-label="Main">
          {items.map((it, i) => {
            const active = (it.hash === '#top' && path === '/') || (it.hash === '#work' && path.startsWith('/work/'))
            return (
              <a
                key={it.hash}
                href={`/${it.hash === '#top' ? '' : it.hash}`}
                tabIndex={tab}
                onClick={(e) => go(e, it.hash)}
                className={active ? 'is-active' : ''}
                style={{ transitionDelay: open ? `${0.24 + i * 0.05}s` : '0s' }}
              >
                <span>{t(it.label)}</span>
              </a>
            )
          })}
        </nav>
        <div className="menu-foot" style={{ transitionDelay: open ? '0.5s' : '0s' }}>
          <a className="link" href={`mailto:${raw(studio.email)}`} tabIndex={tab}>
            <Tbc v={studio.email} />
          </a>
          <ul className="menu-social">
            {studio.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" tabIndex={tab}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <Clock className="muted" />
        </div>
      </aside>
    </>
  )
}
