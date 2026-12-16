// Static prerender. After the client build (dist/) and the SSR build (dist-ssr/), render every
// route in both languages to real HTML: body content, per-page <head> (title, description,
// canonical, hreflang, Open Graph) and the Sanity data the page was built with (window.__CMS__),
// so the browser hydrates instead of rendering from scratch. Also writes 404.html and sitemap.xml.
//
// SITE_URL sets the absolute origin for canonical/OG links (default: the planned domain, TBC).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = (process.env.SITE_URL || 'https://rochadesign.pt').replace(/\/$/, '') // TODO confirm domain

const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const { render, resolvePage, pageMeta, structuredData, localWorks, fetchCms, mergeWorks, CASE_DRAFTS = [] } = ssr

let cms = []
try {
  cms = await fetchCms()
  console.log(`[prerender] Sanity: ${cms.length} projects`)
} catch (e) {
  console.warn(`[prerender] Sanity unreachable (${e.message}); building with local data only`)
}

// Same merge as the CmsProvider: CMS projects first, then local-only works.
const cmsSlugs = cms.map((p) => p.slug)
const slugs = [...cmsSlugs, ...localWorks.map((w) => w.slug).filter((s) => !cmsSlugs.includes(s))]
const paths = ['/', '/work', '/services/brand', '/services/product', '/services/websites', '/services/automation', '/privacy', ...slugs.map((s) => `/work/${s}`)]
// Rendered but noindex and left out of the sitemap: the old site's text, kept word for word.
const hidden = ['/archive']

const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')
const metaRe = (attr, key) => new RegExp(`<meta\\b[^>]*\\b${attr}="${key}"[^>]*>`)

function page(url, path, lang, cmsWorks) {
  const { page: kind, work } = resolvePage(path, cmsWorks)
  const m = pageMeta({ page: kind, path, work, lang, origin: SITE })
  const body = render(url, cms)
  const alt = m.alternates.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}" />`).join('\n    ')
  return template
    .replace('<html lang="en"', `<html lang="${lang === 'pt' ? 'pt-PT' : 'en'}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${m.url}" />\n    ${alt}`)
    .replace(metaRe('name', 'description'), `<meta name="description" content="${esc(m.description)}" />`)
    .replace(metaRe('name', 'robots'), `<meta name="robots" content="${m.robots}" />`)
    .replace(metaRe('property', 'og:url'), `<meta property="og:url" content="${m.url}" />`)
    .replace(metaRe('property', 'og:locale'), `<meta property="og:locale" content="${m.ogLocale}" />`)
    .replace(metaRe('property', 'og:title'), `<meta property="og:title" content="${esc(m.title)}" />`)
    .replace(metaRe('property', 'og:description'), `<meta property="og:description" content="${esc(m.description)}" />`)
    .replace(metaRe('property', 'og:image'), `<meta property="og:image" content="${m.ogImage}" />`)
    .replace(metaRe('name', 'twitter:image'), `<meta name="twitter:image" content="${m.ogImage}" />\n    <meta name="twitter:title" content="${esc(m.title)}" />\n    <meta name="twitter:description" content="${esc(m.description)}" />\n    <meta property="og:image:alt" content="${esc(m.title)}" />` + (kind === 'notfound' ? '' : `\n    <script type="application/ld+json">${json(structuredData({ page: kind, path, work, works: cmsWorks, lang, origin: SITE }))}</script>`))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>\n    <script>window.__CMS__=${json(cms)}</script>`)
}

// Works list as the client builds it, for page resolution and titles.
const works = mergeWorks(cms)

let n = 0
for (const lang of ['en', 'pt']) {
  for (const path of [...paths, ...hidden]) {
    const url = lang === 'pt' ? (path === '/' ? '/pt' : `/pt${path}`) : path
    // /work/nevo → dist/work/nevo.html (served at /work/nevo with cleanUrls on Vercel, and by vite preview).
    const out = url === '/' ? resolve(root, 'dist/index.html') : resolve(root, 'dist', `.${url}.html`)
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, page(url, path, lang, works))
    n++
  }
}
writeFileSync(resolve(root, 'dist/404.html'), page('/404', '/404', 'en', works))

const today = new Date().toISOString().slice(0, 10)
const loc = (p, l) => SITE + (l === 'pt' ? (p === '/' ? '/pt' : `/pt${p}`) : p)
// Noindexed case drafts stay out of the sitemap too.
const listed = paths.filter((p) => !CASE_DRAFTS.some((s) => p === `/work/${s}`))
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...listed.flatMap((p) =>
    ['en', 'pt'].map(
      (l) => `  <url><loc>${loc(p, l)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${loc(p, 'en')}"/><xhtml:link rel="alternate" hreflang="pt-PT" href="${loc(p, 'pt')}"/><xhtml:link rel="alternate" hreflang="x-default" href="${loc(p, 'en')}"/></url>`
    )
  ),
  '</urlset>',
].join('\n')
writeFileSync(resolve(root, 'dist/sitemap.xml'), sitemap + '\n')
console.log(`[prerender] ${n} pages + 404.html + sitemap.xml (${SITE})`)
