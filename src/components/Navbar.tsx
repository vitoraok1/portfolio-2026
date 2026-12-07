import { useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { dur, easeEditorial, heroPlayed } from '../motion'
import RollingLink from './RollingLink'
import { Pill } from './UI'

const LINKS = [
  ['Work', '#/works'],
  ['About', '#/about'],
] as const

export default function Navbar() {
  const reduce = useReducedMotion()
  const [enter] = useState(() => !heroPlayed())
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  // setState só quando o booleano vira, não a cada frame de scroll
  useMotionValueEvent(scrollY, 'change', v => setScrolled(prev => (prev === v > 8 ? prev : v > 8)))

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 h-[53px] border-b transition-colors duration-200 ${scrolled ? 'border-line bg-bg/92' : 'border-transparent'}`}
      initial={enter ? { opacity: 0, y: -8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0.4 } : { duration: dur.slow, delay: 0.55, ease: easeEditorial }}
    >
      <div className="flex h-full items-center justify-between px-4 md:px-5">
        <a href="#/" aria-label="stiv.design — home" className="py-2">
          <img src="/brand/logo-black.svg" alt="" className="h-4 w-auto md:h-[18px]" />
        </a>
        <nav aria-label="Main" className="flex items-center gap-5 text-body font-medium text-ink">
          {LINKS.map(([label, href]) => (
            <RollingLink key={label} href={href}>{label}</RollingLink>
          ))}
          <Pill href="#/contact">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mood-3" />
            Contact
          </Pill>
        </nav>
      </div>
    </motion.header>
  )
}
