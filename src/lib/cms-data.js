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
    'The composer, the heart of the app': '/works/zaplyze/z2-composer-r.webp',
    'The week at a glance': '/works/zaplyze/z2-semana-v3.webp',
    'Each client, its own world': '/works/zaplyze/z2-clientes-r.webp',
    'AI that suggests, not decides': '/works/zaplyze/z2-ia-r.webp',
    'Two themes, one system': '/works/zaplyze/z2-temas-r.webp',
  },
  // From the Nevo boards (landing, bento, app screens).
  nevo: {
    'Everything one tap away': '/works/nevo/ecras-app.webp',
    'One app, many capabilities': '/works/nevo/bento.webp',
    'From small screen to large': '/works/nevo/landing-ecra.webp',
  },
}

// Caption overrides for gallery shots whose Sanity text describes the old V1 screens (heading kept, keyed by English heading).
// Remove an entry once the caption is updated in Sanity.
const LOCAL_CAPTIONS = {
  zaplyze: {
    'The composer, the heart of the app': { en: 'Every post has one page: where it goes and in which format, the caption, the team’s comments and a checklist of what is still missing.', pt: 'Cada post tem uma página: onde sai e em que formato, a legenda, os comentários da equipa e uma lista do que ainda falta.' },
    'Each client, its own world': { en: 'All brands in one table: who the client contact is, and how many posts are in draft, in review, scheduled and live.', pt: 'Todas as marcas numa tabela: quem é o contacto no cliente e quantos posts estão em rascunho, em revisão, agendados e publicados.' },
  },
}

