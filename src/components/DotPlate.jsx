import { useEffect, useState } from 'react'
import { motifPalette } from '../lib/theme'

/** Generated dot-grid plate, used where a project image is still missing (Materia). */
export default function DotPlate({ seed = 3, label }) {
  // Dark on the first render (matches the prerendered HTML), then the real theme.
  const [C, setC] = useState(() => motifPalette(true))
  // The dots (~500 circles) are drawn after mount, so they stay out of the prerendered HTML.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const on = () => setC(motifPalette())
    on()
    setReady(true)
    window.addEventListener('rocha:theme', on)
    return () => window.removeEventListener('rocha:theme', on)
  }, [])
  let s = seed * 9301 + 49297
  const rnd = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646)
  const cols = 32, rows = 24, cell = 25
  const dots = []
  if (ready)
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const cx = 12 + c * cell, cy = 12 + r * cell
      // Loose on the left, resolving into a grid on the right.
      const k = c / (cols - 1)
      const j = (1 - k) * (1 - k) * 22
      const x = cx + (rnd() - 0.5) * j
      const y = cy + (rnd() - 0.5) * j
      const show = rnd() < 0.35 + k * 0.65
      if (!show) continue
      const hot = c > cols * 0.62 && r > rows * 0.28 && r < rows * 0.72
      dots.push(<circle key={`${r}-${c}`} cx={x} cy={y} r={hot ? 3 : 1.2 + k * 1.4} fill={hot ? C.signal : k > 0.5 ? C.g2 : C.g1} />)
    }
  return (
    <svg className="dot-plate" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="800" height="600" fill={C.plate} />
      {dots}
    </svg>
  )
}
