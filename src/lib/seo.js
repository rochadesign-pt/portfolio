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

/*
  Search titles and descriptions for the case studies: what the client needed and what we built,
  in the words people search with (Shopify store, banking app, SaaS redesign…). Only facts already
  told on the case page. Titles stay under ~60 characters, descriptions under ~160.
*/
const CASE_SEO = {
  ecoxperience: {
    title: { en: 'Ecoxperience: Shopify store for sustainable goods · Rocha', pt: 'Ecoxperience: loja Shopify de produtos sustentáveis · Rocha' },
    description: {
      en: 'Ecoxperience had a slow, fragile WooCommerce store. We moved it to Shopify, rebuilt navigation and checkout, and built an impact system fed by real orders.',
      pt: 'Uma loja WooCommerce lenta passou para Shopify: navegação e checkout refeitos e um sistema de impacto alimentado por encomendas reais.',
    },
  },
  nevo: {
    title: { en: 'Nevo: digital banking app concept, UX/UI · Rocha', pt: 'Nevo: conceito de app de banca digital, UX/UI · Rocha' },
    description: {
      en: 'A banking app concept for young people: account, payments and investing in one app, built around three gestures, each one tap from the balance.',
      pt: 'Conceito de app bancária para jovens: conta, pagamentos e investimento numa só app, com três gestos, cada um a um toque do saldo.',
    },
  },
  zaplyze: {
    title: { en: 'Zaplyze: SaaS redesign, brand and product UX/UI · Rocha', pt: 'Zaplyze: redesign de SaaS, marca e UX/UI · Rocha' },
    description: {
      en: 'A full V2.0 of a social media management SaaS: a new identity, then every screen, from a composer with live preview to a weekly calendar and AI suggestions.',
      pt: 'Uma V2.0 completa de um SaaS de gestão de redes sociais: identidade nova e todos os ecrãs, do composer com pré-visualização ao calendário e sugestões com IA.',
    },
  },
  'piri-piri-co': {
    title: { en: 'Piri-Piri & Co: online store concept · Rocha', pt: 'Piri-Piri & Co: conceito de loja online · Rocha' },
    description: {
      en: 'An online store concept for an artisanal hot sauce brand: twenty-odd categories turned into a few clear paths and a buying flow built to convert.',
      pt: 'Conceito de loja online para uma marca de piri-piri artesanal: vinte e tal categorias reduzidas a poucos caminhos claros e um fluxo de compra feito para converter.',
    },
  },
  tablo: {
    title: { en: 'Tablō: AI reservation platform for restaurants · Rocha', pt: 'Tablō: plataforma de reservas com IA para restaurantes · Rocha' },
    description: {
      en: 'A reservation and guest platform for busy restaurants: an AI chat that takes bookings, a live floor plan and guest notes the whole team can act on.',
      pt: 'Plataforma de reservas e clientes para restaurantes cheios: um chat com IA que recebe reservas, a planta da sala em tempo real e notas de cada cliente.',
    },
  },
  tenure: {
    title: { en: 'Tenure: naming and website for slow travel · Rocha', pt: 'Tenure: naming e website para viagens slow travel · Rocha' },
    description: {
      en: 'Naming, copy and website for a slow travel brand that had to stand apart from every other travel site, from the manifesto to the itinerary page.',
      pt: 'Naming, texto e website para uma marca de viagens slow travel que tinha de se distinguir de todos os sites de viagens, do manifesto ao itinerário.',
    },
  },
  materia: {
    title: { en: 'Materia: brand and website, circular materials · Rocha', pt: 'Materia: marca e website, materiais circulares · Rocha' },
    description: {
      en: 'Brand identity, packaging, social media and website for Materia, a company that turns organic waste into engineered materials.',
      pt: 'Identidade, embalagem, redes sociais e website para a Materia, uma empresa que transforma resíduos orgânicos em materiais de engenharia.',
    },
  },
  autocarro: {
    title: { en: 'Autocarro: logo, menus and social media for a bar · Rocha', pt: 'Autocarro: logótipo, menus e redes sociais de um bar · Rocha' },
    description: {
      en: 'Logo, printed menus, social media and stamp card for Autocarro, a bar in Aveiro, Portugal, open since 1988.',
      pt: 'Logótipo, menus impressos, redes sociais e cartão de carimbos para o Autocarro, um bar em Aveiro aberto desde 1988.',
    },
  },
  illiabum: {
    title: { en: 'Illiabum Clube: brand, website and AI automation · Rocha', pt: 'Illiabum Clube: marca, website e automação com IA · Rocha' },
    description: {
      en: 'Brand, design system, website and an AI flow that turns fixture lists into match posters, for an 83-year-old basketball club in Ílhavo.',
      pt: 'Marca, design system, website e um fluxo com IA que transforma calendários de jogos em cartazes, para um clube de basquetebol de Ílhavo com 83 anos.',
    },
  },
}

