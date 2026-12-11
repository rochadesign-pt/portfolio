import { raw, Tbc, shown } from './ui'
import Clock from './Clock'
import { LangSelect, ThemeToggle } from './Nav'
import { useLang } from '../lib/i18n'
import { useRouter } from '../lib/router'
import { studio, ui, hero } from '../data/site'

export default function Footer() {
  const { t } = useLang()
  const { navigate, href } = useRouter()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="display footer-tagline">{t(hero.title)}</p>
          <div className="footer-cols">
            <div>
              <p className="label">{t(ui.footer.studio)}</p>
              <p>{studio.place}, Portugal</p>
              <Clock className="muted" withPlace={false} />
            </div>
            {shown(studio.email) && (
              <div>
                <p className="label">{t(ui.footer.contact)}</p>
                <a className="link" href={`mailto:${raw(studio.email)}`}>
                  <Tbc v={studio.email} />
                </a>
              </div>
            )}
            <div>
              <p className="label">{t(ui.footer.follow)}</p>
              {studio.social.map((s) => (
                <a key={s.label} className="link footer-social" href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="label footer-legal">
            © 2026 Rocha
            <a
              className="link"
              href={href('/privacy')}
              onClick={(e) => {
                e.preventDefault()
                navigate('/privacy')
              }}
            >
              {t(ui.footer.privacy)}
            </a>
            <a
              className="link"
              href={href('/archive')}
              onClick={(e) => {
                e.preventDefault()
                navigate('/archive')
              }}
            >
              {t(ui.footer.archive)}
            </a>
          </span>
          <div className="footer-prefs">
            <ThemeToggle />
            <LangSelect up />
          </div>
        </div>
      </div>
    </footer>
  )
}
