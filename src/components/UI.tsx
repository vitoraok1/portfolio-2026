import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useLocale } from '../i18n'
import { dur, easeEditorial, REDUCE, reveal, useMediaQuery, viewportOnce } from '../motion'

/** Contêiner global: 1040px − gutters 20px = 1000px úteis. */
export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1040px] px-5 ${className}`}>{children}</div>
}

const PILL = 'inline-flex items-center justify-center gap-2 h-[33px] px-4 rounded-full text-pill transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'
const PRIMARY = 'bg-pill text-pill-ink hover:bg-pill-hover'
const PILL_VARIANT = {
  primary: PRIMARY,
  dark: 'bg-pill-dark text-pill-dark-ink hover:bg-ink-2',
  secondary: PRIMARY, // ponytail: alias temporário de primary até HomeSections/CaseStudy migrarem
}
export type PillVariant = keyof typeof PILL_VARIANT
type PillProps = { variant?: PillVariant } & ComponentPropsWithoutRef<'a'> & ComponentPropsWithoutRef<'button'>

/** Pílula: `<a>` quando recebe `href`, senão `<button>`. `className` sobrescreve tamanho (ex.: `h-9 px-4`). */
export function Pill({ variant = 'primary', className = '', ...rest }: PillProps) {
  const cls = `${PILL} ${PILL_VARIANT[variant]} ${className}`
  return rest.href ? <a {...rest} className={cls} /> : <button type="button" {...rest} className={cls} />
}

const MAGNET = 0.25
const MAX = 8
const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v))

/**
 * Pill magnética (SPEC-UXUI-V2 §1): segue o cursor (×0.25, ±8px) com mola; só em ponteiro fino sem reduced-motion.
 * Filhos com `className="arrow"` giram 45° em 200ms no hover/foco.
 */
export function MagneticPill({ className = '', ...rest }: PillProps) {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useMediaQuery(REDUCE)
  const on = fine && !reduce
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 300, damping: 20 })
  const y = useSpring(my, { stiffness: 300, damping: 20 })

  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (!on) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(clamp((e.clientX - r.left - r.width / 2) * MAGNET))
    my.set(clamp((e.clientY - r.top - r.height / 2) * MAGNET))
  }
  const leave = () => { mx.set(0); my.set(0) }

  return (
    <motion.span className="inline-flex" style={on ? { x, y } : undefined} onPointerMove={move} onPointerLeave={leave}>
      <Pill {...rest} className={`group [&_.arrow]:inline-block [&_.arrow]:transition-transform [&_.arrow]:duration-200 group-hover:[&_.arrow]:rotate-45 group-focus-visible:[&_.arrow]:rotate-45 ${className}`} />
    </motion.span>
  )
}

/** Copia email; vira `Copied ✓` por 2s (aria-live) e avisa o CustomCursor. Clipboard indisponível → abre o mailto. */
export function CopyEmailButton({ variant = 'secondary', className = '' }: { variant?: PillVariant; className?: string }) {
  const { content: { email, ui } } = useLocale()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  // o cursor relê data-cursor-label depois que o React aplicar o novo valor
  useEffect(() => { dispatchEvent(new Event('cursor:refresh')) }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Pill variant={variant} className={className} onClick={copy} data-cursor="copy" data-cursor-label={copied ? ui.copied : ui.copyEmail}>
      <span>{copied ? ui.copied : ui.copyEmail}</span>
      <span className="sr-only" aria-live="polite">{copied ? ui.emailCopied : ''}</span>
    </Pill>
  )
}

/** Entrada padrão no scroll (SPEC-MOTION §6b): opacity 0→1, y 24→0, uma vez. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reveal.y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: dur.reveal, delay, ease: easeEditorial }}
    >
      {children}
    </motion.div>
  )
}

/** Rótulo de seção: `(01) About`. ponytail: legado V1, remover quando HomeSections parar de importar. */
export function SectionLabel({ n, children, className = '' }: { n: string; children: ReactNode; className?: string }) {
  return <p className={`font-mono text-meta text-muted uppercase ${className}`}>({n}) {children}</p>
}
