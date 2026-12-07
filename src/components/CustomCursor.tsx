import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useSpring } from 'motion/react'
import { useLocale } from '../i18n'
import { REDUCE, dur, easeOut, springCursor, springCursorShape, useMediaQuery } from '../motion'

type CursorType = 'default' | 'link' | 'project' | 'external' | 'copy' | 'hide'
type CursorState = { type: CursorType; label: string }

const DEFAULT: CursorState = { type: 'default', label: '' }

function resolve(target: EventTarget | null, labels: Partial<Record<CursorType, string>>): CursorState {
  const el = target instanceof Element ? target.closest<HTMLElement>('[data-cursor], a, button') : null
  if (!el) return DEFAULT
  const attr = el.dataset.cursor as CursorType | undefined
  const type: CursorType = attr
    ?? (el instanceof HTMLAnchorElement && (el.target === '_blank' || /^https?:/.test(el.getAttribute('href') ?? '')) ? 'external' : 'link')
  return { type, label: el.dataset.cursorLabel ?? labels[type] ?? '' }
}

function Cursor() {
  const { locale, content: { ui } } = useLocale()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, springCursor)
  const sy = useSpring(y, springCursor)
  const opacity = useMotionValue(0)
  const [state, setState] = useState<CursorState>(DEFAULT)
  const current = useRef(DEFAULT)
  const lastTarget = useRef<EventTarget | null>(null)

  const refreshLabel = useEffectEvent(() => {
    const next = resolve(lastTarget.current, {
      project: ui.cursorViewCase,
      external: `${ui.cursorOpen} ↗`,
      copy: ui.copyEmail,
    })
    if (next.type === current.current.type && next.label === current.current.label) return
    current.current = next
    setState(next)
  })

  useEffect(() => {
    refreshLabel()
  }, [locale])

  useEffect(() => {
    let seen = false
    const show = (v: number) => animate(opacity, v, { duration: dur.fast })
    const update = () => refreshLabel()
    const onMove = (e: PointerEvent) => {
      if (!seen) {
        seen = true
        sx.jump(e.clientX)
        sy.jump(e.clientY)
        show(1)
      }
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const onOver = (e: PointerEvent) => {
      lastTarget.current = e.target
      update()
    }
    const onLeave = () => show(0)
    const onEnter = () => seen && show(1)
    const root = document.documentElement
    addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerenter', onEnter)
    addEventListener('cursor:refresh', update)
    return () => {
      removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerenter', onEnter)
      removeEventListener('cursor:refresh', update)
    }
  }, [x, y, sx, sy, opacity])

  const pill = state.type === 'project' || state.type === 'external' || state.type === 'copy'
  const dot = pill || state.type === 'hide'
    ? { scale: pill ? 0 : 0.5, opacity: 0 }
    : state.type === 'link' ? { scale: 2.25, opacity: 0.35 } : { scale: 1, opacity: 1 }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] will-change-transform"
      style={{ x: sx, y: sy, opacity }}
    >
      <motion.span
        className="absolute size-2 -translate-1/2 rounded-full bg-ink"
        animate={dot}
        transition={{ type: 'spring', ...springCursorShape }}
      />
      <motion.span
        className="absolute flex h-8 -translate-1/2 items-center overflow-hidden rounded-full bg-pill px-3.5 font-mono text-xs whitespace-nowrap text-pill-ink uppercase"
        initial={false}
        animate={pill ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
        transition={{ type: 'spring', ...springCursorShape }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={state.label}
            className="block"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: dur.fast, ease: easeOut }}
          >
            {state.label}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </motion.div>
  )
}

/** Montado uma vez em App.tsx, fora do AnimatePresence. Não monta em touch nem em reduced motion. */
export default function CustomCursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useMediaQuery(REDUCE)
  return fine && !reduce ? <Cursor /> : null
}
