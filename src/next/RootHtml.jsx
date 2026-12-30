import '../styles/tokens.css'
import '../styles/site.css'
import TypeTweaks from '../components/TypeTweaks'

// Theme before first paint (the HTML is dark-first).
const THEME = `try{if(localStorage.getItem('rocha-theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark light',
  themeColor: '#171717',
}

/** <html> for the site; one root layout per language so the prerendered lang attribute is right. */
export default function RootHtml({ lang, children }) {
  return (
    <html lang={lang} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon-light.png" type="image/png" sizes="96x96" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/favicon-dark.png" type="image/png" sizes="96x96" media="(prefers-color-scheme: dark)" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="preload" href="/fonts/RochaRDSMix-Light.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/RochaRDSSansTeste-1960.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/MonaSansMonoVF.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
      </head>
      <body>
        <div id="root">{children}</div>
        {process.env.VERCEL_ENV !== 'production' && <TypeTweaks />}
      </body>
    </html>
  )
}
