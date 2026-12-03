// Site content for the Rocha prototype, EN + PT.
// EN source: brand/tom-de-voz-e-copy.md, section 8 (v0). PT for hero, services, method intro
// and contact is from the same doc; the rest of the PT is a draft translation (review).
//
// A value is either a plain string (same in both languages) or { en, pt }.
//
// PLACEHOLDERS
// Anything wrapped in tbc() is NOT confirmed by the studio yet. It renders with a dashed
// outline and a "TBC" mark (see <Tbc> in components/ui.jsx). Confirm, then unwrap.

/** Mark a value as "to be confirmed". */
export const tbc = (value, note) => ({ tbc: true, value, note })

export const studio = {
  name: 'Rocha',
  place: 'Ílhavo, Aveiro',
  timeZone: 'Europe/Lisbon',
  // TODO confirm: final contact address
  email: tbc('hello@rochadesign.pt', 'Contact email not confirmed'),
  // TODO confirm: only use if the studio can keep it
  replyTime: tbc({ en: '48 hours', pt: '48 horas' }, 'Reply time is a suggestion in the copy doc'),
  // TODO confirm: only show what is true. Update when the calendar changes.
  availability: tbc({ en: 'Booking projects from January', pt: 'A aceitar projetos a partir de janeiro' }, 'Set the real availability'),
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Behance', href: 'https://www.behance.net' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
}

// Interface strings
export const ui = {
  nav: {
    home: { en: 'Home', pt: 'Início' },
    work: { en: 'Work', pt: 'Trabalho' },
    services: { en: 'Services', pt: 'Serviços' },
    approach: { en: 'Approach', pt: 'Método' },
    studio: { en: 'Studio', pt: 'Estúdio' },
    sprint: { en: 'Sprint', pt: 'Sprint' },
    contact: { en: 'Contact', pt: 'Contacto' },
    menu: { en: 'Menu', pt: 'Menu' },
    openMenu: { en: 'Open menu', pt: 'Abrir menu' },
    closeMenu: { en: 'Close menu', pt: 'Fechar menu' },
    language: { en: 'Language', pt: 'Idioma' },
    skip: { en: 'Skip to content', pt: 'Saltar para o conteúdo' },
  },
  cta: {
    start: { en: 'Start a project', pt: 'Começar um projeto' },
    seeWork: { en: 'See work', pt: 'Ver trabalho' },
    viewCase: { en: 'View case', pt: 'Ver caso' },
    bookSprint: { en: 'Book a sprint', pt: 'Marcar um sprint' },
    send: { en: 'Send', pt: 'Enviar' },
    writeAgain: { en: 'Write again', pt: 'Escrever outra vez' },
    back: { en: 'Back to work', pt: 'Voltar ao trabalho' },
  },
  basedIn: { en: 'Based in', pt: 'Estamos em' },
  scroll: { en: 'Scroll', pt: 'Scroll' },
  caseStudy: { en: 'Case study', pt: 'Caso' },
  nextProject: { en: 'Next project', pt: 'Próximo projeto' },
  caseSoon: { en: 'The full case study is being written. Ask us about it.', pt: 'O caso completo está a ser escrito. Pergunte-nos por ele.' },
  imageSoon: { en: 'image to come', pt: 'imagem em breve' },
  facts: {
    client: { en: 'Client', pt: 'Cliente' },
    sector: { en: 'Sector', pt: 'Setor' },
    platform: { en: 'Platform', pt: 'Plataforma' },
    year: { en: 'Year', pt: 'Ano' },
    services: { en: 'Services', pt: 'Serviços' },
  },
  form: {
    name: { en: 'Name', pt: 'Nome' },
    email: { en: 'Email', pt: 'Email' },
    message: { en: 'What are you building?', pt: 'O que está a construir?' },
    sent: { en: 'Thanks. This is a prototype, so nothing was sent.', pt: 'Obrigado. Isto é um protótipo, por isso nada foi enviado.' },
    replyLead: { en: 'We reply within', pt: 'Respondemos em' },
  },
  footer: {
    studio: { en: 'Studio', pt: 'Estúdio' },
    contact: { en: 'Contact', pt: 'Contacto' },
    follow: { en: 'Follow', pt: 'Seguir' },
    privacy: { en: 'Privacy', pt: 'Privacidade' },
  },
}

export const hero = {
  eyebrow: { en: 'AI-native design and product studio', pt: 'Estúdio de design e produto, AI-native' },
  title: { en: 'We build what’s next.', pt: 'Construímos o que vem a seguir.' },
  sub: {
    en: 'We turn complex problems into simple digital products, with AI built into how we work.',
    pt: 'Transformamos problemas complexos em produtos digitais simples, com IA integrada na forma como trabalhamos.',
  },
}

