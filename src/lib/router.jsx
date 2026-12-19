import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import DotPlate from '../components/DotPlate'
import { scrollToY, getLenis } from './smooth-scroll'
import { useLang } from './i18n'

gsap.registerPlugin(useGSAP)

/*
  Tiny history router + the card → case hero zoom.

  The zoom rebuilds the one on the V2 site (portfolio-rouge-three-85.vercel.app):
  1. Click a work card: read the card frame's rect, mount a fixed overlay with the same
     image exactly on top of it (radius 12), and switch the route. The current page plays
     its exit (fade, 22px up, scale .992, 0.4 s) under the overlay and keeps its scroll;
     the case page mounts only after that (AnimatePresence mode="wait"), without its own
     enter animation, and scrolls to the top.
  2. GSAP grows the overlay to the full viewport (top/left 0, 100vw × 100svh, radius 0)
     in 0.85 s, power3.inOut. The case page hero is full-viewport too, so it lines up.
  3. On landing, fire "rds:zoomlanded" (the case hero text staggers in), wait for the
     image to decode + 2 frames, then remove the overlay. The real hero is now visible.
  Reduced motion: no overlay, plain route change.
*/

import { splitPath, localize } from './router-path'
export { splitPath, localize }

const RouterCtx = createContext(null)
export const useRouter = () => useContext(RouterCtx)

export const ZOOM_DURATION = 0.85
export const ZOOM_EASE = 'power3.inOut'
export const ZOOM_LANDED = 'rds:zoomlanded'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Read by the case page on mount: did we arrive through the zoom just now?
// (A timestamp, not a consume-once flag, so StrictMode's double render reads the same answer.)
let zoomAt = -Infinity
export function consumeZoomEntry() {
  return performance.now() - zoomAt < 1000
}

// Where the next page should land once it mounts (pages swap after the old one has exited).
let pendingScroll = null // { y } | { hash }

/** Call from each page on mount: scroll to top, a restored position, or a #section. */
export function usePageEntry() {
  useEffect(() => {
    const p = pendingScroll
    pendingScroll = null
    if (p?.hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(p.hash)
        if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 72)
      })
    } else scrollToY(p?.y ?? 0)
  }, [])
}

export function RouterProvider({ children, initialPath }) {
  const { lang, setLang } = useLang()
  const [path, setPath] = useState(() => initialPath ?? splitPath(window.location.pathname).path)
  const [zoom, setZoom] = useState(null) // { image, rect }
  const homeScroll = useRef(0)
  const pathRef = useRef(path)
  pathRef.current = path
  const langRef = useRef(lang)
  langRef.current = lang

  // Keep the URL prefix in step with the language (switcher, saved preference).
  useEffect(() => {
    // The query (UTM tags of a campaign link) stays on the URL.
    const want = localize(pathRef.current, lang) + window.location.search + window.location.hash
    if (window.location.pathname + window.location.search + window.location.hash !== want) history.replaceState({}, '', want)
  }, [lang])

  const href = useCallback((to) => localize(to, lang), [lang])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  const go = useCallback((to, scroll) => {
    if (pathRef.current === '/') homeScroll.current = window.scrollY
    pendingScroll = scroll ?? (to === '/' ? { y: homeScroll.current } : { y: 0 })
    history.pushState({}, '', localize(to, langRef.current))
    setPath(to)
  }, [])

  /** Navigate. Pass sourceEl (the card's image frame) to zoom it into the case hero. */
  const navigate = useCallback(
    (to, { sourceEl, image } = {}) => {
      if (to === pathRef.current) return
      if (sourceEl && !reduceMotion()) {
        zoomAt = performance.now()
        getLenis()?.stop()
        setZoom({ image, rect: sourceEl.getBoundingClientRect() })
      }
      go(to)
    },
    [go]
  )

  useEffect(() => {
    const onPop = () => {
      const { path: to, lang: urlLang } = splitPath(window.location.pathname)
      if (urlLang !== langRef.current) setLang(urlLang)
      pendingScroll = to === '/' ? { y: homeScroll.current } : { y: 0 }
      setPath(to)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [setLang])

  // Same-page anchors (#work, #contact) through Lenis; from another page, land there after the swap.
  const goTo = useCallback(
    (hash) => {
      if (pathRef.current !== '/') return go('/', { hash })
      if (hash === '#top') return getLenis() ? getLenis().scrollTo(0, { duration: 1.1 }) : window.scrollTo({ top: 0, behavior: 'smooth' })
      const el = document.querySelector(hash)
      if (!el) return
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.1 })
      else el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' })
    },
    [go]
  )

  return (
    <RouterCtx.Provider value={{ path, navigate, goTo, href }}>
      {children}
      {zoom && <ZoomOverlay zoom={zoom} onDone={() => setZoom(null)} />}
    </RouterCtx.Provider>
  )
}

function ZoomOverlay({ zoom, onDone }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      const el = ref.current
      const { rect } = zoom
      let landed = false
      const land = () => {
        if (landed) return
        landed = true
        window.dispatchEvent(new Event(ZOOM_LANDED))
      }
      // 100svh in px (mobile browser bars), same probe as V2.
      const probe = document.createElement('div')
      probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none'
      document.body.appendChild(probe)
      const vh = probe.offsetHeight || window.innerHeight
      probe.remove()

      const remove = () => {
        let removed = false
        const finish = () => {
          if (removed) return
          removed = true
          getLenis()?.start()
          onDone()
        }
        // Two frames so the real hero has painted; timeout in case rAF is throttled (background tab).
        const done = () => {
          requestAnimationFrame(() => requestAnimationFrame(finish))
          setTimeout(finish, 400)
        }
        if (!zoom.image) return done()
        const img = new Image()
        img.src = zoom.image
        ;(img.decode ? img.decode() : Promise.reject()).then(done, done)
      }

      gsap.set(el, { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: 12, opacity: 1 })
      gsap.to(el, {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: vh,
        borderRadius: 0,
        duration: ZOOM_DURATION,
        ease: ZOOM_EASE,
        onComplete: () => {
          land()
          remove()
        },
      })
    },
    { dependencies: [zoom], scope: ref }
  )

  return (
    <div
      ref={ref}
      className="zoom-overlay"
      aria-hidden="true"
      style={{ top: zoom.rect.top, left: zoom.rect.left, width: zoom.rect.width, height: zoom.rect.height }}
    >
      <HeroMedia image={zoom.image} />
    </div>
  )
}

/** Shared by the overlay and the case hero so the hand-off is pixel-identical. */
export function HeroMedia({ image, alt = '', children }) {
  return (
    <div className="hero-media">
      {image ? <img src={image} alt={alt} decoding="async" /> : <DotPlate seed={7} label={alt || 'Image to come'} />}
      <div className="hero-media-shade" />
      {children}
    </div>
  )
}
