import type { EmbedId } from './CaseVisuals'

// Todo o conteúdo editável do site. Imagens: troque as URLs por arquivos em /public (ex: '/projects/foo/cover.jpg').

export const name = 'Vitor Aoki'
export const year = '2026'
export const email = 'contact@stiv.design'
export const location = 'Itajaí, SC — Brazil'

export const headline = ['I design and build', 'public digital services.']
export const heroImage = 'https://picsum.photos/seed/itajai-hero/2400/1100' // TODO

export const about =
  'UX/UI designer and front-end developer at the Secretaria de Tecnologia de Itajaí. I turn city services into interfaces people can actually use, from research and flows to the components that ship to production.'

export const worksIntro =
  'A selection of products I designed and helped build for the city of Itajaí, focused on clarity for citizens and speed for public servants.'

export const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/vitoraok1/' },
  { label: 'GITHUB', href: 'https://github.com/vitoraok1' },
]

export type ProjectSlide = { src: string; w: number; h: number; video?: boolean; poster?: string }

export type Chapter = { title: string; text: string; images: string[]; embeds?: EmbedId[] }

export type Project = {
  slug: string
  name: string
  year: string
  role: string
  team: string
  disciplines: string[]
  cover: string
  /** carrossel da home (SPEC-UXUI-V2 §5) */
  slides: ProjectSlide[]
  video?: string
  liveUrl?: string
  links?: { label: string; href: string }[]
  summary: string
  intro: string
  chapters: Chapter[]
}

const setec = (f: string) => `/projects/setec-portal/${f}.jpg`
const sigic = (f: string) => `/projects/sigic/${f}.jpg`
const reconhece = (f: string) => `/projects/itajai-reconhece/${f}.jpg`
const itajai360 = (f: string) => `/projects/itajai-360/${f}.jpg`
const conectai = (f: string) => `/projects/conecta-i/${f}.jpg`

const square = (src: string): ProjectSlide => ({ src, w: 1440, h: 1440 })
const portrait = (src: string): ProjectSlide => ({ src, w: 1080, h: 1350 })
const wide = (src: string): ProjectSlide => ({ src, w: 1440, h: 900 })

