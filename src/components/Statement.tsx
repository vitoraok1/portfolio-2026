import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import * as c from '../content'
import { Container } from './UI'

const words = c.about.split(' ')
const P = 'mx-auto max-w-[920px] text-center text-h2 text-ink md:text-statement'

function Word({ progress, i, children }: { progress: MotionValue<number>; i: number; children: string }) {
  const start = i / words.length
  const end = Math.min(1, start + 1.5 / words.length) // sobreposição de 1,5 palavra: acende em onda
  const opacity = useTransform(progress, [start, end], [0.15, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

function Revealing() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  return (
    <p ref={ref} className={P}>
      {words.map((w, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} i={i}>{w}</Word>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </p>
  )
}

/** Statement com reveal palavra-a-palavra ligado ao scroll (SPEC-MOTION §5). Sem id: #/about aponta para a Bio. */
export default function Statement() {
  const reduce = useReducedMotion()
  return (
    <section className="py-20 md:py-[120px]">
      <Container>
        {reduce ? <p className={P}>{c.about}</p> : <Revealing />}
      </Container>
    </section>
  )
}
