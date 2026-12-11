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

  // Light mode, home page: the hero is always dark, so the whole page starts dark and fades to light
  // as you scroll past the hero (and back). Only the <html> class changes; the chosen theme stays light.
  useEffect(() => {
    if (theme !== 'light') return
    const html = document.documentElement
    let fadeT = 0
    const check = () => {
      const hero = document.querySelector('.hero')
      // Switches once the hero has gone under the header, so its black never sits next to a light page.
      const dark = !!hero && hero.getBoundingClientRect().bottom > 72
      if (dark === html.classList.contains('dark')) return
      // Smooth on any device: swap the theme at once under a full-screen veil in the old background colour,
      // then fade only the veil out (opacity on one layer, on the GPU). Transitioning colours on every
      // element at once stuttered (Tiago).
      const veil = document.createElement('div')
      veil.className = 'theme-veil'
      veil.style.background = dark ? '#F7F6F3' : '#0B0A08'
      document.body.appendChild(veil)
      requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.add('is-out')))
      clearTimeout(fadeT)
      fadeT = setTimeout(() => document.querySelectorAll('.theme-veil').forEach((v) => v.remove()), 900)
      html.classList.toggle('dark', dark)
      html.style.colorScheme = dark ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B0A08' : '#F7F6F3')
      window.dispatchEvent(new Event('rocha:theme'))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    const id = setInterval(check, 500) // route changes (no scroll event)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      clearInterval(id); clearTimeout(fadeT)
      document.querySelectorAll('.theme-veil').forEach((v) => v.remove())
    }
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
