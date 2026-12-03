import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import * as c from './content'
import { CaseEmbed } from './CaseVisuals'

const ease = [0.22, 1, 0.36, 1] as const

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

const Mono = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-xs uppercase ${className}`}>{children}</span>
)

function Chip({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-3 bg-chip px-4 py-3 font-mono text-xs uppercase hover:bg-ink hover:text-white transition-colors">
      {children}
      <span className="size-2 bg-accent group-hover:rotate-45 transition-transform" />
    </a>
  )
}

// Rótulo mono à esquerda, conteúdo à direita — padrão de toda a página
function Split({ label, children, id }: { label: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="px-5 md:px-8 grid md:grid-cols-2 gap-6 scroll-mt-24">
      <Reveal><Mono>{label}</Mono></Reveal>
      <div>{children}</div>
    </section>
  )
}

// ponytail: rota por hash (#/work/slug), sem router; troque por react-router se surgirem mais páginas
function useRoute() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const slug = hash.match(/^#\/work\/(.+)$/)?.[1]
  return c.projects.find(p => p.slug === slug)
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 md:px-8 py-4 bg-bg/80 backdrop-blur">
      <a href="#/" className="font-mono text-sm uppercase">{c.name}</a>
      <nav className="flex items-center gap-5">
        <div className="hidden sm:flex gap-4">
          <a href="#/" className="hover:text-accent"><Mono>Index</Mono></a>
          <a href="#/works" className="hover:text-accent"><Mono>Works</Mono></a>
          <a href="#/about" className="hover:text-accent"><Mono>About</Mono></a>
        </div>
        <Chip href="#/contact">Get in touch</Chip>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="h-svh flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row md:items-end justify-end md:justify-between gap-6 px-5 md:px-8 pb-10">
        <motion.h1
          className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] tracking-tight font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          {c.headline[0]}<br />{c.headline[1]}
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
          <Chip href="#/works">See my work</Chip>
        </motion.div>
      </div>
      <motion.div
        className="h-[45svh] overflow-hidden"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 1.4, delay: 0.2, ease }}
      >
        <motion.img
          src={c.heroImage}
          alt=""
          className="size-full object-cover"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease }}
        />
      </motion.div>
    </section>
  )
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function ProjectCard({ p, i }: { p: c.Project; i: number }) {
  // ponytail: vídeo só toca no hover (desktop); no touch fica a capa
  const play = (e: React.MouseEvent<HTMLAnchorElement>) => !reducedMotion() && e.currentTarget.querySelector('video')?.play()
  const stop = (e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.querySelector('video')?.pause()
  return (
    <Reveal delay={(i % 2) * 0.1}>
      <a href={`#/work/${p.slug}`} className="group block" onMouseEnter={play} onMouseLeave={stop}>
        <div className="relative overflow-hidden aspect-square bg-chip">
          <img src={p.cover} alt={p.name} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
          {p.video && (
            <video src={p.video} muted loop playsInline preload="none" className="absolute inset-0 size-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}
        </div>
        <div className="flex justify-between mt-3 text-sm">
          <span>{i + 1}</span>
          <Mono className="group-hover:-translate-x-1 group-hover:text-accent transition">{p.name}</Mono>
        </div>
        <Mono className="block text-right text-muted mt-1">{p.disciplines.join(' · ')}</Mono>
      </a>
    </Reveal>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <div className="py-32 md:py-48 flex flex-col gap-32 md:gap-48">
        <Split label="About" id="about">
          <Reveal>
            <p className="text-xl md:text-2xl leading-snug max-w-xl">{c.about}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10"><Chip href="#/contact">Read more</Chip></Reveal>
        </Split>

        <div id="works" className="scroll-mt-24">
          <Split label="Featured works">
            <Reveal><p className="text-xl md:text-2xl leading-snug max-w-xl">{c.worksIntro}</p></Reveal>
          </Split>
          <div className="px-5 md:px-8 mt-16 grid md:grid-cols-2 gap-x-5 gap-y-12">
            {c.projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
          </div>
          <div className="px-5 md:px-8 mt-16 flex items-center gap-5">
            <Chip href="#/works">View all</Chip>
            <span className="flex-1 h-px bg-ink/30" />
          </div>
        </div>

        <Contact />
      </div>
    </>
  )
}

function Contact() {
  const field = 'w-full bg-chip px-4 py-3 font-mono text-xs outline-none focus:ring-1 focus:ring-ink placeholder:text-muted'
  const label = 'flex flex-col gap-2'
  return (
    <Split label="Let's get in touch" id="contact">
      <Reveal>
        <h2 className="text-xl md:text-2xl leading-snug">Got a project in mind?<br />Let’s build it together.</h2>
      </Reveal>
      {/* ponytail: mailto abre o cliente de email; troque por Formspree se quiser envio direto */}
      <Reveal delay={0.1}>
        <form action={`mailto:${c.email}`} method="post" encType="text/plain" className="mt-10 flex flex-col gap-5">
          <label className={label}><Mono>Name</Mono><input name="name" required placeholder="Your name" className={field} /></label>
          <label className={label}><Mono>Email</Mono><input name="email" type="email" required placeholder="you@email.com" className={field} /></label>
          <label className={label}><Mono>Message</Mono><textarea name="message" rows={5} required placeholder="Tell me about your project" className={field} /></label>
          <button className="bg-btn text-white py-3 font-mono text-xs uppercase hover:bg-accent transition-colors">Submit</button>
        </form>
      </Reveal>
    </Split>
  )
}

function CaseStudy({ p }: { p: c.Project }) {
  const i = c.projects.indexOf(p)
  const next = c.projects[(i + 1) % c.projects.length]
  const meta = [
    ['Role', p.role],
    ['Year', p.year],
    ['Team', p.team],
    ['Disciplines', p.disciplines.join(', ')],
  ]
  return (
    <article className="pt-32 pb-32 md:pb-48">
      <div className="px-5 md:px-8">
        <a href="#/works" className="hover:text-accent"><Mono>← Back</Mono></a>
        <motion.h1
          className="mt-10 text-[clamp(2.5rem,7vw,6rem)] leading-none tracking-tight font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          {p.name}
        </motion.h1>
        <p className="mt-6 text-xl md:text-2xl leading-snug max-w-2xl">{p.summary}</p>
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-ink/20 pt-6">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt><Mono className="text-muted">{k}</Mono></dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
        {(p.liveUrl || (p.links && p.links.length > 0)) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 bg-chip px-4 py-3 font-mono text-xs uppercase hover:bg-ink hover:text-white transition-colors">
                Visit site <span className="size-2 bg-accent group-hover:rotate-45 transition-transform" />
              </a>
            )}
            {p.links?.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 bg-chip px-4 py-3 font-mono text-xs uppercase hover:bg-ink hover:text-white transition-colors">
                {link.label} <span className="size-2 bg-accent group-hover:rotate-45 transition-transform" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="mt-24 md:mt-32 flex flex-col gap-24 md:gap-32">
        <Split label="Overview">
          <Reveal><p className="text-lg md:text-xl leading-relaxed max-w-xl">{p.intro}</p></Reveal>
        </Split>
        {p.chapters.map(ch => (
          <div key={ch.title}>
            <Split label={ch.title}>
              <Reveal><p className="text-lg md:text-xl leading-relaxed max-w-xl">{ch.text}</p></Reveal>
            </Split>
            {ch.embeds && ch.embeds.length > 0 && (
              <div className="mt-12 px-5 md:px-8 flex flex-col gap-6">
                {ch.embeds.map(embedId => (
                  <Reveal key={embedId}><CaseEmbed id={embedId} /></Reveal>
                ))}
              </div>
            )}
            {ch.images.length > 0 && (
              <div className={`mt-12 px-5 md:px-8 grid gap-5 ${ch.images.length > 1 ? 'md:grid-cols-2' : ''}`}>
                {ch.images.map(src => (
                  <Reveal key={src}>
                    {src.endsWith('.mp4') ? (
                      <video
                        src={src}
                        poster={src.replace(/hero-video\.mp4$/, 'hero-poster.jpg')}
                        autoPlay={!reducedMotion()}
                        muted
                        loop
                        playsInline
                        controls
                        className="w-full bg-chip"
                      />
                    ) : (
                      <img src={src} alt={`${p.name} — ${ch.title}`} loading="lazy" className="w-full bg-chip" />
                    )}
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <a href={`#/work/${next.slug}`} className="group mt-32 mx-5 md:mx-8 flex items-end justify-between border-t border-ink/20 pt-6">
        <div>
          <Mono className="text-muted">Next project</Mono>
          <div className="text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight font-medium group-hover:text-accent transition-colors">{next.name}</div>
        </div>
        <span className="text-4xl group-hover:translate-x-2 transition-transform">→</span>
      </a>
    </article>
  )
}
function Footer() {
  const cols = [
    { title: 'Links', items: [['Index', '#/'], ['Works', '#/works'], ['About', '#/about'], ['Contact', '#/contact']] },
    { title: 'Social', items: c.socials.map(s => [s.label, s.href]) },
    { title: 'Contact', items: [[c.email, `mailto:${c.email}`], [c.location, '']] },
  ]
  return (
    <footer className="relative overflow-hidden bg-accent text-white min-h-svh flex flex-col justify-between px-5 md:px-8 py-10">
      <img src={c.footerImage} alt="" className="absolute inset-0 size-full object-cover mix-blend-multiply grayscale opacity-80" />
      <Reveal className="relative">
        <div className="font-mono uppercase text-[clamp(2.5rem,7vw,6rem)] leading-none">{c.name}</div>
      </Reveal>
      <div className="relative grid grid-cols-2 md:grid-cols-3 gap-8">
        {cols.map(col => (
          <div key={col.title} className="flex flex-col gap-1">
            <Mono className="mb-3">{col.title}</Mono>
            {col.items.map(([label, href]) =>
              href ? (
                <a key={label} href={href} className="hover:opacity-60" {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  <Mono>{label}</Mono>
                </a>
              ) : <Mono key={label}>{label}</Mono>,
            )}
          </div>
        ))}
      </div>
      <div className="relative flex justify-between">
        <Mono>© {c.year} {c.name}</Mono>
        <Mono>All rights reserved</Mono>
      </div>
    </footer>
  )
}

export default function App() {
  const project = useRoute()

  // Âncoras da home (#/works, #/about, #/contact) e topo ao abrir um case
  useEffect(() => {
    const onHash = () => {
      const id = location.hash.replace('#/', '')
      if (project) return scrollTo({ top: 0, behavior: 'instant' })
      const el = id && document.getElementById(id)
      el ? el.scrollIntoView() : scrollTo({ top: 0, behavior: 'instant' })
    }
    onHash()
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [project])

  return (
    <>
      <Header />
      <main>{project ? <CaseStudy key={project.slug} p={project} /> : <Home />}</main>
      <Footer />
    </>
  )
}