// Draft line, not in copy doc v0. Does not repeat the hero eyebrow on purpose.
export const statement = {
  lead: { en: 'One team, from first sketch to launch.', pt: 'Uma equipa, do primeiro esboço ao lançamento.' },
  text: {
    en: 'Brand, product, web and automation under one roof, so nothing gets lost between the people who design it and the people who build it.',
    pt: 'Marca, produto, web e automação na mesma casa, para que nada se perca entre quem desenha e quem constrói.',
  },
}

// Client strip under the statement. Names come from the work list. Swap for SVG logos when the studio has them.
export const clients = {
  label: { en: 'Clients and partners', pt: 'Clientes e parceiros' },
  names: ['Ecoxperience', 'Zaplyze', 'Tablō', 'Tenure', 'Bombeiros de Ílhavo', 'Materia'],
}

// TODO collect: real quotes, with permission. Until then each one renders as a TBC placeholder.
export const testimonials = [
  {
    quote: tbc({ en: '[One or two lines from the client about the result, in their words.]', pt: '[Uma ou duas linhas do cliente sobre o resultado, nas palavras dele.]' }, 'Ask Ecoxperience for a quote'),
    name: tbc('Name Surname', 'Person at Ecoxperience'),
    role: { en: 'Founder, Ecoxperience', pt: 'Fundador(a), Ecoxperience' },
  },
  {
    quote: tbc({ en: '[One or two lines about working with the studio: speed, clarity, what changed.]', pt: '[Uma ou duas linhas sobre trabalhar com o estúdio: rapidez, clareza, o que mudou.]' }, 'Ask Bombeiros de Ílhavo for a quote'),
    name: tbc('Name Surname', 'Person at Bombeiros de Ílhavo'),
    role: { en: 'Board, Bombeiros de Ílhavo', pt: 'Direção, Bombeiros de Ílhavo' },
  },
]

// Studio section. Draft copy, review.
export const about = {
  eyebrow: { en: 'Studio', pt: 'Estúdio' },
  lead: { en: 'Small on purpose.', pt: 'Pequenos de propósito.' },
  title: { en: 'You talk to the people doing the work.', pt: 'Fala com quem faz o trabalho.' },
  body: {
    en: 'Rocha was founded by Tiago Rocha, a designer from Ílhavo. We bring in specialists per project and keep the core team small, so decisions are fast and nothing is lost in hand-offs.',
    pt: 'O Rocha foi fundado pelo Tiago Rocha, designer de Ílhavo. Juntamos especialistas por projeto e mantemos a equipa principal pequena, para que as decisões sejam rápidas e nada se perca pelo caminho.',
  },
  founder: { en: 'Tiago Rocha, founder and designer', pt: 'Tiago Rocha, fundador e designer' },
  aiTitle: { en: 'Where AI actually helps', pt: 'Onde a IA ajuda de facto' },
  // Concrete practices, not claims. Edit to match how the studio really works.
  ai: [
    {
      name: { en: 'Research', pt: 'Pesquisa' },
      line: { en: 'Interviews, reviews and support tickets synthesised in hours, so the workshop starts from evidence.', pt: 'Entrevistas, reviews e pedidos de suporte sintetizados em horas, para o workshop começar com dados.' },
    },
    {
      name: { en: 'Prototypes', pt: 'Protótipos' },
      line: { en: 'Working prototypes in code from the first week, tested with real people instead of described in decks.', pt: 'Protótipos a funcionar em código desde a primeira semana, testados com pessoas em vez de descritos em apresentações.' },
    },
    {
      name: { en: 'Automation', pt: 'Automação' },
      line: { en: 'Agents and n8n workflows that take over the repetitive work after launch: orders, reports, follow-ups.', pt: 'Agentes e fluxos n8n que ficam com o trabalho repetitivo depois do lançamento: encomendas, relatórios, follow-ups.' },
    },
  ],
}

