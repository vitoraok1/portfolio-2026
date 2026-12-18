import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import './index.css'
import { Container, Pill } from './components/UI'
import RollingLink from './components/RollingLink'
import { email } from './content'

const en = new URLSearchParams(location.search).get('lang') === 'en'
const t = (pt: string, english: string) => en ? english : pt
const current = location.pathname.replace(/\/(index\.html)?$/, '') + '/'
const studio = '/studio/'
const privacy = '/studio/privacidade/'
const terms = '/studio/termos/'
const href = (route: string) => route + t('', '?lang=en')
const contact = <a href={`mailto:${email}`}>{email}</a>
const youtubeTerms = <a href="https://www.youtube.com/t/terms">{t('Termos de Serviço do YouTube', 'YouTube Terms of Service')}</a>

const privacyLabel = t('Política de privacidade', 'Privacy policy')
const year = new Date().getFullYear()
type Page = { title: string; summary: string; sections: [string, ReactNode][] }
const pages: Record<string, Page> = {
  [studio]: {
    title: 'Stiv Studio',
    summary: t(
      'O Stiv Studio é a ferramenta interna da Stiv para gerenciar conteúdo audiovisual e agendar publicações no YouTube.',
      'Stiv Studio is Stiv’s internal tool for managing audiovisual content and scheduling videos on YouTube.',
    ),
    sections: [
      [t('Produção', 'Production'), t(
        'A Stiv organiza os vídeos, títulos e descrições no Studio e acompanha as datas de publicação no calendário editorial.',
        'Stiv uses the Studio to organize videos, titles and descriptions and track publication dates on the editorial calendar.',
      )],
      [t('Integração com o YouTube', 'YouTube integration'), t(
        'Com autorização pela conta Google, o Studio usa a API do YouTube para consultar os vídeos do canal e conferir quais já foram publicados ou agendados.',
        'With authorization through a Google account, the Studio uses the YouTube API to check which videos on the channel are already published or scheduled.',
      )],
      [t('Revisão e publicação', 'Review and publishing'), t(
        'A Stiv revisa o conteúdo, o canal de destino e o horário. O Studio só envia o vídeo e seus metadados ao YouTube e agenda a publicação após aprovação humana explícita.',
        'Stiv reviews the content, destination channel and timing. The Studio uploads the video and its metadata to YouTube and schedules publication only after explicit human approval.',
      )],
      [t('Acesso', 'Access'), <>{t(
        'Estas páginas explicam como o Studio funciona. O acesso à ferramenta é restrito à Stiv. Para entrar em contato, escreva para ',
        'These pages explain how the Studio works. Access to the tool is restricted to Stiv. For questions, email ',
      )}{contact}.</>],
    ],
  },
  [privacy]: {
    title: privacyLabel,
    summary: t(
      'A Stiv é responsável pelo Stiv Studio. Esta política explica como a ferramenta acessa, usa e compartilha dados dos canais autorizados por meio da API do YouTube.',
      'Stiv is responsible for Stiv Studio. This policy explains how the tool accesses, uses and shares data from authorized channels through YouTube API Services.',
    ),
    sections: [
      [t('Autorização e leitura', 'Authorization and read access'), t(
        'A conexão usa o OAuth do Google. Com a permissão youtube.readonly, o Studio consulta dados dos canais autorizados e os IDs, títulos, status e datas dos vídeos para conferir o calendário de publicações.',
        'The connection uses Google OAuth. With the youtube.readonly permission, the Studio reads authorized channel data and video IDs, titles, statuses and dates to check the publishing calendar.',
      )],
      [t('Envio e agendamento', 'Uploads and scheduling'), t(
        'Com a permissão youtube.upload, o Studio envia ao YouTube o vídeo e metadados como título, descrição e data de publicação. O envio e o agendamento exigem aprovação humana explícita.',
        'With the youtube.upload permission, the Studio sends the video and metadata such as the title, description and publication date to YouTube. Uploads and scheduling require explicit human approval.',
      )],
      [t('Processamento e serviços externos', 'Processing and external services'), t(
        'A Stiv usa OpenBot, T3 e serviços de inteligência artificial para organizar tarefas e preparar conteúdo. Esses serviços podem receber e processar instruções e materiais de produção fora do dispositivo. O Google e o YouTube processam a autorização, as consultas e os envios pela API.',
        'Stiv uses OpenBot, T3 and AI services to organize tasks and prepare content. These services may receive and process instructions and production materials off the device. Google and YouTube process authorization, queries and uploads through the API.',
      )],
      [t('Armazenamento e retenção', 'Storage and retention'), t(
        'O Studio usa a proteção de dados do sistema operacional para proteger os tokens de acesso. Mantém os tokens enquanto a conexão for necessária e autorizada e guarda os registros de agendamento localmente enquanto forem necessários para acompanhar as publicações.',
        'The Studio uses the operating system’s data protection features to secure access tokens. It keeps tokens while the connection is needed and authorized and stores scheduling records locally for as long as needed to track publications.',
      )],
      [t('Revogação e exclusão', 'Revocation and deletion'), <>
        {t('Você pode revogar o acesso nas ', 'You can revoke access in your ')}
        <a href="https://myaccount.google.com/permissions">{t('permissões da Conta Google', 'Google Account permissions')}</a>.
        {t(' Para solicitar a exclusão dos tokens e registros locais, escreva para ', ' To request deletion of tokens and local records, email ')}{contact}.
        {t(' A exclusão local não remove vídeos enviados ao YouTube. Você pode gerenciá-los no YouTube Studio.', ' Local deletion does not remove videos uploaded to YouTube. You can manage them in YouTube Studio.')}
      </>],
      [t('Políticas aplicáveis', 'Applicable policies'), <ul key="policies" className="space-y-2">
        <li><a href="https://policies.google.com/privacy">{t('Política de Privacidade do Google', 'Google Privacy Policy')}</a></li>
        <li><a href="https://developers.google.com/terms/api-services-user-data-policy">{t('Política de dados do usuário dos serviços de API do Google', 'Google API Services User Data Policy')}</a></li>
        <li>{youtubeTerms}</li>
      </ul>],
    ],
  },
  [terms]: {
    title: t('Termos de uso', 'Terms of use'),
    summary: t(
      'A Stiv usa o Stiv Studio exclusivamente para gerenciar e agendar vídeos no YouTube. A ferramenta não oferece cadastro nem serviços ao público.',
      'Stiv uses Stiv Studio exclusively to manage and schedule YouTube videos. The tool does not offer public registration or services.',
    ),
    sections: [
      [t('Uso autorizado', 'Authorized use'), t(
        'O uso da ferramenta se limita à produção e ao agendamento de vídeos nos canais autorizados. A consulta destas páginas não dá acesso à ferramenta nem às contas conectadas.',
        'Use is limited to producing and scheduling videos for authorized channels. Viewing these pages does not grant access to the tool or connected accounts.',
      )],
      [t('Responsabilidade editorial', 'Editorial responsibility'), t(
        'A Stiv verifica o conteúdo, os direitos de uso, o canal de destino e o horário de publicação. O envio e o agendamento exigem aprovação humana explícita, inclusive quando a produção envolve inteligência artificial.',
        'Stiv checks content, usage rights, the destination channel and publication time. Uploads and scheduling require explicit human approval, including when AI assists production.',
      )],
      [t('Serviços do YouTube', 'YouTube services'), <>
        {t('Ao usar o Stiv Studio, você concorda com os ', 'By using Stiv Studio, you agree to the ')}{youtubeTerms}.
        {t(' A consulta, o envio e o agendamento dependem da autorização da conta e da disponibilidade da API do YouTube.', ' Reading data, uploading and scheduling depend on account authorization and YouTube API availability.')}
      </>],
      [t('Dados e contato', 'Data and contact'), <>
        {t('Para entender as permissões e solicitar a exclusão de dados, consulte a ', 'For permissions and deletion requests, see the ')}
        <a href={href(privacy)}>{privacyLabel}</a>{t(' ou escreva para ', ' or email ')}{contact}.
      </>],
    ],
  },
}

