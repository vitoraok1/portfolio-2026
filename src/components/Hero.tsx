import { Fragment, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocale } from '../i18n'
import { dur, easeEditorial, heroPlayed, markHeroPlayed, stagger } from '../motion'
import HeroGradient from './HeroGradient'

/** Hero (SPEC-UXUI-V2 §3): cartão quase full-bleed com gradiente e h1 de 16px centralizado na base. */
export default function Hero() {
  const { content: { headline, ui } } = useLocale()
  const lines = headline.map(line => line.split(' '))
  const lineStart = lines.map((_, index) => lines.slice(0, index).flat().length)
  const reduce = useReducedMotion()
  const [played] = useState(heroPlayed)
  useEffect(markHeroPlayed, [])

  const word = (i: number) => (reduce ? { duration: 0.4 } : { duration: dur.reveal, delay: 0.4 + i * stagger.word, ease: easeEditorial })

  return (
    <section aria-label={ui.intro} className="pt-[53px]">
      <motion.div
        className="relative mx-2.5 mb-2.5 h-[calc(100svh-63px)] min-h-[480px] overflow-hidden rounded-[10px] bg-mood-3"
        initial={played ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0.4 : 1.2, ease: easeEditorial }}
      >
        <HeroGradient className="absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-t from-white/40 to-transparent" />
        <h1 aria-label={headline.join(' ')} className="absolute inset-x-5 bottom-8 text-center text-title text-ink md:bottom-11">
          {lines.map((words, li) => (
            <span key={li} className="block">
              {words.map((w, wi) => (
                <Fragment key={wi}>
                  <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={played ? false : reduce ? { opacity: 0 } : { y: '110%' }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={word(lineStart[li] + wi)}
                    >
                      {w}
                    </motion.span>
                  </span>
                  {wi < words.length - 1 && ' '}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
      </motion.div>
    </section>
  )
}
