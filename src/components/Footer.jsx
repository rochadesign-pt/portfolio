import { raw, Tbc, shown, ArrowRight, Reveal } from './ui'
import logoSvg from './rocha-logo.js'
import Clock from './Clock'
import { LangSelect, ThemeToggle } from './Nav'
import { useLang } from '../lib/i18n'
import { useRouter } from '../lib/router'
import { studio, ui, tagline } from '../data/site'

// Just the hexagon from the wordmark (same drawing, framed by the viewBox).
const symbolSvg = logoSvg.replace('viewBox="0 0 92 28" overflow="visible"', 'viewBox="84.2 0.3 7.9 8.5" overflow="hidden"')

/* Closing block, on Lavva's structure: symbol in the margin, the line and the way in on top,
   three columns of facts under it, the legal line last. */
export default function Footer() {
  const { t } = useLang()
  const { navigate, href, goTo } = useRouter()
  const go = (to) => ({
    href: href(to),
    onClick: (e) => {
      e.preventDefault()
      navigate(to)
    },
  })
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <a className="footer-symbol" aria-label="Rocha Design Studio" {...go('/')} dangerouslySetInnerHTML={{ __html: symbolSvg }} />

        <Reveal className="footer-line">
          <p className="footer-tagline">{t(tagline)}</p>
        </Reveal>
        <div className="footer-col footer-start">
          <p className="footer-k">{t(ui.footer.newProjects)}</p>
          <a
            className="footer-go"
            href="/#contact"
            onClick={(e) => {
              e.preventDefault()
              goTo('#contact')
            }}
          >
            {t(ui.cta.start)}
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="footer-col footer-where">
          <p className="footer-k">{t(ui.footer.studio)}</p>
          <p>{studio.place}, Portugal</p>
          <Clock className="muted" withPlace={false} />
        </div>
        {shown(studio.email) && (
          <div className="footer-col footer-write">
            <p className="footer-k">{t(ui.footer.contact)}</p>
            <p>{t(ui.footer.write)}</p>
            <a className="footer-mail" href={`mailto:${raw(studio.email)}`}>
              <Tbc v={studio.email} />
              <ArrowRight size={18} />
            </a>
          </div>
        )}
        <div className="footer-col footer-follow">
          <p className="footer-k">{t(ui.footer.follow)}</p>
          {studio.social.map((s) => (
            <a key={s.label} className="footer-social" href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>

        <p className="footer-copy">© 2027 Rocha Design Studio</p>
        <div className="footer-legal">
          <a {...go('/privacy')}>{t(ui.footer.privacy)}</a>
          <a {...go('/archive')}>{t(ui.footer.archive)}</a>
        </div>
        <div className="footer-prefs">
          <ThemeToggle />
          <LangSelect up />
        </div>
      </div>
    </footer>
  )
}