export const sections = {
  work: { eyebrow: { en: 'Selected work', pt: 'Trabalho' }, title: { en: 'Products people use.', pt: 'Produtos que as pessoas usam.' }, sub: { en: 'Brands that hold up.', pt: 'Marcas que aguentam.' } },
  services: { eyebrow: { en: 'What we do', pt: 'O que fazemos' }, title: { en: 'Four disciplines.', pt: 'Quatro disciplinas.' }, sub: { en: 'One team.', pt: 'Uma equipa.' } },
  method: { eyebrow: { en: 'How we work', pt: 'Como trabalhamos' } },
  sprint: { eyebrow: { en: 'Start here', pt: 'Comece aqui' } },
  testimonials: { eyebrow: { en: 'In their words', pt: 'Nas palavras deles' } },
  contact: { eyebrow: { en: 'Contact', pt: 'Contacto' } },
  faq: { eyebrow: { en: 'Questions', pt: 'Perguntas' }, title: { en: 'Straight answers.', pt: 'Respostas diretas.' }, sub: { en: 'To what people ask before a first call.', pt: 'Ao que nos perguntam antes de uma primeira conversa.' } },
}

export const services = [
  {
    name: { en: 'Brand', pt: 'Marca' },
    line: { en: 'Identities and systems that scale with the business.', pt: 'Identidades e sistemas que crescem com o negócio.' },
    icon: 'brand',
    caps: ['Brand strategy', 'Naming', 'Visual identity', 'Design systems', 'Guidelines'],
    tags: ['Identity', 'Design systems', 'Guidelines'],
    image: '/works/bvilhavo.webp',
    caption: 'Bombeiros de Ílhavo',
  },
  {
    name: { en: 'Product', pt: 'Produto' },
    line: { en: 'Interfaces and design systems for digital products.', pt: 'Interfaces e design systems para produtos digitais.' },
    icon: 'product',
    caps: ['Research', 'UX/UI', 'Prototyping', 'Design systems', 'Usability tests'],
    tags: ['UX/UI', 'Prototyping', 'Research'],
    image: '/works/nevo.png',
    caption: 'Nevo',
  },
  {
    name: { en: 'Web', pt: 'Web' },
    line: { en: 'Fast, editable websites. Designed and built in-house.', pt: 'Websites rápidos e editáveis, desenhados e construídos em casa.' },
    icon: 'web',
    caps: ['Websites', 'E-commerce', 'Framer', 'Shopify', 'Webflow'],
    tags: ['Framer', 'Shopify', 'Webflow'],
    image: '/works/ecoxperience.webp',
    caption: 'Ecoxperience',
  },
  {
    name: { en: 'Automation', pt: 'Automação' },
    line: { en: 'AI and no-code workflows that remove busywork.', pt: 'Fluxos com IA e no-code que eliminam trabalho repetitivo.' },
    icon: 'automation',
    caps: ['AI agents', 'n8n workflows', 'Integrations', 'Internal tools', 'Reporting'],
    tags: ['AI agents', 'n8n', 'Integrations'],
    image: '/works/tablo.webp',
    caption: 'Tablō',
  },
]

export const method = {
  title: { en: 'Signal to system.', pt: 'Do sinal ao sistema.' },
  intro: {
    en: 'Four steps, one team, no hand-offs. AI is part of every step: we explore more, prototype faster and decide with real data.',
    pt: 'Quatro passos, uma equipa, sem passagens de testemunho. A IA está em todos os passos: exploramos mais, prototipamos mais depressa e decidimos com dados reais.',
  },
  steps: [
    { n: '01', icon: 'signal', name: { en: 'Signal', pt: 'Sinal' }, line: { en: 'We listen, map the business and find the real problem.', pt: 'Ouvimos, mapeamos o negócio e encontramos o problema real.' } },
    { n: '02', icon: 'shape', name: { en: 'Shape', pt: 'Forma' }, line: { en: 'Strategy and design. AI speeds up exploration and prototypes.', pt: 'Estratégia e design. A IA acelera a exploração e os protótipos.' } },
    { n: '03', icon: 'build', name: { en: 'Build', pt: 'Construção' }, line: { en: 'We write the code, automate the busywork and launch it.', pt: 'Escrevemos o código, automatizamos o repetitivo e lançamos.' } },
    { n: '04', icon: 'system', name: { en: 'System', pt: 'Sistema' }, line: { en: 'We measure, iterate and hand over a system you control.', pt: 'Medimos, iteramos e entregamos um sistema que controla.' } },
  ],
}

// Short card lines: a few words to open the appetite. The full line (CMS tagline) stays on the case page.
export const teasers = {
  ecoxperience: { en: 'A store as good as the product.', pt: 'Uma loja à altura do produto.' },
  nevo: { en: 'A generation’s money, in one app.', pt: 'O dinheiro de uma geração, numa app.' },
  zaplyze: { en: 'Social media, rebuilt from scratch.', pt: 'Redes sociais, refeitas de raiz.' },
  'piri-piri-co': { en: 'All the heat, none of the chaos.', pt: 'Todo o picante, sem o caos.' },
  tablo: { en: 'Reservations, run by AI.', pt: 'Reservas geridas por IA.' },
  tenure: { en: 'A whole trip in one email.', pt: 'Uma viagem inteira num email.' },
  'bombeiros-ilhavo': { en: '130 years, finally online.', pt: '130 anos, finalmente online.' },
  materia: { en: 'Waste, turned into material.', pt: 'Resíduos feitos matéria.' },
  illiabum: { en: 'Ílhavo, every week.', pt: 'Ílhavo, todas as semanas.' },
}

