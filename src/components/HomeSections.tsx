import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Project } from '../content'
import { useLocale } from '../i18n'
import { dur, easeEditorial, itemDelay, reveal, viewportOnce } from '../motion'
import FlowFieldShader from './FlowFieldShader'
import GameProjectCard from './GameProjectCard'
import RollingLink from './RollingLink'
import { Container, MagneticPill, Reveal } from './UI'

const SECTION = 'py-20 md:py-[120px] scroll-mt-16'

/** Esqueleto 2 colunas do Minimaline (SPEC-UXUI-V2 §8): h2 à esquerda, conteúdo à direita. */
function TwoCol({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={SECTION}>
      <Container className="grid gap-8 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10">
        <Reveal><h2 className="text-h2 text-ink">{title}</h2></Reveal>
        <Reveal delay={itemDelay(1)} className="text-body text-ink">{children}</Reveal>
      </Container>
    </section>
  )
}

// ── Selected Projects (§5) ──

function Slides({ p, hidden }: { p: Project; hidden?: boolean }) {
  const reduce = useReducedMotion()
  const cls = 'h-[clamp(260px,40vw,520px)] w-auto max-w-none shrink-0 rounded-[10px] bg-surface object-cover snap-start'
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 gap-2.5 pr-2.5">
      {p.slides.map(s =>
        s.video ? (
          <video key={s.src} src={s.src} poster={s.poster} width={s.w} height={s.h} autoPlay={!reduce} muted loop playsInline preload="metadata" className={cls} />
        ) : (
          <img key={s.src} src={s.src} alt="" width={s.w} height={s.h} loading="lazy" className={cls} />
        ),
      )}
    </div>
  )
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const { locale, content } = useLocale()
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const articleRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const videos = articleRef.current?.querySelectorAll('video')
    if (!videos?.length) return
    videos.forEach(video => {
      if (paused || reduce) video.pause()
      else void video.play().catch(() => {})
    })
  }, [paused, reduce])

  return (
    <article ref={articleRef} data-paused={paused}>
      <a
        href={`#/work/${p.slug}`}
        aria-label={`${p.name} — ${content.ui.cursorViewCase}`}
        data-cursor="project"
        data-cursor-label={content.ui.cursorViewCase}
        className="marquee group block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <div className="marquee-track flex w-max" style={{ '--dir': i % 2 === 0 ? 'normal' : 'reverse' } as CSSProperties}>
          <Slides p={p} />
          <Slides p={p} hidden />
        </div>
      </a>
      <Container className="mt-5 flex flex-col gap-5 md:flex-row md:justify-between">
        <div>
          <h3 className="text-title text-ink">
            <RollingLink href={`#/work/${p.slug}`} data-cursor="project" data-cursor-label={content.ui.cursorViewCase}>{p.name}</RollingLink>
          </h3>
          <p className="mt-1 max-w-[480px] text-body text-ink-2">{p.summary}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <RollingLink
              href={`#/work/${p.slug}`}
              aria-label={`${content.ui.readCase}: ${p.name}`}
              data-cursor="project"
              data-cursor-label={content.ui.cursorViewCase}
              className="min-h-11 items-center text-body text-ink"
            >
              {`${content.ui.readCase} →`}
            </RollingLink>
            {!reduce && (
              <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused(v => !v)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-body text-ink-2 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5 fill-current">
                  {paused ? <path d="M2 1l6 4-6 4z" /> : <><rect x="2" y="1" width="2" height="8" /><rect x="6" y="1" width="2" height="8" /></>}
                </svg>
                {paused
                  ? (locale === 'pt' ? 'Reproduzir' : 'Play')
                  : (locale === 'pt' ? 'Pausar' : 'Pause')}
              </button>
            )}
          </div>
        </div>
        <dl className="flex gap-10 text-body">
          <div>
            <dt className="text-ink-2">{content.ui.role}</dt>
            <dd className="text-ink">{p.role}</dd>
          </div>
          <div>
            <dt className="text-ink-2">{content.ui.year}</dt>
            <dd className="text-ink">{p.year}</dd>
          </div>
        </dl>
      </Container>
    </article>
  )
}

