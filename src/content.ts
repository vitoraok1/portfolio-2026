import type { EmbedId } from './CaseVisuals'
import { pt } from './content.pt'
import type { Locale } from './i18n'

// Todo o conteúdo editável do site. Imagens: troque as URLs por arquivos em /public (ex: '/projects/foo/cover.jpg').

export const name = 'Vitor Aoki'
export const year = String(new Date().getFullYear())
export const email = 'contact@stiv.design'
export const location = 'Itajaí, SC — Brazil'

export const headline = ['I design and build', 'complex digital products.']
export const heroImage = 'https://picsum.photos/seed/itajai-hero/2400/1100' // TODO

export const about =
  'Vitor Aoki — Senior UX/UI Designer & Front-End Developer. I design and build complex digital products — from research, architecture and design systems to production front-end.'

export const worksIntro =
  'A selection of products I designed and helped build for the city of Itajaí, focused on clarity for citizens and speed for public servants.'

export const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/vitoraok1/' },
  { label: 'GITHUB', href: 'https://github.com/vitoraok1' },
]

export type ProjectSlide = { src: string; w: number; h: number; video?: boolean; poster?: string }

export type Localized = { pt: string; en: string }

export type GameShot = {
  src: string
  srcMobile?: string
  poster?: string
  posterMobile?: string
  fit?: 'cover' | 'contain'
  alt: Localized
  caption?: Localized
}

export type GameMedia =
  | { type: 'frame'; shot: GameShot }
  | { type: 'grid'; shots: GameShot[]; layout?: 'video' | 'portrait' }
  | { type: 'icons'; icons: { src: string; label: Localized }[]; pixelated?: boolean }
  | { type: 'yeti-brand' }
  | { type: 'yeti-states' }
  | { type: 'slowberry-brand' }
  | { type: 'slowberry-states' }

export type Chapter = { title: string; text: string; images: string[]; embeds?: EmbedId[]; media?: GameMedia[] }