// Case lines follow "Name. Result."
export const works = [
  {
    slug: 'illiabum',
    name: 'Illiabum Clube',
    sector: { en: 'Sport · Basketball club', pt: 'Desporto · Clube de basquetebol' },
    country: 'Portugal',
    result: { en: 'An 83-year-old club, live every week.', pt: 'Um clube com 83 anos, em jogo todas as semanas.' },
    // Capture of illiabumclube.pt (Dec 2026)
    image: '/works/illiabum/cover.webp',
    tags: ['Brand', 'Web', 'Automation'],
    year: '2026',
  },
  {
    slug: 'ecoxperience',
    name: 'Ecoxperience',
    sector: { en: 'Sustainable goods', pt: 'Bens sustentáveis' },
    country: 'Portugal',
    result: { en: 'A checkout rebuilt from scratch.', pt: 'Um checkout refeito de raiz.' },
    // TODO confirm: +300% figure and period (source: Figma, current site)
    metric: tbc({ en: '+300% online sales', pt: '+300% vendas online' }, 'Confirm number and period before publishing'),
    image: '/works/ecoxperience.webp',
    tags: ['E-commerce', 'Web', 'Automation'],
    year: '2023',
  },
  {
    slug: 'tablo',
    name: 'Tablō',
    sector: { en: 'Hospitality', pt: 'Restauração e hotelaria' },
    country: tbc('Portugal', 'Confirm the client country'),
    result: { en: 'AI-powered reservations for restaurants and hospitality.', pt: 'Reservas com IA para restaurantes e hotelaria.' },
    image: '/works/tablo.webp',
    tags: ['Product', 'AI'],
    year: '2023',
  },
  {
    slug: 'tenure',
    name: 'Tenure',
    sector: { en: 'Travel', pt: 'Viagens' },
    country: tbc('Portugal', 'Confirm the client country'),
    result: { en: 'Trip planning reduced to one email and a boarding pass.', pt: 'Planear uma viagem reduzido a um email e um cartão de embarque.' },
    image: '/works/tenure.webp',
    tags: ['Product', 'Brand'],
    year: '2023',
  },
  {
    slug: 'nevo',
    name: 'Nevo',
    sector: { en: 'Digital banking (concept)', pt: 'Banca digital (conceito)' },
    country: 'Portugal',
    result: { en: 'Personal finance in a single, calm interface.', pt: 'Finanças pessoais numa só interface, calma.' },
    image: '/works/nevo.png',
    tags: ['Product', 'Fintech'],
    year: '2024',
  },
  {
    slug: 'bombeiros-ilhavo',
    name: 'Bombeiros de Ílhavo',
    sector: { en: 'Non-profit · Emergency services', pt: 'Associação · Bombeiros' },
    country: 'Portugal',
    result: { en: 'A 130-year-old institution, finally online.', pt: 'Uma instituição com 130 anos, finalmente online.' },
    image: '/works/bvilhavo.webp',
    tags: ['Web', 'Brand'],
    year: '2024',
  },
  {
    slug: 'materia',
    name: 'Materia',
    sector: { en: 'Circular economy · Materials', pt: 'Economia circular · Materiais' },
    country: tbc('Portugal', 'Confirm the client country'),
    result: { en: 'Turning organic waste into engineered materials.', pt: 'Resíduos orgânicos transformados em materiais de engenharia.' },
    // TODO: no Materia image in public/works yet. Shows a generated dot field until one is added.
    image: null,
    tags: ['Brand', 'Web'],
    year: '2025',
  },
]

export const proof = [
  // TODO confirm: "40+" comes from Figma
  { value: tbc(40, '40+ products shipped, from Figma'), suffix: '+', label: { en: 'Products shipped', pt: 'Produtos lançados' } },
  { text: 'Framer Expert', label: { en: 'Verified', pt: 'Verificado' } },
  { text: { en: 'Portugal + abroad', pt: 'Portugal + fora' }, label: { en: 'Clients', pt: 'Clientes' } },
]

