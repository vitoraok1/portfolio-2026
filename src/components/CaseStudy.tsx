import { motion, useReducedMotion } from 'motion/react'
import { CaseEmbed } from '../CaseVisuals'
import { projects, type Project } from '../content'
import { dur, easeEditorial, reveal, stagger } from '../motion'
import { Container, Pill, Reveal } from './UI'

const chapterLabel = 'text-title text-ink self-start md:sticky md:top-[85px]'
const chapterGrid = 'grid gap-8 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10'

export default function CaseStudy({ p }: { p: Project }) {
  const reduced = useReducedMotion()
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const meta = [
    ['Role', p.role],
    ['Year', p.year],
    ['Team', p.team],
    ['Disciplines', p.disciplines.join(', ')],
  ]
  const links = p.liveUrl
    ? [{ label: 'Visit site', href: p.liveUrl }, ...(p.links ?? [])]
    : p.links ?? []

  return (
    <article>
      <Container className="pt-[133px]">
        <header>
          <a href="#/works" className="text-body text-ink-2 hover:text-ink transition-colors">
            ← All work
          </a>
          <h1 className="mt-10 text-h2 text-ink overflow-hidden">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: reduced ? 0 : '110%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur.reveal, ease: easeEditorial }}
              >
                {p.name}
              </motion.span>
          </h1>
          <p className="text-body text-ink-2 mt-3 max-w-[480px]">{p.summary}</p>
          <motion.dl
            className="border-t border-line mt-10 pt-5 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: reveal.y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.reveal, delay: reduced ? 0 : stagger.item, ease: easeEditorial }}
          >
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt className="text-title text-ink">{label}</dt>
                <dd className="text-body text-ink-2 mt-1">{value}</dd>
              </div>
            ))}
          </motion.dl>
          {links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2.5">
              {links.map(({ label, href }) => (
                <Pill
                  key={href}
                  variant="primary"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="external"
                  data-cursor-label="Open"
                >
                  {label} <span aria-hidden="true">↗</span>
                </Pill>
              ))}
            </div>
          )}
        </header>

        <div className="mt-20 md:mt-[120px] space-y-20 md:space-y-[120px]">
          <section className={chapterGrid}>
            <h2 className={chapterLabel}>00 Overview</h2>
            <Reveal>
              <p className="text-body text-ink">{p.intro}</p>
            </Reveal>
          </section>

          {p.chapters.map((ch, index) => (
            <section key={ch.title}>
              <div className={chapterGrid}>
                <h2 className={chapterLabel}>{String(index + 1).padStart(2, '0')} {ch.title}</h2>
                <Reveal>
                  <p className="text-body text-ink-2">{ch.text}</p>
                </Reveal>
              </div>
              {!!ch.embeds?.length && (
                <div className="mt-10 flex flex-col gap-2.5" data-cursor="hide">
                  {ch.embeds.map(embedId => (
                    <Reveal key={embedId}><CaseEmbed id={embedId} /></Reveal>
                  ))}
                </div>
              )}
              {ch.images.length > 0 && (
                <div className={`mt-10 grid gap-2.5 ${ch.images.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {ch.images.map(src => (
                    <Reveal key={src} className={ch.images.length > 1 ? 'md:last:odd:col-span-2' : ''}>
                      <div className="rounded-[10px] bg-surface overflow-hidden w-full">
                        {src.endsWith('.mp4') ? (
                          <video
                            src={src}
                            poster={src.replace(/hero-video\.mp4$/, 'hero-poster.jpg')}
                            autoPlay={!reduced}
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full block"
                          />
                        ) : (
                          <img src={src} alt={`${p.name} — ${ch.title}`} loading="lazy" className="w-full block" />
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="border-t border-line mt-20 md:mt-[120px] pt-8 pb-20 md:pb-[120px]">
          <a
            href={`#/work/${next.slug}`}
            data-cursor="project"
            data-cursor-label="View case"
            className="group flex items-center justify-between gap-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[10px]"
          >
            <div>
              <p className="text-body text-ink-2">Next project</p>
              <p className="text-h2 text-ink mt-1 flex items-baseline gap-3">
                {next.name}
                <span aria-hidden="true" className="group-hover:translate-x-2 transition-transform duration-300 ease-editorial motion-reduce:group-hover:translate-x-0">
                  →
                </span>
              </p>
            </div>
            <div className="hidden md:block shrink-0 size-32 rounded-[10px] bg-surface overflow-hidden">
              <img src={next.slides.find((s, i) => i > 0 && !s.video)?.src ?? next.cover} alt="" aria-hidden="true" loading="lazy" className="size-full object-cover" />
            </div>
          </a>
        </div>
      </Container>
    </article>
  )
}