export type Project = {
  slug: string
  name: string
  year: string
  category?: 'product' | 'game'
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
  highlights: [string, string, string]
  intro: string
  game?: {
    opening: GameShot
    focus: Localized
    platform: Localized
    authorship: Localized
    status: Localized
    credits: Localized
  }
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

const englishProjects = [
  {
    slug: 'sigic',
    name: 'SIGIC',
    year: '2025–2026',
    role: 'Visual Identity, UX/UI Design',
    team: 'Itajaí Department of Technology (Secretaria de Tecnologia de Itajaí), with Itajaí Civil Defense',
    disciplines: ['Identity', 'UX', 'UI'],
    cover: sigic('00-cover'),
    slides: [square(sigic('00-cover')), ...['06-platform-dashboard-full', '10-sgo-painel', '22-landing-desktop', '15-sga-cadastro', '07-platform-mobile'].map(f => portrait(sigic(f)))],
    video: '/projects/sigic/video.mp4',
    liveUrl: 'https://sigic.itajai.sc.gov.br/',
    summary: 'One platform for Itajaí’s disaster response: occurrences, shelters and documents.',
    highlights: [
      'Emergency calls, shelters and reports were managed in separate tools.',
      'Designed the visual identity, screens and workflows.',
      'Three integrated modules with a shared design system for web, tablet and mobile.',
    ],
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
        text: 'SGA is built for phones and tablets at the shelter door. Staff check families in and out, register each family member, and record pets, including unowned animals, along with a signed responsibility term. Each shelter shows its occupancy and the number of families at a glance.',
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
        text: 'SIGIC integrates three modules for the Civil Defense: SGO for occurrences, SGA for shelters and SGD for documents. The work includes a brand system for four products, a shared design system across web, tablet and mobile, and end-to-end workflows from the first incident report to the technical report.',
        images: [],
      },
    ],
  },
  {
    slug: 'itajai-reconhece',
    name: 'Itajaí Reconhece',
    year: '2026',
    role: 'UX/UI Design, Front-end',
    team: 'Itajaí Department of Technology',
    disciplines: ['UX', 'UI', 'Front-end'],
    cover: reconhece('00-cover'),
    slides: [square(reconhece('00-cover')), ...['01-landing-hero', '09-org-panel', '13-committee-evaluation', '04-landing-mobile', '21-dark-theme'].map(f => portrait(reconhece(f)))],
    video: '/projects/itajai-reconhece/video.mp4',
    liveUrl: 'https://reconhece.itajai.sc.gov.br/',
    summary: 'A city program that recognizes companies and civil society organizations, from sign-up to the award ceremony.',
    highlights: [
      'Applicants and reviewers needed to track a multi-stage awards process.',
      'Designed both panels and co-developed the React front end and API integration.',
      'Public landing page and panels covering applications, evaluation, appeals and awards.',
    ],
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
    slug: 'conecta-i',
    name: 'Conecta.í + Servidor',
    year: '2025–2026',
    role: 'UX/UI Design, Iconography, Motion',
    team: 'Itajaí Department of Technology',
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
    highlights: [
      'Dozens of city services needed to be easier to find across two apps.',
      'Led the UX/UI redesign for the citizen and public servant apps.',
      'Shared navigation and components, custom icons, Lottie animations and a public landing page.',
    ],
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
    team: 'Itajaí Department of Technology',
    disciplines: ['Identity', 'UI'],
    cover: setec('00-cover'),
    slides: [{ src: setec('00-cover'), w: 2880, h: 1440 }, ...['05-symbol', '06-palette', '09-cards', '15-site', '16-devices'].map(f => portrait(setec(f)))],
    video: '/projects/setec-portal/video.mp4',
    liveUrl: 'https://setec.itajai.sc.gov.br/',
    summary: 'Visual identity system and public portal for Itajaí’s Secretariat of Technology.',
    highlights: [
      'The technology secretariat needed an identity and one place for services, projects and news.',
      'Designed the visual identity and public portal interface.',
      'A brand system for print and digital materials and a public portal design.',
    ],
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
        images: [setec('08-badge'), setec('09-cards'), setec('10-letterhead'), setec('11-mug'), setec('12-favicon'), setec('13-social'), setec('14-polo'), '/projects/setec-portal/video.mp4'],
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
  {
    slug: 'itajai-360',
    name: 'Itajaí 360',
    year: '2026',
    role: 'Landing Page Development, Hero Video',
    team: 'Itajaí Department of Technology, Itajaí Department of Urban Development and Housing, with OSPA Place',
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
    highlights: [
      'Users needed a clear entry point to the city’s zoning and planning tools.',
      'Built the public landing page and edited the hero demo video of the platform’s 3D map.',
      'Responsive React landing page explaining the map, simulator, AI assistant and PDF studies.',
    ],
    intro:
      'Itajaí 360 is the first municipal platform of its kind in Santa Catarina, digitizing the city’s Master Plan and urban zoning laws so architects, developers and citizens can check any lot’s building potential in minutes. The interactive map, simulator and AI assistant were built by partner govtech OSPA Place, and the visual identity was created by an external agency. My scope was building the public landing page in React and Tailwind and editing the hero demo video showing the platform’s 3D map.',
    chapters: [
      {
        title: 'Landing page',
        text: 'Designed as a clear, fast entry point before users jump into the map platform. The page opens with a full-bleed hero video demoing the platform’s 3D map, explains the platform’s core value in three quick metrics, breaks down the four main capabilities (interactive zoning map, building-potential simulator, AI legislation assistant and PDF feasibility studies), and walks through the three-step workflow on both desktop and mobile.',
        images: [
          itajai360('01-landing-hero'),
          itajai360('02-landing-about'),
          itajai360('03-landing-features'),
          itajai360('04-landing-partnership'),
        ],
      },
      {
        title: 'Hero video',
        text: 'I edited and color graded the looping hero video from a screen-recorded demo of the platform’s interactive 3D map, paced to sit quietly behind the headline and call to action without competing for attention. The video ships with a lightweight poster frame and progressive encoding so the hero renders immediately even on slower connections.',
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
    slug: 'yeti-rush',
    name: 'Yeti Rush',
    year: '2026',
    category: 'game',
    role: 'Visual direction, UI/UX and front-end',
    team: 'Personal project',
    disciplines: ['HUD', 'Menus', 'Icons', 'Motion'],
    cover: '/projects/yeti-rush/gameplay-poster.jpg',
    slides: [],
    summary: 'A downhill ski game for the browser, with an interface inspired by street posters.',
    highlights: [
      'Players need to read score, flow and danger without looking away from the slope.',
      'I created the visual direction, HUD, menus, icons and motion.',
      'The same interface works with keyboard, touch and gamepad.',
    ],
    intro:
      'In Yeti Rush, Boia skis downhill while running from a yeti. The speed keeps rising, so the interface has to be understood at a glance. Torn paper, dark ink and acid green separate information from the scenery.',
    game: {
      opening: {
        src: '/projects/yeti-rush/gameplay.mp4',
        srcMobile: '/projects/yeti-rush/gameplay-mobile.mp4',
        poster: '/projects/yeti-rush/gameplay-poster.jpg',
        posterMobile: '/projects/yeti-rush/gameplay-mobile-poster.jpg',
        alt: { pt: 'Yeti Rush: descida com HUD completo', en: 'Yeti Rush: downhill run with full HUD' },
      },
      focus: { pt: 'HUD, menus, ícones e motion', en: 'HUD, menus, icons and motion' },
      platform: { pt: 'Navegador, computador e celular · three.js', en: 'Browser, desktop and mobile · three.js' },
      authorship: { pt: 'Projeto autoral', en: 'Personal project' },
      status: { pt: 'Em desenvolvimento · 2026', en: 'In development · 2026' },
      credits: {
        pt: 'Logo: direção própria com exploração visual assistida por IA (GPT Image). Personagens: conceitos do projeto, base gerada no Tripo e finalização no Blender. Trilha gerada no Codex. Fontes: Knewave e Barlow Semi Condensed.',
        en: 'Logo: personal art direction with AI-assisted visual exploration (GPT Image). Characters: project concepts, base models generated in Tripo and finished in Blender. Music generated in Codex. Typefaces: Knewave and Barlow Semi Condensed.',
      },
    },
    chapters: [
      {
        title: 'Visual direction and brand',
        text: 'I gathered references, compared three directions and chose the street poster: torn paper, dark ink and flat color.',
        images: [],
        media: [{ type: 'yeti-brand' }],
      },
      {
        title: 'HUD in motion',
        text: 'Score and flow sit on the left; bells and pause on the right. In the center, a line shows the distance between Boia and the yeti. Flow fills in eight segments and multiplies the score.',
        images: [],
        media: [
          {
            type: 'frame',
            shot: {
              src: '/projects/yeti-rush/hud.jpg',
              srcMobile: '/projects/yeti-rush/hud-mobile.jpg',
              alt: { pt: 'HUD completo durante a descida', en: 'Full HUD during a run' },
              caption: { pt: 'HUD completo durante a descida', en: 'Full HUD during a run' },
            },
          },
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/yeti-rush/hud-score.png',
                fit: 'contain',
                alt: { pt: 'Pontos, distância e fluxo', en: 'Score, distance and flow' },
                caption: { pt: 'Pontos, distância e fluxo', en: 'Score, distance and flow' },
              },
              {
                src: '/projects/yeti-rush/hud-chase.png',
                fit: 'contain',
                alt: { pt: 'Distância até o yeti', en: 'Distance to the yeti' },
                caption: { pt: 'Distância até o yeti', en: 'Distance to the yeti' },
              },
              {
                src: '/projects/yeti-rush/hud-speed.png',
                fit: 'contain',
                alt: { pt: 'Velocidade e fase atual', en: 'Speed and current stage' },
                caption: { pt: 'Velocidade e fase atual', en: 'Speed and current stage' },
              },
              {
                src: '/projects/yeti-rush/hud-items.png',
                fit: 'contain',
                alt: { pt: 'Guizos, pausa e itens ativos', en: 'Bells, pause and active items' },
                caption: { pt: 'Guizos, pausa e itens ativos', en: 'Bells, pause and active items' },
              },
            ],
          },
        ],
      },
      {
        title: 'Menus and focus',
        text: 'Each screen highlights one main action in acid green. Focus uses a double outline, visible over both paper and snow.',
        images: [],
        media: [
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/yeti-rush/menu.jpg',
                srcMobile: '/projects/yeti-rush/menu-mobile.jpg',
                alt: { pt: 'Início com missões', en: 'Home with missions' },
                caption: { pt: 'Início com missões', en: 'Home with missions' },
              },
              {
                src: '/projects/yeti-rush/pause.jpg',
                srcMobile: '/projects/yeti-rush/pause-mobile.jpg',
                alt: { pt: 'Pausa com foco no botão principal', en: 'Pause with focus on the main button' },
                caption: { pt: 'Pausa com foco no botão principal', en: 'Pause with focus on the main button' },
              },
            ],
          },
          {
            type: 'grid',
            layout: 'portrait',
            shots: [
              {
                src: '/projects/yeti-rush/gameplay-mobile.mp4',
                poster: '/projects/yeti-rush/gameplay-mobile-poster.jpg',
                alt: { pt: 'Layout mobile — HUD em movimento (retrato 2:3)', en: 'Mobile layout — HUD in motion (2:3 portrait)' },
                caption: { pt: 'Mobile — HUD em movimento', en: 'Mobile — HUD in motion' },
              },
              {
                src: '/projects/yeti-rush/menu-mobile.jpg',
                alt: { pt: 'Layout mobile — tela inicial com missões', en: 'Mobile layout — home screen with missions' },
                caption: { pt: 'Mobile — início com missões', en: 'Mobile — home with missions' },
              },
              {
                src: '/projects/yeti-rush/pause-mobile.jpg',
                alt: { pt: 'Layout mobile — modal de pausa', en: 'Mobile layout — pause modal' },
                caption: { pt: 'Mobile — modal de pausa', en: 'Mobile — pause modal' },
              },
            ],
          },
          {
            type: 'yeti-states',
          },
        ],
      },
      {
        title: 'Icons',
        text: 'Items, missions and controls use simple shapes and dark outlines to work at small sizes.',
        images: [],
        media: [
          {
            type: 'icons',
            icons: [
              { src: '/projects/yeti-rush/icons/bell.svg', label: { pt: 'Guizo', en: 'Bell' } },
              { src: '/projects/yeti-rush/icons/net.svg', label: { pt: 'Rede', en: 'Net' } },
              { src: '/projects/yeti-rush/icons/kite.svg', label: { pt: 'Pipa', en: 'Kite' } },
              { src: '/projects/yeti-rush/icons/spare.svg', label: { pt: 'Boia reserva', en: 'Spare buoy' } },
              { src: '/projects/yeti-rush/icons/gate.svg', label: { pt: 'Portão', en: 'Gate' } },
              { src: '/projects/yeti-rush/icons/near-miss.svg', label: { pt: 'Raspando', en: 'Close one' } },
              { src: '/projects/yeti-rush/icons/trick.svg', label: { pt: 'Manobra', en: 'Trick' } },
              { src: '/projects/yeti-rush/icons/distance.svg', label: { pt: 'Distância', en: 'Distance' } },
              { src: '/projects/yeti-rush/icons/yeti.svg', label: { pt: 'Yeti', en: 'Yeti' } },
              { src: '/projects/yeti-rush/icons/pause.svg', label: { pt: 'Pausa', en: 'Pause' } },
              { src: '/projects/yeti-rush/icons/settings.svg', label: { pt: 'Ajustes', en: 'Settings' } },
              { src: '/projects/yeti-rush/icons/sound.svg', label: { pt: 'Som', en: 'Sound' } },
            ],
          },
        ],
      },
      {
        title: 'Motion',
        text: 'Animation bridges menu and slope, reinforces speed — with Boia dropping into an aerodynamic tuck above 85 km/h — and confirms every UI state. In reduced motion mode, the opening transition takes 120 ms.',
        images: [],
        media: [
          {
            type: 'frame',
            shot: {
              src: '/projects/yeti-rush/motion-launch.mp4',
              poster: '/projects/yeti-rush/motion-launch-poster.jpg',
              alt: { pt: 'Nova animação de largada do menu para a pista e entrada do HUD', en: 'Opening launch animation from menu to slope and HUD stamp' },
              caption: { pt: 'Largada e entrada do HUD', en: 'Launch sequence and HUD stamp' },
            },
          },
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/yeti-rush/motion-tuck.mp4',
                poster: '/projects/yeti-rush/motion-tuck-poster.jpg',
                alt: { pt: 'Boia inclinando em postura aerodinâmica acima de 85 km/h', en: 'Boia dropping into an aerodynamic ski tuck above 85 km/h' },
                caption: { pt: 'Postura aerodinâmica acima de 85 km/h', en: 'Aerodynamic ski tuck above 85 km/h' },
              },
              {
                src: '/projects/yeti-rush/motion-pause.mp4',
                poster: '/projects/yeti-rush/motion-pause-poster.jpg',
                alt: { pt: 'Entrada da pausa, foco por teclado e retorno à descida', en: 'Pause modal entrance, keyboard focus and resume' },
                caption: { pt: 'Pausa, foco e retorno à descida', en: 'Pause, focus and resume' },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'slowberry-farm',
    name: 'Slowberry Farm',
    year: '2026',
    category: 'game',
    role: 'Visual direction, UI/UX and development',
    team: 'Personal project',
    disciplines: ['HUD', 'Panels', 'Pixel art', 'Motion'],
    cover: '/projects/slowberry-farm/cover.webp',
    slides: [],
    summary: 'A cozy farming game with an interface made of stitched canvas and paper.',
    highlights: [
      'Players need to find tools, seeds and tasks without losing sight of the farm.',
      'I created the identity, HUD, panels, icons and motion.',
      'The same interface works with mouse, touch and keyboard.',
    ],
    intro:
      'In Slowberry Farm, players plant, water and harvest at their own pace. The interface looks like a harvest notebook: green canvas, cream paper, stitching and a terracotta ribbon. The game is in Brazilian Portuguese.',
    game: {
      opening: {
        src: '/projects/slowberry-farm/gameplay.mp4',
        srcMobile: '/projects/slowberry-farm/gameplay-mobile.mp4',
        poster: '/projects/slowberry-farm/gameplay-poster.jpg',
        posterMobile: '/projects/slowberry-farm/gameplay-mobile-poster.jpg',
        alt: { pt: 'Slowberry Farm: plantar, regar e colher', en: 'Slowberry Farm: planting, watering and harvesting' },
      },
      focus: { pt: 'HUD, painéis, ícones e motion', en: 'HUD, panels, icons and motion' },
      platform: { pt: 'Navegador, computador e celular · Godot', en: 'Browser, desktop and mobile · Godot' },
      authorship: { pt: 'Projeto autoral', en: 'Personal project' },
      status: { pt: 'Em desenvolvimento · 2026', en: 'In development · 2026' },
      credits: {
        pt: 'Identidade: direção própria com exploração assistida por IA (GPT Image). Suportes do HUD: Blender. Modelos 3D: próprios (Tripo e Blender) e CC0 de Quaternius, KayKit e iPoly3D. Fonte: Fazenda Pixel, derivada da Pixelify Sans (OFL).',
        en: 'Identity: personal art direction with AI-assisted exploration (GPT Image). HUD surfaces: Blender. 3D models: original (Tripo and Blender) and CC0 by Quaternius, KayKit and iPoly3D. Typeface: Fazenda Pixel, derived from Pixelify Sans (OFL).',
      },
    },
    chapters: [
      {
        title: 'Visual direction and brand',
        text: 'I compared three directions and chose the stitched label, the closest to the HUD materials.',
        images: [],
        media: [
          { type: 'slowberry-brand' },
          {
            type: 'frame',
            shot: {
              src: '/projects/slowberry-farm/cover.webp',
              alt: { pt: 'Capa do jogo', en: 'Game key art' },
              caption: { pt: 'Capa do jogo', en: 'Game key art' },
            },
          },
        ],
      },
      {
        title: 'HUD and responsiveness',
        text: 'Level, XP and coins sit at the top; the tool case holds seven items below. At 390 px, the tabs move above the case and everything stays within thumb reach.',
        images: [],
        media: [
          {
            type: 'frame',
            shot: {
              src: '/projects/slowberry-farm/hud.png',
              srcMobile: '/projects/slowberry-farm/hud-mobile.png',
              alt: { pt: 'HUD completo durante o dia', en: 'Full HUD during the day' },
              caption: { pt: 'HUD completo durante o dia', en: 'Full HUD during the day' },
            },
          },
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/slowberry-farm/hud-progress.png',
                alt: { pt: 'Nível, XP e moedas', en: 'Level, XP and coins' },
                caption: { pt: 'Nível, XP e moedas', en: 'Level, XP and coins' },
              },
              {
                src: '/projects/slowberry-farm/hud-case.png',
                alt: { pt: 'Estojo com o regador ativo', en: 'Tool case with the watering can active' },
                caption: { pt: 'Estojo com o regador ativo', en: 'Tool case with the watering can active' },
              },
              {
                src: '/projects/slowberry-farm/hud-tabs.png',
                alt: { pt: 'Abas do caderno', en: 'Notebook tabs' },
                caption: { pt: 'Abas do caderno', en: 'Notebook tabs' },
              },
              {
                src: '/projects/slowberry-farm/hud-pause.png',
                alt: { pt: 'Pausa e amigos', en: 'Pause and friends' },
                caption: { pt: 'Pausa e amigos', en: 'Pause and friends' },
              },
            ],
          },
        ],
      },
      {
        title: 'Panels and systems',
        text: 'Backpack, Wardrobe, Building and weather share the same sheet. The main action is always green canvas.',
        images: [],
        media: [
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/slowberry-farm/mochila.png',
                alt: { pt: 'Mochila e barra rápida', en: 'Backpack and quick bar' },
                caption: { pt: 'Mochila e barra rápida', en: 'Backpack and quick bar' },
              },
              {
                src: '/projects/slowberry-farm/guarda-roupa.png',
                alt: { pt: 'Guarda-roupa com prova', en: 'Wardrobe with try-on' },
                caption: { pt: 'Guarda-roupa com prova', en: 'Wardrobe with try-on' },
              },
              {
                src: '/projects/slowberry-farm/obras.png',
                alt: { pt: 'Compra de um lote com lago', en: 'Buying a plot with a lake' },
                caption: { pt: 'Compra de um lote com lago', en: 'Buying a plot with a lake' },
              },
              {
                src: '/projects/slowberry-farm/noite.png',
                alt: { pt: 'Previsão do tempo à noite', en: 'Weather forecast at night' },
                caption: { pt: 'Previsão do tempo à noite', en: 'Weather forecast at night' },
              },
            ],
          },
          {
            type: 'grid',
            layout: 'portrait',
            shots: [
              {
                src: '/projects/slowberry-farm/obras-mobile.png',
                alt: { pt: 'Compra de um lote com lago', en: 'Buying a plot with a lake' },
                caption: { pt: 'Compra de um lote com lago', en: 'Buying a plot with a lake' },
              },
              {
                src: '/projects/slowberry-farm/ficha-mobile.png',
                alt: { pt: 'Mobile: previsão do tempo', en: 'Mobile: weather forecast' },
                caption: { pt: 'Mobile: previsão do tempo', en: 'Mobile: weather forecast' },
              },
              {
                src: '/projects/slowberry-farm/guarda-roupa-mobile.png',
                alt: { pt: 'Guarda-roupa com prova', en: 'Wardrobe with try-on' },
                caption: { pt: 'Guarda-roupa com prova', en: 'Wardrobe with try-on' },
              },
            ],
          },
          { type: 'slowberry-states' },
        ],
      },
      {
        title: 'Pixel art icons',
        text: '32×32 drawings with a graphite outline, readable on paper and canvas.',
        images: [],
        media: [
          {
            type: 'icons',
            pixelated: true,
            icons: [
              { src: '/projects/slowberry-farm/icons/semente-morango-m.png', label: { pt: 'Morango', en: 'Strawberry' } },
              { src: '/projects/slowberry-farm/icons/semente-milho-m.png', label: { pt: 'Milho', en: 'Corn' } },
              { src: '/projects/slowberry-farm/icons/regador-m.png', label: { pt: 'Regador', en: 'Watering can' } },
              { src: '/projects/slowberry-farm/icons/enxada-m.png', label: { pt: 'Enxada', en: 'Hoe' } },
              { src: '/projects/slowberry-farm/icons/tesoura-m.png', label: { pt: 'Tesoura', en: 'Shears' } },
              { src: '/projects/slowberry-farm/icons/machado-m.png', label: { pt: 'Machado', en: 'Axe' } },
              { src: '/projects/slowberry-farm/icons/picareta-m.png', label: { pt: 'Picareta', en: 'Pickaxe' } },
              { src: '/projects/slowberry-farm/icons/amigos-32.png', label: { pt: 'Amigos', en: 'Friends' } },
              { src: '/projects/slowberry-farm/icons/evento-primavera-32.png', label: { pt: 'Primavera', en: 'Spring' } },
              { src: '/projects/slowberry-farm/icons/evento-outono-32.png', label: { pt: 'Outono', en: 'Autumn' } },
              { src: '/projects/slowberry-farm/icons/tempo-chuva-32.png', label: { pt: 'Chuva', en: 'Rain' } },
              { src: '/projects/slowberry-farm/icons/chapeu-palha.png', label: { pt: 'Chapéu', en: 'Straw hat' } },
            ],
          },
        ],
      },
      {
        title: 'Motion and atmosphere',
        text: 'Buttons sink 2 px when pressed. A day lasts 24 minutes and rain waters the beds. With "Reduce motion", raindrops disappear and the weather stays written in the HUD.',
        images: [],
        media: [
          {
            type: 'frame',
            shot: {
              src: '/projects/slowberry-farm/motion-day-night.mp4',
              poster: '/projects/slowberry-farm/motion-day-night-poster.jpg',
              alt: { pt: 'Do entardecer à noite, em velocidade acelerada', en: 'From dusk to night, sped up' },
              caption: { pt: 'Do entardecer à noite, em velocidade acelerada', en: 'From dusk to night, sped up' },
            },
          },
          {
            type: 'grid',
            shots: [
              {
                src: '/projects/slowberry-farm/motion-touch.mp4',
                poster: '/projects/slowberry-farm/motion-touch-poster.jpg',
                alt: { pt: 'Resposta ao toque no estojo', en: 'Touch feedback on the tool case' },
                caption: { pt: 'Resposta ao toque no estojo', en: 'Touch feedback on the tool case' },
              },
              {
                src: '/projects/slowberry-farm/motion-sheet.mp4',
                poster: '/projects/slowberry-farm/motion-sheet-poster.jpg',
                alt: { pt: 'Abertura e troca de guias da Mochila', en: 'Backpack opening and tab change' },
                caption: { pt: 'Abertura e troca de guias da Mochila', en: 'Backpack opening and tab change' },
              },
            ],
          },
          {
            type: 'grid',
            layout: 'portrait',
            shots: [
              {
                src: '/projects/slowberry-farm/day-mobile.png',
                alt: { pt: 'Tarde, céu limpo', en: 'Afternoon, clear sky' },
                caption: { pt: 'Tarde, céu limpo', en: 'Afternoon, clear sky' },
              },
              {
                src: '/projects/slowberry-farm/rain-mobile.png',
                alt: { pt: 'Noite com chuva', en: 'Rainy night' },
                caption: { pt: 'Noite com chuva', en: 'Rainy night' },
              },
              {
                src: '/projects/slowberry-farm/reduced-mobile.png',
                alt: { pt: 'Mesma noite, com movimento reduzido', en: 'Same night, with reduced motion' },
                caption: { pt: 'Mesma noite, com movimento reduzido', en: 'Same night, with reduced motion' },
              },
            ],
          },
        ],
      },
    ],
  },
] as const satisfies Project[]

