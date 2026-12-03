/*
  Area tickets on the work cards: a coloured square with a bold 5×5 dot glyph.
  The four area colours are a category code, used only here (and nowhere as a brand accent):
  same lightness, different hue, so they read as a set next to Signal.
*/

export const GLYPHS = {
  brand: ['..#..', '.###.', '#####', '.###.', '..#..'], // spark
  product: ['..#..', '..#..', '#####', '..#..', '..#..'], // plus
  web: ['#####', '#...#', '#...#', '#...#', '#####'], // square frame
  automation: ['.###.', '#...#', '#.#.#', '#...#', '.###.'], // loop around a core
}

export const AREA_COLORS = {
  brand: '#FF8A5B', // coral
  product: '#B79CFF', // lavender
  web: '#36D2FF', // Signal
  automation: '#C6F15A', // lime
}

// CMS disciplines / local tags → area
const MAP = {
  brand: 'brand', branding: 'brand', identity: 'brand',
  product: 'product', fintech: 'product', saas: 'product',
  web: 'web', website: 'web', websites: 'web', 'e-commerce': 'web', ecommerce: 'web',
  ai: 'automation', automation: 'automation',
}

export const areaKind = (tag) => MAP[String(tag).toLowerCase()] || null

export default function AreaIcon({ kind, size = 14 }) {
  const g = GLYPHS[kind]
  if (!g) return null
  const cell = 16 / 5
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      {g.flatMap((row, r) =>
        [...row].map((ch, c) => (ch === '#' ? (
          // --d: distance from the centre dot, used to stagger the hover pulse from the inside out
          <circle key={`${r}-${c}`} cx={(c + 0.5) * cell} cy={(r + 0.5) * cell} r={1.25} fill="currentColor" style={{ '--d': Math.hypot(r - 2, c - 2).toFixed(2) }} />
        ) : null))
      )}
    </svg>
  )
}