export default function Studio() {
  const home = current === studio
  return (
    <>
      <header className="flex h-[53px] items-center justify-between px-2.5 sm:px-4 md:px-5">
        <a href="/" className="py-2">
          <img src="/brand/logo-black.svg" alt="stiv.design" className="h-3.5 w-auto sm:h-4 md:h-[18px]" />
        </a>
        <nav aria-label={t('Idioma e contato', 'Language and contact')} className="flex items-center gap-2 sm:gap-5">
          <div className="flex items-center gap-1.5">
            <a href={current} lang="pt-BR" aria-current={!en} className="p-1 text-ink-2 aria-current:font-medium aria-current:text-ink">PT</a>
            <span aria-hidden="true" className="text-ink-2/50">/</span>
            <a href={current + '?lang=en'} lang="en" aria-current={en} className="p-1 text-ink-2 aria-current:font-medium aria-current:text-ink">EN</a>
          </div>
          <Pill href={`mailto:${email}`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mood-3" />
            {t('Contato', 'Contact')}
          </Pill>
        </nav>
      </header>
      <main>
        <Container className="pt-12 pb-20 md:pt-20 md:pb-32">
          <a href={home ? '/' : href(studio)} className="text-body text-ink-2 transition-colors hover:text-ink">
            ← {home ? t('Portfólio', 'Portfolio') : 'Stiv Studio'}
          </a>
          <h1 className="mt-10 text-h2">{page.title}</h1>
          <p className="mt-3 mb-10 max-w-[480px] text-body text-ink-2">{page.summary}</p>
          {page.sections.map(([heading, body]) => (
            <section key={heading} className="grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,450px)_1fr] md:gap-10 md:py-10">
              <h2 className="text-title">{heading}</h2>
              <div className="text-body text-ink-2 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-ink">{body}</div>
            </section>
          ))}
        </Container>
      </main>
      <footer className="border-t border-line py-5 text-body text-ink-2">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <RollingLink href={href(studio)}>Stiv Studio</RollingLink>
          <nav className="flex flex-wrap gap-5">
            {[privacy, terms].map(route => (
              <RollingLink key={route} href={href(route)} aria-current={route === current ? 'page' : undefined}>{pages[route].title}</RollingLink>
            ))}
          </nav>
          <p>© {year} Stiv</p>
        </Container>
      </footer>
    </>
  )
}

document.documentElement.lang = t('pt-BR', 'en')
const page = pages[current]
document.title = current === studio ? page.title : page.title + ' — Stiv Studio'
document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content = page.summary
createRoot(document.getElementById('root')!).render(<Studio />)
