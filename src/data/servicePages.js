/*
  One landing page per service, at /services/<slug> (and /pt/services/<slug>). Written for search
  in Portuguese first ("design de websites em Aveiro"), with the English mirror.
  DRAFT copy, awaiting Tiago's approval (14 Dec 2026). Only claims the site already makes elsewhere.
*/
export const servicePages = [
  {
    slug: 'brand',
    discipline: 'brand',
    icon: 'brand',
    seo: {
      title: { en: 'Brand design in Aveiro · Rocha Design Studio', pt: 'Design de marca em Aveiro · Rocha Design Studio' },
      description: {
        en: 'Brand strategy, naming and visual identity from a studio in Ílhavo, Aveiro. A system your team can use, from guidelines to a design system.',
        pt: 'Estratégia de marca, naming e identidade visual, a partir de um estúdio em Ílhavo, Aveiro. Um sistema que a sua equipa consegue usar, das normas ao design system.',
      },
    },
    title: { en: 'Brand design in Aveiro.', pt: 'Design de marca em Aveiro.' },
    sub: { en: 'Identities and systems that grow with the business.', pt: 'Identidades e sistemas que crescem com o negócio.' },
    intro: {
      en: 'We work out the strategy, the name and the visual identity, then turn it into a system your team can use every day: guidelines, templates and a design system for digital.',
      pt: 'Trabalhamos a estratégia, o nome e a identidade visual, e transformamos tudo num sistema que a sua equipa usa no dia a dia: normas, modelos e um design system para o digital.',
    },
    // One real excerpt per phase, from the published cases (text pulled live from the case, never rewritten).
    excerpts: [
      { phase: 0, slug: 'illiabum', local: 'beat', n: 0, img: '/works/illiabum/site-scroll-poster.jpg' },
      { phase: 1, slug: 'zaplyze', cms: 'approach', n: 0 },
      { phase: 2, slug: 'illiabum', local: 'beat', n: 1, img: '/works/illiabum/ds-9.webp' },
      { phase: 3, slug: 'illiabum', local: 'beat', n: 3, img: '/works/illiabum/site-kit.webp' },
    ],
    caps: [
      { en: 'Brand strategy', pt: 'Estratégia de marca' },
      { en: 'Naming', pt: 'Naming' },
      { en: 'Visual identity', pt: 'Identidade visual' },
      { en: 'Design systems', pt: 'Design systems' },
      { en: 'Guidelines', pt: 'Normas de marca' },
    ],
  },
  {
    slug: 'product',
    discipline: 'product',
    icon: 'product',
    seo: {
      title: { en: 'Product and UX/UI design · Rocha Design Studio', pt: 'Design de produto e UX/UI · Rocha Design Studio' },
      description: {
        en: 'Research, UX/UI, prototypes and design systems for digital products. A design and product studio in Aveiro, Portugal.',
        pt: 'Pesquisa, UX/UI, protótipos e design systems para produtos digitais. Estúdio de design e produto em Aveiro.',
      },
    },
    title: { en: 'Product and UX/UI design.', pt: 'Design de produto e UX/UI.' },
    sub: { en: 'Interfaces and design systems for digital products.', pt: 'Interfaces e design systems para produtos digitais.' },
    intro: {
      en: 'From research to a tested prototype, then a design system developers can build from. AI speeds up exploration and prototypes. The decisions stay with people.',
      pt: 'Da pesquisa a um protótipo testado, e depois a um design system a partir do qual se constrói. A IA acelera a exploração e os protótipos. As decisões ficam com pessoas.',
    },
    excerpts: [
      { phase: 0, slug: 'zaplyze', cms: 'challenge', n: 0 },
      { phase: 1, slug: 'nevo', cms: 'approach', n: 0 },
      { phase: 2, slug: 'illiabum', local: 'beat', n: 1, img: '/works/illiabum/ds-13.webp' },
      { phase: 3, slug: 'nevo', cms: 'outcome', n: 0 },
    ],
    caps: [
      { en: 'Research', pt: 'Pesquisa' },
      { en: 'UX/UI', pt: 'UX/UI' },
      { en: 'Prototyping', pt: 'Protótipos' },
      { en: 'Design systems', pt: 'Design systems' },
      { en: 'Usability tests', pt: 'Testes de usabilidade' },
    ],
  },
  {
    slug: 'websites',
    discipline: 'web',
    icon: 'web',
    seo: {
      title: { en: 'Website design in Aveiro · Rocha Design Studio', pt: 'Design de websites em Aveiro · Rocha Design Studio' },
      description: {
        en: 'Fast, editable websites and online stores, designed and built in-house in Framer, Shopify or Webflow. A studio in Ílhavo, Aveiro.',
        pt: 'Websites e lojas online rápidos e editáveis, desenhados e construídos em casa em Framer, Shopify ou Webflow. Estúdio em Ílhavo, Aveiro.',
      },
    },
    title: { en: 'Website design in Aveiro.', pt: 'Design de websites em Aveiro.' },
    sub: { en: 'Fast, editable websites. Designed and built in-house.', pt: 'Websites rápidos e editáveis, desenhados e construídos em casa.' },
    intro: {
      en: 'Websites and online stores designed and built by the same team, in Framer, Shopify or Webflow. We hand them over ready for your team to edit, without calling us for every change.',
      pt: 'Websites e lojas online desenhados e construídos pela mesma equipa, em Framer, Shopify ou Webflow. Entregamos prontos para a sua equipa editar, sem nos ter de ligar a cada alteração.',
    },
    excerpts: [
      { phase: 0, slug: 'ecoxperience', cms: 'challenge', n: 1, img: '/works/ecoxperience/store-collection.webp' },
      { phase: 1, slug: 'piri-piri-co', cms: 'approach', n: 0 },
      { phase: 2, slug: 'ecoxperience', cms: 'approach', n: 0, img: '/works/ecoxperience/store-product.webp' },
      { phase: 3, slug: 'illiabum', local: 'beat', n: 3, img: '/works/illiabum/mobile-home.webp' },
    ],
    caps: [
      { en: 'Websites', pt: 'Websites' },
      { en: 'Online stores', pt: 'Lojas online' },
      { en: 'Framer', pt: 'Framer' },
      { en: 'Shopify', pt: 'Shopify' },
      { en: 'Webflow', pt: 'Webflow' },
    ],
  },
  {
    slug: 'automation',
    discipline: 'automation',
    icon: 'automation',
    seo: {
      title: { en: 'AI and automation for business · Rocha Design Studio', pt: 'Automação e IA para empresas · Rocha Design Studio' },
      description: {
        en: 'AI agents and n8n workflows that take repetitive work off your team, connected to the tools you already use. Studio in Aveiro, Portugal.',
        pt: 'Agentes de IA e fluxos n8n que tiram trabalho repetitivo à sua equipa, ligados às ferramentas que já usa. Estúdio em Aveiro.',
      },
    },
    title: { en: 'AI and automation for business.', pt: 'Automação e IA para empresas.' },
    sub: { en: 'AI and no-code workflows that remove busywork.', pt: 'Fluxos com IA e no-code que eliminam trabalho repetitivo.' },
    intro: {
      en: 'AI agents and n8n workflows that take over repetitive work, connected to the tools your team already uses. You decide what to automate. A person checks what goes out.',
      pt: 'Agentes de IA e fluxos n8n que ficam com o trabalho repetitivo, ligados às ferramentas que a sua equipa já usa. Decide o que automatizar. Uma pessoa revê o que sai.',
    },
    excerpts: [
      { phase: 0, slug: 'illiabum', local: 'intro', img: '/works/illiabum/site-scroll-poster.jpg' },
      { phase: 1, slug: 'ecoxperience', cms: 'approach', n: 3, img: '/works/ecoxperience/store-values.webp' },
      { phase: 2, slug: 'illiabum', local: 'beat', n: 2, pipeline: true },
      { phase: 3, slug: 'ecoxperience', cms: 'outcome', n: 1, img: '/works/ecoxperience/store-campaign.webp' },
    ],
    caps: [
      { en: 'AI agents', pt: 'Agentes de IA' },
      { en: 'n8n workflows', pt: 'Fluxos n8n' },
      { en: 'Integrations', pt: 'Integrações' },
      { en: 'Internal tools', pt: 'Ferramentas internas' },
      { en: 'Reporting', pt: 'Relatórios' },
    ],
  },
]

export const servicePage = (slug) => servicePages.find((s) => s.slug === slug)
