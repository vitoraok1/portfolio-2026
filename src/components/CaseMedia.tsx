import { useReducedMotion } from 'motion/react'
import type { GameMedia, GameShot } from '../content'
import { useLocale, type Locale } from '../i18n'
import { useMediaQuery } from '../motion'
import CaseVideo from './CaseVideo'
import SlowberryBrand from './SlowberryBrand'
import SlowberryStates from './SlowberryStates'
import YetiBrand from './YetiBrand'
import YetiStates from './YetiStates'

function pickShot(shot: GameShot, desktop: boolean) {
  return {
    src: desktop || !shot.srcMobile ? shot.src : shot.srcMobile,
    poster: desktop ? shot.poster : (shot.posterMobile ?? shot.poster),
  }
}

type ShotProps = {
  shot: GameShot
  desktop: boolean
  reduced: boolean
  locale: Locale
  controls: boolean
  fit?: GameShot['fit']
}

function Shot({ shot, desktop, reduced, locale, controls, fit }: ShotProps) {
  const { src: activeSrc, poster: activePoster } = pickShot(shot, desktop)
  const fitClass = fit === 'contain' ? 'p-4 sm:p-6 object-contain' : 'object-cover'

  if (activeSrc.endsWith('.mp4')) {
    return (
      <CaseVideo
        key={activeSrc}
        src={activeSrc}
        poster={activePoster}
        label={shot.alt[locale]}
        reduced={reduced}
        controls={controls}
        className={`size-full ${fitClass}`}
      />
    )
  }

  return (
    <img
      src={activeSrc}
      alt={shot.alt[locale]}
      loading="lazy"
      className={`size-full ${fitClass}`}
    />
  )
}

export default function CaseMedia({ media }: { media: GameMedia[] }) {
  const { locale } = useLocale()
  const desktop = useMediaQuery('(min-width: 640px)')
  const reduced = !!useReducedMotion()

  return (
    <div className="mt-10 flex flex-col gap-5" data-cursor="hide">
      {media.map((block, index) => {
        if (block.type === 'frame') {
          const { shot } = block
          const aspect = shot.srcMobile ? 'aspect-[2/3] sm:aspect-video' : 'aspect-video'
          return (
            <figure key={index}>
              <div className={`w-full ${aspect} overflow-hidden rounded-[10px] bg-stage`}>
                <Shot shot={shot} desktop={desktop} reduced={reduced} locale={locale} controls fit={shot.fit} />
              </div>
              {shot.caption && <figcaption className="mt-2 text-body text-ink-2">{shot.caption[locale]}</figcaption>}
            </figure>
          )
        }

        if (block.type === 'grid') {
          const isPortrait = block.layout === 'portrait'
          const cols = isPortrait ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
          return (
            <div key={index} className={`grid ${cols} gap-x-2.5 gap-y-5`}>
              {block.shots.map((shot, shotIndex) => {
                const aspect = isPortrait ? 'aspect-[390/844]' : shot.srcMobile ? 'aspect-[2/3] sm:aspect-video' : 'aspect-video'
                return (
                  <figure key={`${shot.src}-${shotIndex}`}>
                    <div className={`${aspect} overflow-hidden rounded-[10px] bg-stage`}>
                      <Shot shot={shot} desktop={desktop} reduced={reduced} locale={locale} controls fit={shot.fit} />
                    </div>
                    {shot.caption && <figcaption className="mt-2 text-body text-ink-2">{shot.caption[locale]}</figcaption>}
                  </figure>
                )
              })}
            </div>
          )
        }

        if (block.type === 'yeti-brand') {
          return <YetiBrand key={index} />
        }

        if (block.type === 'yeti-states') {
          return <YetiStates key={index} />
        }

        if (block.type === 'slowberry-brand') {
          return <SlowberryBrand key={index} />
        }

        if (block.type === 'slowberry-states') {
          return <SlowberryStates key={index} />
        }

        return (
          <div key={index} className="rounded-[10px] bg-stage p-5 sm:p-10">
            <ul role="list" className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {block.icons.map((icon, iconIndex) => (
                <li key={`${icon.src}-${iconIndex}`}>
                  <div
                    className={`aspect-square rounded-[10px] bg-surface flex items-center justify-center ${block.pixelated ? 'p-2' : 'p-3'}`}
                  >
                    <img
                      src={icon.src}
                      alt=""
                      loading="lazy"
                      className={
                        block.pixelated
                          ? '[image-rendering:pixelated] size-8 min-[360px]:size-16 sm:size-24 object-contain'
                          : 'size-12 md:size-16 object-contain'
                      }
                    />
                  </div>
                  <span className="mt-2 block text-center text-body text-stage-ink-2">{icon.label[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
