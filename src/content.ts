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

export type Chapter = { title: string; text: string; images: string[] }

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

const img = (seed: string, w = 1600, h = 1600) => `https://picsum.photos/seed/${seed}/${w}/${h}`
const setec = (f: string) => `/projects/setec-portal/${f}.jpg`
const sigic = (f: string) => `/projects/sigic/${f}.jpg`

export const projects: Project[] = [
  {
    slug: 'sigic',
    name: 'SIGIC',
    year: '2025–2026',
    role: 'Visual Identity, UX/UI Design',
    team: 'Secretaria de Tecnologia de Itajaí, with Defesa Civil de Itajaí',
    disciplines: ['Identity', 'UX', 'UI'],
    cover: sigic('00-cover'),
    summary: 'One platform for Itajaí’s disaster response: occurrences, shelters and documents.',
    intro:
      'During floods and landslides, Itajaí’s Civil Defense handles emergency calls, shelters and technical reports in separate tools. SIGIC brings them into one integrated system with three modules. I designed the visual identity of SIGIC and its modules, and all of the screens and flows, from the occurrence list to shelter check-in on a phone.',
    chapters: [
      {
        title: 'Brand system',
        text: 'A square symbol made of four colored blocks gives SIGIC its mark. Each module gets its own symbol and the same heavy wordmark: three colored dots for SGO, a house sheltering a family for SGA, rising bars for SGD. Every logo has light and dark versions and a staging variant.',
        images: [sigic('01-brand-sigic'), sigic('02-brand-sgo'), sigic('03-brand-sga'), sigic('04-brand-sgd'), sigic('05-brand-board')],
      },
      {
        title: 'One platform, three modules',
        text: 'A shared sidebar, header and dashboard tie the modules together. The dashboard shows active occurrences, sheltered people, available beds and pending documents, with a map of incidents and shelter occupancy. Users switch the active city and disaster from the same menu.',
        images: [sigic('06-platform-dashboard'), sigic('07-platform-dashboard-full'), sigic('08-platform-mobile')],
      },
      {
        title: 'SGO: Occurrences',
        text: 'I redesigned the existing occurrence system, starting from its list. Rows now expand to show the reason for priority, the status of each support agency and notes, with clearer columns and notification icons. The registration form checks for duplicate records, and a monitoring board groups occurrences into columns by status.',
        images: [sigic('09-sgo-before'), sigic('10-sgo-after'), sigic('11-sgo-painel'), sigic('12-sgo-detalhe'), sigic('13-sgo-duplicidade'), sigic('14-sgo-mobile')],
      },
      {
        title: 'SGA: Shelters',
        text: 'SGA is built for phones and tablets at the shelter door, with a dark mode. Staff check families in and out, register each family member, and record pets, including animals without a tutor and a signed responsibility term. Each shelter shows its occupancy and the number of families at a glance.',
        images: [sigic('15-sga-tablet'), sigic('16-sga-cadastro'), sigic('17-sga-checkout-animais'), sigic('18-sga-dark-mode'), sigic('19-sga-banner')],
      },
      {
        title: 'SGD: Documents',
        text: 'SGD organizes Civil Defense requests, inspections and technical documents. Requests are cards with priority, status and deadline, and each one keeps its notes, files, external lookups and status history. Documents are created from configurable types and sections, with attachments, signatures and print settings.',
        images: [sigic('20-sgd-lista'), sigic('21-sgd-nova-demanda'), sigic('22-sgd-agenda'), sigic('23-sgd-documentos')],
      },
      {
        title: 'Landing & onboarding',
        text: 'A public landing page introduces SIGIC to the teams that use it. It presents the three modules and follows a case from start to end: occurrence logged, family sheltered, inspection and report, follow-up. A contact form handles access requests and questions.',
        images: [sigic('24-landing-desktop'), sigic('25-landing-mobile'), sigic('26-onboarding-termos'), sigic('27-onboarding-cadastro')],
      },
      {
        title: 'Outcome',
        text: 'SIGIC gives the Civil Defense a single brand and a single interface for the whole response, from the first call to the final report. The modules share patterns and components, so teams moving between them don’t have to learn a new tool. (Space reserved for metrics once the system is in use.)',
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
  // TODO: substitua pelos projetos reais da Secretaria de Tecnologia de Itajaí
  ...[
    { slug: 'scheduling', name: 'Scheduling', year: '2025', role: 'UX/UI Design', disciplines: ['UX', 'UI'], seed: 'agenda', summary: 'Online booking for in-person services, replacing phone calls and queues.' },
    { slug: 'design-system', name: 'Design System', year: '2025', role: 'Design System, Front-end', disciplines: ['UI', 'Front-end'], seed: 'ds', summary: 'Shared components and tokens used across the city’s internal and public apps.' },
    { slug: 'internal-dashboard', name: 'Ops Dashboard', year: '2024', role: 'UX/UI Design, Front-end', disciplines: ['UX', 'UI', 'Front-end'], seed: 'dash', summary: 'A dashboard for public servants to follow requests and service levels in real time.' },
  ].map(({ seed, ...p }) => ({
    ...p,
    team: 'Secretaria de Tecnologia',
    cover: img(seed),
    intro: 'TODO: context, problem and your role.',
    chapters: [{ title: 'Process', text: 'TODO', images: [img(`${seed}-1`, 1600, 1000), img(`${seed}-2`, 1600, 1000)] }],
  })),
]

export const footerImage = 'https://picsum.photos/seed/itajai-footer/2400/1400' // TODO
