import { useEffect, useRef } from 'react'
import { motifPalette } from '../lib/theme'

/*
  A word drawn in dots that comes apart and settles back, on a slow loop (404 page).
  The word is rendered in Rocha RDS Mix to an offscreen canvas and sampled on a grid; each dot
  drifts out along its own noise path and returns. The pointer pushes dots away.
  Reduced motion: drawn once, settled.
*/
export default function DotDissolve({ text = '404', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, DPR = 1, dots = [], raf = 0, C = motifPalette(), visible = true
    const mouse = { x: -9999, y: -9999 }
    let s = 9
    const rnd = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646)

    function build() {
      const r = cv.getBoundingClientRect()
      W = Math.round(r.width); H = Math.round(r.height)
      DPR = Math.min(2, window.devicePixelRatio || 1)
      cv.width = W * DPR; cv.height = H * DPR
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      const off = document.createElement('canvas')
      off.width = W; off.height = H
      const o = off.getContext('2d')
      o.fillStyle = '#fff'
      o.textAlign = 'center'; o.textBaseline = 'middle'
      o.font = `300 ${Math.min(H * 0.9, W * 0.42)}px "Rocha RDS Mix", sans-serif`
      o.fillText(text, W / 2, H / 2)
      const data = o.getImageData(0, 0, W, H).data
      const cell = Math.max(4, Math.round(W / 170))
      dots = []
      s = 9
      for (let y = cell / 2; y < H; y += cell)
        for (let x = cell / 2; x < W; x += cell) {
          const a = data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] / 255
          if (a < 0.35) continue
          dots.push({ tx: x, ty: y, x, y, r: cell * (0.2 + a * 0.22), ph: rnd() * 6.283, sp: 0.6 + rnd() * 0.8, dx: (rnd() - 0.5) * 2, dy: (rnd() - 0.5) * 2, hot: rnd() < 0.04 })
        }
    }

    const t0 = performance.now()
    function frame(now) {
      const el = (now - t0) / 1000
      // 10 s loop: holds the word for ~5 s, drifts apart, comes back together.
      const ph = ((el + 0.0) % 10) / 10
      const bump = ph < 0.5 ? 0 : Math.sin(((ph - 0.5) / 0.5) * Math.PI)
      const k = reduce ? 0 : bump * bump * (3 - 2 * bump)
      ctx.clearRect(0, 0, W, H)
      for (const d of dots) {
        const spread = k * 90 * d.sp
        let x = d.tx + (d.dx + Math.sin(el * 0.7 + d.ph) * 0.6) * spread
        let y = d.ty + (d.dy + Math.cos(el * 0.6 + d.ph) * 0.6) * spread
        const mx = x - mouse.x, my = y - mouse.y, m2 = mx * mx + my * my, R = 90
        if (m2 < R * R) {
          const m = Math.sqrt(m2) || 1, f = (1 - m / R) * 18
          x += (mx / m) * f; y += (my / m) * f
        }
        ctx.globalAlpha = 1 - k * 0.55
        ctx.fillStyle = d.hot ? C.signal : C.g3
        ctx.beginPath(); ctx.arc(x, y, d.r * (1 - k * 0.35), 0, 6.283); ctx.fill()
      }
      ctx.globalAlpha = 1
      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame) }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else cancelAnimationFrame(raf) })
    io.observe(cv)
    const ro = new ResizeObserver(() => { build(); if (reduce) frame(performance.now()) })
    ro.observe(cv)
    const onMove = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    window.addEventListener('pointermove', onMove, { passive: true })
    const onTheme = () => (C = motifPalette())
    window.addEventListener('rocha:theme', onTheme)
    document.fonts?.load('300 200px "Rocha RDS Mix"').then(() => { build(); frame(performance.now()) })
    build(); frame(performance.now())
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('rocha:theme', onTheme)
    }
  }, [text])

  return <canvas ref={ref} className={`dot-dissolve ${className}`} aria-hidden="true" />
}
