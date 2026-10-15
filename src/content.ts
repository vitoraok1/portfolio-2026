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
  poster?: string
  liveUrl?: string
  summary: string
  intro: string
  chapters: Chapter[]
}

const img = (seed: string, w = 1600, h = 1600) => `https://picsum.photos/seed/${seed}/${w}/${h}`
const setec = (f: string) => `/projects/setec-portal/${f}.jpg`

export const projects: Project[] = [
  {
    slug: 'setec-portal',
    name: 'SETEC Portal',
    year: '2025',
    role: 'Visual Identity, UI Design',
    team: 'Secretaria de Tecnologia de Itajaí',
    disciplines: ['Identity', 'UI'],
    cover: setec('01-logo'),
    // video: '/projects/setec-portal/video.mp4', // TODO: descomentar quando o MP4 estiver na pasta
    // poster: '/projects/setec-portal/poster.jpg',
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
