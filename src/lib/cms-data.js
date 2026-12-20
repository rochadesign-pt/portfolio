import { works as localWorks, testimonials as localQuotes, teasers } from '../data/site'

/*
  Case studies come live from the V2 Sanity project (same CMS as the current site).
  Public dataset, read through the API CDN with a plain GROQ GET, no SDK.

  - Works on the home and the "next project" card: CMS projects in CMS order, then any local
    work in data/site.js that the CMS does not have yet (Tablō, Tenure…), shown as short cases.
  - If the CMS is unreachable, everything falls back to data/site.js.
  - Gallery blocks without an uploaded image show a dot plate until one is added in Sanity.
*/

const PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'amrp5r6y'
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const API = `https://${PROJECT}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}`

const QUERY = `*[_type == "project" && defined(slug.current)] | order(order asc){
  "slug": slug.current, title, isCaseStudy, concept, category, industry, country, year, services, disciplines,
  "cover": coverImage.asset->url, tagline, intro, challenge, approach, outcome, quote, results,
  gallery[]{
    _type, _key,
    _type == "captionedImage" => { width, aspect, heading, caption, "img": image.asset->url },
    _type == "paletteBlock" => { heading, caption, swatches[]{ hex, name } }
  }
}`

// Sanity image CDN: resize + modern format.
export const sized = (url, w) => (url ? `${url}?w=${w}&auto=format&q=80` : null)
export const srcSet = (url, widths = [640, 960, 1400, 2000]) => (url ? widths.map((w) => `${sized(url, w)} ${w}w`).join(', ') : undefined)

