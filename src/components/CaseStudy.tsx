import { motion, useReducedMotion } from 'motion/react'
import { CaseEmbed } from '../CaseVisuals'
import { useLocale } from '../i18n'
import { dur, easeEditorial, reveal, stagger, useMediaQuery } from '../motion'
import CaseMedia from './CaseMedia'
import CaseVideo from './CaseVideo'
import { Container, Pill, Reveal } from './UI'

const chapterLabel = 'text-title text-ink self-start md:sticky md:top-[85px]'
const chapterGrid = 'grid gap-8 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10'

export default function CaseStudy({ slug }: { slug: string }) {
  const { locale, content: { projects, ui } } = useLocale()
  const reduced = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 640px)')
  const index = projects.findIndex(project => project.slug === slug)
  const p = projects[index]
  if (!p) return null

  const isGame = p.category === 'game'
  const game = p.game
  const openingSrc = game
    ? isDesktop || !game.opening.srcMobile
      ? game.opening.src
      : game.opening.srcMobile
    : undefined
  const openingPoster = game
    ? isDesktop || !game.opening.posterMobile
      ? game.opening.poster
      : game.opening.posterMobile
    : undefined
  const sameCategory = projects.filter(item => (item.category ?? 'product') === (p.category ?? 'product'))
  const catIndex = sameCategory.findIndex(item => item.slug === slug)
  const next = sameCategory[(catIndex + 1) % sameCategory.length]
  const meta = isGame && game
    ? [
        [ui.role, p.role],
        [locale === 'pt' ? 'Plataforma' : 'Platform', game.platform[locale]],
        [locale === 'pt' ? 'Autoria' : 'Authorship', game.authorship[locale]],
        ['Status', game.status[locale]],
      ]
    : [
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
          <a href={isGame ? '#/games' : '#/works'} className="text-body text-ink-2 hover:text-ink transition-colors">
            ← {isGame ? (locale === 'pt' ? 'UI de jogos' : 'Game UI') : ui.allWork}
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

        {isGame && game && openingSrc ? (
          <Reveal className="mt-12 md:mt-16">
            <div className="aspect-[2/3] sm:aspect-video w-full rounded-[10px] bg-stage overflow-hidden" data-cursor="hide">
              <CaseVideo
                key={openingSrc}
                src={openingSrc}
                poster={openingPoster}
                label={game.opening.alt[locale]}
                reduced={!!reduced}
                className="size-full object-cover"
              />
            </div>
          </Reveal>
        ) : p.video && (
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
              {!!ch.media?.length && <CaseMedia media={ch.media} />}
            </section>
          ))}
        </div>

        {isGame && game?.credits && (
          <p className="mt-20 max-w-[62ch] text-body text-ink-2">{game.credits[locale]}</p>
        )}

        <div className="border-t border-line mt-20 md:mt-[120px] pt-8 pb-20 md:pb-[120px]">
          {isGame && sameCategory.length === 1 ? (
            <a
              href="#/contact"
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rounded-[10px]"
            >
              <p className="text-body text-ink-2">{locale === 'pt' ? 'Precisa de UI para o seu jogo?' : 'Need UI for your game?'}</p>
              <p className="text-h2 text-ink mt-1 flex items-baseline gap-3">
                {locale === 'pt' ? 'Vamos conversar' : "Let's talk"}{' '}
                <span aria-hidden="true" className="group-hover:translate-x-2 transition-transform duration-300 ease-editorial motion-reduce:group-hover:translate-x-0">
                  →
                </span>
              </p>
            </a>
          ) : (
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
          )}
        </div>
      </Container>
    </article>
  )
}
