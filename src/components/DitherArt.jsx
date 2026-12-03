import { useEffect, useRef } from 'react'
import { motifPalette } from '../lib/theme'

/*
  "What we do" dot field: a full grid of dots, the same on every card, on the area glyph's own
  lattice and centred on it, fading out softly towards the edge. Every cell has a dot; the cells
  that form the glyph are left to the SVG glyph on top, so the icon reads as lit dots inside the
  grid. The grid never changes colour: on hover only the glyph lights up (CSS on .disc-glyph).
  Drawn on a canvas so the dots stay out of the prerendered HTML.
*/

const clamp01 = (v) => Math.max(0, Math.min(1, v))

export default function DitherArt({ glyph = 28, cells = [], className = '' }) {
  const ref = useRef(null)
  const key = cells.join('|')

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const pitch = glyph / 5
    const r = pitch * (1.25 / 3.2) // same dot as the glyph
    let C = motifPalette()

    const draw = () => {
      const W = cv.getBoundingClientRect().width
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      cv.width = cv.height = Math.round(W * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, W)
      let n = Math.floor(W / pitch)
      if (n % 2 === 0) n -= 1 // odd, so the centre cell sits on the glyph's centre dot
      const c = (n - 1) / 2
      ctx.fillStyle = C.g2
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
          const gi = i - c + 2, gj = j - c + 2
          if (cells[gj]?.[gi] === '#') continue // glyph dot, drawn by the SVG
          const d = Math.hypot(i - c, j - c) / (c + 0.5) // 0 centre → 1 edge
          const a = 0.34 * Math.pow(clamp01(1 - d), 1.3)
          if (a < 0.015) continue
          ctx.globalAlpha = a
          ctx.beginPath()
          ctx.arc(W / 2 + (i - c) * pitch, W / 2 + (j - c) * pitch, r, 0, 6.283)
          ctx.fill()
        }
      ctx.globalAlpha = 1
    }

    const ro = new ResizeObserver(draw)
    ro.observe(cv)
    const onTheme = () => { C = motifPalette(); draw() }
    window.addEventListener('rocha:theme', onTheme)
    draw()
    return () => { ro.disconnect(); window.removeEventListener('rocha:theme', onTheme) }
  }, [glyph, key])

  return <canvas ref={ref} className={`dither-art ${className}`} aria-hidden="true" />
}