// Where Sanity gallery blocks go (keyed by English heading): after paragraph `p` of chapter `ch`, like LOCAL_EXTRA.
// Rhythm rule (Tiago, Dec 2026): text > image > text > image > image… one or two image rows per text beat, never more.
const LOCAL_PLACE = {
  zaplyze: {
    // Replaced by the palette video and the upright two-themes image (LOCAL_EXTRA); false hides the Sanity block.
    'The identity': false,
    'Two themes, one system': false,
    'The composer, the heart of the app': { ch: 'approach', p: 1 },
    'The week at a glance': { ch: 'approach', p: 3 },
    'AI that suggests, not decides': { ch: 'approach', p: 4, width: 'half', aspect: 'photo' }, // pairs with the AI-in-brand-voice video
    'Each client, its own world': { ch: 'outcome', p: 0 },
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
    // Screens from the V2 Figma (Zaplyze page, Dec 2026), composed in the case style. Demo brand: Olive & Ember.
    x('/works/zaplyze/z2-home-r.webp',
      { en: 'Density, made legible', pt: 'Densidade legível' },
      { en: 'Home: the month’s content plan, what goes out in the next ten working days, what waits for approval and reach, on one screen.', pt: 'A página inicial: o plano de conteúdos do mês, o que sai nos próximos dez dias úteis, o que espera aprovação e o alcance, num só ecrã.' },
      { ch: 'challenge', p: 1 }),
    // Brand palette as a 2:3 motion piece (motion-render/out/web/c01-palette), next to the same card in both themes.
    xv('/works/zaplyze/v-paleta',
      { en: 'The palette', pt: 'A paleta' },
      { en: 'Six colours, from White to Night: Zaplyze Orange for actions, Ember as the accent on dark, Peach for highlights.', pt: 'Seis cores, do branco ao Night: o laranja Zaplyze para as ações, o Ember como destaque no escuro, o Peach para os realces.' },
      { ch: 'approach', p: 0 }, 'half', 'upright'),
    x('/works/zaplyze/z2-temas-alto.webp',
      { en: 'Two themes, one system', pt: 'Dois temas, um sistema' },
      { en: 'The same card in light and in dark: the colours change, the structure stays.', pt: 'O mesmo cartão em claro e em escuro: as cores mudam, a estrutura fica.' },
      { ch: 'approach', p: 0 }, 'half', 'upright'),
    x('/works/zaplyze/z2-semana-feeds.webp',
      { en: 'The week, feed by feed', pt: 'A semana, feed a feed' },
      { en: 'Posts per account and per day, then every post of the week as a dot: what is scheduled and what still waits for the client’s approval.', pt: 'Os posts por conta e por dia e, por baixo, cada post da semana como um ponto: o que está agendado e o que ainda espera pela aprovação do cliente.' },
      { ch: 'approach', p: 1 }, 'half', 'square'),
    x('/works/zaplyze/z2-agendar-painel-r.webp',
      { en: 'When it goes out', pt: 'Quando sai' },
      { en: 'Scheduling shows busy days and crowded weeks before you pick the dates, and who approves.', pt: 'O agendamento mostra os dias cheios e as semanas apertadas antes de escolher as datas, e quem aprova.' },
      { ch: 'approach', p: 1 }, 'half', 'square'),
    x('/works/zaplyze/z2-brand-kit-r.webp',
      { en: 'The brand kit', pt: 'O brand kit' },
      { en: 'Voice, look and hashtags for each client, with the rules AI Studio follows in every caption.', pt: 'Voz, imagem e hashtags de cada cliente, com as regras que o AI Studio segue em cada legenda.' },
      { ch: 'approach', p: 2 }),
    x('/works/zaplyze/z2-voz-2.webp',
      { en: 'Voice as rules', pt: 'A voz como regras' },
      { en: 'Tone, call to action, rhythm, what to avoid and local words, written as rules the team can edit.', pt: 'Tom, chamada à ação, ritmo, o que evitar e palavras locais, escritos como regras que a equipa pode editar.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    x('/works/zaplyze/z2-portal-2.webp',
      { en: 'The client’s side', pt: 'O lado do cliente' },
      { en: 'The client portal shows the approver only what needs them, and the plan for launch day.', pt: 'O portal do cliente mostra a quem aprova só o que precisa dele, e o plano do dia de lançamento.' },
      { ch: 'approach', p: 2 }, 'half', 'square'),
    // 3:2 motion pieces (motion-render/out/web/3x2), in pairs. Demo data: a made-up coffee brand.
    xv('/works/zaplyze/v-plan-alto',
      { en: 'Plan with the team', pt: 'Planear com a equipa' },
      { en: 'Posts move across the week, approvals and review rounds sit next to them, and you see who is working on what.', pt: 'Os posts mudam de dia na semana, as aprovações e as rondas de revisão ficam ao lado, e vê-se quem está a trabalhar em quê.' },
      { ch: 'approach', p: 3 }, 'half', 'upright'),
    xv('/works/zaplyze/v-equipa',
      { en: 'The team, live', pt: 'A equipa, em direto' },
      { en: 'Who approved, moved or uploaded what, as it happens, and the final art arriving from the designer.', pt: 'Quem aprovou, mudou ou enviou o quê, à medida que acontece, e a arte final a chegar do designer.' },
      { ch: 'approach', p: 3 }, 'half', 'upright'),
    xv('/works/zaplyze/v-ai-brand',
      { en: 'AI in the brand’s voice', pt: 'IA na voz da marca' },
      { en: 'Captions written in the voice set for each brand, with the paid boost checked against the plan.', pt: 'Legendas escritas na voz definida para cada marca, com o impulso pago comparado com o plano.' },
      { ch: 'approach', p: 4 }, 'half', 'photo'),
    xv('/works/zaplyze/ai-key',
      { en: 'Your own AI keys', pt: 'As suas chaves de IA' },
      { en: 'Connecting an Anthropic or OpenAI key in settings: encrypted before it is stored, checked once with the provider, and AI Studio stops spending Zaplyze credits.', pt: 'Ligar uma chave da Anthropic ou da OpenAI nas definições: cifrada antes de ser guardada, verificada uma vez com o fornecedor, e o AI Studio deixa de gastar créditos do Zaplyze.' },
      { ch: 'approach', p: 4 }),
    xv('/works/zaplyze/v-ship',
      { en: 'Going out, live', pt: 'A sair, em direto' },
      { en: 'The day’s queue as it publishes, and the team’s activity as it happens.', pt: 'A fila do dia à medida que publica, e a atividade da equipa no momento.' },
      { ch: 'outcome', p: 0 }, 'half', 'photo'),
    xv('/works/zaplyze/v-go-live',
      { en: 'Reach and auto-publish', pt: 'Alcance e publicação automática' },
      { en: 'Reach across channels, approved posts going out on their own, and final art arriving from the designer.', pt: 'O alcance por canal, os posts aprovados a sair sozinhos e a arte final a chegar do designer.' },
      { ch: 'outcome', p: 0 }, 'half', 'photo'),
    x('/works/zaplyze/z2-sistema-r.webp',
      { en: 'Every screen, one system', pt: 'Todos os ecrãs, um sistema' },
      { en: 'Home, composer, calendar, AI Studio, brand kit, brands and the client portal, in dark and light.', pt: 'Página inicial, composer, calendário, AI Studio, brand kit, marcas e portal do cliente, em escuro e em claro.' },
      { ch: 'challenge', p: 2 }),
    x('/works/zaplyze/z2-telemoveis.webp',
      { en: 'On mobile too', pt: 'Também no telemóvel' },
      { en: 'The day at a glance, approving a post on the go and the week by day, on the phone.', pt: 'O dia num relance, aprovar um post em movimento e a semana dia a dia, no telemóvel.' },
      { ch: 'outcome', p: 1 }),
  ],
}

// Case covers built in Figma (Rocha Design Studio | Mockups, page "Capas v3 · Claude", Dec 2026).
// They win over the Sanity cover until Tiago uploads them there.
const LOCAL_COVERS = {
  ecoxperience: '/works/ecoxperience/capa3',
  nevo: '/works/nevo/capa2',
  zaplyze: '/works/zaplyze/capa6', // V2 (Dec 2026): the whole app, sidebar shell included, on orange with the brand Z in a darker tone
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
              ? { kind: 'palette', key: g._key, heading: loc(g.heading), caption: loc(g.caption), swatches: (g.swatches || []).filter((s) => s?.hex), after: LOCAL_PLACE[p.slug]?.[g.heading?.en] }
              : {
                  kind: 'image',
                  key: g._key,
                  src: sized(g.img, 2000) || LOCAL_SHOTS[p.slug]?.[g.heading?.en] || null,
                  srcSet: srcSet(g.img),
                  width: LOCAL_PLACE[p.slug]?.[g.heading?.en]?.width || (!g.img && LOCAL_SHOTS[p.slug]?.[g.heading?.en] && 'full') || g.width || 'full',
                  aspect: LOCAL_PLACE[p.slug]?.[g.heading?.en]?.aspect || (!g.img && LOCAL_SHOTS[p.slug]?.[g.heading?.en] && 'wide') || g.aspect || 'wide',
                  heading: loc(g.heading),
                  caption: (!g.img && LOCAL_CAPTIONS[p.slug]?.[g.heading?.en]) || loc(g.caption),
                  after: LOCAL_PLACE[p.slug]?.[g.heading?.en],
                }
          ).filter((b) => LOCAL_PLACE[p.slug]?.[b.heading?.en] !== false).concat((LOCAL_EXTRA[p.slug] || []).map((e, i) => ({ kind: 'image', key: `local-${i}`, srcSet: undefined, ...e }))),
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
