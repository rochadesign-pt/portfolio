import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/*
  EN / PT. Content values in data/site.js are either plain strings (same in both)
  or { en, pt }. t(v) picks the current language. Switching fades the page out and
  back in (0.19 s, as on V2) so the text swap is never seen mid-way.
*/

const LangCtx = createContext(null)
const KEY = 'rocha-lang'

export function LangProvider({ children, initialLang }) {
  // First render follows the URL only (/pt… = Portuguese), so it matches the prerendered HTML.
  const [lang, setLangState] = useState(() => {
    if (initialLang) return initialLang
    const p = typeof location !== 'undefined' ? location.pathname : '/'
    return p === '/pt' || p.startsWith('/pt/') ? 'pt' : 'en'
  })
  const [switching, setSwitching] = useState(false)

  // Then a saved choice of Portuguese moves an unprefixed URL over to /pt (the router rewrites the URL).
  useEffect(() => {
    const p = location.pathname
    if (!(p === '/pt' || p.startsWith('/pt/')) && localStorage.getItem(KEY) === 'pt') setLangState('pt')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en'
  }, [lang])

  const setLang = useCallback(
    (next) => {
      if (next === lang) return
      setSwitching(true)
      setTimeout(() => {
        setLangState(next)
        localStorage.setItem(KEY, next)
        requestAnimationFrame(() => setSwitching(false))
      }, 190)
    },
    [lang]
  )

  const t = useCallback((v) => (v && typeof v === 'object' && 'en' in v ? v[lang] : v), [lang])

  return <LangCtx.Provider value={{ lang, setLang, t, switching }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)

/** Fades its children while the language switches. */
export function LangFade({ children }) {
  const { switching } = useLang()
  return <div style={{ opacity: switching ? 0 : 1, transition: 'opacity 0.19s ease-in-out' }}>{children}</div>
}
