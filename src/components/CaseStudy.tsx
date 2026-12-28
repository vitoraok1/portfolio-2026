import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CaseEmbed } from '../CaseVisuals'
import { useLocale } from '../i18n'
import { dur, easeEditorial, reveal, stagger } from '../motion'
import { Container, Pill, Reveal } from './UI'

const chapterLabel = 'text-title text-ink self-start md:sticky md:top-[85px]'
const chapterGrid = 'grid gap-8 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10'

/**
 * Vídeo de abertura do case: só toca quando visível na viewport (e com movimento permitido),
 * pausa ao sair e respeita uma pausa manual do usuário nos controles nativos.
 */
function CaseVideo({ src, poster, label, reduced }: { src: string; poster?: string; label: string; reduced: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)
  const programmaticPauseRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (reduced) {
      if (!video.paused) {
        programmaticPauseRef.current = true
        video.pause()
      }
      return
    }

    if (typeof IntersectionObserver === 'undefined') return

    const play = () => {
      if (userPausedRef.current || !video.paused) return
      programmaticPauseRef.current = false
      const attempt = video.play()
      if (attempt) void attempt.catch(() => {})
    }

    const pause = () => {
      if (video.paused) return
      programmaticPauseRef.current = true
      video.pause()
    }

    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        if (entry.isIntersecting) play()
        else pause()
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      preload="metadata"
      autoPlay={!reduced}
      muted
      loop
      playsInline
      controls
      aria-label={label}
      className="w-full block"
      onPause={() => {
        if (programmaticPauseRef.current) {
          programmaticPauseRef.current = false
          return
        }
        userPausedRef.current = true
      }}
      onPlay={() => {
        userPausedRef.current = false
      }}
    />
  )
}

export default function CaseStudy({ slug }: { slug: string }) {
  const { content: { projects, ui } } = useLocale()
  const reduced = useReducedMotion()
  const index = projects.findIndex(project => project.slug === slug)
  const p = projects[index]
  if (!p) return null

  const next = projects[(index + 1) % projects.length]
  const meta = [
    [ui.role, p.role],
    [ui.year, p.year],
    [ui.team, p.team],
    [ui.disciplines, p.disciplines.join(', ')],
  ]
  const links = p.liveUrl
    ? [{ label: ui.visitSite, href: p.liveUrl }, ...(p.links ?? [])]
    : p.links ?? []

  return (
    <article>
      <Container className="pt-[133px]">
        <header>
          <a href="#/works" className="text-body text-ink-2 hover:text-ink transition-colors">
            ← {ui.allWork}
          </a>
          <h1 tabIndex={-1} className="mt-10 text-h2 text-ink overflow-hidden focus:outline-none">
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
          <ul aria-label={ui.highlights} role="list" className="mt-5 space-y-1.5 text-body text-ink max-w-[62ch]">
            {p.highlights.map(highlight => (
              <li key={highlight} className="flex gap-2">
                <span aria-hidden="true" className="text-ink-2">—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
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
                  data-cursor-label={ui.cursorOpen}
                >
                  {label} <span aria-hidden="true">↗</span>
                </Pill>
              ))}
            </div>
          )}
        </header>

        {p.video && (
          <Reveal className="mt-12 md:mt-16">
            <div className="rounded-[10px] bg-surface overflow-hidden w-full" data-cursor="hide">
              <CaseVideo
                src={p.video}
                poster={p.slides.find((s, i) => i > 0 && !s.video)?.src ?? p.cover}
                label={`${p.name} — demo`}
                reduced={!!reduced}
              />
            </div>
          </Reveal>
        )}

        <div className="mt-20 md:mt-[120px] space-y-20 md:space-y-[120px]">
          <section className={chapterGrid}>
            <h2 className={chapterLabel}>00 {ui.overview}</h2>
            <Reveal>
              <p className="text-[16px] leading-[1.6] max-w-[62ch] text-ink">{p.intro}</p>
            </Reveal>
          </section>

          {p.chapters.map((ch, index) => (
            <section key={index}>
              <div className={chapterGrid}>
                <h2 className={chapterLabel}>{String(index + 1).padStart(2, '0')} {ch.title}</h2>
                <Reveal>
                  <p className="text-[16px] leading-[1.6] max-w-[62ch] text-ink-2">{ch.text}</p>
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
                            poster={src.endsWith('hero-video.mp4') ? src.replace(/hero-video\.mp4$/, 'hero-poster.jpg') : src === '/projects/setec-portal/video.mp4' ? '/projects/setec-portal/16-devices.jpg' : undefined}
                            preload="metadata"
                            autoPlay={!reduced}
                            muted
                            loop
                            playsInline
                            controls={src.endsWith('hero-video.mp4')}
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
            data-cursor-label={ui.cursorViewCase}
            className="group flex items-center justify-between gap-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[10px]"
          >
            <div>
              <p className="text-body text-ink-2">{ui.nextProject}</p>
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
