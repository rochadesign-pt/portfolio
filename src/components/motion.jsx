import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE } from './ui'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Section headline: the words rise out of a mask, one after the other, once. The second part is muted, on its own line. */
export function RiseTitle({ id, lead, sub, className = '' }) {
  const reduce = useReducedMotion()
  let n = 0
  const words = (text) =>
    text.split(' ').map((w, i, all) => (
      <Fragment key={`${w}-${i}`}>
        <span className="word-mask">
          <motion.span
            className="word"
            custom={n++}
            variants={{
              off: reduce ? { opacity: 0 } : { y: '130%' },
              on: (k) => ({ y: 0, opacity: 1, transition: { duration: reduce ? 0.1 : 0.9, ease: EASE, delay: reduce ? 0 : k * 0.06 } }),
            }}
          >
            {w}
          </motion.span>
        </span>
        {i < all.length - 1 && ' '}
      </Fragment>
    ))
  return (
    <motion.h2 id={id} className={className} initial="off" whileInView="on" viewport={{ once: true, margin: '-12% 0px' }}>
      {words(lead)}{' '}
      <span className="muted">{words(sub)}</span>
    </motion.h2>
  )
}

/** Paragraph that lights up word by word as it scrolls through the screen. */
export function LitText({ children, className = '' }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (calm()) return
      gsap.fromTo(ref.current.children, { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 },
      })
    },
    { scope: ref, dependencies: [children], revertOnUpdate: true }
  )
  return (
    <p className={className} ref={ref}>
      {children.split(' ').map((w, i) => <span key={i}>{w} </span>)}
    </p>
  )
}

/**
 * Something that follows the mouse over `children` (a "View case" label, a project image).
 * `pick(target)` returns what to show for the element under the mouse, or null. Mouse only.
 */
export function Follow({ children, pick, render, className = '' }) {
  const reduce = useReducedMotion()
  const [item, setItem] = useState(null)
  const last = useRef(null)
  if (item) last.current = item
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 320, damping: 34, mass: 0.6 }
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)
  const mouse = useRef(null)
  const at = (px, py) => {
    const next = pick(document.elementFromPoint(px, py))
    setItem((v) => (v === next ? v : next))
  }
  // The page also moves under a still mouse.
  useEffect(() => {
    const on = () => mouse.current && at(...mouse.current)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  })
  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const first = !mouse.current
        mouse.current = [e.clientX, e.clientY]
        x.set(e.clientX)
        y.set(e.clientY)
        if (first || reduce) (sx.jump(e.clientX), sy.jump(e.clientY))
        at(e.clientX, e.clientY)
      }}
      onPointerLeave={() => ((mouse.current = null), setItem(null))}
    >
      {children}
      <motion.div className="follow" style={{ x: sx, y: sy }} aria-hidden="true">
        <motion.div
          className={className}
          initial={false}
          animate={{ opacity: item ? 1 : 0, scale: item || reduce ? 1 : 0.7 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          {last.current && render(last.current)}
        </motion.div>
      </motion.div>
    </div>
  )
}

/** Row that runs on its own, faster while the page scrolls. Stops under the mouse; stands still with Reduce Motion. */
export function Marquee({ children }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (calm()) return
      const box = ref.current
      const run = gsap.to(box.firstChild, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 })
      const speed = gsap.quickTo(run, 'timeScale', { duration: 0.5 })
      let held = false
      const st = ScrollTrigger.create({
        trigger: box, start: 'top bottom', end: 'bottom top',
        onUpdate: (s) => held || speed(1 + Math.min(Math.abs(s.getVelocity()) / 500, 5)),
        onToggle: (s) => (s.isActive ? run.play() : run.pause()),
      })
      const settle = () => held || speed(1)
      ScrollTrigger.addEventListener('scrollEnd', settle)
      const hold = () => ((held = true), speed(0))
      const free = () => ((held = false), speed(1))
      box.addEventListener('pointerenter', hold)
      box.addEventListener('pointerleave', free)
      return () => {
        st.kill()
        ScrollTrigger.removeEventListener('scrollEnd', settle)
        box.removeEventListener('pointerenter', hold)
        box.removeEventListener('pointerleave', free)
      }
    },
    { scope: ref }
  )
  return (
    <div className="marquee" ref={ref}>
      <div className="marquee-track">
        <div className="marquee-set">{children}</div>
        <div className="marquee-set" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}

/** Scroll-driven movement of the home: runs inside `ref`, only on larger screens and without Reduce Motion. */
export function useScrollScenes(ref) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(ref)
        // Work: pictures drift inside their frames; the full-width one opens up as it arrives.
        q('.mosaic .work-par, .region-par').filter((el) => !el.closest('.mosaic-0 .work-wrap, .mosaic-1 .work-wrap')).forEach((el) =>
          gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } })
        )
        gsap.fromTo(q('.mosaic-2 .work-frame'), { scale: 0.8 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: q('.mosaic-2')[0], start: 'top bottom', end: 'top 25%', scrub: 0.5 } })
      })
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
      return () => mm.revert()
    },
    { scope: ref }
  )
}
