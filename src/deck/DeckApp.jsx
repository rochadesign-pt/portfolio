'use client'

import dynamic from 'next/dynamic'
import { LangProvider } from '../lib/i18n'

// The deck scales a 1920×1080 stage to the window, so it renders in the browser only.
const Deck = dynamic(() => import('./Deck.jsx'), { ssr: false })

export default function DeckApp() {
  return (
    <div id="deck">
      <LangProvider initialLang="en">
        <Deck />
      </LangProvider>
    </div>
  )
}
