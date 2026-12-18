import { notFound } from 'next/navigation'
import App from '../App'
import { resolvePage, pageMeta, structuredData, CASE_DRAFTS } from '../lib/seo'
import { fetchCms, mergeWorks } from '../lib/cms-data'
import { works as localWorks } from '../data/site'
import { localize } from '../lib/router-path'

/*
  Server side of every site page (Next.js App Router, statically generated at build time).
  Each URL in both languages is rendered to HTML with the Sanity data of that build, and the
  same data is handed to the client App so it hydrates instead of rendering from scratch.
  Navigation after that stays in the App's own router (card zoom, page transitions).

  SITE_URL sets the absolute origin for canonical/OG links.
*/
export const SITE = (process.env.SITE_URL || 'https://rochadesign.pt').replace(/\/$/, '')

// Rendered but noindex and left out of the sitemap: the old site's text, kept word for word.
const HIDDEN = ['/archive']

let cmsOnce
/** Raw Sanity result, fetched once per build. Falls back to local data if Sanity is unreachable. */
export function getCms() {
  cmsOnce ??= fetchCms().then(
    (r) => (console.log(`[site] Sanity: ${r.length} projects`), r),
    (e) => (console.warn(`[site] Sanity unreachable (${e.message}); local data only`), [])
  )
  return cmsOnce
}

/** Every language-free path the site has: listed ones (sitemap) and hidden ones. */
export async function sitePaths() {
  const cms = await getCms()
  const cmsSlugs = cms.map((p) => p.slug)
  const slugs = [...cmsSlugs, ...localWorks.map((w) => w.slug).filter((s) => !cmsSlugs.includes(s))]
  const paths = ['/', '/work', '/services/brand', '/services/product', '/services/websites', '/services/automation', '/privacy', ...slugs.map((s) => `/work/${s}`)]
  // Noindexed case drafts stay out of the sitemap.
  const listed = paths.filter((p) => !CASE_DRAFTS.some((s) => p === `/work/${s}`))
  return { all: [...paths, ...HIDDEN], listed }
}

const toPath = (slug) => (slug?.length ? '/' + slug.join('/') : '/')

export async function staticParams() {
  const { all } = await sitePaths()
  return all.map((p) => ({ slug: p === '/' ? [] : p.slice(1).split('/') }))
}

function metaToNext(m) {
  return {
    metadataBase: new URL(SITE),
    title: m.title,
    description: m.description,
    alternates: { canonical: m.url, languages: Object.fromEntries(m.alternates) },
    robots: m.robots,
    openGraph: {
      type: 'website',
      siteName: 'Rocha Design Studio',
      title: m.title,
      description: m.description,
      url: m.url,
      locale: m.ogLocale,
      images: [{ url: m.ogImage, width: 1200, height: 630, alt: m.title }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [m.ogImage] },
  }
}

async function resolve(slug) {
  const path = toPath(slug)
  const cms = await getCms()
  const works = mergeWorks(cms)
  return { path, cms, works, ...resolvePage(path, works) }
}

export async function siteMetadata(lang, slug) {
  const { path, page, work } = await resolve(slug)
  return metaToNext(pageMeta({ page, path, work, lang, origin: SITE }))
}

export async function notFoundMetadata(lang = 'en') {
  return metaToNext(pageMeta({ page: 'notfound', path: '/404', work: null, lang, origin: SITE }))
}

const ldJson = (v) => ({ __html: JSON.stringify(v).replace(/</g, '\\u003c') })

export async function SitePage({ lang, slug }) {
  const { path, cms, works, page, work } = await resolve(slug)
  if (page === 'notfound') notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(structuredData({ page, path, work, works, lang, origin: SITE }))} />
      <App ssr={{ path, lang, cms }} />
    </>
  )
}

export async function NotFoundPage({ lang = 'en' }) {
  return <App ssr={{ path: '/404', lang, cms: await getCms() }} />
}

export const sitemapUrl = (p, l) => SITE + localize(p, l)
