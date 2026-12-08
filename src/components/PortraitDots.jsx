import { useEffect, useRef } from 'react'
import { motifPalette } from '../lib/theme'
import PORTRAIT from './portrait.json'

/*
  The hero portrait again, small and still (Studio block): the same halftone, cropped on the
  head and sampled every second cell. Rim light in Signal, the rest in the motif grey.
  Canvas, so it stays out of the prerendered HTML; redraws on resize and theme change.
*/
const CROP = { c0: 30, c1: 160, r0: 30, r1: 170, step: 2 }

export default function PortraitDots({ className = '', label = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const { cols, q } = PORTRAIT
    const { c0, c1, r0, r1, step } = CROP
    const nc = Math.ceil((c1 - c0) / step), nr = Math.ceil((r1 - r0) / step)
    const draw = () => {
      const C = motifPalette()
      const W = cv.getBoundingClientRect().width
      const cell = W / nc, H = cell * nr
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
      cv.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      for (let j = 0; j < nr; j++)
        for (let i = 0; i < nc; i++) {
          const k = +q[(r0 + j * step) * cols + (c0 + i * step)]
          if (k < 2) continue
          ctx.fillStyle = k >= 7 ? C.signal : C.g3
          ctx.globalAlpha = k >= 7 ? 1 : 0.55 + k * 0.05
          ctx.beginPath()
          ctx.arc(i * cell + cell / 2, j * cell + cell / 2, Math.max(0.5, (k / 9) * cell * 0.48), 0, 6.283)
          ctx.fill()
        }
      ctx.globalAlpha = 1
    }
    const ro = new ResizeObserver(draw)
    ro.observe(cv)
    window.addEventListener('rocha:theme', draw)
    return () => { ro.disconnect(); window.removeEventListener('rocha:theme', draw) }
  }, [])
  return <canvas ref={ref} className={`portrait-dots ${className}`} role="img" aria-label={label} />
}
