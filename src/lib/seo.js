import { localize } from './router-path'

/*
  Page resolution + per-page metadata. Shared by the client (App updates <head> on navigation)
  and by scripts/prerender.mjs (bakes the same tags into each static HTML file).
*/

export function resolvePage(path, works, status = 'ready') {
  const slug = path.startsWith('/work/') ? path.split('/')[2] : null
  const work = slug ? works.find((w) => w.slug === slug) : null
  const page = path === '/' ? 'home' : work ? 'case' : path === '/privacy' ? 'privacy' : path === '/archive' ? 'archive' : slug && status === 'loading' ? 'loading' : 'notfound'
  return { page, slug, work }
}

const pick = (v, lang) => (v && typeof v === 'object' && 'en' in v ? v[lang] : v)

export function pageMeta({ page, path, work, lang, origin }) {
  const t = (v) => pick(v, lang)
  const titles = {
    home: t({ en: 'Rocha · An AI-native design and product studio', pt: 'Rocha · Estúdio de design e produto, AI-native' }),
    case: work && `${work.name}. ${t(work.result)} · Rocha`,
    privacy: t({ en: 'Privacy · Rocha', pt: 'Privacidade · Rocha' }),
    archive: t({ en: 'Archive · Rocha', pt: 'Arquivo · Rocha' }),
    notfound: t({ en: 'Page not found · Rocha', pt: 'Página não encontrada · Rocha' }),
    loading: 'Rocha',
  }
  const description =
    page === 'case'
      ? [`${work.name}: ${t(work.result)}`, t(work.teaser) !== t(work.result) && t(work.teaser)]
          .filter(Boolean)
          .map((x) => (/[.!?]$/.test(x) ? x : x + '.'))
          .join(' ')
      : page === 'privacy'
      ? t({
          en: 'How Rocha Design Studio handles the data you send through this site.',
          pt: 'Como o Rocha Design Studio trata os dados que envia através deste site.',
        })
      : t({
          en: 'Design and product studio in Ílhavo, Aveiro. Brand, product, web and automation, with AI built into how we work.',
          pt: 'Estúdio de design e produto em Ílhavo, Aveiro. Marca, produto, web e automação, com IA integrada na forma como trabalhamos.',
        })
  return {
    title: titles[page],
    description,
    url: origin + localize(path, lang),
    ogLocale: lang === 'pt' ? 'pt_PT' : 'en_GB',
    ogImage:
      page === 'case' && work?.image?.startsWith('http')
        ? work.image.replace(/\?.*$/, '?w=1200&h=630&fit=crop&auto=format')
        : page === 'case' && work?.image?.startsWith('/')
        ? origin + work.image
        : `${origin}/og.png`,
    // The archive keeps the old site's text for people, not for search.
    robots: page === 'notfound' ? 'noindex' : page === 'archive' ? 'noindex, follow' : 'index, follow',
    // A 404 has no language twin: no hreflang pointing at /pt/404.
    alternates: page === 'notfound' ? [] : [
      ['en', origin + localize(path, 'en')],
      ['pt-PT', origin + localize(path, 'pt')],
      ['x-default', origin + localize(path, 'en')],
    ],
  }
}
