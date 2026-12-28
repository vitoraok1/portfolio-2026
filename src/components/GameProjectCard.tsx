import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Project } from '../content'
import { useLocale } from '../i18n'
import { itemDelay, useMediaQuery } from '../motion'
import CaseVideo from './CaseVideo'
import RollingLink from './RollingLink'
import { Reveal } from './UI'

type Props = {
  project: Project
  featured?: boolean
  index?: number
}

export default function GameProjectCard({ project, featured = false, index = 0 }: Props) {
  const { locale, content: { ui } } = useLocale()
  const reduce = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 640px)')
  const [paused, setPaused] = useState(false)
  const game = project.game
  if (!game) return null

  const pauseLabel = locale === 'pt' ? 'Pausar' : 'Pause'
  const playLabel = locale === 'pt' ? 'Reproduzir' : 'Play'
  const focusLabel = locale === 'pt' ? 'Foco' : 'Focus'
  const statusLabel = 'Status'

  const opening = game.opening
  const activeSrc = desktop || !opening.srcMobile ? opening.src : opening.srcMobile
  const activePoster = desktop ? opening.poster : (opening.posterMobile ?? opening.poster)
  const isVideo = opening.src.endsWith('.mp4')

  return (
    <Reveal delay={itemDelay(index)} className={featured ? 'lg:col-span-2' : undefined}>
      <article>
        <a
          href={`#/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          data-cursor="project"
          data-cursor-label={ui.cursorViewCase}
          className="block aspect-[2/3] sm:aspect-video w-full overflow-hidden rounded-[10px] bg-stage"
        >
          {isVideo ? (
            <CaseVideo
              key={activeSrc}
              src={activeSrc}
              poster={activePoster}
              label={opening.alt[locale]}
              reduced={!!reduce}
              controls={false}
              paused={paused}
              className="size-full object-cover"
            />
          ) : (
            <img src={activeSrc} alt={opening.alt[locale]} loading="lazy" className="size-full object-cover" />
          )}
        </a>

        <div className={`mt-5 flex flex-col gap-5 ${featured ? 'md:flex-row md:justify-between' : ''}`}>
          <div>
            <h3 className="text-title text-ink">
              <RollingLink
                href={`#/work/${project.slug}`}
                className="min-h-11 items-center"
                data-cursor="project"
                data-cursor-label={ui.cursorViewCase}
              >
                {project.name}
              </RollingLink>
            </h3>
            <p className="mt-1 max-w-[480px] text-body text-ink-2">{project.summary}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5">
              <RollingLink
                href={`#/work/${project.slug}`}
                aria-label={`${ui.cursorViewCase}: ${project.name}`}
                data-cursor="project"
                data-cursor-label={ui.cursorViewCase}
                className="min-h-11 items-center text-body text-ink"
              >
                {`${ui.cursorViewCase} →`}
              </RollingLink>
              {isVideo && !reduce && (
                <button
                  type="button"
                  onClick={() => setPaused(v => !v)}
                  aria-label={`${paused ? playLabel : pauseLabel}: ${project.name}`}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-body text-ink-2 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5 fill-current">
                    {paused ? <path d="M2 1l6 4-6 4z" /> : <><rect x="2" y="1" width="2" height="8" /><rect x="6" y="1" width="2" height="8" /></>}
                  </svg>
                  {paused ? playLabel : pauseLabel}
                </button>
              )}
            </div>
          </div>

          <dl className="flex gap-10 shrink-0 text-body">
            <div>
              <dt className="text-ink-2">{focusLabel}</dt>
              <dd className="text-ink max-w-[180px]">{game.focus[locale]}</dd>
            </div>
            <div>
              <dt className="text-ink-2">{statusLabel}</dt>
              <dd className="text-ink max-w-[180px]">{game.status[locale]}</dd>
            </div>
          </dl>
        </div>
      </article>
    </Reveal>
  )
}
