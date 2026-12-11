import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/* Dark-first. Light uses the design system's :root (Paper) theme. Toggles the .dark class on <html>. */

const ThemeCtx = createContext(null)
const KEY = 'rocha-theme'

export function ThemeProvider({ children }) {
  // The inline script in index.html sets the class from storage before paint; read it back here.
  const [theme, setTheme] = useState(() => (typeof document !== 'undefined' && !document.documentElement.classList.contains('dark') ? 'light' : 'dark'))
  // Prerendered HTML is always dark; anything that renders differently by theme waits for mount.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('dark', theme === 'dark')
    html.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0B0A08' : '#F7F6F3')
    localStorage.setItem(KEY, theme)
    window.dispatchEvent(new Event('rocha:theme'))
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return <ThemeCtx.Provider value={{ theme: mounted ? theme : 'dark', toggle }}>{children}</ThemeCtx.Provider>
}

export const useTheme = () => useContext(ThemeCtx)

/** Canvas/SVG palette for the motif, per theme. Signal deepens to #1895C4 on Paper (design system rule). */
export function motifPalette(forceDark = false) {
  const dark = forceDark || typeof document === 'undefined' || document.documentElement.classList.contains('dark')
  return dark
    ? { dark: true, bg: '#0B0A08', signal: '#36D2FF', g1: '#3A3733', g2: '#6E6A63', g3: '#BEB8AD', plate: '#151412', fg: '#F7F6F3' }
    : { dark: false, bg: '#F7F6F3', signal: '#1895C4', g1: '#DDD8CE', g2: '#A9A49B', g3: '#66625B', plate: '#EFEADF', fg: '#0B0A08' }
}