export const projects: Project[] = englishProjects

export const footerImage = 'https://picsum.photos/seed/itajai-footer/2400/1400' // TODO

// ── Home ──

export const worksTitle = 'Digital products built for Itajaí.'

export const services = {
  quote: 'From early flows to production code, so nothing gets lost between Figma and the browser.',
  columns: [
    { title: 'Design', items: ['User flows & UX', 'UI design', 'Design systems', 'Visual identity', 'Iconography'] },
    { title: 'Development', items: ['React & TypeScript', 'Tailwind CSS', 'Component libraries', 'Motion & interaction', 'Accessibility'] },
    { title: 'Working with', items: ['Multi-module platforms', 'Mobile & web apps', 'Internal tools', 'Emergency response', 'Public digital services'] },
  ],
}

export const experience: { company: string; role: string; period: string }[] = [
  { company: 'BRD Soluções (SETEC Itajaí)', role: 'Senior UX/UI Designer', period: 'Oct 2025 — Present' },
  { company: 'ARUS T.I', role: 'Game Developer', period: 'Oct 2023 — Oct 2025' },
  { company: 'Ilustrastiv', role: 'Illustrator', period: 'Nov 2021 — Oct 2023' },
  { company: 'Morena Rosa Group', role: 'Designer', period: 'Aug 2014 — May 2021' },
  { company: 'Runas Designer', role: 'Artwork Finisher', period: 'Jan 2014 — Aug 2014' },
]

