import { useEffect, useRef } from 'react'
import { motifPalette } from '../lib/theme'
import HANDS from './hands.json' // 290×74 halftone (was 190×48; K below keeps the cell-based sizes the same on screen) of the hands in Michelangelo's Creation of Adam (public domain), values 0–9

/*
  SignalField: loose particles converge into a Signal-blue dotted mark (hero: the hands from the Creation of Adam; compact: a dot grid) (2.4 s, ease-out cubic),
  then rest. Settled dots push away from the cursor and spring back. A thin stream of
  grey particles keeps flowing into the grid once it has formed.
  Ported from brand/prototype/hero.src.html ("converge" mode), sized to its container,
  paused while off screen, static resolved state for prefers-reduced-motion.

  layout: 'hero'    grid on the right (desktop) / top (mobile), full height
          'compact' smaller grid on the right, starts when scrolled into view
*/

const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}
const mix = (h1, h2, t) => {
  const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16)
  const ch = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t)
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`
}
const ease = (t) => 1 - Math.pow(1 - t, 3)
const bez = (a, c, b, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b

// Dot density relative to the original 190-column grid.
const K = HANDS.cols / 190

export default function SignalField({ layout = 'hero', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let C = motifPalette()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, DPR = 1
    let parts = [], dust = [], stream = []
    let sparkAt = null
    let t0 = null
    let raf = 0
    let visible = false
    let started = layout === 'hero'
    const mouse = { x: -9999, y: -9999 }
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647), (seed - 1) / 2147483646)

    function targets() {
      const narrow = W < 720
      const out = []
      if (layout === 'compact') {
        const cell = narrow ? 13 : 18
        const cols = narrow ? 8 : 12
        // Sits in the top-right band, above the contact form.
        const rows = narrow ? 5 : 6
        const ox = W - (narrow ? 24 : 72) - (cols - 1) * cell
        const oy = narrow ? 36 : 56
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push({ x: ox + c * cell, y: oy + r * cell, col: c, cols })
        return out
      }
      return handsTargets(narrow)
    }

    /* Hero: the two hands from the Creation of Adam, as a halftone (dot size = tone), turned on
       a diagonal (desktop): Adam's hand comes down from the top edge (between the logo and the nav links),
       God's rises from the bottom, and the fingertips meet beside the headline.
       Dots fly in from the edges towards the fingertips. The Signal colour spreads from the gap
       outwards through the fingers and fades with distance. Mobile: cropped closer. */
    function handsTargets(narrow) {
      const { cols, rows, q, spark } = HANDS
      const gx = narrow ? W * 0.5 : W * 0.66
      const gy = narrow ? H * 0.24 : H * 0.5
      const topX = W * 0.4 // where the top arm (Adam's) crosses the top edge, between logo and nav links
      // Desktop: diagonal, turned 180° (Adam's arm comes down from the top, God's rises from below).
      // Mobile: horizontal, as in the fresco (Adam from the left, God from the right).
      const th = narrow ? 0 : Math.atan2(-gy, topX - gx) + Math.PI
      const reach = Math.hypot(topX - gx, gy)
      const cell = narrow ? Math.max(4 / K, (W * 2.2) / cols) : Math.max(6 / K, (reach * 3.3) / cols)
      const cos = Math.cos(th), sin = Math.sin(th)
      sparkAt = { x: gx, y: gy, cell }
      const span = Math.max(spark[0], cols - spark[0])
      const out = []
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const k = +q[r * cols + c]
          if (k < 2) continue
          const u = (c - spark[0]) * cell, v = (r - spark[1]) * cell
          const x = gx + u * cos - v * sin, y = gy + u * sin + v * cos
          if (x < -cell || x > W + cell || y < -cell || y > H + cell) continue
          const dist = Math.hypot(c - spark[0], (r - spark[1]) * 1.2) // in cells
          if (dist < 2.2 * K) continue // keep the fingertips apart: the gap is the point
          out.push({
            x, y,
            rad: Math.max(0.6, (k / 9) * cell * 0.46),
            glow: Math.max(0, 1 - dist / (22 * K)), // 1 at the gap → 0 about 22 cells out
            dist,
            order: 1 - Math.min(1, Math.abs(c - spark[0]) / span),
          })
        }
      // (No extra dots in the gap: at this density they read as noise. The halo marks the spark.)
      return out
    }

    function newStream(init) {
      const p = parts[Math.floor(rnd() * parts.length)] || { tx: W, ty: H / 2 }
      const sx = 10 + rnd() * W * 0.4
      const sy = 40 + rnd() * (H - 80)
      return {
        sx, sy, tx: p.tx, ty: p.ty,
        cx: (sx + p.tx) / 2 + (rnd() - 0.5) * 200,
        cy: sy + (p.ty - sy) * 0.3 + (rnd() - 0.5) * 240,
        t: init ? rnd() : 0,
        sp: 0.0018 + rnd() * 0.003,
      }
    }

    function build() {
      seed = 7
      parts = []; dust = []; stream = []
      const T = targets()
      const srcW = layout === 'hero' ? W - 40 : W < 720 ? W * 0.9 : W * 0.5
      T.forEach((tg) => {
        const sx = 20 + rnd() * srcW
        const sy = 60 + rnd() * (H - 120)
        parts.push({
          tx: tg.x, ty: tg.y, sx, sy, ph: rnd() * 6.283, rad: tg.rad, glow: tg.glow || 0, dist: tg.dist || 0, core: tg.core,
          cx: (sx + tg.x) / 2 + (rnd() - 0.5) * 160,
          cy: sy + (tg.y - sy) * 0.25 + (rnd() - 0.5) * 300,
          d: tg.order != null ? tg.order * 0.75 + rnd() * 0.18 + (tg.core ? 0.25 : 0) : rnd() * 0.5 + 0.1 * ((tg.col || 0) / (tg.cols || 1)),
          x: sx, y: sy, vx: 0, vy: 0, settled: false,
        })
      })
      const dustN = Math.round((W * H) / (layout === 'compact' ? 9000 : 5000))
      for (let i = 0; i < dustN; i++) dust.push({ x: rnd() * W, y: rnd() * H, r: 0.5 + rnd() * 0.9, v: 0.05 + rnd() * 0.15 })
      const streamN = layout === 'compact' ? 120 : 260
      for (let i = 0; i < streamN; i++) stream.push(newStream(true))
    }

    function size() {
      const r = cv.getBoundingClientRect()
      DPR = Math.min(2, window.devicePixelRatio || 1)
      W = r.width; H = r.height
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR)
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      build()
    }

    function frame(now) {
      if (t0 === null && started) t0 = now
      const el = reduce ? 99 : started ? (now - t0) / 1000 : 0
      const HOLD = layout === 'hero' ? 2.2 : 0.4 // seconds the dots stay loose before they start to align
      const P = Math.max(0, Math.min(2, (el - HOLD) / (layout === 'hero' ? 2.1 : 2.6)))
      ctx.fillStyle = C.bg
      ctx.fillRect(0, 0, W, H)

      ctx.fillStyle = C.g1
      dust.forEach((d) => {
        if (!reduce) { d.x += d.v; if (d.x > W) d.x = 0 }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill()
      })

      if (P > 0.3 && !reduce)
        stream.forEach((s, i) => {
          s.t += s.sp
          if (s.t >= 0.96) { stream[i] = newStream(false); return }
          const e = ease(s.t)
          const x = bez(s.sx, s.cx, s.tx, e), y = bez(s.sy, s.cy, s.ty, e)
          ctx.fillStyle = e < 0.5 ? C.g2 : C.g3
          ctx.globalAlpha = Math.min(1, (1 - s.t) * 3) * 0.9
          ctx.beginPath(); ctx.arc(x, y, 0.6 + 1.8 * e * e, 0, 6.283); ctx.fill()
          ctx.globalAlpha = 1
        })

      parts.forEach((p) => {
        const lt = Math.max(0, Math.min(1, (P - p.d) / 0.45))
        const e = ease(lt)
        let x, y, r
        if (lt < 1) {
          // Loose drift around the start point, carried into the flight so there is no jump.
          const dx0 = reduce ? 0 : Math.sin(el * 0.5 + p.ph) * 14, dy0 = reduce ? 0 : Math.cos(el * 0.42 + p.ph * 1.3) * 10
          const sx = p.sx + dx0, sy = p.sy + dy0
          x = bez(sx, p.cx, p.tx, e); y = bez(sy, p.cy, p.ty, e)
          p.x = x; p.y = y; p.vx = p.vy = 0
          r = p.rad ? 0.6 + (p.rad - 0.6) * e : 0.6 + 2.4 * e
        } else {
          if (!p.settled) { p.x = p.tx; p.y = p.ty; p.vx = p.vy = 0; p.settled = true }
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy, R = 120
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 2.2
            p.vx += (dx / d) * f; p.vy += (dy / d) * f
          }
          p.vx += (p.tx - p.x) * 0.06; p.vy += (p.ty - p.y) * 0.06
          p.vx *= 0.82; p.vy *= 0.82
          p.x += p.vx; p.y += p.vy
          x = p.x; y = p.y
          r = layout === 'compact' ? 2.4 : p.rad
        }
        if (layout === 'hero') {
          // Glow arrives after the hands have met and spreads outward from the gap (~1.6 s to reach the edge).
          const wave = Math.max(0, Math.min(1, (P - 1.25) * 2.2 - p.dist / (22 * K)))
          const breathe = reduce ? 1 : 0.9 + 0.1 * Math.sin(el * 0.9 - (p.dist / K) * 0.25)
          const gl = Math.pow(p.glow, 1.6) * wave * breathe
          ctx.fillStyle = lt < 1 ? (e > 0.7 ? C.g3 : C.g2) : gl > 0.01 ? mix(C.g3, C.signal, Math.min(1, gl * 1.15)) : C.g3
          ctx.globalAlpha = lt < 1 ? 1 : 0.8 + 0.2 * Math.min(1, gl * 2)
        } else ctx.fillStyle = lt < 1 ? (e > 0.7 ? C.g3 : C.g2) : C.signal
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill()
        ctx.globalAlpha = 1
      })

      if (layout === 'hero') {
        // Soft fade on the left so stray particles stay quiet behind the headline.
        const narrow = W < 720
        if (!narrow) {
          const g = ctx.createLinearGradient(0, 0, W * 0.55, 0)
          g.addColorStop(0, hexA(C.bg, 0.5)); g.addColorStop(1, hexA(C.bg, 0))
          ctx.fillStyle = g; ctx.fillRect(0, H * 0.2, W * 0.55, H * 0.8)
        }
        else {
          // Mobile: the lower arm fades out before it reaches the headline.
          const g = ctx.createLinearGradient(0, H * 0.34, 0, H * 0.46)
          g.addColorStop(0, hexA(C.bg, 0)); g.addColorStop(1, hexA(C.bg, 0.94))
          ctx.fillStyle = g; ctx.fillRect(0, H * 0.34, W, H * 0.66)
        }
        // The arm reaching the top edge fades out under the header, so it never runs behind the nav links.
        {
          const hb = narrow ? 96 : 128
          const g = ctx.createLinearGradient(0, 0, 0, hb)
          g.addColorStop(0, hexA(C.bg, 1)); g.addColorStop(0.45, hexA(C.bg, 0.85)); g.addColorStop(1, hexA(C.bg, 0))
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, hb)
        }
        // A wide, very soft halo with an eased falloff, fading in after the colour wave.
        if (sparkAt && P > 1.3) {
          const k = Math.min(1, (P - 1.3) / 0.6) * (reduce ? 1 : 0.92 + 0.08 * Math.sin(el * 0.9))
          const R = sparkAt.cell * 24 * K
          const g = ctx.createRadialGradient(sparkAt.x, sparkAt.y, 0, sparkAt.x, sparkAt.y, R)
          ;[[0, 0.16], [0.15, 0.1], [0.35, 0.045], [0.6, 0.015], [1, 0]].forEach(([o, a]) => g.addColorStop(o, hexA(C.signal, a * k)))
          ctx.fillStyle = g; ctx.fillRect(sparkAt.x - R, sparkAt.y - R, R * 2, R * 2)
        }
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    const loop = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame) }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !started && entry.intersectionRatio > 0.25) started = true
        if (visible) loop()
        else cancelAnimationFrame(raf)
      },
      { threshold: [0, 0.25, 0.5] }
    )
    io.observe(cv)

    const ro = new ResizeObserver(() => { size(); if (reduce || !visible) frame(performance.now()) })
    ro.observe(cv)

    const onMove = (e) => {
      const r = cv.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    const onTheme = () => { C = motifPalette(); if (reduce || !visible) frame(performance.now()) }
    window.addEventListener('rocha:theme', onTheme)

    size()
    frame(performance.now())
    document.fonts?.load('600 40px "Mona Sans"').then(() => { size(); if (reduce || !visible) frame(performance.now()) })

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('rocha:theme', onTheme)
    }
  }, [layout])

  return <canvas ref={ref} className={`signal-field ${className}`} aria-hidden="true" />
}
