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

export type Project = {
  slug: string
  name: string
  year: string
  role: string
  team: string
  stack: string[]
  cover: string
  summary: string
  context: string
  problem: string
  process: string
  outcome: string
  gallery: string[]
}

const img = (seed: string, w = 1600, h = 1600) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// TODO: substitua pelos projetos reais da Secretaria de Tecnologia de Itajaí
export const projects: Project[] = [
  {
    slug: 'citizen-portal',
    name: 'Citizen Portal',
    year: '2026',
    role: 'UX/UI Design, Front-end',
    team: 'Secretaria de Tecnologia',
    stack: ['Figma', 'React', 'TypeScript'],
    cover: img('portal'),
    summary: 'One entry point for every city service, organized by what citizens need to do.',
    context: 'TODO: what the service is, who uses it and why it mattered for the city.',
    problem: 'TODO: the main pain points found in research or support tickets.',
    process: 'TODO: research, flows, wireframes, usability tests, design system decisions.',
    outcome: 'TODO: results, metrics, adoption, feedback from citizens or servants.',
    gallery: [img('portal-1', 1600, 1000), img('portal-2', 1600, 1000)],
  },
  {
    slug: 'scheduling',
    name: 'Scheduling',
    year: '2025',
    role: 'UX/UI Design',
    team: 'Secretaria de Tecnologia',
    stack: ['Figma', 'Vue'],
    cover: img('agenda'),
    summary: 'Online booking for in-person services, replacing phone calls and queues.',
    context: 'TODO',
    problem: 'TODO',
    process: 'TODO',
    outcome: 'TODO',
    gallery: [img('agenda-1', 1600, 1000), img('agenda-2', 1600, 1000)],
  },
  {
    slug: 'design-system',
    name: 'Design System',
    year: '2025',
    role: 'Design System, Front-end',
    team: 'Secretaria de Tecnologia',
    stack: ['Figma', 'Storybook', 'React'],
    cover: img('ds'),
    summary: 'Shared components and tokens used across the city’s internal and public apps.',
    context: 'TODO',
    problem: 'TODO',
    process: 'TODO',
    outcome: 'TODO',
    gallery: [img('ds-1', 1600, 1000), img('ds-2', 1600, 1000)],
  },
  {
    slug: 'internal-dashboard',
    name: 'Ops Dashboard',
    year: '2024',
    role: 'UX/UI Design, Front-end',
    team: 'Secretaria de Tecnologia',
    stack: ['Figma', 'React', 'Charts'],
    cover: img('dash'),
    summary: 'A dashboard for public servants to follow requests and service levels in real time.',
    context: 'TODO',
    problem: 'TODO',
    process: 'TODO',
    outcome: 'TODO',
    gallery: [img('dash-1', 1600, 1000), img('dash-2', 1600, 1000)],
  },
]

export const footerImage = 'https://picsum.photos/seed/itajai-footer/2400/1400' // TODO