export const bio =
  'Over 12 years across visual design, illustration, game development and digital products led me to work at the intersection of UX/UI and front-end engineering. Today, through BRD Soluções at Itajaí’s Tech Secretariat (SETEC), I design and ship multi-module platforms and public apps — starting from real users in the field and carrying that clarity straight into production code.'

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

export const whatsapp = 'https://wa.me/5544998906914'

export const impactPhrase = 'Clarity is what makes design work.'

export const ctaSubtitle = 'Open to Senior UX/UI Designer & Front-End Developer roles — remote, Brazil & international. Usually reply within two days.'

const ui = {
  work: 'Work',
  about: 'About',
  contact: 'Contact',
  home: 'Home',
  mainNav: 'Main',
  language: 'Language',
  intro: 'Intro',
  selectedProjects: 'Selected Projects',
  readCase: 'Read case study',
  highlights: 'At a glance',
  projectLink: 'Project Link',
  visitSite: 'Visit site',
  date: 'Date',
  services: 'Services',
  experience: 'Experience',
  processTitle: 'Designing the journey, not just the outcome.',
  experiments: 'Experiments',
  experimentsTitle: 'Before the grid, there’s a mood.',
  contactTitle: 'Ready to build something great together?',
  cvLabel: 'CV (PDF)',
  allWork: 'All work',
  role: 'Role',
  year: 'Year',
  team: 'Team',
  disciplines: 'Disciplines',
  overview: 'Overview',
  nextProject: 'Next project',
  cursorViewCase: 'View case',
  cursorOpen: 'Open',
  copyEmail: 'Copy email',
  copied: 'Copied ✓',
  emailCopied: 'Email copied',
  whatsappMessage: 'Hi Vitor! I saw your portfolio and would like to chat.',
  moodboardAlts: [
    'Sculptural stone bench in twilight indigo',
    'Warm peach still life on travertine',
    'Chrome tubular chair against cool lilac',
    'Violet anemone on off-white studio surface',
    'Prismatic frosted glass refracting lavender and peach',
    'Folded paper study in warm sunlight',
  ],
}

