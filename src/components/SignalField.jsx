import { useEffect, useRef } from 'react'
import { motifPalette } from '../lib/theme'
import PORTRAIT from './portrait.json' // TEST: Tiago's face (v3 "Behind it" photo), mirrored, 200×211 halftone, values 0–9
import HANDS from './hands.json' // 290×74 halftone (was 190×48; K below keeps the cell-based sizes the same on screen) of the hands in Michelangelo's Creation of Adam (public domain), values 0–9

/*
  SignalField: loose particles converge into a Signal-blue dotted mark (hero: the hands from the Creation of Adam; compact: a dot grid) (2.4 s, ease-out cubic),
  then rest. Settled dots push away from the cursor and spring back. A thin stream of
  grey particles keeps flowing into the grid once it has formed.
  Ported from brand/prototype/hero.src.html ("converge" mode), sized to its container,
  paused while off screen, static resolved state for prefers-reduced-motion.

  layout: 'hero'    grid on the right (desktop) / top (mobile), full height
          'compact' smaller grid on the right, starts when scrolled into view
          'contact' the hands, nearly horizontal, under the contact headline; fingertips in the column gap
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

export default function SignalField({ layout = 'hero', art = 'hands', intro = 'fly', dark = false, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let C = motifPalette(dark) // dark: always the dark palette (the home hero)
    // TEST: intro 'reveal' = no flying particles; each dot grows in place, from the face outwards.
    const calm = intro === 'reveal'
    // Contact: the reveal is driven by scroll instead of time. The hands build up dot by dot, from the
    // shoulders towards the fingertips, as the section comes up; the fingertips close the gap and light up
    // when it reaches the top of the screen. Scrolling back takes them apart again.
    const scrub = layout === 'contact'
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
      return art === 'portrait' ? portraitTargets(narrow) : handsTargets(narrow)
    }

    /* Hero: the two hands from the Creation of Adam, as a halftone (dot size = tone), turned on
       a diagonal (desktop): Adam's hand comes down from the top edge (between the logo and the nav links),
       God's rises from the bottom, and the fingertips meet beside the headline.
       Dots fly in from the edges towards the fingertips. The Signal colour spreads from the gap
       outwards through the fingers and fades with distance. Mobile: cropped closer. */
    function anchor(narrow) {
      const host = cv.parentElement, c = cv.getBoundingClientRect()
      const box = host.querySelector('.contact-hands')?.getBoundingClientRect()
      const left = host.querySelector('.contact-copy')?.getBoundingClientRect()
      const form = host.querySelector('.contact-form-wrap')?.getBoundingClientRect()
      if (!box) return { x: W * 0.5, y: H * 0.3 }
      const y = box.top + box.height * (narrow ? 0.5 : 0.46) - c.top // desktop: lower in the box, well clear of the headline
      // Desktop: the fingertips sit inside the text column (about 60% across), so God's hand shows before it goes behind the form.
      const x = narrow || !left || !form ? W * 0.5 : left.left + left.width * 0.6 - c.left
      return { x, y }
    }

    function handsTargets(narrow) {
      const { cols, rows, q, spark } = HANDS
      // Contact: horizontal, as in the fresco, across the top band of the section ("get in touch").
      const band = layout === 'contact'
      const flat = narrow || band
      const cell0 = band ? (W * (narrow ? 1.8 : 0.92)) / cols : 0 // close crop: the arms run off both edges
      // Contact: the fingertips meet in the gap between the text column and the form, at the height of
      // the empty .contact-hands box under the headline (mobile: centred in that box).
      const at = band ? anchor(narrow) : null
      const gx = band ? at.x : narrow ? W * 0.5 : W * 0.66
      const gy = band ? at.y : narrow ? H * 0.24 : H * 0.5
      const topX = W * 0.4 // where the top arm (Adam's) crosses the top edge, between logo and nav links
      // Desktop: diagonal, turned 180° (Adam's arm comes down from the top, God's rises from below).
      // Mobile: horizontal, as in the fresco (Adam from the left, God from the right).
      // Contact: tilted down to the right, so the line of the arms leads the eye to the form.
      const th = band ? (narrow ? 0.08 : 0.06) : flat ? 0 : Math.atan2(-gy, topX - gx) + Math.PI
      const reach = Math.hypot(topX - gx, gy)
      const cell = band ? cell0 : narrow ? Math.max(4 / K, (W * 2.2) / cols) : Math.max(6 / K, (reach * 3.3) / cols)
      const cos = Math.cos(th), sin = Math.sin(th)
      sparkAt = { x: gx, y: gy, cell }
      const span = Math.max(spark[0], cols - spark[0])
      const out = []
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const k = +q[r * cols + c]
          if (k < 2) continue
          // Contact: only the two arms. Leave out the figures behind God's arm and the knee under Adam's.
          if (band && ((c > 243 && r < 16) || (c > 238 && r > 49) || (c > 70 && c < 94 && r > 56))) continue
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
            side: c < spark[0] ? -1 : 1,
            order: 1 - Math.min(1, Math.abs(c - spark[0]) / span),
          })
        }
      // (No extra dots in the gap: at this density they read as noise. The halo marks the spark.)
      return out
    }

    /* TEST: the portrait as a halftone (dot size = light), cropped close on the face, mirrored so
       Tiago faces the headline. The rim light on the face and glasses (the screen's light) is drawn
       in Signal, and the dots converge from the face outwards. Right side (desktop) / top (mobile). */
    function portraitTargets(narrow) {
      const { cols, rows, q } = PORTRAIT
      const fc = 70, fr = 107 // face (glasses), in cells
      // Mobile: the whole head, smaller, in the top band above the eyebrow, so the silhouette reads
      // as a face (it was cropped so close it became a black shape). Desktop: the full portrait on the right.
      const cell = narrow ? Math.min(W / 200, (H * 0.4) / 165) : Math.max(H / rows, (W * 0.62) / cols)
      const ox = narrow ? W * 0.68 - 110 * cell : Math.max(W - cols * cell, W * 0.6 - fc * cell)
      const oy = narrow ? 64 - 12 * cell : H - rows * cell
      sparkAt = { x: ox + fc * cell, y: oy + fr * cell, cell: cell * 0.8 }
      const out = []
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const k0 = +q[r * cols + c]
          // Dark page: dot size = light (the lit wall, the rim light on the face; the face itself stays dark).
          // Light page: the dots are ink, so the same mapping printed a negative with a grey block behind
          // (Tiago, light mode). There the head is drawn as a silhouette (its dark tones 0–1), the wall is
          // left empty, and the rim light (5+) stays as Signal dots.
          let k
          if (C.dark) { if (k0 < 2) continue; k = k0 }
          else if (k0 <= 1) k = k0 === 0 ? 6 : 5
          else if (k0 >= 5) k = k0
          else continue
          const x = ox + c * cell, y = oy + r * cell
          if (x < -cell || x > W + cell || y < -cell || y > H + cell) continue
          const dist = Math.hypot(c - fc, r - fr)
          // Soft left edge: dots thin out and shrink over the first 60 columns, so the photo has no hard border.
          const edge = Math.min(1, c / 60)
          const h = Math.sin(c * 127.1 + r * 311.7) * 43758.5453
          if (h - Math.floor(h) > edge * edge) continue // thin out towards the edge
          out.push({
            x, y,
            rad: Math.max(0.5, (k / 9) * cell * 0.48 * (0.5 + 0.5 * edge)),
            glow: C.dark ? (k0 >= 7 ? Math.min(1, (k0 - 6) / 3) : 0) : k0 >= 5 ? Math.min(1, (k0 - 3) / 4) : 0,
            // Light page: the half-tones (1) a lighter grey than the deep shadow (0); the rim goes to ink.
            tone: C.dark ? null : k0 === 1 ? 'g2' : null,
            dist,
            // Reveal: the face first, then outwards. Fly: the far dots land first, the face last.
            order: calm ? Math.min(1, dist / 150) : 1 - Math.min(1, dist / 150),
          })
        }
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
          tx: tg.x, ty: tg.y, tone: tg.tone, side: tg.side || 0, sx, sy, ph: rnd() * 6.283, rad: tg.rad, glow: tg.glow || 0, dist: tg.dist || 0, core: tg.core,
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
      const HOLD = calm ? 0.25 : layout === 'hero' ? 2.2 : 0.4 // seconds the dots stay loose before they start to align
      let P = Math.max(0, Math.min(2, (el - HOLD) / (layout === 'hero' ? 2.1 : 2.6)))
      if (scrub) {
        // 0 when the section's top enters at the bottom of the screen, 1 when it reaches ~12% from the top.
        // Contact: counted from where the fingertips are: they meet when that point is a little above mid-screen.
        const vh = window.innerHeight, top = cv.getBoundingClientRect().top + (sparkAt ? sparkAt.y : 0)
        const sp = reduce ? 1 : Math.max(0, Math.min(1, (vh - top) / (vh * 0.55)))
        P = sp * 1.75 // 0–1.4: the dots build up over the whole scroll; 1.25–1.75: the glow spreads from the gap
      }
      ctx.fillStyle = C.bg
      ctx.fillRect(0, 0, W, H)

      ctx.fillStyle = C.g1
      if (!calm) dust.forEach((d) => {
        if (!reduce) { d.x += d.v; if (d.x > W) d.x = 0 }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill()
      })

      if (P > 0.3 && !reduce && !calm)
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
        if (lt < 1 && calm) {
          // Reveal: the dot sits on its target and grows in, like a photo developing.
          x = p.x = p.tx; y = p.y = p.ty; p.vx = p.vy = 0
          r = Math.max(0.01, p.rad * e)
        } else if (lt < 1) {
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
        if (layout !== 'compact') {
          // Glow arrives after the hands have met and spreads outward from the gap (~1.6 s to reach the edge).
          const wave = Math.max(0, Math.min(1, (P - 1.25) * 2.2 - p.dist / (22 * K)))
          const breathe = reduce ? 1 : 0.9 + 0.1 * Math.sin(el * 0.9 - (p.dist / K) * 0.25)
          const gl = Math.pow(p.glow, 1.6) * wave * breathe
          // Portrait: the rim light is the text colour (white in dark mode), not Signal blue.
          // Portrait: the rim light is the text colour (white on dark, ink on light: no blue on the face, Tiago).
          // On light, the head's half-tones are a lighter grey, so the relief comes from shades of ink alone.
          const rim = art === 'portrait' ? C.fg : C.signal
          const base = p.tone ? C[p.tone] : C.g3
          ctx.fillStyle = lt < 1 ? (e > 0.7 ? C.g3 : C.g2) : gl > 0.01 ? mix(base, rim, Math.min(1, gl * 1.15)) : base
          // Mobile hero portrait: the grey dots are dimmed so the photo sits back behind the headline;
          // the rim light stays at full strength.
          const dim = layout === 'hero' && art === 'portrait' && W < 720 ? 0.45 : 1
          ctx.globalAlpha = (lt < 1 ? 1 : 0.8 + 0.2 * Math.min(1, gl * 2)) * (dim + (1 - dim) * Math.min(1, gl * 1.5))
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
          // Mobile: the art fades out before it reaches the eyebrow and headline.
          const f0 = art === 'portrait' ? H * 0.33 : H * 0.34, f1 = art === 'portrait' ? H * 0.44 : H * 0.46
          const g = ctx.createLinearGradient(0, f0, 0, f1)
          g.addColorStop(0, hexA(C.bg, 0)); g.addColorStop(1, hexA(C.bg, 0.96))
          ctx.fillStyle = g; ctx.fillRect(0, f0, W, H - f0)
        }
        // The arm reaching the top edge fades out under the header, so it never runs behind the nav links.
        {
          const hb = narrow ? 96 : 128
          const g = ctx.createLinearGradient(0, 0, 0, hb)
          g.addColorStop(0, hexA(C.bg, 1)); g.addColorStop(0.45, hexA(C.bg, 0.85)); g.addColorStop(1, hexA(C.bg, 0))
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, hb)
        }
      }
      if (scrub) {
        // The arms fade out at both edges instead of being cut.
        const fw = Math.min(90, W * 0.08) // short, so more of the arm shows
        ;[[0, fw], [W, W - fw]].forEach(([a, b]) => {
          const g = ctx.createLinearGradient(a, 0, b, 0)
          g.addColorStop(0, hexA(C.bg, 1)); g.addColorStop(1, hexA(C.bg, 0))
          ctx.fillStyle = g; ctx.fillRect(Math.min(a, b), 0, fw, H)
        })
      }
      if (layout !== 'compact') {
        // A wide, very soft halo with an eased falloff, fading in after the colour wave.
        if (sparkAt && P > 1.3 && !scrub && art !== 'portrait') { // no blue halo on the portrait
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

    const onTheme = () => { if (dark) return; C = motifPalette(dark); size(); if (reduce || !visible) frame(performance.now()) } // rebuild: the portrait's tones depend on the theme
    window.addEventListener('rocha:theme', onTheme)

    size()
    frame(performance.now())
    document.fonts?.load('400 40px "Rocha RDS Sans"').then(() => { size(); if (reduce || !visible) frame(performance.now()) })

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('rocha:theme', onTheme)
    }
  }, [layout, art, intro, dark])

  return <canvas ref={ref} className={`signal-field ${className}`} aria-hidden="true" />
}