export const sprint = {
  name: 'Product sprint',
  duration: { en: '2 weeks', pt: '2 semanas' },
  line: { en: 'From problem to tested prototype in two weeks.', pt: 'Do problema ao protótipo testado em duas semanas.' },
  labels: { duration: { en: 'Duration', pt: 'Duração' }, price: { en: 'Price', pt: 'Preço' }, includes: { en: 'You get', pt: 'Inclui' } },
  // Draft list, not in copy doc v0
  includes: [
    { en: 'Problem framing workshop', pt: 'Workshop para definir o problema' },
    { en: 'Clickable prototype', pt: 'Protótipo clicável' },
    { en: 'Tests with real users', pt: 'Testes com utilizadores reais' },
    { en: 'Build plan and estimate', pt: 'Plano de construção e estimativa' },
  ],
  // TODO confirm: base price not decided by the studio
  price: tbc({ en: 'From €X,XXX', pt: 'Desde X.XXX €' }, 'Sprint base price not set'),
  // Draft answers, review with the studio before publishing.
  faqTitle: { en: 'Before you book', pt: 'Antes de marcar' },
  faq: [
    {
      q: { en: 'Who is it for?', pt: 'Para quem é?' },
      a: { en: 'Teams with an idea or a problem that is not yet clear enough to build. Startups before a first version, companies before a big rebuild.', pt: 'Equipas com uma ideia ou um problema ainda pouco claro para construir. Startups antes da primeira versão, empresas antes de uma grande reconstrução.' },
    },
    {
      q: { en: 'What is not included?', pt: 'O que não está incluído?' },
      a: { en: 'Production code, a full brand identity and ongoing support. Those come after, if the sprint shows they are worth it.', pt: 'Código de produção, identidade de marca completa e suporte contínuo. Isso vem depois, se o sprint mostrar que vale a pena.' },
    },
    {
      q: { en: 'What do you need from us?', pt: 'O que precisam de nós?' },
      a: { en: 'One decision-maker for the kick-off workshop and the final review, and access to a few real users for the tests.', pt: 'Uma pessoa que decide, no workshop inicial e na revisão final, e acesso a alguns utilizadores reais para os testes.' },
    },
    {
      q: { en: 'What happens after?', pt: 'O que acontece depois?' },
      a: { en: 'You keep the prototype, the findings and a build plan with an estimate. Build it with us, with your team, or not at all.', pt: 'Fica com o protótipo, as conclusões e um plano de construção com estimativa. Construa connosco, com a sua equipa, ou não construa.' },
    },
  ],
}

// General FAQ (Lavva-style). Draft answers; every figure the studio has not set is tbc().
// An answer can be a list of parts so a placeholder can sit inside a sentence.
export const faq = [
  {
    q: { en: 'How do I know if you’re the right studio for us?', pt: 'Como sei se são o estúdio certo para nós?' },
    a: { en: 'If you want brand, product and code from the same small team, and to talk to the people doing the work. If you need a large team on site, or only extra hands for production, we are probably not the right fit, and we will say so.', pt: 'Se quer marca, produto e código feitos pela mesma equipa pequena, e falar com quem faz o trabalho. Se precisa de uma equipa grande no local, ou só de mãos extra para produção, provavelmente não somos a escolha certa, e dizemos-lho.' },
  },
  {
    q: { en: 'How much does it cost?', pt: 'Quanto custa?' },
    a: [
      { en: 'It depends on scope. Most projects sit between ', pt: 'Depende do âmbito. A maioria dos projetos fica entre ' },
      tbc({ en: '€X and €Y', pt: 'X € e Y €' }, 'Typical project range not set'),
      { en: '. The product sprint has a fixed price. Before anything starts you get a written proposal with scope, timeline and price.', pt: '. O product sprint tem preço fixo. Antes de começar recebe uma proposta escrita com âmbito, prazos e preço.' },
    ],
  },
  {
    q: { en: 'How long does it take?', pt: 'Quanto tempo demora?' },
    a: [
      { en: 'A product sprint takes two weeks. A website usually takes ', pt: 'Um product sprint demora duas semanas. Um website costuma levar ' },
      tbc({ en: 'X–Y weeks', pt: 'X a Y semanas' }, 'Typical website timeline not set'),
      { en: ', a brand identity ', pt: ', uma identidade de marca ' },
      tbc({ en: 'X–Y weeks', pt: 'X a Y semanas' }, 'Typical brand timeline not set'),
      { en: '. We agree the dates before we start.', pt: '. Combinamos as datas antes de começar.' },
    ],
  },
  {
    q: { en: 'Do you work with clients outside Portugal?', pt: 'Trabalham com clientes fora de Portugal?' },
    a: { en: 'Yes. We work remotely, in English or Portuguese, with clients in Portugal and abroad.', pt: 'Sim. Trabalhamos à distância, em inglês ou português, com clientes em Portugal e no estrangeiro.' },
  },
  {
    q: { en: 'Do you work with AI?', pt: 'Trabalham com IA?' },
    a: { en: 'Yes, in every step: research synthesised in hours, working prototypes from the first week, and agents that take over repetitive work after launch. People make the decisions and review everything we ship.', pt: 'Sim, em todas as fases: pesquisa sintetizada em horas, protótipos funcionais desde a primeira semana e agentes que tratam do trabalho repetitivo depois do lançamento. As decisões são de pessoas, e revemos tudo o que entregamos.' },
  },
  {
    q: { en: 'What happens after launch?', pt: 'O que acontece depois do lançamento?' },
    a: [
      { en: 'You own everything: files, code and accounts. If you want us to stay on, we offer ', pt: 'Tudo fica seu: ficheiros, código e contas. Se quiser que continuemos, temos ' },
      tbc({ en: 'a monthly support plan', pt: 'um plano mensal de suporte' }, 'Support plan not defined'),
      { en: ' for fixes, improvements and new features.', pt: ' para correções, melhorias e novas funcionalidades.' },
    ],
  },
]

