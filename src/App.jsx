'use client'

import { useEffect } from 'react'
import { boot } from './lib/boot'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RouterProvider, useRouter, consumeZoomEntry, usePageEntry } from './lib/router'
import { SmoothScroll } from './lib/smooth-scroll'
import { LangProvider, LangFade, useLang } from './lib/i18n'
import { ThemeProvider } from './lib/theme'
import Header, { MenuProvider, MenuPanel, PageShell } from './components/Nav'
import Footer from './components/Footer'
import Home from './views/Home'
import Case from './views/Case'
import WorkIndex from './views/WorkIndex'
import Service from './views/Service'
import { servicePage } from './data/servicePages'
import { Privacy, Archive, NotFound } from './views/Plain'
import { resolvePage, pageMeta } from './lib/seo'
import { CmsProvider, useCms } from './lib/cms'
import { ui } from './data/site'
import { captureAttribution } from './lib/attribution'

// Note where this visit came from before the router changes the URL (see lib/attribution.js).
captureAttribution()

// Page transition, as on V2: enter 0.7 s [.16,1,.3,1] from 34px down; exit 0.4 s [.4,0,.2,1] 22px up.
// A page reached through the card zoom skips its enter (the overlay is the entrance).
const ENTER = [0.16, 1, 0.3, 1]
const EXIT = [0.4, 0, 0.2, 1]

// The first page (prerendered HTML being hydrated) shows as is; later navigations animate in.

function Page({ children }) {
  const reduce = useReducedMotion()
  const instant = !boot.hydrated || consumeZoomEntry()
  useEffect(() => {
    boot.hydrated = true
  }, [])
  usePageEntry()
  return (
    <motion.main
      className="page"
      initial={instant ? false : { opacity: 0, y: reduce ? 0 : 34, scale: reduce ? 1 : 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: reduce ? 0 : -22, scale: reduce ? 1 : 0.992, transition: { duration: reduce ? 0.15 : 0.4, ease: EXIT } }}
      transition={{ duration: reduce ? 0.2 : 0.7, ease: ENTER }}
      style={{ transformOrigin: 'center top' }}
    >
      {children}
      <Footer />
    </motion.main>
  )
}

function Routes() {
  const { path } = useRouter()
  const { t, lang } = useLang()
  const { works, status } = useCms()
  const { page, slug, work } = resolvePage(path, works, status)

  // Title, description, canonical and hreflang per page and language (same as the prerendered head).
  useEffect(() => {
    const m = pageMeta({ page, path, work, lang, origin: window.location.origin })
    const apply = () => {
      document.title = m.title
      const set = (sel, attr, val, make) => {
        let el = document.head.querySelector(sel)
        if (!el) ((el = make()), document.head.appendChild(el))
        el.setAttribute(attr, val)
      }
      const meta = (key, val, prop) =>
        set(`meta[${prop ? 'property' : 'name'}="${key}"]`, 'content', val, () => {
          const el = document.createElement('meta')
          el.setAttribute(prop ? 'property' : 'name', key)
          return el
        })
      const link = (rel, hreflang, val) =>
        set(`link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ''}`, 'href', val, () => {
          const l = document.createElement('link')
          l.rel = rel
          if (hreflang) l.hreflang = hreflang
          return l
        })
      meta('description', m.description)
      meta('og:title', m.title, true)
      meta('og:description', m.description, true)
      meta('og:url', m.url, true)
      meta('og:locale', m.ogLocale, true)
      meta('robots', m.robots)
      link('canonical', null, m.url)
      m.alternates.forEach(([h, u]) => link('alternate', h, u))
    }
    apply()
    // Next.js writes the server <title> while hydrating, after this effect: apply again once that is done
    // (matters when a saved language moves the first page from / to /pt).
    const id = setTimeout(apply, 0)
    return () => clearTimeout(id)
  }, [page, path, work, lang])

  return (
    <>
      <a className="skip" href="#content">
        {t(ui.nav.skip)}
      </a>
      <Header />
      <MenuPanel />
      <PageShell>
        <LangFade>
          <AnimatePresence mode="wait" initial={false}>
            <Page key={path}>
              {page === 'home' ? (
                <Home />
              ) : page === 'case' ? (
                <Case slug={slug} />
              ) : page === 'work' ? (
                <WorkIndex />
              ) : page === 'service' ? (
                <Service data={servicePage(slug)} />
              ) : page === 'privacy' ? (
                <Privacy />
              ) : page === 'archive' ? (
                <Archive />
              ) : page === 'loading' ? (
                <div style={{ minHeight: '100svh' }} />
              ) : (
                <NotFound />
              )}
            </Page>
          </AnimatePresence>
        </LangFade>
      </PageShell>
    </>
  )
}

export default function App({ ssr } = {}) {
  return (
    <ThemeProvider>
      <LangProvider initialLang={ssr?.lang}>
        <SmoothScroll>
          <RouterProvider initialPath={ssr?.path}>
            <CmsProvider initial={ssr?.cms}>
              <MenuProvider>
                <Routes />
              </MenuProvider>
            </CmsProvider>
          </RouterProvider>
        </SmoothScroll>
      </LangProvider>
    </ThemeProvider>
  )
}
