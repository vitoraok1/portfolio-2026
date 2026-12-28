import { useEffect, useRef } from 'react'

type Props = {
  src: string
  poster?: string
  label: string
  reduced: boolean
  controls?: boolean
  paused?: boolean
  className?: string
}

/**
 * Vídeo de case/jogo: só toca quando visível na viewport (e com movimento permitido),
 * pausa ao sair e respeita uma pausa manual do usuário nos controles nativos.
 * `paused` pausa programaticamente sem perder os controles nativos e retoma ao voltar a false.
 */
export default function CaseVideo({ src, poster, label, reduced, controls = true, paused = false, className = '' }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPausedRef = useRef(false)
  const programmaticPauseRef = useRef(false)
  const intersectingRef = useRef(false)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reduced)
  const prevPausedRef = useRef(paused)

  // Observa a visibilidade na viewport: toca ao entrar, pausa ao sair (salvo reduced/pausa manual).
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    intersectingRef.current = false

    if (typeof IntersectionObserver === 'undefined') {
      intersectingRef.current = true
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25
        intersectingRef.current = visible

        if (visible) {
          if (reducedRef.current || pausedRef.current || userPausedRef.current || !video.paused) return
          programmaticPauseRef.current = false
          const attempt = video.play()
          if (attempt) void attempt.catch(() => {})
          return
        }

        if (video.paused) return
        programmaticPauseRef.current = true
        video.pause()
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  // Aplica `reduced` e `paused` sem recriar o observer; retoma ao voltar de paused/reduced.
  useEffect(() => {
    pausedRef.current = paused
    reducedRef.current = reduced
    const video = videoRef.current
    const wasPaused = prevPausedRef.current
    prevPausedRef.current = paused
    if (!video) return

    if (reduced || paused) {
      if (video.paused) return
      programmaticPauseRef.current = true
      video.pause()
      return
    }

    if (wasPaused) userPausedRef.current = false
    if (!intersectingRef.current || userPausedRef.current || !video.paused) return
    programmaticPauseRef.current = false
    const attempt = video.play()
    if (attempt) void attempt.catch(() => {})
  }, [src, reduced, paused])

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      preload="metadata"
      muted
      loop
      playsInline
      controls={controls}
      aria-label={label}
      className={`w-full block ${className}`}
      onPause={() => {
        if (programmaticPauseRef.current) {
          programmaticPauseRef.current = false
          return
        }
        userPausedRef.current = true
      }}
      onPlay={() => {
        userPausedRef.current = false
      }}
    />
  )
}
