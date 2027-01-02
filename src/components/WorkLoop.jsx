import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useLang } from '../lib/i18n'
import { ui } from '../data/site'
import { EASE } from './ui'

/*
  Short silent loop over a project's cover. It starts and ends on the cover itself, so it fades in over the
  picture without a jump. Downloaded only when the card is close to the screen, played only while it is in
  view, and never for visitors who asked for less motion (they keep the cover).
  `loop` is the path without extension: `<loop>.mp4` is 4:3, `<loop>-largo.mp4` is for wide frames and
  `<loop>-alto.mp4`, when there is one (`square`), for nearly square frames.
*/
export function useWorkLoop(loop, square = false) {
  const box = useRef(null)
  const reduce = useReducedMotion()
  const near = useInView(box, { margin: '400px 0px', once: true })
  const inView = useInView(box, { amount: 0.25 })
  const [src, setSrc] = useState(null) // known in the browser only: one file is downloaded, not two
  const [stopped, setStopped] = useState(false)
  const on = Boolean(loop) && !reduce

  useEffect(() => {
    if (!on || !near || !box.current) return
    const { offsetWidth: w, offsetHeight: h } = box.current
    const ratio = w / h
    setSrc(`${loop}${ratio > 1.5 ? '-largo' : square && ratio < 1.2 ? '-alto' : ''}.mp4`)
  }, [on, near, loop, square])

  return { box, src: on ? src : null, play: inView && !stopped, stopped, toggle: () => setStopped((s) => !s) }
}

export function WorkLoopVideo({ src, play }) {
  const video = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (play) v.play().catch(() => {})
    else v.pause()
  }, [play, src])
  return (
    <motion.video
      ref={video}
      className="work-loop"
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setReady(true)}
      style={{ opacity: ready ? 1 : 0 }}
      variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
      transition={{ duration: 0.8, ease: EASE }}
    />
  )
}

export function WorkLoopButton({ stopped, toggle, name }) {
  const { t } = useLang()
  return (
    <button type="button" className="reel-btn work-loop-btn" onClick={toggle} aria-label={`${t(stopped ? ui.cta.play : ui.cta.pause)}: ${name}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {stopped ? <path d="M7 4v16l13-8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
      </svg>
    </button>
  )
}