const embeds = {
  sigicArchitecture: {
    occurrencesDispatch: 'Occurrences & Dispatch',
    dispatchFieldTeams: 'Dispatch & Field Teams',
    desktopMobile: 'Desktop · Mobile',
    shelterHandoff: 'Displaced families routed to nearest open shelter',
    logEmergency: 'Log emergency',
    addressSeverityRescueNeed: 'Address, severity & rescue need',
    duplicateCheck: 'Duplicate check',
    duplicateCheckDetail: 'Flags existing calls on same street',
    agencyRouting: 'Agency routing',
    fireTransitUtilitySupport: 'Fire, transit & utility support',
    statusKanban: 'Status kanban',
    openInProgressResolved: 'Open, in progress & resolved',
    shelterIntakeOccupancy: 'Shelter Intake & Occupancy',
    shelterCoordinators: 'Shelter Coordinators',
    tabletPhoneOffline: 'Tablet · Phone (Offline)',
    inspectionHandoff: 'Affected properties trigger technical inspection demand',
    familyCheckIn: 'Family check-in',
    familyCheckInDetail: 'Single intake at the shelter door',
    membersPets: 'Members & pets',
    dependentsUntutoredAnimals: 'Dependents & unowned animals',
    liveOccupancy: 'Live occupancy',
    bedCapacityOverloadAlerts: 'Bed capacity & overload alerts',
    signedCheckout: 'Signed checkout',
    digitalTermOnFamilyExit: 'Digital term on family exit',
    inspectionsTechnicalReports: 'Inspections & Technical Reports',
    civilDefenseEngineers: 'Civil Defense Engineers',
    desktopPdfQr: 'Desktop · PDF / QR',
    commandHandoff: 'Live operational telemetry aggregated into command overview',
    demandQueue: 'Demand queue',
    priorityDeadlineAssignee: 'Priority, deadline & assignee',
    fieldSchedule: 'Field schedule',
    inspectionCalendarHistory: 'Inspection calendar & history',
    modularReport: 'Modular report',
    configurableSectionsPhotos: 'Configurable sections & photos',
    verifiedPdf: 'Verified PDF',
    watermarkSignatureQrCode: 'Watermark, signature & QR code',
    monitoringFollowUp: 'Monitoring & Follow-up',
    commandCenter: 'Command Center',
    desktopDashboard: 'Desktop Dashboard',
    operationalAlerts: 'Operational alerts',
    criticalOverloadStalledCases: 'Critical overload & stalled cases',
    incidentMap: 'Incident map',
    affectedStreetsOpenShelters: 'Affected streets & open shelters',
    liveKpis: 'Live KPIs',
    rescuesBedsPendingReports: 'Rescues, beds & pending reports',
    auditHistory: 'Audit history',
    endToEndCaseTraceability: 'End-to-end case traceability',
    eyebrow: 'System Architecture & End-to-End Flow',
    heading: 'From emergency call to final report',
    description: 'One shared platform connecting dispatch, field shelters, and technical inspections—eliminating duplicate family records across disaster response teams.',
    allStages: 'All stages',
    moduleHint: 'Click a module to focus',
    sharedPlatformLayer: 'Shared Platform Layer',
    sharedPlatformCaption: 'Consistent across SGO, SGA, and SGD',
    unifiedNavigation: 'Unified Navigation',
    unifiedNavigationDetail: 'Shared sidebar, Ctrl+K search & module switcher',
    disasterContext: 'Disaster Context',
    disasterContextDetail: 'Switch active city & event from any screen',
    singleRegistry: 'Single Registry',
    singleRegistryDetail: 'People & families registered once, reused everywhere',
    roleAccess: 'Role Access',
    roleAccessDetail: 'Scoped views for dispatch, shelters & admins',
  },
  sigicComponents: {
    sgoOccurrences: 'SGO · Occurrences',
    occurrenceStatusCounts: '19 unassigned · 18 in progress',
    unassignedInProgress: 'Unassigned + in progress',
    sgaShelters: 'SGA · Shelters',
    shelterCapacityPercent: '112% capacity',
    centralShelterAboveCapacity: 'Central shelter above capacity',
    sgdDocuments: 'SGD · Documents',
    awaitingReview: 'Awaiting review',
    technicalInspectionReports: 'Technical inspection reports',
    civilDefenseCore: 'Civil Defense Core',
    modulesSynced: 'Modules synced',
    activeDisasterCommand: 'Active disaster command',
    eyebrow: 'Design System · Shared Components',
    heading: 'One visual language across three modules',
    description: 'Module color tokens, unified navigation shell, status badges, metric cards, and operational alerts built once and reused across SGO, SGA, and SGD.',
    moduleSurfaceTokens: 'Module & Surface Tokens',
    typographyAndCanvas: 'Typography: Gotham / Inter · Canvas #F4F7FB',
    primary: 'Primary',
    sigicNavy: 'SIGIC Navy',
    occurrences: 'Occurrences',
    alertAmber: 'Alert Amber',
    shelters: 'Shelters',
    shelterEmerald: 'Shelter Emerald',
    documents: 'Documents',
    documentBlue: 'Document Blue',
    unifiedNavigation: 'Unified Navigation',
    interactive: 'Interactive',
    searchRecords: 'Search records...',
    modules: 'Modules',
    floodEvent: 'Flood Event',
    badgesPriorityStates: 'Badges, Priority & States',
    semanticScale: 'Semantic Scale',
    severityAlerts: 'Severity & Alerts',
    critical: 'Critical',
    warning: 'Warning',
    info: 'Info',
    resolved: 'Resolved',
    operationalField: 'Operational & Field',
    todayCount: '+6 today',
    offlineQueue: 'Offline Queue',
    qrVerified: 'QR Verified',
    activeModuleKpi: 'Active Module KPI',
    sgoDuplicateCheck: 'SGO · Duplicate Check',
    duplicateMatchCount: '2 matches',
    possibleDuplicateAtThisAddress: 'Possible duplicate at this address',
    duplicateWarningDetail: 'Matching street logged 14 min ago. Compare before saving a new ticket.',
  },
  reconheceCycle: {
    applications: 'Applications',
    applicationDates: 'Aug 10 – Aug 20',
    guidedRegistrationUploads: 'Guided registration & uploads',
    registrationDetail: 'Sign up with CNPJ, pick profile (Company or OSC), accept rules, and attach required documents.',
    cycleSetupPublishing: 'Cycle setup & publishing',
    cycleSetupDetail: 'Configure dates, edit rules & notices via Tiptap, and order document checklists via drag-and-drop.',
    eligibility: 'Eligibility',
    eligibilityDates: 'Aug 21 – Aug 30',
    fixLoop: '↺ Fix Loop',
    reCheck: '↺ Re-check',
    trackStatusFixIssues: 'Track status & fix issues',
    statusTrackingDetail: 'See approved files vs. flagged divergences with reviewer comments; re-upload corrected documents.',
    documentReviewQueue: 'Document review queue',
    documentReviewDetail: 'Expand each applicant’s checklist, approve valid files, or flag divergences and re-verify uploads.',
    evidence: 'Evidence',
    evidenceDates: 'Sep 01 – Sep 30',
    submitImpactPractices: 'Submit impact practices',
    impactPracticesDetail: 'Eligible organizations document social, economic, and environmental initiatives mapped to UN SDGs.',
    submissionMonitoring: 'Submission monitoring',
    submissionMonitoringDetail: 'Track completion rates across eligible organizations and assign evaluators to review queues.',
    evaluation: 'Evaluation',
    evaluationDates: 'Sep 30 – Oct 30',
    readOnlyReviewState: 'Read-only review state',
    readOnlyReviewDetail: 'Timeline locks edits while the committee scores submitted evidence; organization tracks active stage.',
    criteriaBasedScoring: 'Criteria-based scoring',
    criteriaScoringDetail: 'Evaluators score assigned organizations per category with structured rubrics and internal notes.',
    appeals: 'Appeals',
    appealDates: 'Oct 30 – Nov 06',
    appealLoop: '↺ Appeal Loop',
    reScore: '↺ Re-score',
    scorePreviewAppeal: 'Score preview & appeal',
    scorePreviewDetail: 'Inspect preliminary score breakdown and submit a formal appeal with justification within the window.',
    appealDeliberation: 'Appeal deliberation',
    appealDeliberationDetail: 'Review contested criteria, adjust scores when justified, and record the official committee decision.',
    results: 'Results',
    resultDate: 'Nov 12',
    officialRecognitionView: 'Official recognition view',
    officialRecognitionDetail: 'View final score, status, and the exact UN Sustainable Development Goals recognized for the cycle.',
    publishLockCycle: 'Publish & lock cycle',
    publishResultsDetail: 'Release official results to all applicants and transition the cycle timeline to the ceremony stage.',
    awards: 'Awards',
    awardDate: 'Nov 26',
    publicDirectorySeal: 'Public directory & seal',
    publicDirectoryDetail: 'Recognized organizations appear in the public awards showcase searchable by year and category.',
    awardedRegistryManagement: 'Awarded registry management',
    awardedRegistryDetail: 'Manage the public list of recognized organizations and archive the completed annual cycle.',
    eyebrow: 'Service Blueprint · 7-Stage Annual Cycle',
    heading: 'Two panels synchronized on one timeline',
    description: 'How participating organizations and the evaluation committee move through each annual stage—including exception loops for document fixes and appeals.',
    all7Stages: 'All 7 stages',
    exceptionLoops: '↺ Exception loops',
    cycleStage: 'Cycle Stage',
    organizationPanelCompaniesOscs: 'Organization Panel (Companies & OSCs)',
    committeePanelReviewersAdmins: 'Committee Panel (Reviewers & Admins)',
    org: 'Org ·',
    committee: 'Committee ·',
    standardProgression: 'Standard progression',
    deviationRevisionLoop: 'Deviation / revision loop',
    cycleCompletion: 'Cycle completion',
    deadlineLegend: 'Single shared deadline lock across both panels',
  },
  reconheceComponents: {
    applications: 'Applications',
    stageDate1: '08/10—08/20',
    eligibility: 'Eligibility',
    stageDate2: '08/21—08/30',
    evidence: 'Evidence',
    stageDate3: '09/01—09/30',
    evaluation: 'Evaluation',
    stageDate4: '09/30—10/30',
    appeals: 'Appeals',
    stageDate5: '10/30—11/06',
    results: 'Results',
    stageDate6: '11/12',
    awards: 'Awards',
    stageDate7: '11/26',
    eyebrow: 'Component System · React & Theming',
    heading: 'Shared UI primitives in light and dark mode',
    description: 'Interactive Cycle Card replicated from the Figma component, paired with the schedule DatePicker, semantic badges, and light/dark theme parity.',
    cycleCardHint: 'Cycle Card Component · Click any stage to preview states',
    stageColorLegend: 'Completed #1F8A5B · Active #102BB8 · Locked #E7EAF2',
    currentCycle: 'Current cycle',
    currentCycleDetail: 'Track the stages and deadlines for your participation in the program.',
    currentStage: 'Current stage',
    datePicker: 'DatePicker',
    cycleSchedule: 'Cycle Schedule',
    scheduleMonth: 'September 2026',
    today: 'Today',
    mo: 'Mo',
    tu: 'Tu',
    we: 'We',
    th: 'Th',
    fr: 'Fr',
    sa: 'Sa',
    su: 'Su',
    evidenceWindow: 'Evidence window',
    evidenceDates: '30 days · Sep 01–30',
    stageStatusSdgBadges: 'Stage, Status & SDG Badges',
    semanticPills: 'Semantic Pills',
    documentReviewStatus: 'Document & Review Status',
    approved: '✓ Approved',
    divergence: '! Divergence',
    inReview: '◷ In Review',
    daysLeft: '4 days left',
    applicantProfileCycleTags: 'Applicant Profile & Cycle Tags',
    privateCompany: 'Private Company',
    civilSocietyOsc: 'Civil Society (OSC)',
    cycle2026Active: 'Cycle 2026 · Active',
    unSdgPracticePillars: 'UN SDG Practice Pillars',
    sdg4Education: 'SDG 4 · Education',
    sdg13Climate: 'SDG 13 · Climate',
    sdg8DecentWork: 'SDG 8 · Decent Work',
    themeParityLightDarkMode: 'Theme Parity · Light × Dark Mode',
    themeParityDetail: 'Calibrated contrast for extended committee sessions',
    lightMode: '☀ Light Mode',
    signedApplicationForm: 'Signed Application Form',
    verifiedByCommittee: 'Verified by committee',
    proofOfLocalAddress: 'Proof of Local Address',
    expired90DaysReUploaded: 'Expired (>90 days) · Re-uploaded',
    documentApprovalCount: '8 of 12 documents approved',
    reEvaluate: 'Re-evaluate',
    darkMode: '☾ Dark Mode',
  },
  conectaMotion: {
    conectaNavy: 'Conecta.í · Navy',
    primaryMotionDetail: 'Primary citizen app loading & splash transition',
    citizenPrimary: 'Citizen · Primary',
    conectaLight: 'Conecta.í · Light',
    lightMotionDetail: 'Light-surface and neutral loading variant',
    citizenLight: 'Citizen · Light',
    staffMotionDetail: 'Dedicated teal motion variant for public servants',
    servidorTeal: 'Servidor · Teal',
    eyebrow: 'Lottie / Bodymovin · Live Vector Motion',
    heading: 'Three animated states, one lightweight vector system',
    description: 'Exported from After Effects via Bodymovin/Lottie so splash and loading animations stay razor-sharp on every screen density at a fraction of video file size.',
    replayAll: '↻ Replay all',
  },
  conectaIconography: {
    eyebrow: 'SVG · Live Vector Set',
    heading: '48 custom icons, one consistent stroke grid',
    description: 'A selection from the ~130-icon library, rendered live from SVG in unified navy so strokes stay crisp at any screen density.',
    icons: {
      'alert-triangle': 'Alert triangle',
      'announcement': 'Announcement',
      'arrows-triangle': 'Arrows triangle',
      'auction': 'Auction',
      'book-of-law': 'Book of law',
      'briefcase': 'Briefcase',
      'building': 'Building',
      'bus': 'Bus',
      'calendar': 'Calendar',
      'car': 'Car',
      'cloud-raining': 'Cloud raining',
      'cloud-sun': 'Cloud sun',
      'construction': 'Construction',
      'dengue': 'Dengue',
      'dgp': 'DGP',
      'droplets': 'Droplets',
      'drugs': 'Drugs',
      'health-attention': 'Health attention',
      'hospital': 'Hospital',
      'inspection': 'Inspection',
      'kids': 'Kids',
      'lightbulb': 'Lightbulb',
      'line-chart': 'Line chart',
      'map': 'Map',
      'medical-cross': 'Medical cross',
      'no-water': 'No water',
      'old-support': 'Old support',
      'online-support': 'Online support',
      'opportunity': 'Opportunity',
      'padel': 'Padel',
      'palette': 'Palette',
      'pawprint': 'Pawprint',
      'receipt': 'Receipt',
      'recycling-truck': 'Recycling truck',
      'rh': 'RH',
      'scales': 'Scales',
      'siren': 'Siren',
      'social-justice': 'Social justice',
      'stack-of-books': 'Stack of books',
      'streetlight': 'Streetlight',
      'tap': 'Tap',
      'tides': 'Tides',
      'trash': 'Trash',
      'users': 'Users',
      'vaccine': 'Vaccine',
      'virus': 'Virus',
      'waves': 'Waves',
      'woman': 'Woman',
    },
  },
}

