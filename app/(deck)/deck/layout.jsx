import '../../../src/styles/tokens.css'
import '../../../src/styles/site.css'
import '../../../src/deck/deck.css'

export const metadata = { title: 'Rocha · Studio deck 2026', robots: 'noindex', icons: { icon: '/favicon.ico' } }

export default function DeckLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preload" href="/fonts/MonaSansVF.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  )
}
