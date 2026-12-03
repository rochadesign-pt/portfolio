import React from 'react'
import ReactDOM from 'react-dom/client'
import { LangProvider } from '../lib/i18n'
import Deck from './Deck.jsx'
import '../styles/tokens.css'
import '../styles/site.css'
import './deck.css'

ReactDOM.createRoot(document.getElementById('deck')).render(
  <LangProvider initialLang="en">
    <Deck />
  </LangProvider>
)
