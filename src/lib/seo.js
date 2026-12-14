import { localize } from './router-path'
import { servicePage } from '../data/servicePages'
import { studio, faq } from '../data/site'

/*
  Page resolution + per-page metadata. Shared by the client (App updates <head> on navigation)
  and by scripts/prerender.mjs (bakes the same tags into each static HTML file).
*/

export function resolvePage(path, works, status = 'ready') {
  if (path.startsWith('/services/')) {
    const s = path.split('/')[2]
    return { page: servicePage(s) ? 'service' : 'notfound', slug: s, work: null }
  }
  const slug = path.startsWith('/work/') ? path.split('/')[2] : null
  const work = slug ? works.find((w) => w.slug === slug) : null
  const page = path === '/' ? 'home' : path === '/work' ? 'work' : work ? 'case' : path === '/privacy' ? 'privacy' : path === '/archive' ? 'archive' : slug && status === 'loading' ? 'loading' : 'notfound'
  return { page, slug, work }
}

const pick = (v, lang) => (v && typeof v === 'object' && 'en' in v ? v[lang] : v)

export function pageMeta({ page, path, work, lang, origin }) {
  const t = (v) => pick(v, lang)
  const titles = {
    home: t({ en: 'Rocha Design Studio · Design and product studio in Aveiro, Portugal', pt: 'Rocha Design Studio · Estúdio de design e produto em Aveiro' }),
    case: work && `${work.name}. ${t(work.result)} · Rocha`,
    privacy: t({ en: 'Privacy · Rocha', pt: 'Privacidade · Rocha' }),
    archive: t({ en: 'Archive · Rocha', pt: 'Arquivo · Rocha' }),
    service: path.startsWith('/services/') && t(servicePage(path.split('/')[2])?.seo.title),
    work: t({ en: 'Work · Rocha Design Studio', pt: 'Trabalho · Rocha Design Studio' }),
    notfound: t({ en: 'Page not found · Rocha', pt: 'Página não encontrada · Rocha' }),
    loading: 'Rocha',
  }
  const description =
    page === 'case'
      ? [`${work.name}: ${t(work.result)}`, t(work.teaser) !== t(work.result) && t(work.teaser)]
          .filter(Boolean)
          .map((x) => (/[.!?]$/.test(x) ? x : x + '.'))
          .join(' ')
      : page === 'service'
      ? t(servicePage(path.split('/')[2]).seo.description)
      : page === 'work'
      ? t({
          en: 'Every project by Rocha Design Studio: brand, product, web and automation for clients in Portugal and abroad.',
          pt: 'Todos os projetos do Rocha Design Studio: marca, produto, web e automação para clientes em Portugal e lá fora.',
        })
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

/*
  Structured data (JSON-LD) for search engines, baked into each prerendered page.
  Only facts we can stand behind: no TBC values, no placeholder social links.
*/
const real = (v) => v != null && !(typeof v === 'object' && v.tbc)

export function structuredData({ page, path, work, works, lang, origin }) {
  const t = (v) => pick(v, lang)
  const home = origin + localize('/', lang)
  const org = {
    '@type': 'ProfessionalService',
    '@id': `${origin}/#studio`,
    name: 'Rocha Design Studio',
    alternateName: 'Rocha',
    url: origin + '/',
    logo: `${origin}/icon-512.png`,
    image: `${origin}/og.png`,
    email: studio.email,
    founder: { '@type': 'Person', name: 'Tiago Rocha', jobTitle: 'Founder', sameAs: studio.social.filter((x) => x.label === 'LinkedIn').map((x) => x.href) },
    sameAs: studio.social.filter((x) => x.label !== 'LinkedIn').map((x) => x.href),
    address: { '@type': 'PostalAddress', addressLocality: 'Ílhavo', addressRegion: 'Aveiro', addressCountry: 'PT' },
    areaServed: 'Worldwide',
    knowsLanguage: ['pt-PT', 'en'],
    description: t({
      en: 'Design and product studio in Ílhavo, Aveiro. Brand, product, web and automation, with AI built into how we work.',
      pt: 'Estúdio de design e produto em Ílhavo, Aveiro. Marca, produto, web e automação, com IA integrada na forma como trabalhamos.',
    }),
  }
  const site = { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin + '/', name: 'Rocha Design Studio', inLanguage: ['en', 'pt-PT'], publisher: { '@id': `${origin}/#studio` } }
  const graph = [org, site]
  if (page === 'home') {
    const qa = faq.filter((f) => real(f.q) && real(f.a)).map((f) => ({
      '@type': 'Question',
      name: t(f.q),
      acceptedAnswer: { '@type': 'Answer', text: t(f.a) },
    }))
    if (qa.length) graph.push({ '@type': 'FAQPage', '@id': `${home}#faq`, mainEntity: qa })
  }
  if (page === 'work' && works?.length) {
    const url = origin + localize(path, lang)
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#page`,
      url,
      name: t({ en: 'Work', pt: 'Trabalho' }),
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: works.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: origin + localize(`/work/${w.slug}`, lang), name: w.name })),
      },
    })
  }
  if (page === 'service') {
    const sp = servicePage(path.split('/')[2])
    const url = origin + localize(path, lang)
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: t(sp.title).replace(/\.$/, ''),
      description: t(sp.seo.description),
      url,
      serviceType: t(sp.sub),
      provider: { '@id': `${origin}/#studio` },
      areaServed: [{ '@type': 'City', name: 'Aveiro' }, { '@type': 'Country', name: 'Portugal' }],
      inLanguage: lang === 'pt' ? 'pt-PT' : 'en',
    })
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Rocha', item: home },
        { '@type': 'ListItem', position: 2, name: t(sp.title).replace(/\.$/, ''), item: url },
      ],
    })
  }
  if (page === 'case' && work) {
    const url = origin + localize(path, lang)
    const m = pageMeta({ page, path, work, lang, origin })
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      name: work.name,
      headline: t(work.result) || work.name,
      description: m.description,
      url,
      image: m.ogImage,
      inLanguage: lang === 'pt' ? 'pt-PT' : 'en',
      ...(work.year && /^\d{4}$/.test(String(work.year)) ? { dateCreated: String(work.year) } : {}),
      creator: { '@id': `${origin}/#studio` },
    })
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Rocha', item: home },
        { '@type': 'ListItem', position: 2, name: t({ en: 'Work', pt: 'Trabalho' }), item: origin + localize('/work', lang) },
        { '@type': 'ListItem', position: 3, name: work.name, item: url },
      ],
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