export const projects: Project[] = [
  {
    slug: 'sigic',
    name: 'SIGIC',
    year: '2025–2026',
    role: 'Visual Identity, UX/UI Design',
    team: 'Secretaria de Tecnologia de Itajaí, with Defesa Civil de Itajaí',
    disciplines: ['Identity', 'UX', 'UI'],
    cover: sigic('00-cover'),
    slides: [square(sigic('00-cover')), ...['06-platform-dashboard-full', '10-sgo-painel', '22-landing-desktop', '15-sga-cadastro', '07-platform-mobile'].map(f => portrait(sigic(f)))],
    video: '/projects/sigic/video.mp4',
    liveUrl: 'https://sigic.itajai.sc.gov.br/',
    summary: 'One platform for Itajaí’s disaster response: occurrences, shelters and documents.',
    intro:
      'During floods and landslides, Itajaí’s Civil Defense handles emergency calls, shelters and technical reports in separate tools. SIGIC brings them into one integrated system with three modules. I designed the visual identity of SIGIC and its modules, and all of the screens and flows, from the occurrence list to shelter check-in on a phone.',
    chapters: [
      {
        title: 'Brand system',
        text: 'A square symbol made of four colored blocks gives SIGIC its mark. Each module gets its own symbol and the same heavy wordmark: three colored dots for SGO, a house sheltering a family for SGA, rising bars for SGD. Every logo has light and dark versions.',
        images: [sigic('01-brand-sigic'), sigic('02-brand-sgo'), sigic('03-brand-sga'), sigic('04-brand-sgd')],
      },
      {
        title: 'One platform, three modules',
        text: 'A shared architecture, design system, sidebar, header and dashboard tie the modules together. The dashboard shows active occurrences, sheltered people, available beds and pending documents, with a map of incidents and shelter occupancy. Users switch the active city and disaster from the same menu.',
        embeds: ['sigic-architecture', 'sigic-components'],
        images: [sigic('06-platform-dashboard-full'), sigic('07-platform-mobile')],
      },
      {
        title: 'SGO: Occurrences',
        text: 'I redesigned the existing occurrence system, starting from its list. Rows now expand to show the reason for priority, the status of each support agency and notes, with clearer columns and notification icons. The registration form checks for duplicate records, and a monitoring board groups occurrences into columns by status.',
        images: [sigic('08-sgo-before'), sigic('09-sgo-after'), sigic('10-sgo-painel'), sigic('11-sgo-detalhe'), sigic('12-sgo-duplicidade'), sigic('13-sgo-mobile')],
      },
      {
        title: 'SGA: Shelters',
        text: 'SGA is built for phones and tablets at the shelter door. Staff check families in and out, register each family member, and record pets, including animals without a tutor and a signed responsibility term. Each shelter shows its occupancy and the number of families at a glance.',
        images: [sigic('14-sga-tablet'), sigic('15-sga-cadastro'), sigic('16-sga-checkout-animais'), sigic('17-sga-banner')],
      },
      {
        title: 'SGD: Documents',
        text: 'SGD organizes Civil Defense requests, inspections and technical documents. Requests are cards with priority, status and deadline, and each one keeps its notes, files, external lookups and status history. Documents are created from configurable types and sections, with attachments, signatures and print settings.',
        images: [sigic('18-sgd-lista'), sigic('19-sgd-nova-demanda'), sigic('20-sgd-agenda'), sigic('21-sgd-documentos')],
      },
      {
        title: 'Landing & onboarding',
        text: 'A public landing page introduces SIGIC to the teams that use it. It presents the three modules and follows a case from start to end: occurrence logged, family sheltered, inspection and report, follow-up. A contact form handles access requests and questions.',
        images: [sigic('22-landing-desktop'), sigic('23-landing-mobile'), sigic('25-onboarding-cadastro')],
      },
      {
        title: 'Outcome',
        text: 'SIGIC gives the Civil Defense a single brand and a single interface for the whole response, from the first call to the final report. The modules share patterns and components, so teams moving between them don’t have to learn a new tool. (Space reserved for metrics once the system is in use.)',
        images: [],
      },
    ],
  },
  {
    slug: 'itajai-reconhece',
    name: 'Itajaí Reconhece',
    year: '2026',
    role: 'UX/UI Design, Front-end',
    team: 'Secretaria de Tecnologia de Itajaí',
    disciplines: ['UX', 'UI', 'Front-end'],
    cover: reconhece('00-cover'),
    slides: [square(reconhece('00-cover')), ...['01-landing-hero', '09-org-panel', '13-committee-evaluation', '04-landing-mobile', '21-dark-theme'].map(f => portrait(reconhece(f)))],
    video: '/projects/itajai-reconhece/video.mp4',
    liveUrl: 'https://reconhece.itajai.sc.gov.br/',
    summary: 'A city program that recognizes companies and civil society organizations, from sign-up to the award ceremony.',
    intro:
      'Itajaí Reconhece is the city’s yearly program to recognize companies and civil society organizations (OSCs) for their social, economic and environmental practices. An organization signs up with its CNPJ, accepts the rules and sends its documents. A committee checks eligibility, then the organization submits evidence of its practices, evaluators score it, there is a window for appeals, and the results lead to an award ceremony. I redesigned the landing page and designed every screen of the system, for both the organization panel and the committee panel. I also built a large part of the front-end and its integration with the API, working with another front-end developer who built the rest.',
    chapters: [
      {
        title: 'Landing redesign',
        text: 'The program used to be called Selo Social, and the new name needed a new front door. The landing page explains who can take part, shows the program’s impact and its link to the UN Sustainable Development Goals, and brings the most common questions to the first page, with a search split by profile. A public awards page lists the recognized organizations each year.',
        images: [reconhece('01-landing-hero'), reconhece('02-landing-impact'), reconhece('03-landing-faq'), reconhece('04-landing-mobile'), reconhece('05-awards-public')],
      },
      {
        title: 'Organization journey',
        text: 'Sign-up and application are broken into short steps with a stepper, so a long bureaucratic process feels like a checklist. The organization picks its type, accepts the rules and attaches each required document. Its panel then shows where it stands in the cycle, which documents were approved, and exactly what the committee asked to fix, with a button to resend the file.',
        images: [reconhece('06-signup-type'), reconhece('08-application-documents'), reconhece('09-org-panel'), reconhece('10-org-evidence')],
      },
      {
        title: 'Committee panel',
        text: 'The committee works from a queue. During eligibility, each organization expands into its list of documents, where a reviewer approves a file or flags an issue with a comment. During evaluation, each evaluator sees the organizations assigned to them and scores the evidence by category. Administrators set up the cycle’s dates and documents, and manage the list of awarded organizations.',
        images: [reconhece('11-committee-eligibility'), reconhece('13-committee-evaluation'), reconhece('14-cycle-settings'), reconhece('15-committee-awarded')],
      },
      {
        title: 'The full cycle',
        text: 'Every year runs through the same stages: applications, eligibility, evidence, evaluation, appeals, results and the award ceremony. Both panels share one timeline, so organizations and the committee always know which stage is open and when it closes. Each stage changes what the organization sees, from a document checklist to a preview of its score, the option to appeal, and the official result with the goals it was recognized for.',
        embeds: ['reconhece-cycle'],
        images: [reconhece('16-cycle-stages'), reconhece('17-result'), reconhece('18-appeal')],
      },
      {
        title: 'Building it',
        text: 'Together with another front-end developer, I built the React front end on a small set of shared components: a Stepper for every multi-step flow, a DatePicker for the cycle schedule, a Tiptap rich-text editor so administrators can edit the rules, the privacy terms and the homepage notice, and drag-and-drop ordering with dnd-kit for documents and evidence. Both panels have a light and a dark theme.',
        embeds: ['reconhece-components'],
        images: [reconhece('19-rich-text-editor'), reconhece('20-document-ordering'), reconhece('21-dark-theme')],
      },
      {
        title: 'Outcome',
        text: 'Itajaí Reconhece puts the whole cycle on one platform for organizations and the committee. Organizations can follow their application from start to finish and know what to fix, and the committee reviews documents, scores evidence and publishes results in the same place.',
        images: [],
      },
    ],
  },
  {
    slug: 'itajai-360',
    name: 'Itajaí 360',
    year: '2026',
    role: 'Landing Page Development, Hero Video',
    team: 'Secretaria de Tecnologia de Itajaí, Secretaria de Desenvolvimento Urbano e Habitação, with OSPA Place',
    disciplines: ['Front-end', 'Motion'],
    cover: itajai360('00-cover'),
    slides: [
      square(itajai360('00-cover')),
      { ...wide('/projects/itajai-360/hero-video.mp4'), video: true, poster: itajai360('hero-poster') },
      ...['01-landing-hero', '03-landing-features', '04-landing-partnership'].map(f => wide(itajai360(f))),
    ],
    video: '/projects/itajai-360/video.mp4',
    liveUrl: 'https://360.itajai.sc.gov.br/',
    summary: 'Public landing page and hero motion video introducing Itajaí’s urban intelligence platform.',
    intro:
      'Itajaí 360 is the first municipal platform of its kind in Santa Catarina, digitizing the city’s Master Plan and urban zoning laws so architects, developers and citizens can check any lot’s building potential in minutes. The interactive map, simulator and AI assistant were built by partner govtech OSPA Place, and the visual identity was created by an external agency. My scope was building the public landing page in React and Tailwind and producing the aerial hero video.',
    chapters: [
      {
        title: 'Landing page',
        text: 'Designed as a clear, fast entry point before users jump into the map platform. The page opens with a full-bleed aerial view of Itajaí, explains the platform’s core value in three quick metrics, breaks down the four main capabilities (interactive zoning map, building-potential simulator, AI legislation assistant and PDF feasibility studies), and walks through the three-step workflow on both desktop and mobile.',
        images: [
          itajai360('01-landing-hero'),
          itajai360('02-landing-about'),
          itajai360('03-landing-features'),
          itajai360('04-landing-partnership'),
        ],
      },
      {
        title: 'Hero video',
        text: 'I edited and graded the looping hero video from aerial footage of Itajaí, paced to sit quietly behind the headline and call to action without competing for attention. The video ships with a lightweight poster frame and progressive encoding so the hero renders immediately even on slower connections.',
        images: ['/projects/itajai-360/hero-video.mp4'],
      },
      {
        title: 'Build',
        text: 'Built with React 19, Vite and Tailwind v4 as a lightweight static landing page. Sections animate in on scroll while respecting reduced-motion preferences, the hero swaps cleanly between desktop and mobile crops, and the partnership band pairs the City Hall building photo with an indigo gradient scrim that keeps text legible across breakpoints.',
        images: [],
      },
      {
        title: 'Outcome',
        text: 'The landing page gives citizens, architects and investors a direct front door to Itajaí 360 and sets clear expectations before entering the platform. Platform engineering (map, simulator and AI assistant) by OSPA Place; brand identity and institutional YouTube videos by external agency.',
        images: [],
      },
    ],
  },
  {
    slug: 'conecta-i',
    name: 'Conecta.í + Servidor',
    year: '2025–2026',
    role: 'UX/UI Design, Iconography, Motion',
    team: 'Secretaria de Tecnologia de Itajaí',
    disciplines: ['UX', 'UI', 'Iconography', 'Motion'],
    cover: conectai('00-cover'),
    slides: [
      square(conectai('00-cover')),
      ...['01-nav-search', '02-services-citizen', '03-services-support', '05-servidor-apps'].map(f => portrait(conectai(f))),
      { src: conectai('06-landing'), w: 2160, h: 2226 },
    ],
    video: '/projects/conecta-i/video.mp4',
    links: [
      { label: 'Conecta.í · App Store', href: 'https://apps.apple.com/br/app/conecta-%C3%AD/id1315730380' },
      { label: 'Conecta.í · Google Play', href: 'https://play.google.com/store/apps/details?id=br.gov.sc.itajai.digital.conectai&hl=pt' },
      { label: 'Servidor · App Store', href: 'https://apps.apple.com/br/app/conecta-%C3%AD-servidor/id6768661332' },
      { label: 'Servidor · Google Play', href: 'https://play.google.com/store/apps/details?id=br.gov.sc.itajai.conectaisp.appv2&hl=pt' },
    ],
    summary: 'Redesigning Itajaí’s super-app for citizens and public servants, with ~130 custom icons, Lottie motion and a public landing page.',
    intro:
      'Conecta.í is the city of Itajaí’s official mobile app, bringing dozens of municipal services—from healthcare and transit to Civil Defense alerts and sports court bookings—into one place, alongside a dedicated companion app for public servants (Conecta.í Servidor). I led the UX/UI redesign for version 3.0 across both apps, refined the existing brand mark for digital legibility, created a custom icon library of roughly 130 icons, produced the Lottie loading animations and designed the promotional landing page.',
    chapters: [
      {
        title: 'Navigation & search',
        text: 'Version 3.0 reorganized dozens of city services around a scannable home screen: city news at the top, four quick-access shortcuts, collapsible service categories and a high-contrast floating bottom bar. Global search includes skeleton loading states so citizens can jump straight to any service without digging through menus.',
        images: [conectai('01-nav-search')],
      },
      {
        title: 'Citizen services',
        text: 'Each municipal service follows the same navigation chrome, breadcrumbs and card hierarchy—whether checking Civil Defense rainfall and river gauges, booking a municipal futsal or padel court, or reaching emergency contacts in the Women’s Support Network.',
        images: [conectai('02-services-citizen'), conectai('03-services-support')],
      },
      {
        title: 'Iconography',
        text: 'To keep dozens of unrelated municipal departments visually cohesive, I designed a custom library of roughly 130 outline icons on a single stroke grid—styled across the apps in navy (#042568) for citizen services, deep teal (#0F5E78) for public servant modules, and neutral grays for UI controls. Below is a 48-icon SVG selection unified in primary navy.',
        embeds: ['conecta-iconography'],
        images: [],
      },
      {
        title: 'Motion',
        text: 'Splash and loading transitions were animated in After Effects and exported with Bodymovin/Lottie in three theme variants—primary navy, light neutral, and Servidor teal—keeping animations smooth and resolution-independent across iOS and Android.',
        embeds: ['conecta-motion'],
        images: [],
      },
      {
        title: 'Conecta.í Servidor',
        text: 'The public servant app shares the exact same architecture and component library, shifted to a deep teal palette so staff immediately know which environment they are in. Dedicated workflows cover HR tools, Fiscaliza.í field inspection checklists and CODETRAN traffic incident records.',
        images: [conectai('05-servidor-apps')],
      },
      {
        title: 'Landing page',
        text: 'A public landing page introduces the redesigned app to residents, highlighting everyday services like Health, bulky-waste pickup and construction permits alongside direct App Store and Google Play download links.',
        images: [conectai('06-landing')],
      },
      {
        title: 'Outcome',
        text: 'Both Conecta.í and Conecta.í Servidor shipped to the App Store and Google Play with a unified design system, custom iconography and lightweight Lottie motion, giving citizens and municipal staff a clearer, faster daily tool. (Original brand mark created externally and refined for digital use in v3.0.)',
        images: [],
      },
    ],
  },
  {
    slug: 'setec-portal',
    name: 'SETEC Portal',
    year: '2025',
    role: 'Visual Identity, UI Design',
    team: 'Secretaria de Tecnologia de Itajaí',
    disciplines: ['Identity', 'UI'],
    cover: setec('00-cover'),
    slides: [{ src: setec('00-cover'), w: 2880, h: 1440 }, ...['05-symbol', '06-palette', '09-cards', '15-site', '16-devices'].map(f => portrait(setec(f)))],
    video: '/projects/setec-portal/video.mp4',
    liveUrl: 'https://setec.itajai.sc.gov.br/',
    summary: 'Visual identity system and public portal for Itajaí’s Secretariat of Technology.',
    intro:
      'SETEC—Itajaí’s Secretariat of Technology—needed a visual identity that reflected its role building the city’s digital services, along with a clear public portal for its projects, services and news. I designed the brand system from concept and symbol to everyday applications, and designed the interface of the new website.',
    chapters: [
      {
        title: 'Concept',
        text: 'The symbol combines the letter “S” with a pixel, the smallest unit of a digital interface. From that starting point, stylized pixels and solid geometric blocks form the graphic language carried across the entire system.',
        images: [setec('04-concept'), setec('05-symbol')],
      },
      {
        title: 'Logo',
        text: 'The mark pairs the pixel-based symbol with a compact wordmark, constructed for high contrast on deep blue surfaces and clear legibility at small sizes, from favicons to staff badges.',
        images: [setec('02-logo'), setec('03-logo')],
      },
      {
        title: 'Color & type',
        text: 'Deep navy anchors the palette, paired with electric blue accents and balanced by cool grays and off-white backgrounds. Typography combines Klapt Bold for headlines with Inter for body copy and interface text.',
        images: [setec('06-palette'), setec('07-type')],
      },
      {
        title: 'Applications',
        text: 'The identity extends consistently across physical and digital touchpoints—from staff badges, business cards, letterhead and team merchandise to app icons, favicons and social media.',
        images: [setec('08-badge'), setec('09-cards'), setec('10-letterhead'), setec('11-mug'), setec('12-favicon'), setec('13-social'), setec('14-polo'), setec('16-devices')],
      },
      {
        title: 'Website',
        text: 'The public portal brings the Secretariat’s services, ongoing projects and institutional news into one structured layout, translating the brand’s grid, color hierarchy and typography directly into the web interface.',
        images: [setec('15-site')],
      },
      {
        title: 'Outcome',
        text: 'SETEC now has a cohesive visual identity across internal materials, public communication and its live portal at setec.itajai.sc.gov.br. Citizens and city teams have a clear, recognizable front door to the Secretariat’s services, projects and updates.',
        images: [],
      },
    ],
  },
]

