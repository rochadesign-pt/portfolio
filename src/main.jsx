import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/tokens.css'
import './styles/site.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
// Prerendered pages hydrate; the dev server (empty #root) renders from scratch.
if (root.hasChildNodes())
  ReactDOM.hydrateRoot(root, app, {
    // Kept for debugging: a mismatch between the prerendered HTML and the first client render.
    onRecoverableError: (err) => {
      ;(window.__hydrationErrors ||= []).push(String(err?.message || err))
      console.warn('[hydration]', err)
    },
  })
else ReactDOM.createRoot(root).render(app)