// Cases whose full write-up is not published yet ("being written"): kept out of search until it is,
// so thin pages don't count against the site. Remove a slug here when its case study goes live.
export const CASE_DRAFTS = ['bombeiros-ilhavo']

const pick = (v, lang) => (v && typeof v === 'object' && 'en' in v ? v[lang] : v)

export function pageMeta({ page, path, work, lang, origin }) {
  const t = (v) => pick(v, lang)
  const titles = {
    // Agency first, with the words people here search for. Tiago's name stays in the description and the structured data.
    home: t({ en: 'Rocha Design Studio · Design agency in Aveiro, Portugal', pt: 'Rocha Design Studio · Agência de design em Aveiro e Ílhavo' }),
    case: work && (t(CASE_SEO[work.slug]?.title) || `${work.name}: ${t(work.result)}`.replace(/\.$/, '') + ' · Rocha'),
    privacy: t({ en: 'Privacy · Rocha', pt: 'Privacidade · Rocha' }),
    archive: t({ en: 'Archive · Rocha', pt: 'Arquivo · Rocha' }),
    service: path.startsWith('/services/') && t(servicePage(path.split('/')[2])?.seo.title),
    work: t({ en: 'Work · Rocha Design Studio', pt: 'Trabalho · Rocha Design Studio' }),
    notfound: t({ en: 'Page not found · Rocha', pt: 'Página não encontrada · Rocha' }),
    loading: 'Rocha',
  }
  const description =
    page === 'case' && CASE_SEO[work.slug]
      ? t(CASE_SEO[work.slug].description)
      : page === 'case'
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
          en: 'Design and technology agency in Ílhavo, Aveiro, founded by Tiago Rocha. Brands, websites, digital products and automation.',
          pt: 'Agência de design e tecnologia em Ílhavo, Aveiro, fundada por Tiago Rocha. Marcas, websites, produtos digitais e automação.',
        })
  return {
    title: titles[page],
    description,
    url: origin + localize(path, lang),
    ogLocale: lang === 'pt' ? 'pt_PT' : 'en_GB',
    ogImage:
      page === 'case' && work?.image?.startsWith('http')
        ? work.image.replace(/\?.*$/, '?w=1200&h=630&fit=crop&fm=jpg&q=82')
        : page === 'case' && /^\/works\/.+\.webp$/.test(work?.image || '')
        ? origin + work.image.replace(/\.webp$/, '-og.jpg') // 1200×630 JPEG made from the cover, for LinkedIn/WhatsApp
        : page === 'case' && work?.image?.startsWith('/')
        ? origin + work.image
        : `${origin}/og.png`,
    // The archive keeps the old site's text for people, not for search.
    robots: page === 'notfound' ? 'noindex' : page === 'archive' || (page === 'case' && CASE_DRAFTS.includes(work?.slug)) ? 'noindex, follow' : 'index, follow',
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
      en: 'Design and technology agency in Ílhavo, Aveiro. Brand, product, web and automation, with AI built into how we work.',
      pt: 'Agência de design e tecnologia em Ílhavo, Aveiro. Marca, produto, web e automação, com IA integrada na forma como trabalhamos.',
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