export const contact = {
  lead: { en: 'Have something in mind?', pt: 'Tem algo em mente?' },
  title: { en: 'Tell us what you’re building.', pt: 'Diga-nos o que está a construir.' },
}

// Full case content. Only Ecoxperience is written; the others show a short version.
export const cases = {
  ecoxperience: {
    client: 'Ecoxperience',
    sector: { en: 'Sustainable cleaning products', pt: 'Produtos de limpeza sustentáveis' },
    services: ['Web', 'E-commerce', 'Automation'],
    platform: 'Shopify',
    intro: {
      en: 'Ecoxperience sells refillable, eco-certified cleaning products. The brand had grown. The WooCommerce store had not: slow pages, conflicting plugins and a look from two years ago.',
      pt: 'A Ecoxperience vende produtos de limpeza recarregáveis e com certificação ecológica. A marca tinha crescido. A loja em WooCommerce não: páginas lentas, plugins em conflito e um visual de há dois anos.',
    },
    results: [
      // TODO confirm: both figures come from the current site, period not stated
      { value: tbc('+300%', 'Confirm number and period'), label: { en: 'Online sales in the months after launch', pt: 'Vendas online nos meses após o lançamento' }, signal: true },
      { value: tbc('−45%', 'Confirm number and how it was measured'), label: { en: 'Time to complete checkout', pt: 'Tempo para concluir o checkout' } },
      { value: 'Shopify', label: { en: 'Migrated from WooCommerce', pt: 'Migrado de WooCommerce' } },
    ],
    chapters: [
      {
        eyebrow: { en: 'Problem', pt: 'Problema' },
        title: { en: 'The store held the brand back.', pt: 'A loja travava a marca.' },
        body: {
          en: 'Every change took a developer. Pages loaded slowly, checkout lost people at each step, and the store no longer matched the brand customers knew.',
          pt: 'Cada alteração precisava de um programador. As páginas eram lentas, o checkout perdia pessoas a cada passo e a loja já não correspondia à marca que os clientes conheciam.',
        },
        // Live captures of ecox.pt (Nov 2026). TODO: swap for the studio's own design exports where they exist.
        media: [{ kind: 'screen', src: '/works/ecoxperience/store-collection.webp', cap: 'ecox.pt · collection' }],
      },
      {
        eyebrow: { en: 'Approach', pt: 'Abordagem' },
        title: { en: 'Rebuild the store. Then automate the story.', pt: 'Refazer a loja. Depois, automatizar a história.' },
        body: {
          en: 'We moved the store to Shopify and redesigned it end to end: navigation, product pages, checkout, post-purchase and email. An automation layer turns every order into a real impact figure, sent to the customer.',
          pt: 'Passámos a loja para Shopify e redesenhámo-la de ponta a ponta: navegação, páginas de produto, checkout, pós-compra e email. Uma camada de automação transforma cada encomenda num número de impacto real, enviado ao cliente.',
        },
        media: [
          { kind: 'screen', src: '/works/ecoxperience/store-product.webp', cap: 'ecox.pt · product page' },
          { kind: 'phones', items: [{ src: '/works/ecoxperience/mobile-home.webp', cap: 'Home' }, { src: '/works/ecoxperience/mobile-collection.webp', cap: 'Collection' }, { src: '/works/ecoxperience/mobile-product.webp', cap: 'Product' }] },
        ],
      },
      {
        eyebrow: { en: 'Result', pt: 'Resultado' },
        title: { en: 'A store that sells and explains itself.', pt: 'Uma loja que vende e se explica.' },
        body: {
          en: 'Checkout is shorter, the team edits the store without a developer, and each order shows the plastic it saved. The sustainable choice is now the easy one.',
          pt: 'O checkout é mais curto, a equipa edita a loja sem programador e cada encomenda mostra o plástico que poupou. A escolha sustentável passou a ser a mais fácil.',
        },
        media: [{ kind: 'pair', items: [{ src: '/works/ecoxperience/store-values.webp', cap: 'ecox.pt · purpose' }, { src: '/works/ecoxperience/store-campaign.webp', cap: 'ecox.pt · seasonal campaign' }] }],
      },
    ],
    quote: {
      lead: { en: 'When the product is good and the mission is real,', pt: 'Quando o produto é bom e a missão é real,' },
      text: { en: 'design gets out of the way.', pt: 'o design sai do caminho.' },
    },
  },
  illiabum: {
    client: 'Illiabum Clube',
    sector: { en: 'Sport · Basketball club', pt: 'Desporto · Clube de basquetebol' },
    country: 'Portugal',
    services: ['Brand strategy', 'Design system', 'Web', 'Automation'],
    platform: 'Next.js',
    intro: {
      en: 'Illiabum has played basketball in Ílhavo since 1943. A Proliga team, age groups from Sub-6 to Masters, and a town that turns up. Every week there are games, results and news to share, and mostly volunteers to share them.',
      pt: 'O Illiabum joga basquetebol em Ílhavo desde 1943. Uma equipa na Proliga, escalões dos Sub-6 aos Masters e uma terra que aparece. Todas as semanas há jogos, resultados e notícias para contar, e sobretudo voluntários para os contar.',
    },
    results: [
      // TODO confirm with the club: hours spent on weekly posters before and after
      { value: tbc('X h', 'Hours saved per week on fixtures and results posters'), label: { en: 'Saved every week on fixtures and results posters', pt: 'Poupadas todas as semanas nos cartazes de jogos e resultados' }, signal: true },
      { value: { en: '1 system', pt: '1 sistema' }, label: { en: 'For the site, the posters and the season line', pt: 'Para o site, os cartazes e a frase da época' } },
      { value: { en: 'Weekly', pt: 'Semanal' }, label: { en: 'Fixture lists in, finished posters out', pt: 'Entram as listas de jogos, saem os cartazes' } },
    ],
    chapters: [
      {
        eyebrow: { en: 'Problem', pt: 'Problema' },
        title: { en: 'A big club, told in pieces.', pt: 'Um clube grande, contado aos bocados.' },
        body: {
          en: 'Every weekend brings games across every age group, each with its own sponsor, venue and time. Fixtures and results arrived as lists and screenshots, and every poster was built by hand. The club had a strong story, but no single place, look or rhythm to tell it.',
          pt: 'Todos os fins de semana há jogos em todos os escalões, cada um com o seu patrocinador, pavilhão e hora. Os jogos e resultados chegavam em listas e capturas de ecrã, e cada cartaz era feito à mão. O clube tinha uma história forte, mas nenhum sítio, imagem ou ritmo para a contar.',
        },
        media: [{ kind: 'posters', items: [
          { src: '/works/illiabum/poster-matchday.webp', cap: { en: 'Match day · Proliga', pt: 'Dia de jogo · Proliga' } },
          { src: '/works/illiabum/poster-player.webp', cap: { en: 'Squad 2026/27', pt: 'Plantel 2026/27' } },
          { src: '/works/illiabum/poster-staff.webp', cap: { en: 'Coaches', pt: 'Treinadores' } },
          { src: '/works/illiabum/poster-tournament.webp', cap: { en: 'Tournament, live results', pt: 'Torneio, resultados ao vivo' } },
        ] }],
      },
      {
        eyebrow: { en: 'Approach', pt: 'Abordagem' },
        title: { en: 'One brand. One system. One machine for the week.', pt: 'Uma marca. Um sistema. Uma máquina para a semana.' },
        body: {
          en: 'We started with the brand strategy: what the club is, and a season line everyone can carry, "Um só leme. Uma só camisola." Then a design system with real data inside it: fixtures, standings and match states, in light and dark. The new site is built on it. Last, the weekly work: AI reads the fixture and result lists, applies the club rules and lays out the posters. A person checks before anything goes out.',
          pt: 'Começámos pela estratégia de marca: o que o clube é, e uma frase da época que todos levam consigo, "Um só leme. Uma só camisola." Depois, um design system com dados reais lá dentro: jogos, classificação e estados de jogo, em claro e escuro. O site novo assenta nele. Por fim, o trabalho da semana: a IA lê as listas de jogos e resultados, aplica as regras do clube e monta os cartazes. Uma pessoa revê antes de sair.',
        },
        media: [
          { kind: 'frames', items: [
            { src: '/works/illiabum/ds-9.webp', cap: { en: 'Design system · components', pt: 'Design system · componentes' } },
            { src: '/works/illiabum/ds-13.webp', cap: { en: 'Design system · widgets with real data', pt: 'Design system · widgets com dados reais' } },
          ] },
          { kind: 'pipeline',
            steps: [
              { title: { en: 'Fixture lists', pt: 'Listas de jogos' }, text: { en: 'Fixtures and results, as they arrive: lists and screenshots.', pt: 'Jogos e resultados, como chegam: listas e capturas.' } },
              { ai: true, title: { en: 'Read', pt: 'Leitura' }, text: { en: 'AI reads every game: age group, venue, time, score.', pt: 'A IA lê cada jogo: escalão, pavilhão, hora, resultado.' } },
              { ai: true, title: { en: 'Club rules', pt: 'Regras do clube' }, text: { en: 'The right sponsor for each age group, clean opponent names, games in order.', pt: 'O patrocinador certo por escalão, nomes dos adversários limpos, jogos por ordem.' } },
              { ai: true, title: { en: 'Posters', pt: 'Cartazes' }, text: { en: 'Spreadsheets fill the Canva templates: home, away, fixtures, results.', pt: 'As folhas preenchem os modelos do Canva: casa, fora, jogos, resultados.' } },
              { human: true, title: { en: 'Check and post', pt: 'Rever e publicar' }, text: { en: 'A person reviews the flagged cases, exports and posts.', pt: 'Uma pessoa revê os casos assinalados, exporta e publica.' } },
            ],
            note: { en: 'The weekly flow, from fixture lists to posters', pt: 'O fluxo da semana, das listas de jogos aos cartazes' },
          },
          { kind: 'posters', items: [
            { src: '/works/illiabum/poster-fixtures.webp', cap: { en: 'Youth fixtures', pt: 'Jogos da formação' } },
            { src: '/works/illiabum/poster-results.webp', cap: { en: 'Youth results', pt: 'Resultados da formação' } },
            { src: '/works/illiabum/poster-meet.webp', cap: { en: 'Sub-12 meet', pt: 'Concentração Sub-12' } },
            { src: '/works/illiabum/poster-launch.webp', cap: { en: 'Site launch', pt: 'Lançamento do site' } },
          ] },
        ],
      },
      {
        eyebrow: { en: 'Result', pt: 'Resultado' },
        title: { en: 'Ílhavo, every week.', pt: 'Ílhavo, todas as semanas.' },
        body: {
          en: 'illiabumclube.pt is live, with fixtures, standings, squads and news in one place. Match days, results and youth weekends go out on time, in the same look as the site. The volunteers spend their time on the club, not on layouts.',
          pt: 'O illiabumclube.pt está online, com jogos, classificação, plantel e notícias num só sítio. Dias de jogo, resultados e fins de semana da formação saem a tempo, com a mesma imagem do site. Os voluntários dedicam o tempo ao clube, não a paginar.',
        },
        media: [
          { kind: 'screen', src: '/works/illiabum/site-hero.webp', cap: 'illiabumclube.pt' },
          { kind: 'screen', src: '/works/illiabum/site-season.webp', cap: { en: 'illiabumclube.pt · standings and fixtures', pt: 'illiabumclube.pt · classificação e jogos' } },
          { kind: 'phones', items: [
            { src: '/works/illiabum/mobile-home.webp', cap: 'Home' },
            { src: '/works/illiabum/mobile-season.webp', cap: { en: 'Season', pt: 'Época' } },
            { src: '/works/illiabum/mobile-members.webp', cap: { en: 'Members', pt: 'Sócios' } },
          ] },
          { kind: 'screen', src: '/works/illiabum/site-kit.webp', cap: { en: 'illiabumclube.pt · the kit', pt: 'illiabumclube.pt · a camisola' } },
        ],
      },
    ],
    quote: {
      lead: { en: 'An 83-year-old club does not need a new story.', pt: 'Um clube com 83 anos não precisa de uma história nova.' },
      text: { en: 'It needs to show up every week.', pt: 'Precisa de aparecer todas as semanas.' },
    },
  },
}
