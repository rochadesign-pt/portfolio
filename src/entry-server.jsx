import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { splitPath } from './lib/router-path'

/** Prerender one URL (language prefix included) with the CMS data fetched at build time. */
export function render(url, cms) {
  const { lang, path } = splitPath(url)
  return renderToString(<App ssr={{ path, lang, cms }} />)
}

export { resolvePage, pageMeta, structuredData, CASE_DRAFTS } from './lib/seo'
export { works as localWorks } from './data/site'
export { fetchCms, mergeWorks } from './lib/cms'
