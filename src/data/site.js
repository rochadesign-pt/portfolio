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
  email: 'tiago@rochadesign.pt', // confirmed by Tiago, 11 Dec 2026
  // TODO confirm: only use if the studio can keep it
  replyTime: tbc({ en: '48 hours', pt: '48 horas' }, 'Reply time is a suggestion in the copy doc'),
  // TODO confirm: only show what is true. Update when the calendar changes.
  availability: tbc({ en: 'Booking projects from January', pt: 'A aceitar projetos a partir de janeiro' }, 'Set the real availability'),
  // Confirmed by Tiago, 11 Dec 2026. LinkedIn is his personal profile.
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thrrocha' },
    { label: 'Instagram', href: 'https://www.instagram.com/rochadesign.pt' },
    { label: 'Behance', href: 'https://www.behance.net/thrrocha' },
    { label: 'Dribbble', href: 'https://dribbble.com/thrrocha' },
  ],
}

// Interface strings
export const ui = {
  nav: {
    home: { en: 'Home', pt: 'Início' },
    work: { en: 'Work', pt: 'Trabalho' },
    services: { en: 'Services', pt: 'Serviços' },
    approach: { en: 'Approach', pt: 'Método' },
    studio: { en: 'Agency', pt: 'Agência' },
    sprint: { en: 'How to start', pt: 'Como começar' },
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
    pause: { en: 'Pause', pt: 'Parar' },
    play: { en: 'Play', pt: 'Continuar' },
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
    newProjects: { en: 'New projects', pt: 'Novos projetos' },
    studio: { en: 'Where we are', pt: 'Onde estamos' },
    contact: { en: 'Write to us', pt: 'Escreva-nos' },
    write: { en: 'Tell us what you need, even if it’s only an idea for now.', pt: 'Conte-nos o que precisa, mesmo que ainda seja só uma ideia.' },
    follow: { en: 'Follow us', pt: 'Siga-nos' },
    privacy: { en: 'Privacy', pt: 'Privacidade' },
    archive: { en: 'Archive', pt: 'Arquivo' },
  },
}

// The studio's line (chosen by Tiago, Nov 2026). Closes every page, in the footer.
export const tagline = { en: 'We build what’s next.', pt: 'Construímos o que vem a seguir.' }

// Agency hero (wording by Tiago, 1 Jan 2027): says what we are first (in grey), then what we make.
// `place` lights up letter by letter.
export const hero = {
  eyebrow: { en: 'Design and technology agency', pt: 'Agência de design e tecnologia' }, // used by the deck
  title: { en: 'Design and technology agency.', pt: 'Agência de design e tecnologia.' },
  place: { en: 'We make brands, websites and digital products.', pt: 'Criamos marcas, sites e produtos digitais.' },
  sub: {
    en: 'We give your business an image that matches the quality of its work, and the technology to grow. We use artificial intelligence to take repetitive tasks off your team. We’re in Ílhavo, Aveiro, and we stay with you after launch.',
    pt: 'Damos ao seu negócio uma imagem à altura do que faz e a tecnologia para crescer. Usamos inteligência artificial para tirar tarefas repetitivas à sua equipa. Estamos em Ílhavo, Aveiro, e continuamos consigo depois do lançamento.',
  },
}

// Opening video: one unbroken camera move across a wall of client work, 55 s, seamless loop, no sound.
// Path without extension (.mp4 and -poster.webp); `tall` is the phone cut.
export const reel = {
  wide: '/reel/trabalho-17',
  tall: '/reel/trabalho-17-alto',
  credit: { en: 'Mercantel photography: Carina Guerra', pt: 'Fotografia Mercantel: Carina Guerra' },
  label: { en: 'Work by the agency: Illiabum, Zaplyze, AGEING, Triatlo Olímpico Costa Nova, Momentum, Dr. Ricardo Frada, Ecoxperience, Mercantel, Autocarro and Venenu', pt: 'Trabalho da agência: Illiabum, Zaplyze, AGEING, Triatlo Olímpico Costa Nova, Momentum, Dr. Ricardo Frada, Ecoxperience, Mercantel, Autocarro e Venenu' },
}

// Short looping videos over the project covers (src/components/WorkLoop.jsx). A new video gets a new file name.
export const loops = {
  illiabum: '/works/illiabum/loop-02',
  zaplyze: '/works/zaplyze/loop-01',
  ecoxperience: '/works/ecoxperience/loop-04',
  autocarro: '/works/autocarro/filme-01',
}
// These also have a square version, `<loop>-alto.mp4`, for the narrow cards on the home page.
export const squareLoops = ['zaplyze', 'autocarro']

// Home work grid: client work only, in this order. Concepts stay on /work.
export const featured = ['illiabum', 'zaplyze', 'ecoxperience', 'autocarro', 'tablo']

// Services on the home: everything in plain sight (caps are the ones in `services`, translated).
export const capabilities = {
  title: { en: 'Brand, website, product.', pt: 'Marca, site, produto.' },
  sub: { en: 'One team for all of it.', pt: 'Uma equipa para tudo.' },
  items: [
    { slug: 'brand', image: '/works/materia/packaging.webp', name: { en: 'Brand', pt: 'Marca' }, line: { en: 'Identities and systems that scale with the business.', pt: 'Identidades e sistemas que crescem com o negócio.' }, list: { en: ['Brand strategy', 'Naming', 'Visual identity', 'Design systems', 'Guidelines'], pt: ['Estratégia de marca', 'Naming', 'Identidade visual', 'Design systems', 'Normas'] } },
    { slug: 'websites', image: '/works/illiabum/capa4-1200.webp', name: { en: 'Websites', pt: 'Websites' }, line: { en: 'Fast, editable sites and stores, designed and built in-house.', pt: 'Sites e lojas rápidos e editáveis, desenhados e construídos em casa.' }, list: { en: ['Websites', 'E-commerce', 'Shopify', 'Framer', 'Webflow'], pt: ['Websites', 'Lojas online', 'Shopify', 'Framer', 'Webflow'] } },
    { slug: 'product', image: '/works/zaplyze/capa6-1200.webp', name: { en: 'Product', pt: 'Produto' }, line: { en: 'Interfaces and design systems for digital products.', pt: 'Interfaces e design systems para produtos digitais.' }, list: { en: ['Research', 'UX/UI', 'Prototyping', 'Design systems', 'Usability tests'], pt: ['Pesquisa', 'UX/UI', 'Protótipos', 'Design systems', 'Testes de usabilidade'] } },
    { slug: 'automation', image: '/works/tablo.webp', name: { en: 'Automation', pt: 'Automação' }, line: { en: 'AI and no-code workflows that remove busywork.', pt: 'Fluxos com IA e no-code que eliminam trabalho repetitivo.' }, list: { en: ['AI agents', 'n8n workflows', 'Integrations', 'Internal tools', 'Reporting'], pt: ['Agentes de IA', 'Fluxos n8n', 'Integrações', 'Ferramentas internas', 'Relatórios'] } },
  ],
}

