import type { EmbedId } from './CaseVisuals'

// Todo o conteúdo editável do site. Imagens: troque as URLs por arquivos em /public (ex: '/projects/foo/cover.jpg').

export const name = 'Vitor Aoki'
export const year = '2026'
export const email = 'hello@example.com' // TODO
export const location = 'Itajaí, SC — Brazil'

export const headline = ['I design and build', 'public digital services.']
export const heroImage = 'https://picsum.photos/seed/itajai-hero/2400/1100' // TODO

export const about =
  'UX/UI designer and front-end developer at the Secretaria de Tecnologia de Itajaí. I turn city services into interfaces people can actually use, from research and flows to the components that ship to production.'

export const worksIntro =
  'A selection of products I designed and helped build for the city of Itajaí, focused on clarity for citizens and speed for public servants.'

export const socials = [
  { label: 'LINKEDIN', href: 'https://linkedin.com/' }, // TODO
  { label: 'GITHUB', href: 'https://github.com/vitoraok1' },
  { label: 'BEHANCE', href: 'https://behance.net/' }, // TODO
]

export type Chapter = { title: string; text: string; images: string[]; embeds?: EmbedId[] }

export type Project = {
  slug: string
  name: string
  year: string
  role: string
  team: string
  disciplines: string[]
  cover: string
  video?: string
  liveUrl?: string
  summary: string
  intro: string
  chapters: Chapter[]
}

const setec = (f: string) => `/projects/setec-portal/${f}.jpg`
const sigic = (f: string) => `/projects/sigic/${f}.jpg`
const reconhece = (f: string) => `/projects/itajai-reconhece/${f}.jpg`
const itajai360 = (f: string) => `/projects/itajai-360/${f}.jpg`

export const projects: Project[] = [
  {
    slug: 'sigic',
    name: 'SIGIC',
    year: '2025–2026',
    role: 'Visual Identity, UX/UI Design',
    team: 'Secretaria de Tecnologia de Itajaí, with Defesa Civil de Itajaí',
    disciplines: ['Identity', 'UX', 'UI'],
    cover: sigic('00-cover'),
    video: '/projects/sigic/video.mp4',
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
    slug: 'setec-portal',
    name: 'SETEC Portal',
    year: '2025',
    role: 'Visual Identity, UI Design',
    team: 'Secretaria de Tecnologia de Itajaí',
    disciplines: ['Identity', 'UI'],
    cover: setec('00-cover'),
    video: '/projects/setec-portal/video.mp4',
    liveUrl: 'https://setec.itajai.sc.gov.br/',
    summary: 'A new visual identity and website for Itajaí’s Secretariat of Technology.',
    // TODO: revisar os textos abaixo
    intro:
      'The Secretariat of Technology needed a brand that matched its role in the city’s digital transformation, and a website to present its services and projects. I designed the visual identity from concept to applications, and the layout of the new portal.',
    chapters: [
      {
        title: 'Concept',
        text: 'The symbol joins the letter “S” with a pixel: the digital building block. Stylized pixels and solid blocks became the visual language of the whole system.',
        images: [setec('04-concept'), setec('05-symbol')],
      },
      {
        title: 'Logo',
        text: 'A compact wordmark paired with the symbol, built to work on deep blue backgrounds and at small sizes.',
        images: [setec('02-logo'), setec('03-logo')],
      },
      {
        title: 'Color & Type',
        text: 'A palette of deep navy and electric blue, balanced with cool grays and off-white. Klapt Bold for headlines and Inter for reading.',
        images: [setec('06-palette'), setec('07-type')],
      },
      {
        title: 'Applications',
        text: 'The identity applied across badges, business cards, letterhead, merchandise, app icon and social media.',
        images: [setec('08-badge'), setec('09-cards'), setec('10-letterhead'), setec('11-mug'), setec('12-favicon'), setec('13-social'), setec('14-polo'), setec('16-devices')],
      },
      {
        title: 'Website',
        text: 'The new portal presents the Secretariat’s services, projects and news, following the identity’s grid, colors and type.',
        images: [setec('15-site')],
      },
    ],
  },
]

export const footerImage = 'https://picsum.photos/seed/itajai-footer/2400/1400' // TODO
