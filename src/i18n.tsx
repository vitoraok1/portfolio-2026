import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getSiteContent } from './content'

export type Locale = 'en' | 'pt'

const STORAGE_KEY = 'stiv-locale'

function getInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'pt') return stored
  } catch {
    // A preferência ainda funciona durante a sessão com o armazenamento bloqueado.
  }

  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

const LocaleContext = createContext<{
  locale: Locale
  setLocale: (locale: Locale) => void
  content: ReturnType<typeof getSiteContent>
} | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(getInitialLocale)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // A troca de idioma não depende da persistência.
    }
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title = locale === 'pt'
      ? 'Vitor Aoki — UX/UI Designer Sênior e Desenvolvedor Front-end'
      : 'Vitor Aoki — Senior UX/UI Designer & Front-End Developer'
  }, [locale])

  return (
    <LocaleContext.Provider value={{ locale, setLocale, content: getSiteContent(locale) }}>
      {children}
    </LocaleContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components -- The provider and hook share a public module.
export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale requires a LocaleProvider')
  return context
}