// Where we are (Jan 2027, draft copy). Clients from Tiago's own list in `clients.logos`.
export const region = {
  title: { en: 'We’re from Ílhavo.', pt: 'Somos de Ílhavo.' },
  sub: { en: 'The work goes further.', pt: 'O trabalho vai mais longe.' },
  body: {
    en: 'We work with clubs, institutions and companies from the Aveiro region, and with clients abroad. Close enough to sit at the same table. You always talk to the people doing the work.',
    pt: 'Trabalhamos com clubes, instituições e empresas da região de Aveiro, e com clientes lá fora. Perto o suficiente para nos sentarmos à mesma mesa. Fala sempre com quem faz o trabalho.',
  },
  clientsLabel: { en: 'Clients from the region', pt: 'Clientes da região' },
  clients: [
    { name: 'Illiabum Clube', slug: 'illiabum' },
    { name: 'Bombeiros de Ílhavo', slug: 'bombeiros-ilhavo' },
    { name: 'Câmara Municipal de Ílhavo' },
    { name: 'Universidade de Aveiro' },
  ],
  founderRole: { en: 'Founder and designer', pt: 'Fundador e designer' },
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
  // Hero, bottom right: logos as soft white marks (public/logos, made from each brand's own logo).
  // List from Tiago (11 Dec 2026); SVGs from Figma Rocha UI, page 11 (16 Dec 2026). h / m = height in px on desktop / mobile (crests taller than wordmarks).
  trust: { en: 'Brands that trust us', pt: 'Marcas que confiam em nós' },
  logos: [
    { name: 'Liverpool FC', src: '/logos/liverpool.svg', h: 54, m: 46 },
    { name: 'Universidade de Aveiro', src: '/logos/universidade-aveiro.svg', h: 30, m: 32 },
    { name: 'FNAJ', src: '/logos/fnaj.svg', h: 40, m: 38 },
    { name: 'Ecoxperience', src: '/logos/ecoxperience.svg', h: 22, m: 22 },
    { name: 'Bombeiros Voluntários de Ílhavo', src: '/logos/bombeiros-ilhavo.svg', h: 48, m: 44 },
    { name: 'Zaplyze', src: '/logos/zaplyze.svg', h: 22, m: 22 },
    { name: 'Illiabum Clube', src: '/logos/illiabum.svg', h: 36, m: 34 },
    { name: 'Câmara Municipal de Ílhavo', src: '/logos/camara-ilhavo.svg', h: 48, m: 44 },
  ],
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
  lead: { en: 'Speed is the start.', pt: 'A rapidez é o começo.' },
  title: { en: 'Quality is the point.', pt: 'A qualidade é o objetivo.' },
  // Studio section, under the two photos. Plain facts only (AI does the repetitive work; you talk to Tiago).
  body: {
    en: 'Rocha was founded by Tiago Rocha, a designer from Ílhavo. We bring in specialists per project and keep the core team small, so decisions are fast and nothing is lost in hand-offs.',
    pt: 'O Rocha foi fundado pelo Tiago Rocha, designer de Ílhavo. Juntamos especialistas por projeto e mantemos a equipa principal pequena, para que as decisões sejam rápidas e nada se perca pelo caminho.',
  },
  studioBody: {
    en: 'AI takes the repetitive work, so our time goes into the details that make a product good. You talk to the person doing the work, from the first call to the launch.',
    pt: 'A IA fica com o trabalho repetitivo, e o nosso tempo vai para os detalhes que fazem um bom produto. Falas com quem faz o trabalho, da primeira chamada ao lançamento.',
  },
  photoFigma: { en: 'The Nevo app design in Figma, on a laptop', pt: 'O design da app Nevo no Figma, num portátil' },
  photoWork: { en: 'Tiago Rocha at work on a laptop', pt: 'Tiago Rocha a trabalhar no portátil' },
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
    image: '/works/nevo.webp',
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
  ageing: { en: 'Health, explained calmly.', pt: 'Saúde, explicada com calma.' },
  'ricardo-frada': { en: 'Spine surgery in plain words.', pt: 'Cirurgia da coluna em palavras simples.' },
  illiabum: { en: 'Ílhavo, every week.', pt: 'Ílhavo, todas as semanas.' },
  autocarro: { en: 'A 1988 bar with a look for today.', pt: 'Um bar de 1988 com uma imagem de hoje.' },
}

const venenu = {
  with: { en: 'With Venenu', pt: 'Com a Venenu' },
  role: { en: 'Part of the design and the code', pt: 'Parte do design e do código' },
}

