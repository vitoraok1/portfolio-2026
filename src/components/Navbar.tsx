import { Fragment, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useLocale } from '../i18n'
import { dur, easeEditorial, heroPlayed } from '../motion'
import RollingLink from './RollingLink'
import { Pill } from './UI'

const LINKS = [
  ['work', '#/works'],
  ['about', '#/about'],
] as const

export default function Navbar() {
  const { locale, setLocale, content: { ui } } = useLocale()
  const reduce = useReducedMotion()
  const [enter] = useState(() => !heroPlayed())
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  // setState só quando o booleano vira, não a cada frame de scroll
  useMotionValueEvent(scrollY, 'change', v => setScrolled(prev => (prev === v > 8 ? prev : v > 8)))

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 h-[53px] border-b transition-colors duration-200 ${scrolled ? 'border-line bg-bg/95 backdrop-blur-md' : 'border-transparent'}`}
      initial={enter ? { opacity: 0, y: -8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0.4 } : { duration: dur.slow, delay: 0.55, ease: easeEditorial }}
    >
      <div className="flex h-full items-center justify-between px-2 sm:px-4 md:px-5">
        <a href="#/" aria-label={`stiv.design — ${ui.home}`} className="inline-flex min-h-11 shrink-0 items-center">
          <img src="/brand/logo-black.svg" alt="" className="h-3.5 w-auto max-[360px]:h-3 sm:h-4 md:h-[18px]" />
        </a>
        <nav aria-label={ui.mainNav} className="flex items-center gap-1 whitespace-nowrap text-body font-medium text-ink sm:gap-5">
          {LINKS.map(([label, href]) => (
            <RollingLink key={label} href={href} className="min-h-11 items-center">{ui[label]}</RollingLink>
          ))}
          <div role="group" aria-label={ui.language} className="flex items-center gap-0.5 text-body sm:gap-1.5">
            {(['pt', 'en'] as const).map((option, index) => (
              <Fragment key={option}>
                {index > 0 && <span aria-hidden="true" className="text-ink-2/50">/</span>}
                <button
                  type="button"
                  aria-pressed={locale === option}
                  onClick={() => setLocale(option)}
                  className={`min-h-11 min-w-6 cursor-pointer px-1 py-1.5 transition-colors sm:min-w-8 ${locale === option ? 'font-medium text-ink' : 'text-ink-2 hover:text-ink'}`}
                >
                  {option.toUpperCase()}
                </button>
              </Fragment>
            ))}
          </div>
          <Pill href="#/contact" className="max-sm:min-h-11 max-sm:px-2.5 max-[360px]:gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mood-3" />
            {ui.contact}
          </Pill>
        </nav>
      </div>
    </motion.header>
  )
}
