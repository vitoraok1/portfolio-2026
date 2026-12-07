import { useSyncExternalStore } from 'react'

// Tokens de motion (SPEC-MOTION §1). Mesmos valores de --ease-* em index.css.

export const dur = { fast: 0.2, base: 0.45, slow: 0.8, reveal: 1.0 } as const

export const easeEditorial = [0.22, 1, 0.36, 1] as const
export const easeRoll = [0.65, 0, 0.35, 1] as const
export const easeOut = [0.33, 1, 0.68, 1] as const

export const springCursor = { stiffness: 500, damping: 40, mass: 0.4 }
export const springCursorShape = { stiffness: 400, damping: 30 }

export const stagger = { word: 0.06, item: 0.08 } as const
/** Delay de item de lista com teto: do 7º item em diante fica fixo em 0.4s. */
export const itemDelay = (i: number) => Math.min(i, 6) * stagger.item

export const reveal = { y: 24 } as const
export const viewportOnce = { once: true, amount: 0.15 } as const

/** A sequência de entrada da Hero só toca na primeira visita da sessão. */
export function heroPlayed() {
  try {
    return sessionStorage.getItem('heroPlayed') === '1'
  } catch {
    return false
  }
}
export function markHeroPlayed() {
  try {
    sessionStorage.setItem('heroPlayed', '1')
  } catch {
    /* storage bloqueado: a Hero só toca de novo, sem problema */
  }
}

/**
 * Media query ao vivo. `useReducedMotion()` do motion lê a preferência só uma vez,
 * então canvas e cursor (que precisam alternar ao vivo) usam este hook.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    cb => {
      const mq = matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
    () => false,
  )
}
export const REDUCE = '(prefers-reduced-motion: reduce)'