// Case lines follow "Name. Result."
export const works = [
  {
    slug: 'illiabum',
    name: 'Illiabum Clube',
    sector: { en: 'Sport · Basketball club', pt: 'Desporto · Clube de basquetebol' },
    country: 'Portugal',
    result: { en: 'An 83-year-old club, live every week.', pt: 'Um clube com 83 anos, em jogo todas as semanas.' },
    // Cover built in Figma from illiabumclube.pt in dark mode (Dec 2026)
    image: '/works/illiabum/capa5.webp',
    thumb: '/works/illiabum/capa5-1200.webp',
    srcSet: '/works/illiabum/capa5-1200.webp 1200w, /works/illiabum/capa5.webp 2400w',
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
    slug: 'autocarro',
    name: 'Autocarro',
    sector: { en: 'Bar and snack bar', pt: 'Bar e snack-bar' },
    country: 'Portugal',
    result: { en: 'A 1988 bar with a look for today.', pt: 'Um bar de 1988 com uma imagem de hoje.' },
    // Cover and film built from Tiago's final menus, logo vectors and posts (Jan 2027)
    image: '/works/autocarro/capa.webp',
    thumb: '/works/autocarro/capa-1200.webp',
    srcSet: '/works/autocarro/capa-1200.webp 1200w, /works/autocarro/capa.webp 2400w',
    // Opens with a film instead of the cover: `-largo.mp4` (16:9) and `-alto.mp4` (4:5, phones)
    film: '/works/autocarro/filme-01',
    filmColor: '#D13531',
    tags: ['Brand'],
    year: '2026',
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
    image: '/works/nevo.webp',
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
  // With Venenu (Tiago, Jan 2027): design and code, in part. The credit always shows.
  {
    slug: 'ageing',
    name: 'AGEING',
    sector: { en: 'Health clinic', pt: 'Clínica de saúde' },
    country: 'Portugal',
    result: { en: 'Health check-ups, explained calmly.', pt: 'Check-ups de saúde, explicados com calma.' },
    image: '/works/ageing/capa.webp',
    thumb: '/works/ageing/capa-1200.webp',
    srcSet: '/works/ageing/capa-1200.webp 1200w, /works/ageing/capa.webp 2400w',
    tags: ['Web', 'Product'],
    year: '2026',
    credit: venenu,
  },
  {
    slug: 'ricardo-frada',
    name: 'Dr. Ricardo Frada',
    sector: { en: 'Health · Spine surgery', pt: 'Saúde · Cirurgia da coluna' },
    country: 'Portugal',
    result: { en: 'Spine surgery in plain words.', pt: 'Cirurgia da coluna em palavras simples.' },
    image: '/works/ricardo-frada/capa.webp',
    thumb: '/works/ricardo-frada/capa-1200.webp',
    srcSet: '/works/ricardo-frada/capa-1200.webp 1200w, /works/ricardo-frada/capa.webp 2400w',
    tags: ['Web'],
    year: '2026',
    credit: venenu,
  },
  {
    slug: 'materia',
    name: 'Materia',
    sector: { en: 'Circular economy · Materials', pt: 'Economia circular · Materiais' },
    country: tbc('Portugal', 'Confirm the client country'),
    result: { en: 'Turning organic waste into engineered materials.', pt: 'Resíduos orgânicos transformados em materiais de engenharia.' },
    // Cover from the packaging shot on the previous site (Dec 2026).
    image: '/works/materia/capa.webp',
    thumb: '/works/materia/capa-1200.webp',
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
  line: { en: 'Problem to tested prototype.', pt: 'Do problema ao protótipo testado.' },
  labels: { duration: { en: 'Duration', pt: 'Duração' }, includes: { en: 'You get', pt: 'Inclui' } },
  // Draft list, not in copy doc v0
  includes: [
    { en: 'Problem framing workshop', pt: 'Workshop para definir o problema' },
    { en: 'Clickable prototype', pt: 'Protótipo clicável' },
    { en: 'Tests with real users', pt: 'Testes com utilizadores reais' },
    { en: 'Build plan and estimate', pt: 'Plano de construção e estimativa' },
  ],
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
    q: { en: 'How do I know if you’re the right agency for us?', pt: 'Como sei se são a agência certa para nós?' },
    a: { en: 'If you want brand, product and code from the same small team, and to talk to the people doing the work. If you need a large team on site, or only extra hands for production, we are probably not the right fit, and we will say so.', pt: 'Se quer marca, produto e código feitos pela mesma equipa pequena, e falar com quem faz o trabalho. Se precisa de uma equipa grande no local, ou só de mãos extra para produção, provavelmente não somos a escolha certa, e dizemos-lho.' },
  },
  {
    q: { en: 'How much does it cost?', pt: 'Quanto custa?' },
    // No figures on the site (Tiago, 1 Jan 2027).
    a: { en: 'It depends on scope. After a first conversation you get a written proposal with scope, timeline and price, before anything starts.', pt: 'Depende do âmbito. Depois de uma primeira conversa recebe uma proposta escrita com âmbito, prazos e preço, antes de começar.' },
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
    // Showcase layout: short text, big media, no numbers until the club confirms them.
    showcase: true,
    stage: '#F5B800', // club yellow, from illiabumclube.pt
    intro: {
      en: 'Basketball in Ílhavo since 1943. A Proliga team, age groups from Sub-6 to Masters, games every weekend, and mostly volunteers to tell it.',
      pt: 'Basquetebol em Ílhavo desde 1943. Uma equipa na Proliga, escalões dos Sub-6 aos Masters, jogos todos os fins de semana, e sobretudo voluntários para os contar.',
    },
    beats: [
      {
        eyebrow: { en: 'Brand', pt: 'Marca' },
        title: { en: 'One helm. One shirt.', pt: 'Um só leme. Uma só camisola.' },
        body: {
          en: 'The club had a strong story, told in pieces. We started with what the club is, and gave the season a line everyone can carry.',
          pt: 'O clube tinha uma história forte, contada aos bocados. Começámos pelo que o clube é e demos à época uma frase que todos levam consigo.',
        },
        media: [
          { kind: 'stage', tone: 'club', video: '/works/illiabum/site-scroll.mp4', poster: '/works/illiabum/site-scroll-poster.jpg', cap: 'illiabumclube.pt' },
        ],
      },
      {
        eyebrow: { en: 'Design system', pt: 'Design system' },
        title: { en: 'Built with real data.', pt: 'Feito com dados reais.' },
        body: {
          en: 'Fixtures, standings and match states, in light and dark. The site and every poster come from the same parts.',
          pt: 'Jogos, classificação e estados de jogo, em claro e escuro. O site e todos os cartazes saem das mesmas peças.',
        },
        media: [
          { kind: 'full', src: '/works/illiabum/ds-13.webp', ratio: '16/9', cap: { en: 'Widgets with real data', pt: 'Widgets com dados reais' } },
          { kind: 'full', src: '/works/illiabum/ds-9.webp', ratio: '16/9', cap: { en: 'Components', pt: 'Componentes' } },
        ],
      },
      {
        eyebrow: { en: 'Automation', pt: 'Automação' },
        title: { en: 'Lists in. Posters out.', pt: 'Entram listas. Saem cartazes.' },
        body: {
          en: 'AI reads the fixture and result lists, applies the club rules and fills the poster templates. A person checks before anything goes out.',
          pt: 'A IA lê as listas de jogos e resultados, aplica as regras do clube e preenche os modelos dos cartazes. Uma pessoa revê antes de sair.',
        },
        media: [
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
        ],
      },
      {
        eyebrow: { en: 'Result', pt: 'Resultado' },
        title: { en: 'Ílhavo, every week.', pt: 'Ílhavo, todas as semanas.' },
        body: {
          en: 'Fixtures, standings, squads and news in one place. Match days and results go out on time, in the same look as the site.',
          pt: 'Jogos, classificação, plantel e notícias num só sítio. Dias de jogo e resultados saem a tempo, com a mesma imagem do site.',
        },
        media: [
          { kind: 'phones', tone: 'dark', items: [
            { src: '/works/illiabum/mobile-home.webp', cap: 'Home' },
            { video: '/works/illiabum/mobile-scroll.mp4', poster: '/works/illiabum/mobile-scroll-poster.jpg', cap: 'illiabumclube.pt' },
            { src: '/works/illiabum/mobile-members.webp', cap: { en: 'Members', pt: 'Sócios' } },
          ] },
          { kind: 'full', src: '/works/illiabum/site-kit.webp', ratio: '16/10', cap: { en: 'The kit', pt: 'A camisola' } },
        ],
      },
    ],
    quote: {
      lead: { en: 'An 83-year-old club does not need a new story.', pt: 'Um clube com 83 anos não precisa de uma história nova.' },
      text: { en: 'It needs to show up every week.', pt: 'Precisa de aparecer todas as semanas.' },
    },
  },
  // DRAFT copy (Jan 2027), awaiting Tiago. Only what the pieces show. The old bus drawing is how the bar used to be, not how it is now.
  autocarro: {
    client: 'Autocarro',
    sector: { en: 'Bar and snack bar', pt: 'Bar e snack-bar' },
    country: 'Portugal',
    services: ['Brand', 'Menus', 'Social media', 'Print'],
    showcase: true,
    stage: '#D13531',
    intro: {
      en: 'A bar on Avenida da Universidade, in Aveiro, since 1988. The building has changed over the years. The name stayed, so we started there. The drawing that opens the film shows the bar as it used to be.',
      pt: 'Um bar na Avenida da Universidade, em Aveiro, desde 1988. O espaço mudou ao longo dos anos. O nome ficou, e foi por aí que começámos. O desenho que abre o vídeo mostra o bar como era antes.',
    },
    beats: [
      {
        eyebrow: { en: 'Logo', pt: 'Logótipo' },
        title: { en: 'Same name. New letters.', pt: 'O mesmo nome. Outras letras.' },
        body: {
          en: 'We took the bar out of the two As and cut both Rs on the same slant. Four letters change and the word still reads at a glance, on a menu, a card or a takeaway sticker.',
          pt: 'Tirámos a barra aos dois A e cortámos os dois R com a mesma inclinação. Mudam quatro letras e a palavra continua a ler-se de relance, num menu, num cartão ou num autocolante de takeaway.',
        },
        media: [{ kind: 'full', src: '/works/autocarro/marca.webp', ratio: '16/9', cap: { en: 'The Autocarro wordmark with its construction lines', pt: 'O logótipo Autocarro com as linhas de construção' } }],
      },
      {
        eyebrow: { en: 'Menus', pt: 'Menus' },
        title: { en: 'One menu for each moment.', pt: 'Um menu para cada momento.' },
        body: {
          en: 'The first versions put everything in a single menu. We split it by moment: food, drinks, coffee, match days and events. Food, drinks and coffee also come in English.',
          pt: 'As primeiras versões juntavam tudo num só menu. Dividimos por momentos: comer, beber, cafetaria, estádio e eventos. Comer, beber e cafetaria têm também versão em inglês.',
        },
        media: [
          { kind: 'full', src: '/works/autocarro/comer.webp', ratio: '16/9', cap: { en: 'The food menu, open', pt: 'O menu Para comer, aberto' } },
          { kind: 'pair', items: [
            { src: '/works/autocarro/momentos.webp', ratio: '1/1', cap: { en: 'Covers of the drinks and events menus', pt: 'Capas dos menus Para beber e Eventos' } },
            { src: '/works/autocarro/cafetaria.webp', ratio: '1/1', cap: { en: 'The coffee menu', pt: 'O menu de cafetaria' } },
          ] },
        ],
      },
      {
        eyebrow: { en: 'Social media', pt: 'Redes sociais' },
        title: { en: 'Jokes from behind the counter.', pt: 'Piadas de quem está ao balcão.' },
        body: {
          en: 'One idea per post, few words and the product in the middle. The logo always sits in the same place, so each post can look different and still be Autocarro.',
          pt: 'Uma ideia por publicação, poucas palavras e o produto ao centro. O logótipo fica sempre em baixo, por isso cada peça pode ser diferente e continuar a ser Autocarro.',
        },
        media: [
          { kind: 'pair', items: [
            { video: '/works/autocarro/disco.mp4', poster: '/works/autocarro/disco-poster.webp', ratio: '4/5', cap: { en: 'Featuring Aveiro, animated post', pt: 'Featuring Aveiro, publicação animada' } },
            { src: '/works/autocarro/vidro.webp', ratio: '4/5', cap: 'Em caso de sede extrema, parte o vidro.' },
          ] },
          { kind: 'row', items: [
            { src: '/works/autocarro/mais4.webp', ratio: '4/5', cap: 'O único +4 que aceitamos...' },
            { src: '/works/autocarro/mundial.webp', ratio: '4/5', cap: 'Mundial Autocarro' },
            { src: '/works/autocarro/burger.webp', ratio: '4/5', cap: 'Country Style Burger' },
            { src: '/works/autocarro/sonhei.webp', ratio: '4/5', cap: 'Sonhei connosco ontem à noite...' },
          ] },
        ],
      },
      {
        eyebrow: { en: 'In the bar', pt: 'No bar' },
        title: { en: 'A pass worth eight trips.', pt: 'Um passe que vale oito viagens.' },
        body: {
          en: 'The stamp card is designed as a bus pass. Bottles kept at the bar wear a tag with room for the dates.',
          pt: 'O cartão de carimbos foi desenhado como um passe de autocarro. As garrafas guardadas no bar levam uma gravata com espaço para as datas.',
        },
        media: [{ kind: 'pair', items: [
          { src: '/works/autocarro/cartao.webp', ratio: '4/5', cap: { en: 'The Autocarro pass', pt: 'O Passe Autocarro' } },
          { src: '/works/autocarro/gravata.webp', ratio: '4/5', cap: { en: 'Bottle tag, front and back', pt: 'Gravata de garrafa, frente e verso' } },
        ] }],
      },
    ],
  },
  // With Venenu: short pages that only describe what the sites show. DRAFT copy, awaiting Tiago.
  ageing: {
    client: 'AGEING',
    sector: { en: 'Health clinic', pt: 'Clínica de saúde' },
    country: 'Portugal',
    services: ['Web', 'UX/UI'],
    showcase: true,
    stage: '#C9BFAE',
    intro: { en: 'A health clinic with a lot to explain. The site shows the check-ups one at a time and leads to the first step.', pt: 'Uma clínica de saúde com muito para explicar. O site mostra os check-ups um a um e leva ao primeiro passo.' },
    beats: [
      {
        eyebrow: { en: 'Website', pt: 'Site' },
        title: { en: 'One thing at a time.', pt: 'Uma coisa de cada vez.' },
        body: { en: 'Three check-ups, three colours, one clear order. Each opens with what it is for.', pt: 'Três check-ups, três cores, uma ordem clara. Cada um começa por dizer para que serve.' },
        media: [{ kind: 'stage', tone: 'club', blur: '/works/ageing/fundo.webp', video: '/works/ageing/site-scroll-2.mp4', poster: '/works/ageing/site-scroll-poster.webp', cap: 'ageing.pt' }, { kind: 'full', video: '/works/ageing/check-ups.mp4', poster: '/works/ageing/check-ups-poster.webp', ratio: '1440/961', cap: { en: 'The three check-ups', pt: 'Os três check-ups' } }],
      },
      {
        eyebrow: { en: 'Mobile', pt: 'Telemóvel' },
        title: { en: 'The same calm, in your hand.', pt: 'A mesma calma, na mão.' },
        body: { en: 'Large type, short text and one check-up at a time.', pt: 'Letra grande, texto curto e um check-up de cada vez.' },
        media: [{ kind: 'phones', tone: 'club', blur: '/works/ageing/fundo.webp', items: [
          { src: '/works/ageing/mobile-1.webp', cap: 'ageing.pt' },
          { video: '/works/ageing/mobile-scroll.mp4', poster: '/works/ageing/mobile-scroll-poster.webp', cap: 'ageing.pt' },
          { src: '/works/ageing/mobile-2.webp', cap: 'ageing.pt' },
        ] }],
      },
    ],
  },
  'ricardo-frada': {
    client: 'Dr. Ricardo Frada',
    sector: { en: 'Health · Spine surgery', pt: 'Saúde · Cirurgia da coluna' },
    country: 'Portugal',
    services: ['Web', 'UX/UI'],
    showcase: true,
    stage: '#7F949D',
    intro: { en: 'People arrive with pain and with questions. The site starts with the conditions and treatments, and keeps booking close.', pt: 'Quem chega traz dor e perguntas. O site começa pelas patologias e pelos tratamentos, e deixa a marcação sempre à mão.' },
    beats: [
      {
        eyebrow: { en: 'Website', pt: 'Site' },
        title: { en: 'From question to appointment.', pt: 'Da pergunta à consulta.' },
        body: { en: 'Conditions, treatments and techniques, each with its own page and a short explanation.', pt: 'Patologias, tratamentos e técnicas, cada um com a sua página e uma explicação curta.' },
        media: [{ kind: 'stage', tone: 'club', blur: '/works/ricardo-frada/fundo.webp', video: '/works/ricardo-frada/site-scroll-2.mp4', poster: '/works/ricardo-frada/site-scroll-poster.webp', cap: 'rfspinecare.com' }],
      },
      {
        eyebrow: { en: 'Mobile', pt: 'Telemóvel' },
        title: { en: 'Made to be read on a phone.', pt: 'Feito para ler no telemóvel.' },
        body: { en: 'Short texts, large cards and the details one tap away.', pt: 'Textos curtos, cartões grandes e os pormenores a um toque.' },
        media: [{ kind: 'phones', tone: 'club', blur: '/works/ricardo-frada/fundo.webp', items: [
          { src: '/works/ricardo-frada/mobile-1.webp', cap: 'rfspinecare.com' },
          { video: '/works/ricardo-frada/mobile-scroll.mp4', poster: '/works/ricardo-frada/mobile-scroll-poster.webp', cap: 'rfspinecare.com' },
          { src: '/works/ricardo-frada/mobile-2.webp', cap: 'rfspinecare.com' },
        ] }],
      },
    ],
  },
  // Tablō, Tenure and Materia: text and images moved from the previous site (rochadesign.pt on Framer, Dec 2026).
  // Tablō and Tenure keep the old site's words; Materia had images only, so its lines just describe what they show.
  tablo: {
    client: 'Tablō',
    sector: { en: 'Hospitality', pt: 'Restauração e hotelaria' },
    services: ['Product', 'UX/UI', 'AI'],
    showcase: true,
    intro: {
      en: 'Every busy service has a breaking point: a reservation lost in the shuffle, a table left empty too long, a regular treated like a stranger. Tablō is a reservation and guest management platform built for that moment.',
      pt: 'Todo o serviço cheio tem um ponto de rutura: uma reserva que se perde, uma mesa vazia tempo demais, um cliente habitual tratado como um estranho. O Tablō é uma plataforma de reservas e gestão de clientes feita para esse momento.',
    },
    beats: [
      {
        eyebrow: { en: 'Problem', pt: 'Problema' },
        title: { en: 'Restaurants run on instinct. Until they can’t.', pt: 'Os restaurantes vivem do instinto. Até deixar de chegar.' },
        body: {
          en: 'Tablō doesn’t replace the team’s judgment. It gives it something to work with.',
          pt: 'O Tablō não substitui o critério da equipa. Dá-lhe com que trabalhar.',
        },
        media: [{ kind: 'full', src: '/works/tablo/overview.webp', ratio: '4/3', cap: { en: 'Today’s overview', pt: 'Resumo do dia' } }],
      },
      {
        eyebrow: { en: 'Platform', pt: 'Plataforma' },
        title: { en: 'Every surface earns its place.', pt: 'Cada ecrã justifica o seu lugar.' },
        body: {
          en: 'An embeddable AI chat takes bookings in natural language, with no forms, and suggests where to seat each party before they arrive. The floor plan gives hosts a live read of the room.',
          pt: 'Um chat com IA, embutido no site, recebe reservas em linguagem natural, sem formulários, e sugere onde sentar cada grupo antes de chegar. A planta dá ao anfitrião uma leitura da sala em tempo real.',
        },
        media: [
          { kind: 'pair', items: [
            { src: '/works/tablo/ai-chat.webp', ratio: '4/3', cap: { en: 'AI booking chat', pt: 'Chat de reservas com IA' } },
            { src: '/works/tablo/floor-plan.webp', ratio: '4/3', cap: { en: 'Live floor plan', pt: 'Planta da sala em tempo real' } },
          ] },
          { kind: 'full', src: '/works/tablo/rush-mode.webp', ratio: '4/3', cap: { en: 'Rush Mode: what the AI is allowed to do', pt: 'Rush Mode: o que a IA pode fazer' } },
        ],
      },
      {
        eyebrow: { en: 'Guests', pt: 'Clientes' },
        title: { en: 'Every guest, a story worth remembering.', pt: 'Cada cliente, uma história que vale a pena lembrar.' },
        body: {
          en: 'The guest layer remembers what the team can’t always afford to: dietary notes, visit history, the anniversary cake booked for 20:30. The dashboard shows reservations, conversion and seats filled without anyone having to dig.',
          pt: 'A camada de clientes lembra o que a equipa nem sempre consegue: alergias, histórico de visitas, o bolo de aniversário marcado para as 20:30. O painel mostra reservas, conversão e lugares ocupados sem ninguém ter de procurar.',
        },
        media: [{ kind: 'full', src: '/works/tablo/features.webp', ratio: '4/3', cap: { en: 'Features for the dinner rush', pt: 'Funcionalidades para a hora de ponta' } }],
      },
      {
        eyebrow: { en: 'Launch', pt: 'Lançamento' },
        title: { en: 'Stop answering the phone. Start filling the room.', pt: 'Menos telefone. Mais sala cheia.' },
        body: {
          en: 'A product site and plans for every size of venue, from a single bistro to a group.',
          pt: 'Um site de produto e planos para cada dimensão de casa, do pequeno bistrô ao grupo.',
        },
        media: [
          { kind: 'pair', items: [
            { src: '/works/tablo/pricing.webp', ratio: '4/3', cap: { en: 'Plans', pt: 'Planos' } },
            { src: '/works/tablo/site-cta.webp', ratio: '4/3', cap: { en: 'Product site', pt: 'Site de produto' } },
          ] },
        ],
      },
    ],
    quote: {
      lead: { en: 'Good hospitality has always been about anticipating needs.', pt: 'Uma boa hospitalidade sempre foi antecipar necessidades.' },
      text: { en: 'Tablō just gives the team a head start.', pt: 'O Tablō só dá avanço à equipa.' },
    },
  },
  tenure: {
    client: 'Tenure',
    sector: { en: 'Travel', pt: 'Viagens' },
    services: ['Naming', 'Copywriting', 'Web'],
    showcase: true,
    intro: {
      en: 'Tenure plans slow travel: one email in, a boarding pass out. The hardest part wasn’t designing a travel website. It was designing one that didn’t look like a travel website.',
      pt: 'A Tenure planeia viagens sem pressa: entra um email, sai um cartão de embarque. O mais difícil não foi desenhar um site de viagens. Foi desenhar um que não parecesse um site de viagens.',
    },
    beats: [
      {
        eyebrow: { en: 'Problem', pt: 'Problema' },
        title: { en: 'A category that all looks the same.', pt: 'Uma categoria onde tudo é igual.' },
        body: {
          en: 'Full-bleed photography, generic calls to action, “curated experiences” in every headline. To position Tenure as a slow living alternative, every word and every layout decision had to resist those defaults.',
          pt: 'Fotografia de ponta a ponta, botões genéricos, “experiências selecionadas” em cada título. Para posicionar a Tenure como alternativa slow living, cada palavra e cada decisão de layout tinham de fugir a isso.',
        },
        media: [{ kind: 'full', src: '/works/tenure/hero.webp', ratio: '4/3', cap: { en: 'Less planning. More being there.', pt: 'Menos planear. Mais estar lá.' } }],
      },
      {
        eyebrow: { en: 'Naming', pt: 'Naming' },
        title: { en: 'The anti-itinerary, in one word.', pt: 'O anti-itinerário numa só palavra.' },
        body: {
          en: 'The brief pointed to slow living and simplicity. After Drift, Elsewhere and Tempo, we landed on Tenure: time spent in a place, quietly and deliberately.',
          pt: 'O briefing apontava para slow living e simplicidade. Depois de Drift, Elsewhere e Tempo, ficámos com Tenure: o tempo passado num lugar, com calma e de propósito.',
        },
        media: [{ kind: 'full', src: '/works/tenure/footer.webp', ratio: '4/3', cap: { en: 'The Tenure wordmark', pt: 'O logótipo da Tenure' } }],
      },
      {
        eyebrow: { en: 'Copy', pt: 'Texto' },
        title: { en: 'Travel shouldn’t feel like homework.', pt: 'Viajar não devia parecer trabalho de casa.' },
        body: {
          en: 'The manifesto came first, and every other line had to earn its place next to it. Each section faced one question: does this sound like a friend who knows the right innkeeper, or like every other travel site? Anything that failed was rewritten.',
          pt: 'O manifesto veio primeiro, e todas as outras linhas tinham de merecer estar ao lado dele. Cada secção passou por uma pergunta: isto soa a um amigo que conhece o estalajadeiro certo, ou a qualquer outro site de viagens? O que falhava era reescrito.',
        },
        media: [
          { kind: 'pair', items: [
            { src: '/works/tenure/menu.webp', ratio: '4/3', cap: { en: 'Menu', pt: 'Menu' } },
            { src: '/works/tenure/trip-page.webp', ratio: '4/3', cap: { en: 'Trip page', pt: 'Página de viagem' } },
          ] },
          { kind: 'full', src: '/works/tenure/highlights.webp', ratio: '4/3', cap: { en: 'Trip highlights', pt: 'Destaques da viagem' } },
        ],
      },
      {
        eyebrow: { en: 'Layout', pt: 'Layout' },
        title: { en: 'What we do. Then why it matters.', pt: 'O que fazemos. Depois, porque importa.' },
        body: {
          en: 'The wireframe went through three full rounds of copy revision alongside the layout. A bento grid carries the functional side; a full-width editorial break carries the emotional one, so the page breathes without repeating itself.',
          pt: 'O wireframe passou por três rondas completas de revisão de texto, em paralelo com o layout. Uma grelha bento leva o lado funcional; uma pausa editorial a toda a largura leva o lado emocional, e a página respira sem se repetir.',
        },
        media: [
          { kind: 'pair', items: [
            { src: '/works/tenure/stories-mobile.webp', ratio: '4/3', cap: { en: 'Stories on mobile', pt: 'Histórias no telemóvel' } },
            { src: '/works/tenure/stories.webp', ratio: '4/3', cap: { en: 'Traveller stories', pt: 'Histórias de viajantes' } },
          ] },
          { kind: 'full', src: '/works/tenure/itinerary.webp', ratio: '4/3', cap: { en: 'Detailed itinerary', pt: 'Itinerário detalhado' } },
        ],
      },
    ],
    quote: {
      lead: { en: 'Sometimes the best brief is a feeling.', pt: 'Às vezes o melhor briefing é uma sensação.' },
      text: { en: 'The job is to make everyone else feel it too.', pt: 'O trabalho é fazer com que todos a sintam também.' },
    },
  },
  materia: {
    client: 'Materia',
    sector: { en: 'Circular economy · Materials', pt: 'Economia circular · Materiais' },
    services: ['Brand', 'Web'],
    showcase: true,
    intro: {
      en: 'Materia turns organic waste into engineered materials. It needed a brand and a website that feel as natural as what it makes.',
      pt: 'A Materia transforma resíduos orgânicos em materiais de engenharia. Precisava de uma marca e de um website tão naturais como aquilo que faz.',
    },
    beats: [
      {
        eyebrow: { en: 'Brand', pt: 'Marca' },
        title: { en: 'Waste, turned into material.', pt: 'Resíduos feitos matéria.' },
        body: {
          en: 'A wordmark and symbol in the greens and naturals of the product itself.',
          pt: 'Um logótipo e um símbolo nos verdes e tons naturais do próprio produto.',
        },
        media: [
          { kind: 'full', src: '/works/materia/packaging.webp', ratio: '16/10', cap: { en: 'Packaging', pt: 'Embalagem' } },
          { kind: 'full', src: '/works/materia/wordmark.webp', ratio: '16/10', cap: { en: 'Wordmark', pt: 'Logótipo' } },
        ],
      },
      {
        eyebrow: { en: 'Applications', pt: 'Aplicações' },
        title: { en: 'Most waste ends here. Ours begins here.', pt: 'A maioria dos resíduos acaba aqui. Os nossos começam aqui.' },
        body: {
          en: 'Stationery and social posts built from the same few elements.',
          pt: 'Estacionário e posts para redes sociais feitos com os mesmos poucos elementos.',
        },
        media: [
          { kind: 'pair', items: [
            { src: '/works/materia/stationery.webp', ratio: '4/5', cap: { en: 'Stationery', pt: 'Estacionário' } },
            { src: '/works/materia/social.webp', ratio: '4/5', cap: { en: 'Social media', pt: 'Redes sociais' } },
          ] },
        ],
      },
      {
        eyebrow: { en: 'Website', pt: 'Website' },
        title: { en: 'Designed by nature. Built to return to it.', pt: 'Desenhado pela natureza. Feito para voltar a ela.' },
        body: {
          en: 'A website that explains the process and lets each product tell its own story.',
          pt: 'Um website que explica o processo e deixa cada produto contar a sua história.',
        },
        media: [{ kind: 'full', src: '/works/materia/website.webp', ratio: '16/10', cap: { en: 'Website', pt: 'Website' } }],
      },
    ],
  },
}

/* ───────────────── Home, 7 blocks (Dec 2026) ─────────────────
   One thread: each block's eyebrow continues the one before it.
   What we do (hero) → what we've built → how we build it → how to start → who you work with → let's talk. */
export const thread = {
  work: { en: 'What we’ve built', pt: 'O que já construímos' },
  how: { en: 'What we build', pt: 'O que construímos' },
  start: { en: 'How to start', pt: 'Como começar' },
  studio: { en: 'Who you’ll work with', pt: 'Com quem vai trabalhar' },
  contact: { en: 'Let’s talk', pt: 'Vamos falar' },
}

export const proofStrip = {
  lead: { en: 'From first sketch to working product.', pt: 'Do primeiro esboço ao produto a funcionar.' },
  text: {
    en: 'Brand, product, web and automation in one place, so nothing gets lost between design and build.',
    pt: 'Marca, produto, web e automação no mesmo sítio, para que nada se perca entre o design e a construção.',
  },
}

// The method with the services inside it, and AI made visible: where it cuts time, what stays with people.
// Draft lines, built from the method and "Where AI actually helps". Review with Tiago.
export const how = {
  title: { en: 'Signal to system.', pt: 'Do sinal ao sistema.' },
  intro: {
    en: 'Four steps, no hand-offs. AI is in every step to cut the slow parts. The decisions stay with people.',
    pt: 'Quatro passos, sem passagens de testemunho. A IA está em todos para cortar o que é lento. As decisões ficam com pessoas.',
  },
  labels: { ai: { en: 'AI cuts', pt: 'A IA corta' }, human: { en: 'People keep', pt: 'Fica com pessoas' } },
  steps: [
    {
      ai: { en: 'Interviews, reviews and tickets synthesised in hours.', pt: 'Entrevistas, reviews e pedidos de suporte sintetizados em horas.' },
      human: { en: 'The conversations, and the call on what matters.', pt: 'As conversas, e a decisão sobre o que importa.' },
      tags: ['Research', 'Strategy', 'Workshops'],
    },
    {
      ai: { en: 'More directions explored. Prototypes in code from week one.', pt: 'Mais direções exploradas. Protótipos em código desde a primeira semana.' },
      human: { en: 'Taste, the brand and every design decision.', pt: 'O gosto, a marca e cada decisão de design.' },
      tags: ['Brand', 'UX/UI', 'Design systems'],
    },
    {
      ai: { en: 'Code and content drafted faster, then checked by us.', pt: 'Código e conteúdo rascunhados mais depressa, e revistos por nós.' },
      human: { en: 'Architecture, quality and the launch.', pt: 'A arquitetura, a qualidade e o lançamento.' },
      tags: ['Web', 'E-commerce', 'Shopify', 'Framer'],
    },
    {
      ai: { en: 'Agents and n8n workflows take over the repetitive work.', pt: 'Agentes e fluxos n8n ficam com o trabalho repetitivo.' },
      human: { en: 'What to automate. A person checks what goes out.', pt: 'O que automatizar. Uma pessoa revê o que sai.' },
      tags: ['Automation', 'AI agents', 'Integrations'],
    },
  ],
}

// Offer ladder: Sprint → Build → Partner (names chosen by Tiago, 7 Dec 2026). No prices on the site (Tiago, 1 Jan 2027).
export const offers = {
  title: { en: 'Start small.', pt: 'Comece pequeno.' },
  sub: { en: 'Build what works.', pt: 'Construa o que funciona.' },
  labels: { for: { en: 'For', pt: 'Para' }, gets: { en: 'You get', pt: 'Inclui' } },
  items: [
    {
      name: 'Sprint',
      tag: { en: 'Start here', pt: 'Comece aqui' },
      time: { en: '2 weeks', pt: '2 semanas' },
      line: { en: 'Problem to tested prototype.', pt: 'Do problema ao protótipo testado.' },
      for: { en: 'Teams with an idea or a problem not yet clear enough to build.', pt: 'Equipas com uma ideia ou um problema ainda pouco claro para construir.' },
      gets: [
        { en: 'Problem workshop', pt: 'Workshop do problema' },
        { en: 'Clickable prototype', pt: 'Protótipo clicável' },
        { en: 'Tests with real users', pt: 'Testes com utilizadores' },
      ],
      cta: { en: 'Book a sprint', pt: 'Marcar um sprint' },
    },
    {
      name: 'Build',
      // No number until Tiago sets a typical range (was tbc 'X–Y weeks'): say plainly that scope sets it.
      time: { en: 'Length set by scope', pt: 'Duração conforme o âmbito' },
      line: { en: 'Designed and built to launch.', pt: 'Desenhado e construído para lançar.' },
      for: { en: 'Teams who know what to build and need it done well, fast.', pt: 'Equipas que sabem o que construir e precisam disso bem feito, depressa.' },
      gets: [
        { en: 'Product, website or brand', pt: 'Produto, website ou marca' },
        { en: 'Design system', pt: 'Design system' },
        { en: 'Launch', pt: 'Lançamento' },
      ],
      cta: { en: 'Start a project', pt: 'Começar um projeto' },
    },
    {
      name: 'Partner',
      time: { en: 'Monthly', pt: 'Mensal' },
      line: { en: 'Design on call after launch.', pt: 'Design à mão depois do lançamento.' },
      for: { en: 'Teams with a live product that keeps moving.', pt: 'Equipas com um produto no ar que não para.' },
      gets: [
        { en: 'Monthly improvements', pt: 'Melhorias mensais' },
        { en: 'New features', pt: 'Novas funcionalidades' },
        { en: 'Direct line to the team', pt: 'Linha direta com a equipa' },
      ],
      cta: { en: 'Talk about it', pt: 'Falar sobre isso' },
    },
  ],
}

// How we work: only promises the studio already keeps, each with the proof next to it (Tiago, 10 Dec 2026:
// "put our money where our mouth is"). Anything not yet decided is tbc() and stays hidden online.
export const promises = {
  title: { en: 'How we work.', pt: 'Como trabalhamos.' },
  sub: { en: 'Promises we can show you.', pt: 'Promessas que podemos mostrar.' },
  proofLabel: { en: 'Proof', pt: 'Prova' },
  items: [
    {
      name: { en: 'You talk to the person doing the work.', pt: 'Fala com quem faz o trabalho.' },
      proof: { en: 'Tiago is on every call, from the first one to launch. No account managers in between.', pt: 'O Tiago está em todas as chamadas, da primeira ao lançamento. Sem gestores de conta pelo meio.' },
    },
    {
      name: { en: 'Nothing goes live without your OK.', pt: 'Nada vai para o ar sem o seu OK.' },
      proof: { en: 'Every change goes to a private preview link first. You approve it there, then we publish.', pt: 'Cada alteração vai primeiro para um link privado de pré-visualização. Aprova lá, e só depois publicamos.' },
    },
    {
      name: { en: 'You own all of it.', pt: 'Tudo fica seu.' },
      proof: { en: 'Files, code, domains and accounts are in your name from day one, not ours.', pt: 'Ficheiros, código, domínios e contas ficam em seu nome desde o primeiro dia, não no nosso.' },
    },
    {
      name: { en: 'Your team can run it after launch.', pt: 'A sua equipa gere tudo depois do lançamento.' },
      proof: { en: 'Content in a CMS (Framer or Sanity) and a short handover guide, so your team, or its AI tools, can change it without us. This site runs that way.', pt: 'Conteúdo num CMS (Framer ou Sanity) e um guia de passagem curto, para que a sua equipa, ou as ferramentas de IA dela, mudem o site sem nós. Este site funciona assim.' },
    },
  ],
}

// Extra questions (from the DesignMe benchmark). Cadence and start time are Tiago's call: tbc() until set.
export const workFaq = [
  {
    q: { en: 'How does it work day to day?', pt: 'Como funciona no dia a dia?' },
    a: [
      { en: 'You talk to the people doing the work, from the first call to launch. You see work in progress on a private preview link and get ', pt: 'Fala com quem faz o trabalho, da primeira chamada ao lançamento. Vê o trabalho a avançar num link privado e recebe ' },
      tbc({ en: 'an update every week', pt: 'um ponto de situação todas as semanas' }, 'Update cadence not set'),
      { en: '. Nothing goes live until you approve it.', pt: '. Nada vai para o ar sem a sua aprovação.' },
    ],
  },
  {
    q: { en: 'Can we edit the site ourselves after launch?', pt: 'Podemos editar o site sozinhos depois do lançamento?' },
    a: { en: 'Yes. Content lives in a CMS your team can use (Framer or Sanity), and you get a short guide at handover. Your team, or its AI tools, can change pages without calling us. This site works that way: its projects come from Sanity.', pt: 'Sim. O conteúdo fica num CMS que a sua equipa usa (Framer ou Sanity), e recebe um guia curto na passagem. A sua equipa, ou as ferramentas de IA dela, mudam páginas sem nos ligar. Este site funciona assim: os projetos vêm do Sanity.' },
  },
  {
    q: { en: 'How fast can you start?', pt: 'Quando podem começar?' },
    a: [
      { en: 'Usually ', pt: 'Normalmente ' },
      tbc({ en: 'within two weeks', pt: 'dentro de duas semanas' }, 'Typical start time not set'),
      { en: ' of a signed proposal. If you have a hard date, tell us on the first call and we will say honestly whether we can make it.', pt: ' após a proposta assinada. Se tem uma data fixa, diga-nos na primeira chamada e dizemos com franqueza se conseguimos.' },
    ],
  },
]

// Short note from Tiago for the Studio block. Draft in his direct tone: he confirms or rewrites it.
export const studioNote = tbc(
  {
    en: 'I started Rocha to build things that work, not decks about them. You talk to me from the first call to the launch. I bring in specialists when a project needs them, and I use AI where it saves you time. The judgment stays mine.',
    pt: 'Criei o Rocha para construir coisas que funcionam, não apresentações sobre elas. Fala comigo desde a primeira chamada até ao lançamento. Junto especialistas quando o projeto precisa, e uso IA onde lhe poupa tempo. O critério fica comigo.',
  },
  'Draft: Tiago to confirm or rewrite'
)

// 03 · What we build: the four services in concrete terms (replaces the abstract method columns).
// Deliverables come from `services[].caps`. AI lines are drafts: Tiago reviews.
export const build = {
  title: { en: 'Four things we build.', pt: 'Quatro coisas que construímos.' },
  sub: { en: 'One team, no hand-offs.', pt: 'Uma equipa, sem passagens de testemunho.' },
  intro: {
    en: 'Every project goes Signal → Shape → Build → System. AI cuts the slow parts in each step. The decisions stay with people.',
    pt: 'Todos os projetos passam por Sinal → Forma → Construção → Sistema. A IA corta o que é lento em cada passo. As decisões ficam com pessoas.',
  },
  labels: { gets: { en: 'You get', pt: 'Inclui' }, ai: { en: 'Where AI helps', pt: 'Onde a IA ajuda' } },
  ai: [
    { en: 'More directions explored early. The brand calls stay with us.', pt: 'Mais direções exploradas cedo. As decisões de marca ficam connosco.' },
    { en: 'Research synthesised in hours. Prototypes in code from week one.', pt: 'Pesquisa sintetizada em horas. Protótipos em código desde a primeira semana.' },
    { en: 'Code and content drafted faster, then checked by us.', pt: 'Código e conteúdo rascunhados mais depressa, e revistos por nós.' },
    { en: 'Agents and n8n take the repetitive work. We check what goes out.', pt: 'Agentes e n8n ficam com o repetitivo. Nós revemos o que sai.' },
  ],
}