export const footerImage = 'https://picsum.photos/seed/itajai-footer/2400/1400' // TODO

// ── Home ──

export const worksTitle = 'Digital products built for Itajaí.'

export const services = {
  quote: 'From early flows to production code, so nothing gets lost between Figma and the browser.',
  columns: [
    { title: 'Design', items: ['User flows & UX', 'UI design', 'Design systems', 'Visual identity', 'Iconography'] },
    { title: 'Development', items: ['React & TypeScript', 'Tailwind CSS', 'Component libraries', 'Motion & interaction', 'Accessibility'] },
    { title: 'Working with', items: ['Public sector', 'Citizen services', 'Internal tools', 'Emergency response', 'Multidisciplinary teams'] },
  ],
}

export const experience: { company: string; role: string; period: string }[] = [
  { company: 'BRD Soluções em Tecnologia', role: 'Senior UX/UI Designer', period: 'Oct 2025 — Present' },
  { company: 'ARUS T.I', role: 'Game Developer', period: 'Oct 2023 — Oct 2025' },
  { company: 'Ilustrastiv', role: 'Illustrator', period: 'Nov 2021 — Oct 2023' },
  { company: 'Morena Rosa Group', role: 'Designer', period: 'Aug 2014 — May 2021' },
  { company: 'Runas Designer', role: 'Artwork Finisher', period: 'Jan 2014 — Aug 2014' },
]

