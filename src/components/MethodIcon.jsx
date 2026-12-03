import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './ui'

/*
  Method icons, built from the dot grid (11 px cell, 100×100 box). Each has a resting state
  in grey with one Signal detail, and an active state in Signal with its own small motion:
  Signal  a dot that sends out rings          (listen)
  Shape   loose dots that snap onto a diamond (decide the form)
  Build   columns of dots that stack up       (make)
  System  a grid that connects itself         (hand over a system)

  Discipline icons (services), same grid and behaviour:
  Brand       a spark: eight arms from a Signal centre that reach out
  Product     a phone outline whose screen rows fill in
  Web         a browser window whose layout blocks build up
  Automation  a loop with an arrowhead, a Signal dot running round it
*/

const G = (i) => 6 + i * 11 // grid coordinate 0..8 → px

export default function MethodIcon({ kind, active }) {
  const reduce = useReducedMotion()
  const fill = active ? 'var(--signal)' : 'var(--muted-foreground)'
  const dur = reduce ? 0 : 0.6
  const common = { className: 'method-icon', viewBox: '0 0 100 100', 'aria-hidden': true }

  if (kind === 'signal') {
    const ring = (r, n) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2
        return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r]
      })
    return (
      <svg {...common}>
        {[ring(18, 8), ring(34, 16)].map((pts, k) => (
          <motion.g
            key={k}
            style={{ transformOrigin: '50px 50px' }}
            animate={active && !reduce ? { scale: [0.7, 1.08], opacity: [0, 1, 0] } : { scale: 1, opacity: k ? 0.35 : 0.6 }}
            transition={active && !reduce ? { duration: 1.6, repeat: Infinity, delay: k * 0.35, ease: 'easeOut' } : { duration: 0.3 }}
          >
            {pts.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={2} fill={fill} />
            ))}
          </motion.g>
        ))}
        <motion.circle cx={50} cy={50} initial={false} style={{ fill: 'var(--signal)' }} animate={{ r: active ? 5 : 3.5 }} transition={{ duration: 0.3 }} />
      </svg>
    )
  }

  if (kind === 'shape') {
    // Diamond outline on the 9×9 grid
    const pts = []
    for (let i = 0; i <= 4; i++) pts.push([4 + i, i], [8 - i, 4 + i], [4 - i, 8 - i], [i, 4 - i])
    const uniq = [...new Map(pts.map((p) => [p.join(), p])).values()]
    let s = 5
    const rnd = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646)
    return (
      <svg {...common}>
        {uniq.map(([c, r], i) => {
          const jx = (rnd() - 0.5) * 22, jy = (rnd() - 0.5) * 22
          return (
            <motion.circle
              key={i}
              r={2.2}
              initial={false}
              style={{ fill }}
              animate={{ cx: G(c) + (active ? 0 : jx), cy: G(r) + (active ? 0 : jy) }}
              transition={{ duration: dur, ease: EASE, delay: active ? i * 0.015 : 0 }}
            />
          )
        })}
        <motion.circle cx={50} cy={50} initial={false} style={{ fill: 'var(--signal)' }} animate={{ r: active ? 4 : 3.2 }} transition={{ duration: 0.3, delay: active ? 0.4 : 0 }} />
      </svg>
    )
  }

  if (kind === 'build') {
    const heights = [3, 5, 4, 7, 6, 8]
    return (
      <svg {...common}>
        {heights.map((h, c) =>
          Array.from({ length: 8 }, (_, k) => {
            const lit = active ? h : Math.ceil(h / 2.5)
            const on = k < lit
            const tip = c === heights.length - 1 && k === lit - 1
            return (
              <motion.circle
                key={`${c}-${k}`}
                cx={G(c * 1.5 + 0.25)}
                cy={G(8 - k)}
                r={2.2}
                initial={false}
                style={{ fill: tip ? 'var(--signal)' : on ? fill : 'var(--muted-foreground)' }}
                animate={{ opacity: on ? 1 : 0.12 }}
                transition={{ duration: reduce ? 0 : 0.25, delay: active && !reduce ? c * 0.08 + k * 0.05 : 0 }}
              />
            )
          })
        )}
      </svg>
    )
  }

  if (kind === 'brand') {
    // A spark: eight arms of dots from a Signal centre. At rest the arms are short; active, they reach out.
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]]
    const dots = []
    dirs.forEach(([dx, dy], d) => {
      const len = dx && dy ? 3 : 4
      for (let k = 1; k <= len; k++) dots.push({ c: 4 + dx * k, r: 4 + dy * k, k, d, len })
    })
    return (
      <svg {...common}>
        {dots.map(({ c, r, k, d, len }) => {
          const on = active ? true : k <= (len === 4 ? 2 : 1)
          return (
            <motion.circle
              key={`${c}-${r}`}
              cx={G(c)}
              cy={G(r)}
              initial={false}
              style={{ fill }}
              animate={{ r: on ? 2.2 : 1.2, opacity: on ? 1 : 0.25 }}
              transition={{ duration: reduce ? 0 : 0.3, delay: active && !reduce ? k * 0.07 + d * 0.015 : 0 }}
            />
          )
        })}
        <motion.circle cx={50} cy={50} initial={false} style={{ fill: 'var(--signal)' }} animate={{ r: active ? 5 : 3.6 }} transition={{ duration: 0.3 }} />
      </svg>
    )
  }

  if (kind === 'product') {
    // A phone: outline of dots, a notch, and screen rows that fill in one by one.
    const X = (c) => G(c + 2), Y = (r) => G(r)
    const frame = []
    for (let r = 0; r < 9; r++) for (let c = 0; c < 5; c++) if (r === 0 || r === 8 || c === 0 || c === 4) frame.push([c, r])
    const rows = [2, 3, 4, 5, 6]
    return (
      <svg {...common}>
        {frame.map(([c, r]) => (
          <circle key={`f${c}${r}`} cx={X(c)} cy={Y(r)} r={2.2} style={{ fill, transition: 'fill 300ms' }} opacity={r === 0 && c === 2 ? 0.25 : 1} />
        ))}
        {rows.map((r, k) =>
          [1, 2, 3].map((c) => (
            <motion.circle
              key={`s${c}${r}`}
              cx={X(c)}
              cy={Y(r)}
              initial={false}
              style={{ fill: k === 0 && c === 1 ? 'var(--signal)' : fill }}
              animate={{ r: active || k === 0 ? 2.2 : 1.2, opacity: active || k === 0 ? 1 : 0.25 }}
              transition={{ duration: reduce ? 0 : 0.25, delay: active && !reduce ? k * 0.1 + c * 0.03 : 0 }}
            />
          ))
        )}
      </svg>
    )
  }

  if (kind === 'web') {
    // A browser window: frame, a bar with a Signal dot, and layout blocks that build up.
    const frame = []
    for (let r = 1; r < 8; r++) for (let c = 0; c < 9; c++) if (r === 1 || r === 7 || c === 0 || c === 8 || r === 2) frame.push([c, r])
    const blocks = [
      { cells: [[2, 4], [3, 4], [4, 4], [5, 4], [6, 4]], k: 0 },
      { cells: [[2, 5], [3, 5], [4, 5]], k: 1 },
      { cells: [[6, 5], [6, 6]], k: 2 },
      { cells: [[2, 6], [3, 6], [4, 6]], k: 3 },
    ]
    return (
      <svg {...common}>
        {frame.map(([c, r]) => (
          <circle key={`f${c}${r}`} cx={G(c)} cy={G(r)} r={r === 2 && c > 0 && c < 8 ? 1.2 : 2.2} style={{ fill: r === 1 && c === 1 ? 'var(--signal)' : fill, transition: 'fill 300ms' }} opacity={r === 2 && c > 0 && c < 8 ? 0.35 : 1} />
        ))}
        {blocks.flatMap(({ cells, k }) =>
          cells.map(([c, r]) => (
            <motion.circle
              key={`b${c}${r}`}
              cx={G(c)}
              cy={G(r)}
              initial={false}
              style={{ fill }}
              animate={{ r: active || k === 0 ? 2.2 : 1.2, opacity: active || k === 0 ? 1 : 0.25 }}
              transition={{ duration: reduce ? 0 : 0.25, delay: active && !reduce ? k * 0.14 : 0 }}
            />
          ))
        )}
      </svg>
    )
  }

  if (kind === 'automation') {
    // A loop: a ring of dots with an arrowhead; active, a Signal dot runs round it.
    const n = 14
    const R = 34
    const ring = Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i / (n + 2)) * Math.PI * 2 // leaves a gap at the top-left
      return [50 + Math.cos(a) * R, 50 + Math.sin(a) * R]
    })
    const end = -Math.PI / 2 + ((n - 1) / (n + 2)) * Math.PI * 2
    const tip = [50 + Math.cos(end) * R, 50 + Math.sin(end) * R]
    const head = [[tip[0] - 7, tip[1] - 4], [tip[0] + 1, tip[1] - 9]]
    const path = Array.from({ length: 25 }, (_, i) => -Math.PI / 2 + (i / 24) * ((n - 1) / (n + 2)) * Math.PI * 2)
    return (
      <svg {...common}>
        {ring.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2} style={{ fill, transition: 'fill 300ms' }} />
        ))}
        {head.map(([x, y], i) => (
          <circle key={`h${i}`} cx={x} cy={y} r={2.2} style={{ fill, transition: 'fill 300ms' }} />
        ))}
        <motion.circle
          r={3.6}
          initial={false}
          style={{ fill: 'var(--signal)' }}
          animate={
            active && !reduce
              ? { cx: path.map((a) => 50 + Math.cos(a) * R), cy: path.map((a) => 50 + Math.sin(a) * R) }
              : { cx: 50, cy: 50 - R }
          }
          transition={active && !reduce ? { duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.3 } : { duration: 0.3 }}
        />
      </svg>
    )
  }

  // system
  const cells = []
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) cells.push([c, r])
  const P = (i) => 10 + i * 20
  const lines = []
  for (let r = 0; r < 5; r++) lines.push(`M${P(0)} ${P(r)}H${P(4)}`)
  for (let c = 0; c < 5; c++) lines.push(`M${P(c)} ${P(0)}V${P(4)}`)
  return (
    <svg {...common}>
      {lines.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="var(--signal)"
          strokeWidth={1}
          fill="none"
          initial={false}
          animate={{ pathLength: active ? 1 : 0, opacity: active ? 0.5 : 0 }}
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: active && !reduce ? i * 0.04 : 0 }}
        />
      ))}
      {cells.map(([c, r]) => (
        <motion.circle
          key={`${c}${r}`}
          cx={P(c)}
          cy={P(r)}
          initial={false}
          style={{ fill: c === 2 && r === 2 ? 'var(--signal)' : fill }}
          animate={{ r: c === 2 && r === 2 ? 4 : active ? 3.2 : 2.4 }}
          transition={{ duration: 0.3, delay: active && !reduce ? (c + r) * 0.04 : 0 }}
        />
      ))}
    </svg>
  )
}
