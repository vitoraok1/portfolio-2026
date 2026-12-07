import { useLocale } from '../i18n'
import RollingLink from './RollingLink'
import { Container } from './UI'

// content.ts guarda os rótulos em caixa alta; o footer usa a grafia da marca
const BRAND: Record<string, string> = { LINKEDIN: 'LinkedIn', GITHUB: 'GitHub' }

export default function Footer() {
  const { content } = useLocale()
  return (
    <footer className="border-t border-line py-5 text-body text-ink-2">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <a href="#/" aria-label={`stiv.design — ${content.ui.home}`} className="py-1">
          <img src="/brand/logo-black.svg" alt="" className="h-3 w-auto" />
        </a>
        <ul className="flex gap-5">
          {content.socials.map(s => (
            <li key={s.href}>
              <RollingLink href={s.href} target="_blank" rel="noreferrer">{`${BRAND[s.label] ?? s.label} ↗`}</RollingLink>
            </li>
          ))}
        </ul>
        <p>© {content.year} {content.name}</p>
      </Container>
    </footer>
  )
}