export const bio =
  'At the Secretaria de Tecnologia de Itajaí, design and front-end sit at the same desk. I start with the people relying on a service—citizens on a phone, public servants at a counter, Civil Defense teams in the field—and carry that context straight into production code.'

export const principles: { n: string; text: string }[] = [
  { n: '01', text: 'Clarity beats decoration—especially when people can’t opt out of the service.' },
  { n: '02', text: 'Map the full process before designing a screen. Bureaucracy breaks in the gaps.' },
  { n: '03', text: 'Share patterns across tools so teams don’t relearn the interface for every module.' },
  { n: '04', text: 'Move into code early. Real data and slow connections expose what static mocks hide.' },
  { n: '05', text: 'Launch is the starting line. A public service only proves itself in daily use.' },
]

export type GalleryItem = {
  label: string
  /** colunas na grade de 12 (lg+) */
  span: 3 | 4 | 5 | 8
  src?: string
  video?: string
  poster?: string
  icons?: string[]
}

const icon = (n: string) => `/projects/conecta-i/icons/${n}.svg`

export const gallery: GalleryItem[] = [
  { label: 'SIGIC — Brand', span: 8, src: sigic('01-brand-sigic') },
  {
    label: 'Conecta.í — Iconography',
    span: 4,
    icons: ['hospital', 'bus', 'dengue', 'siren', 'map', 'vaccine', 'padel', 'construction', 'lightbulb', 'scales', 'pawprint', 'cloud-raining'].map(icon),
  },
  { label: 'Itajaí 360 — Motion', span: 4, video: '/projects/itajai-360/hero-video.mp4', poster: itajai360('hero-poster') },
  { label: 'SETEC — Badge', span: 4, src: setec('08-badge') },
  { label: 'Itajaí Reconhece — Dark theme', span: 4, src: reconhece('21-dark-theme') },
  { label: 'SIGIC — Mobile', span: 5, src: sigic('07-platform-mobile') },
  { label: 'SETEC — Symbol', span: 3, src: setec('05-symbol') },
  { label: 'Conecta.í — Services', span: 4, src: conectai('02-services-citizen') },
]

export const whatsapp = 'https://wa.me/5544998906914?text=' + encodeURIComponent('Olá Vitor! Vi seu portfólio e gostaria de conversar.')

export const impactPhrase = 'Good public design goes unnoticed. It just works.'

export const ctaSubtitle = 'Have a project, product or role in mind? Send a note—I usually reply within two days.'