const english = {
  name, year, email, socials, headline, about, worksIntro, worksTitle, services,
  experience, bio, principles, impactPhrase, ctaSubtitle, ui, embeds, projects,
  cvUrl: '/vitor-aoki-cv-en.pdf',
}

type ChapterCopy<Chapters extends Chapter[]> = {
  [Index in keyof Chapters]: Pick<Chapter, 'title' | 'text'>
}

export type SiteTranslation = Omit<typeof english, 'name' | 'year' | 'email' | 'socials' | 'projects'> & {
  projects: {
    [P in typeof englishProjects[number] as P['slug']]: Pick<Project, 'role' | 'team' | 'disciplines' | 'summary' | 'highlights' | 'intro'> & {
      chapters: ChapterCopy<P['chapters']>
    }
  }
}

const portuguese = {
  ...english,
  ...pt,
  projects: englishProjects.map((project): Project => {
    const { chapters, ...translation } = pt.projects[project.slug]
    return {
      ...project,
      ...translation,
      chapters: project.chapters.map((chapter, index): Chapter => ({ ...chapter, ...chapters[index] })),
    }
  }),
}

export function getSiteContent(locale: Locale) {
  const content = locale === 'pt' ? portuguese : english
  return { ...content, whatsapp: `${whatsapp}?text=${encodeURIComponent(content.ui.whatsappMessage)}` }
}
