import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { projects } from './content'
import { LocaleProvider, useLocale } from './i18n'
import { dur, easeEditorial, easeOut } from './motion'
import CaseStudy from './components/CaseStudy'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Statement from './components/Statement'
import { BioProcessSection, ClosingCta, ExperienceSection, ExperimentsGallery, GamesSection, SelectedProjects, ServicesSection } from './components/HomeSections'

// ponytail: rota por hash (#/work/slug), sem router; troque por react-router se surgirem mais páginas
function useRoute() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const slug = hash.match(/^#\/work\/(.+)$/)?.[1]
  return projects.find(p => p.slug === slug)?.slug
}

/** Rola até a âncora da Home (#/works → #works). Sem âncora: topo. */
function scrollToAnchor(behavior: ScrollBehavior) {
  const id = location.hash.replace('#/', '')
  const el = id ? document.getElementById(id) : null
  if (el) el.scrollIntoView({ behavior })
  else if (!id) scrollTo({ top: 0, behavior })
}

function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <SelectedProjects />
      <GamesSection />
      <ServicesSection />
      <ExperienceSection />
      <BioProcessSection />
      <ExperimentsGallery />
      <ClosingCta />
    </>
  )
}

const HOME_TITLES = {
  pt: 'Vitor Aoki — UX/UI Designer Sênior e Desenvolvedor Front-end',
  en: 'Vitor Aoki — Senior UX/UI Designer & Front-End Developer',
} as const

function Portfolio() {
  const slug = useRoute()
  const reduce = useReducedMotion()
  const { locale, content } = useLocale()
  const mainRef = useRef<HTMLElement>(null)
  const prevSlug = useRef(slug)
  const focusOnEnter = useRef(false)

  // Título dinâmico: nome do case no idioma ativo; Home restaura o título por idioma.
  // queueMicrotask: o efeito de idioma do LocaleProvider (pai) roda depois do filho e sobrescreveria o título do case.
  useEffect(() => {
    const project = slug ? content.projects.find(p => p.slug === slug) : undefined
    const title = project ? `${project.name} — Vitor Aoki` : HOME_TITLES[locale]
    let active = true
    queueMicrotask(() => {
      if (active) document.title = title
    })
    return () => {
      active = false
    }
  }, [slug, locale, content])

  // Marca troca de rota após a montagem inicial (não rouba foco no primeiro carregamento).
  useEffect(() => {
    if (prevSlug.current === slug) return
    prevSlug.current = slug
    focusOnEnter.current = true
  }, [slug])

  // Âncoras da Home: instantâneo no carregamento, suave nos cliques (sem scroll-behavior global, SPEC-MOTION §6c)
  useEffect(() => {
    if (slug) return
    const focusAnchor = () => {
      const id = location.hash.replace('#/', '')
      if (!id) return
      const anchor = document.getElementById(id)
      const target = anchor?.querySelector<HTMLElement>('h1, h2') ?? anchor
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }
    }
    scrollToAnchor('instant')
    focusAnchor()
    const onHash = () => {
      scrollToAnchor(reduce ? 'instant' : 'smooth')
      focusAnchor()
    }
    // clicar de novo no link da âncora atual não dispara hashchange
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest('a') : null
      if (a?.getAttribute('href') === location.hash) onHash()
    }
    addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick)
    return () => {
      removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onClick)
    }
  }, [slug, reduce])

  const skipToContent = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const main = mainRef.current
    if (!main) return
    main.focus({ preventScroll: true })
    main.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-pill-dark focus:px-4 focus:text-pill focus:text-pill-dark-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        {locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>
      <CustomCursor />
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main
          ref={mainRef}
          id="main-content"
          tabIndex={-1}
          key={slug ?? 'home'}
          className="overflow-x-clip focus:outline-none"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : dur.slow, ease: easeEditorial } }}
          exit={{ opacity: 0, y: -8, transition: { duration: reduce ? 0.2 : 0.3, ease: easeOut } }}
          // voltando do case para uma âncora da Home (#/works): salta direto, já com a página nova montada
          onAnimationStart={() => {
            if (!slug) scrollToAnchor('instant')
            if (!focusOnEnter.current) return
            focusOnEnter.current = false
            const main = mainRef.current
            const anchorId = !slug ? location.hash.replace('#/', '') : ''
            const anchorEl = anchorId ? document.getElementById(anchorId) : null
            const target =
              anchorEl?.querySelector<HTMLElement>('h1, h2') ??
              anchorEl ??
              main?.querySelector<HTMLElement>('h1') ??
              main
            if (target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
            target?.focus({ preventScroll: true })
          }}
        >
          {slug ? <CaseStudy slug={slug} /> : <Home />}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <LocaleProvider>
      <Portfolio />
    </LocaleProvider>
  )
}
