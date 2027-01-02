'use client'
import { useEffect, useState } from 'react'
import './type-tweaks.css'

/*
  Review tool: switch headlines and text between Rocha RDS Mix and Sans, live.
  RootHtml leaves it out of the production build. Delete this file, its CSS and that line once the choice is made.
*/
const KEY = 'rocha-type'
const START = { titles: 'mix', text: 'sans' }
const FONTS = [['mix', 'Mix'], ['sans', 'Sans']]
const ROWS = [['titles', 'Títulos', FONTS], ['text', 'Texto', FONTS]]

export default function TypeTweaks() {
  const [pick, setPick] = useState(START)
  const [open, setOpen] = useState(true)

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY))
      if (s) { setPick({ ...START, ...s.pick }); setOpen(s.open !== false) }
    } catch { /* first visit or storage blocked */ }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.titles = pick.titles
    document.documentElement.dataset.text = pick.text
  }, [pick])

  const save = (p, o) => {
    setPick(p); setOpen(o)
    try { localStorage.setItem(KEY, JSON.stringify({ pick: p, open: o })) } catch { /* storage blocked */ }
  }

  if (!open) return <button type="button" className="tweaks-open" aria-label="Abrir ajustes de tipografia" onClick={() => save(pick, true)}>Aa</button>
  return (
    <section className="tweaks" aria-label="Ajustes de tipografia">
      <header>
        <span>Ajustes</span>
        <button type="button" className="tweaks-close" aria-label="Fechar ajustes" onClick={() => save(pick, false)}>×</button>
      </header>
      {ROWS.map(([key, label, options]) => (
        <div className="tweaks-row" role="group" aria-label={label} key={key}>
          <span>{label}</span>
          <div className="tweaks-seg">
            {options.map(([id, name]) => (
              <button type="button" key={id} aria-pressed={pick[key] === id} onClick={() => save({ ...pick, [key]: id }, true)}>{name}</button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
