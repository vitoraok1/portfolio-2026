import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { projects } from './content'
import { LocaleProvider } from './i18n'
import { dur, easeEditorial, easeOut } from './motion'
import CaseStudy from './components/CaseStudy'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Statement from './components/Statement'
import { BioProcessSection, ClosingCta, ExperienceSection, ExperimentsGallery, SelectedProjects, ServicesSection } from './components/HomeSections'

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
      <ServicesSection />
      <ExperienceSection />
      <BioProcessSection />
      <ExperimentsGallery />
      <ClosingCta />
    </>
  )
}

function Portfolio() {
  const slug = useRoute()
  const reduce = useReducedMotion()

  // Âncoras da Home: instantâneo no carregamento, suave nos cliques (sem scroll-behavior global, SPEC-MOTION §6c)
  useEffect(() => {
    if (slug) return
    scrollToAnchor('instant')
    const onHash = () => scrollToAnchor(reduce ? 'instant' : 'smooth')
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

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main
          key={slug ?? 'home'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : dur.slow, ease: easeEditorial } }}
          exit={{ opacity: 0, y: -8, transition: { duration: reduce ? 0.2 : 0.3, ease: easeOut } }}
          // voltando do case para uma âncora da Home (#/works): salta direto, já com a página nova montada
          onAnimationStart={() => !slug && scrollToAnchor('instant')}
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