export function SelectedProjects() {
  const { locale, content } = useLocale()
  const productProjects = content.projects.filter(p => p.category !== 'game')
  const hasGames = content.projects.some(p => p.category === 'game')
  return (
    <section id="works" className={SECTION}>
      <Container className="mb-7 sm:mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2 className="text-h2 text-ink">{content.ui.selectedProjects}</h2>
        {hasGames && (
          <a
            href="#/games"
            className="inline-flex min-h-11 items-center self-start text-body text-ink-2 hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            {locale === 'pt' ? 'UI de jogos ↓' : 'Game UI ↓'}
          </a>
        )}
      </Container>
      <div className="space-y-20 md:space-y-[120px]">
        {productProjects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
      </div>
    </section>
  )
}

// ── Games ──

export function GamesSection() {
  const { locale, content } = useLocale()
  const gameProjects = content.projects.filter(p => p.category === 'game')
  if (gameProjects.length === 0) return null
  const isOdd = gameProjects.length % 2 === 1
  return (
    <section id="games" aria-labelledby="games-title" className={SECTION}>
      <Container>
        <div className="grid gap-4 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10">
          <Reveal>
            <h2 id="games-title" tabIndex={-1} className="text-h2 text-ink focus:outline-none">
              {locale === 'pt' ? 'UI de jogos' : 'Game UI'}
            </h2>
          </Reveal>
          <Reveal delay={itemDelay(1)}>
            <p className="max-w-[480px] text-body text-ink-2">
              {locale === 'pt'
                ? 'HUD, menus, ícones e motion para jogos autorais. Antes disso, dois anos como desenvolvedor de jogos na ARUS T.I. Tenho interesse em Game UI/UX.'
                : "HUD, menus, icons and motion for my own games. Before that, two years as a game developer at ARUS T.I. I'm interested in Game UI/UX roles."}
            </p>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-20 lg:grid-cols-2">
          {gameProjects.map((p, i) => <GameProjectCard key={p.slug} project={p} featured={isOdd && i === 0} index={i} />)}
        </div>
      </Container>
    </section>
  )
}

// ── Services, Experience, About (§8) ──

export function ServicesSection() {
  const { content } = useLocale()
  return (
    <TwoCol title={content.ui.services}>
      <p className="max-w-[480px] text-ink-2">{content.services.quote}</p>
      <div className="mt-8 grid gap-8 sm:grid-cols-3">
        {content.services.columns.map(col => (
          <div key={col.title}>
            <h3 className="text-title text-ink">{col.title}</h3>
            <ul className="mt-2 space-y-1 text-ink-2">
              {col.items.map(it => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </TwoCol>
  )
}

export function ExperienceSection() {
  const { content } = useLocale()
  return (
    <TwoCol title={content.ui.experience}>
      <ul className="flex flex-col gap-y-2.5">
        {content.experience.map(e => (
          <li key={e.company} className="flex flex-col md:flex-row md:justify-between md:gap-4">
            <span className="text-ink">{e.company}</span>
            <span className="text-ink-2 md:text-right">{e.role} · {e.period}</span>
          </li>
        ))}
      </ul>
    </TwoCol>
  )
}

export function BioProcessSection() {
  const { content } = useLocale()
  return (
    <TwoCol id="about" title={content.ui.about}>
      <p className="max-w-[480px] text-ink-2">{content.bio}</p>
    </TwoCol>
  )
}

// ── Experiments: sticky scroll em 3 fases (§6) ──

const MOODBOARD = [
  { src: '/brand/moodboard/tile-01.jpg' },
  { src: '/brand/moodboard/tile-02.jpg' },
  { src: '/brand/moodboard/tile-03.jpg' },
  { src: '/brand/moodboard/tile-04.jpg' },
  { src: '/brand/moodboard/tile-05.jpg' },
  { src: '/brand/moodboard/tile-06.jpg' },
] as const

type Thumb = { side: 'left' | 'right'; at: string; w: number; aspect: string; from: number; to: number; p: [number, number] }
// Lados disjuntos (nunca entre 35%–65%), faixas escalonadas. Só os 4 primeiros no mobile.
const THUMBS: Thumb[] = [
  { side: 'left', at: '18%', w: 150, aspect: 'aspect-[4/3]', from: 105, to: -40, p: [0.05, 0.58] },
  { side: 'right', at: '16%', w: 120, aspect: 'aspect-square', from: 110, to: -35, p: [0.08, 0.62] },
  { side: 'left', at: '5%', w: 165, aspect: 'aspect-[4/3]', from: 115, to: -30, p: [0.22, 0.72] },
  { side: 'right', at: '5%', w: 145, aspect: 'aspect-square', from: 115, to: -30, p: [0.26, 0.76] },
  { side: 'left', at: '10%', w: 220, aspect: 'aspect-[16/9]', from: 115, to: -25, p: [0.40, 0.85] },
  { side: 'right', at: '4%', w: 210, aspect: 'aspect-[4/3]', from: 115, to: -25, p: [0.44, 0.88] },
]

function FloatingThumb({ progress, i }: { progress: MotionValue<number>; i: number }) {
  const t = THUMBS[i]
  const item = MOODBOARD[i % MOODBOARD.length]
  const y = useTransform(progress, t.p, [`${t.from}vh`, `${t.to}vh`])
  return (
    <motion.img
      src={item.src}
      alt=""
      loading="lazy"
      style={{ y, left: t.side === 'left' ? t.at : undefined, right: t.side === 'right' ? t.at : undefined, ...({ '--w': `${t.w}px` } as CSSProperties) }}
      className={`absolute top-0 w-[calc(var(--w)*0.6)] rounded-none bg-surface object-cover md:w-(--w) ${t.aspect} ${i >= 4 ? 'hidden md:block' : ''}`}
    />
  )
}

function FinalBlock({ children }: { children: ReactNode }) {
  return (
    <>
      <FlowFieldShader className="absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/15" />
      <div className="absolute inset-0 grid place-items-center px-6 text-center">{children}</div>
    </>
  )
}

const PHRASE = 'max-w-[760px] text-h2 md:text-[32px] font-medium tracking-[-0.02em] text-ink text-center px-6'
const TITLE = 'text-title text-ink'

function ExperimentsSticky() {
  const { content } = useLocale()
  const target = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target, offset: ['start start', 'end end'] })
  const titleOpacity = useTransform(p, [0.58, 0.68], [1, 0])
  const scale = useTransform(p, [0.62, 0.88], [0.08, 1])
  const finalOpacity = useTransform(p, [0.62, 0.68], [0, 1])
  const phraseOpacity = useTransform(p, [0.82, 0.94], [0, 1])
  const phraseY = useTransform(p, [0.82, 0.94], [20, 0])

  return (
    <section id="experiments" ref={target} aria-label={content.ui.experiments} className="relative h-[160vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 grid place-items-center px-5">
          <motion.h2 style={{ opacity: titleOpacity }} className={TITLE}>{content.ui.experimentsTitle}</motion.h2>
        </div>
        {THUMBS.map((_, i) => <FloatingThumb key={i} progress={p} i={i} />)}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.div style={{ scale, opacity: finalOpacity }} className="relative size-full overflow-hidden bg-mood-3">
            <FinalBlock>
              <motion.p style={{ opacity: phraseOpacity, y: phraseY }} className={PHRASE}>{content.impactPhrase}</motion.p>
            </FinalBlock>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ExperimentsStatic() {
  const { content } = useLocale()
  return (
    <section id="experiments">
      <Container className="py-20">
        <h2 className={`${TITLE} text-center`}>{content.ui.experimentsTitle}</h2>
        <div className="mt-10 grid grid-cols-2 gap-2.5 md:grid-cols-3">
          {MOODBOARD.map((item, index) => (
            <img key={item.src} src={item.src} alt={content.ui.moodboardAlts[index]} loading="lazy" className="aspect-[4/3] w-full rounded-none bg-surface object-cover" />
          ))}
        </div>
      </Container>
      <div className="relative h-svh w-full overflow-hidden bg-mood-3">
        <FinalBlock><p className={PHRASE}>{content.impactPhrase}</p></FinalBlock>
      </div>
    </section>
  )
}

export function ExperimentsGallery() {
  return useReducedMotion() ? <ExperimentsStatic /> : <ExperimentsSticky />
}

// ── Closing CTA (§7) ──

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.32 11.32 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  )
}

export function ClosingCta() {
  const { content } = useLocale()
  return (
    <section id="contact" className={SECTION}>
      <Container>
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: reveal.y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: dur.reveal, ease: easeEditorial }}
        >
          <h2 className="max-w-[520px] text-h2 text-ink">{content.ui.contactTitle}</h2>
          <p className="mt-3 max-w-[480px] text-body text-ink-2">{content.ctaSubtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <MagneticPill variant="dark" href={`mailto:${content.email}`} data-cursor="external" data-cursor-label={content.ui.cursorOpen}>
              <RollingLink as="span">{content.email}</RollingLink>
              <span className="arrow" aria-hidden="true">↗</span>
            </MagneticPill>
            <MagneticPill variant="primary" href={content.whatsapp} target="_blank" rel="noopener noreferrer" data-cursor="external" data-cursor-label={content.ui.cursorOpen}>
              <WhatsAppIcon />
              <RollingLink as="span">WhatsApp</RollingLink>
              <span className="arrow" aria-hidden="true">↗</span>
            </MagneticPill>
            <MagneticPill variant="primary" href={content.cvUrl} target="_blank" rel="noopener noreferrer" data-cursor="external" data-cursor-label={content.ui.cursorOpen}>
              <RollingLink as="span">{content.ui.cvLabel}</RollingLink>
              <span className="arrow" aria-hidden="true">↓</span>
            </MagneticPill>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