// Locale objects from Sanity carry _type; keep only { en, pt } so t() picks the language.
const loc = (v) => (v && (v.en || v.pt) ? { en: v.en || v.pt, pt: v.pt || v.en } : null)
const paras = (v) => {
  const split = (s) => (s || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return v ? { en: split(v.en || v.pt), pt: split(v.pt || v.en) } : null
}

// When an image changes, give it a new file name: /works is cached for a week in the browser.
// Local stand-ins for gallery images not yet in Sanity, keyed by the English gallery heading.
// 16:10 compositions (light or split plate, screens and components bleeding off the edges), never cropped.
const LOCAL_SHOTS = {
  ecoxperience: {
    'The new store': '/works/ecoxperience/loja.webp',
    'Collections without the noise': '/works/ecoxperience/ecras-loja.webp',
    'Impact, in real time': '/works/ecoxperience/impacto.webp',
  },
  // From the Zaplyze Figma file (v4 screens and components).
  zaplyze: {
    'The composer, the heart of the app': '/works/zaplyze/composer-grelha.webp',
    'The week at a glance': '/works/zaplyze/semana.webp',
    'Each client, its own world': '/works/zaplyze/clientes.webp',
    'AI that suggests, not decides': '/works/zaplyze/ia.webp',
    'Two themes, one system': '/works/zaplyze/temas.webp',
  },
  // From the Nevo boards (landing, bento, app screens).
  nevo: {
    'Everything one tap away': '/works/nevo/ecras-app.webp',
    'One app, many capabilities': '/works/nevo/bento.webp',
    'From small screen to large': '/works/nevo/landing-ecra.webp',
  },
}

// Extra local images (not in the Sanity gallery), each placed after a paragraph: `after: { ch, p }` is the chapter
// key and the paragraph index (0-based). The text breaks into a new beat after that paragraph.
const x = (src, heading, caption, after, width = 'full', aspect = 'wide') => ({ src, heading, caption, after, width, aspect })
// A looping video in the same place: `base` is the path without extension; it needs base.mp4,
// base.webm and base-poster.webp next to each other (exported from Zaplyze/motion-render/out/web).
const xv = (base, heading, caption, after, width = 'full', aspect = 'cinema') => ({ video: `${base}.mp4`, webm: `${base}.webm`, poster: `${base}-poster.webp`, heading, caption, after, width, aspect })
const LOCAL_EXTRA = {
  // Captured from the live store (ecox.pt), December 2026.
  ecoxperience: [
    x('/works/ecoxperience/categorias.webp',
      { en: 'Shopping by need', pt: 'Comprar pela necessidade' },
      { en: 'The home page opens on four needs: laundry, home, dishes and accessories, each with its own way in.', pt: 'A página inicial abre com quatro necessidades: roupa, casa, loiça e acessórios, cada uma com a sua entrada.' },
      { ch: 'approach', p: 1 }),
    x('/works/ecoxperience/detalhe-formatos.webp',
      { en: 'Pick a format', pt: 'Escolher o formato' },
      { en: 'Formats side by side, with the price per litre, right above the add to cart button.', pt: 'Os formatos lado a lado, com o preço por litro, logo acima do botão de compra.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    x('/works/ecoxperience/detalhe-rendimento.webp',
      { en: 'What each format yields', pt: 'Quanto rende cada formato' },
      { en: 'How many buckets each format makes and what each costs; then returns, shipping, points and refills in four lines.', pt: 'Quantos baldes rende cada formato e quanto custa cada um; a seguir, devoluções, envio, pontos e reutilização em quatro linhas.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    x('/works/ecoxperience/impacto-produto.webp',
      { en: 'Impact on every product', pt: 'O impacto em cada produto' },
      { en: 'The counters also appear on each product page, next to the product itself.', pt: 'Os contadores aparecem também em cada página de produto, junto ao próprio produto.' },
      { ch: 'outcome', p: 1 }),
  ],
  zaplyze: [
    x('/works/zaplyze/dashboard.webp',
      { en: 'Density, made legible', pt: 'Densidade legível' },
      { en: 'The dashboard: reach, posts published and engagement for the day, and what goes out next, on one screen.', pt: 'O dashboard: alcance, posts publicados e envolvimento do dia, e o que sai a seguir, num só ecrã.' },
      { ch: 'challenge', p: 0 }),
    x('/works/zaplyze/detalhe-post.webp',
      { en: 'The real post', pt: 'O post real' },
      { en: 'The preview shows the post as Instagram will, image and caption included.', pt: 'A pré-visualização mostra o post como o Instagram o vai mostrar, com imagem e legenda.' },
      { ch: 'approach', p: 1 }, 'half', 'square'),
    x('/works/zaplyze/detalhe-agenda.webp',
      { en: 'When it goes out', pt: 'Quando sai' },
      { en: 'Scheduling sits beside the text: date, time, the best time for the audience and client approval.', pt: 'O agendamento fica ao lado do texto: data, hora, a melhor hora para o público e a aprovação do cliente.' },
      { ch: 'approach', p: 1 }, 'half', 'square'),
    x('/works/zaplyze/brand-kit.webp',
      { en: 'The brand kit', pt: 'O brand kit' },
      { en: 'Tone of voice, vocabulary, content pillars and visual identity for each client, in one place.', pt: 'Tom de voz, vocabulário, pilares de conteúdo e identidade visual de cada cliente, num só sítio.' },
      { ch: 'approach', p: 2 }),
    x('/works/zaplyze/detalhe-voz.webp',
      { en: 'Voice preview', pt: 'Pré-visualização da voz' },
      { en: 'The same topic written in the brand’s voice, adapted to each network.', pt: 'O mesmo tema escrito na voz da marca, adaptado a cada rede.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    x('/works/zaplyze/detalhe-identidade.webp',
      { en: 'Words and colours', pt: 'Palavras e cores' },
      { en: 'Words to use and to avoid, logo versions, colours and hashtags for each client.', pt: 'Palavras a usar e a evitar, versões do logótipo, cores e hashtags de cada cliente.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    // 3:2 motion pieces (motion-render/out/web/3x2), in pairs. Demo data: a made-up coffee brand.
    xv('/works/zaplyze/v-plan',
      { en: 'Plan with the team', pt: 'Planear com a equipa' },
      { en: 'Posts move across the week, approvals and review rounds sit next to them, and you see who is working on what.', pt: 'Os posts mudam de dia na semana, as aprovações e as rondas de revisão ficam ao lado, e vê-se quem está a trabalhar em quê.' },
      { ch: 'approach', p: 3 }, 'half', 'photo'),
    xv('/works/zaplyze/v-ai-brand',
      { en: 'AI in the brand’s voice', pt: 'IA na voz da marca' },
      { en: 'Captions written in the voice set for each brand, with the paid boost checked against the plan.', pt: 'Legendas escritas na voz definida para cada marca, com o impulso pago comparado com o plano.' },
      { ch: 'approach', p: 3 }, 'half', 'photo'),
    xv('/works/zaplyze/ai-key',
      { en: 'Your own AI keys', pt: 'As suas chaves de IA' },
      { en: 'Connecting an Anthropic or OpenAI key in settings: encrypted before it is stored, checked once with the provider, and AI Studio stops spending Zaplyze credits.', pt: 'Ligar uma chave da Anthropic ou da OpenAI nas definições: cifrada antes de ser guardada, verificada uma vez com o fornecedor, e o AI Studio deixa de gastar créditos do Zaplyze.' },
      { ch: 'approach', p: 4 }),
    x('/works/zaplyze/ai-studio.webp',
      { en: 'AI Studio', pt: 'AI Studio' },
      { en: 'Images generated from the brand kit and the chosen references; the person picks what goes into the post.', pt: 'Imagens geradas a partir do brand kit e das referências escolhidas; é a pessoa que escolhe o que entra no post.' },
      { ch: 'approach', p: 4 }),
    xv('/works/zaplyze/v-ship',
      { en: 'Going out, live', pt: 'A sair, em direto' },
      { en: 'The day’s queue as it publishes, and the team’s activity as it happens.', pt: 'A fila do dia à medida que publica, e a atividade da equipa no momento.' },
      { ch: 'outcome', p: 0 }, 'half', 'photo'),
    xv('/works/zaplyze/v-go-live',
      { en: 'Reach and auto-publish', pt: 'Alcance e publicação automática' },
      { en: 'Reach across channels, approved posts going out on their own, and final art arriving from the designer.', pt: 'O alcance por canal, os posts aprovados a sair sozinhos e a arte final a chegar do designer.' },
      { ch: 'outcome', p: 0 }, 'half', 'photo'),
    x('/works/zaplyze/sistema.webp',
      { en: 'Every screen, one system', pt: 'Todos os ecrãs, um sistema' },
      { en: 'Dashboard, composer, calendar, AI Studio, brand kit and client portfolio, in dark and light.', pt: 'Dashboard, composer, calendário, AI Studio, brand kit e portfólio de clientes, em escuro e em claro.' },
      { ch: 'outcome', p: 0 }),
    x('/works/zaplyze/ecras-mobile-2.webp',
      { en: 'On mobile too', pt: 'Também no telemóvel' },
      { en: 'The day’s posts, approving on the go and notifications that say what needs attention.', pt: 'Os posts do dia, aprovar em movimento e notificações que dizem o que precisa de atenção.' },
      { ch: 'outcome', p: 1 }),
  ],
}

// Case covers built in Figma (Rocha Design Studio | Mockups, page "Capas v3 · Claude", Dec 2026).
// They win over the Sanity cover until Tiago uploads them there.
const LOCAL_COVERS = {
  ecoxperience: '/works/ecoxperience/capa3',
  nevo: '/works/nevo/capa2',
  zaplyze: '/works/zaplyze/capa2',
}

export function mapProject(p) {
  const concept = p.concept === true || /concept|study/i.test(p.category || '')
  const local = localWorks.find((w) => w.slug === p.slug)
  return {
    work: {
      slug: p.slug,
      name: p.title,
      result: loc(p.tagline) || local?.result || '',
      teaser: teasers[p.slug] || loc(p.tagline) || local?.result || '',
      image: LOCAL_COVERS[p.slug] ? `${LOCAL_COVERS[p.slug]}.webp` : sized(p.cover, 2400) || local?.image || null,
      thumb: LOCAL_COVERS[p.slug] ? `${LOCAL_COVERS[p.slug]}-1200.webp` : sized(p.cover, 1400) || local?.image || null,
      srcSet: LOCAL_COVERS[p.slug] ? `${LOCAL_COVERS[p.slug]}-1200.webp 1200w, ${LOCAL_COVERS[p.slug]}.webp 2400w` : srcSet(p.cover),
      tags: [...(p.disciplines?.length ? p.disciplines : local?.tags || []), ...(concept ? ['Concept'] : [])],
      year: p.year || local?.year || '',
      sector: loc(p.industry) || local?.sector || null,
      category: p.category || null,
      country: p.country || local?.country || null,
      concept,
      metric: p.results?.[0] && !concept && /^[+−-]/.test(p.results[0].value) ? { en: `${p.results[0].value} ${p.results[0].label?.en?.toLowerCase() || ''}`.trim(), pt: `${p.results[0].value} ${p.results[0].label?.pt?.toLowerCase() || ''}`.trim() } : null,
    },
    case: p.isCaseStudy === false
      ? null
      : {
          client: p.title,
          concept,
          category: p.category,
          sector: loc(p.industry),
          country: p.country,
          services: p.services || [],
          intro: loc(p.intro),
          results: (p.results || []).map((r, i) => ({ value: r.value, label: loc(r.label) || '', signal: i === 0 && !concept })),
          chapters: [
            { key: 'challenge', eyebrow: { en: 'Challenge', pt: 'Desafio' }, paras: paras(p.challenge) },
            { key: 'approach', eyebrow: { en: 'Approach', pt: 'Abordagem' }, paras: paras(p.approach) },
            { key: 'outcome', eyebrow: { en: 'Outcome', pt: 'Resultado' }, paras: paras(p.outcome) },
          ].filter((c) => c.paras && c.paras.en.length),
          blocks: (p.gallery || []).map((g) =>
            g._type === 'paletteBlock'
              ? { kind: 'palette', key: g._key, heading: loc(g.heading), caption: loc(g.caption), swatches: (g.swatches || []).filter((s) => s?.hex) }
              : {
                  kind: 'image',
                  key: g._key,
                  src: sized(g.img, 2000) || LOCAL_SHOTS[p.slug]?.[g.heading?.en] || null,
                  srcSet: srcSet(g.img),
                  width: (!g.img && LOCAL_SHOTS[p.slug]?.[g.heading?.en] && 'full') || g.width || 'full',
                  aspect: (!g.img && LOCAL_SHOTS[p.slug]?.[g.heading?.en] && 'wide') || g.aspect || 'wide',
                  heading: loc(g.heading),
                  caption: loc(g.caption),
                }
          ).concat((LOCAL_EXTRA[p.slug] || []).map((e, i) => ({ kind: 'image', key: `local-${i}`, srcSet: undefined, ...e }))),
          quote: p.quote?.text ? { text: loc(p.quote.text), author: p.quote.author, role: loc(p.quote.role) } : null,
        },
  }
}

/** CMS projects in CMS order, then local works the CMS does not have yet. */
export function mergeWorks(raw) {
  const cms = raw.map(mapProject)
  const slugs = new Set(cms.map((p) => p.work.slug))
  return [...cms.map((p) => p.work), ...localWorks.filter((w) => !slugs.has(w.slug)).map((w) => ({ ...w, teaser: teasers[w.slug] || w.result }))]
}

/** Raw GROQ result. Used at build time (prerender) and in the browser. */
export async function fetchCms() {
  const r = await fetch(`${API}?query=${encodeURIComponent(QUERY)}`)
  if (!r.ok) throw new Error(`Sanity ${r.status}`)
  return (await r.json()).result || []
}
