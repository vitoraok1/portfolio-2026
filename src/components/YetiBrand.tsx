import type { CSSProperties } from 'react'
import { useLocale } from '../i18n'
import './yeti-states.css'
import './yeti-brand.css'

type SwatchKey = 'ink' | 'paper' | 'snow' | 'acid' | 'shock' | 'signal' | 'bell' | 'ice'

const OPTION_IMAGES = [
  { key: 'pop', src: '/projects/yeti-rush/brand/logo-option-b.webp', height: 509 },
  { key: 'hybrid', src: '/projects/yeti-rush/brand/logo-option-c.webp', height: 484 },
] as const

const SWATCHES: { key: SwatchKey; hex: string; icon?: string }[] = [
  { key: 'ink', hex: '#160F2B' },
  { key: 'paper', hex: '#F6F1E4' },
  { key: 'snow', hex: '#BFE0EE' },
  { key: 'acid', hex: '#CCFF33' },
  { key: 'shock', hex: '#FF2F7E', icon: '/projects/yeti-rush/icons/yeti.svg' },
  { key: 'signal', hex: '#E8362B', icon: '/projects/yeti-rush/icons/gate.svg' },
  { key: 'bell', hex: '#FFC21A', icon: '/projects/yeti-rush/icons/bell.svg' },
  { key: 'ice', hex: '#5CE8FF' },
]

const copy = {
  en: {
    logoCaption: 'Final logo, with its magenta shadow printed off-register.',
    optionsCaption: 'Other explored directions left out.',
    options: {
      pop: 'Solar pop',
      hybrid: 'Arcade hybrid',
    },
    paletteCaption: 'Each color has a job. Contrast is measured against ink #160F2B; ink itself, against paper.',
    swatches: {
      ink: { name: 'Ink', contrast: '16.4', sample: '×4', description: 'Text, outlines and HUD plates' },
      paper: { name: 'Paper', contrast: '16.4', sample: 'Peak 3', description: 'Panels, menus and light text' },
      snow: { name: 'Snow', contrast: '13.3', sample: '942 m', description: 'Slope and light backgrounds' },
      acid: { name: 'Acid', contrast: '15.8', sample: 'Drop in!', description: 'Main action, flow and rewards' },
      shock: { name: 'Shock', contrast: '5.2', sample: '', description: 'Yeti, danger and printed shadow' },
      signal: { name: 'Signal', contrast: '4.4', sample: '', description: 'Gates, kite and spare buoy' },
      bell: { name: 'Bell', contrast: '11.4', sample: '23', description: 'In-run currency' },
      ice: { name: 'Ice', contrast: '12.7', sample: 'Rare', description: 'Experience and rare cards' },
    },
    knewave: {
      word: 'Ripped it!',
      number: '52.756',
      caption: 'Knewave, for titles, numbers and short words.',
    },
    barlow: {
      name: 'Barlow Semi Condensed',
      phrase: '2 missions to Peak 4',
      caption: 'Barlow 600 and 700, for sentences, missions and settings.',
    },
  },
  pt: {
    logoCaption: 'Logo final, com a sombra magenta fora de registro.',
    optionsCaption: 'Outras direções exploradas e descartadas.',
    options: {
      pop: 'Pop solar',
      hybrid: 'Híbrido arcade',
    },
    paletteCaption: 'Cada cor tem uma função. O contraste foi medido com a tinta #160F2B; na própria tinta, com o papel.',
    swatches: {
      ink: { name: 'Tinta', contrast: '16,4', sample: '×4', description: 'Texto, contornos e placas do HUD' },
      paper: { name: 'Papel', contrast: '16,4', sample: 'Pico 3', description: 'Quadros, menus e texto claro' },
      snow: { name: 'Neve', contrast: '13,3', sample: '942 m', description: 'Pista e fundo claro' },
      acid: { name: 'Ácido', contrast: '15,8', sample: 'Desce!', description: 'Ação principal, fluxo e conquista' },
      shock: { name: 'Choque', contrast: '5,2', sample: '', description: 'Yeti, perigo e sombra impressa' },
      signal: { name: 'Sinal', contrast: '4,4', sample: '', description: 'Portões, pipa e boia reserva' },
      bell: { name: 'Guizo', contrast: '11,4', sample: '23', description: 'Moeda da corrida' },
      ice: { name: 'Gelo', contrast: '12,7', sample: 'Rara', description: 'Experiência e cartas raras' },
    },
    knewave: {
      word: 'Rasgou!',
      number: '52,756',
      caption: 'Knewave, para títulos, números e palavras curtas.',
    },
    barlow: {
      name: 'Barlow Semi Condensed',
      phrase: 'Faltam 2 missões para o Pico 4',
      caption: 'Barlow 600 e 700, para frases, missões e ajustes.',
    },
  },
} as const

export function YetiBrand() {
  const { locale } = useLocale()
  const t = copy[locale]

  return (
    <div className="yeti-ui yeti-brand">
      <figure className="yeti-panel yeti-brand__panel yeti-brand__panel--snow">
        <div className="yeti-brand__logo-stage">
          <img
            src="/projects/yeti-rush/brand/logo-print.webp"
            alt=""
            width={714}
            height={434}
            loading="lazy"
            className="yeti-brand__logo-shadow"
          />
          <img
            src="/projects/yeti-rush/brand/logo.webp"
            alt="Yeti Rush"
            width={990}
            height={601}
            loading="lazy"
            className="yeti-brand__logo"
          />
        </div>
        <figcaption className="yeti-brand__caption">{t.logoCaption}</figcaption>
      </figure>

      <figure className="yeti-panel yeti-brand__panel yeti-brand__panel--paper">
        <ul role="list" className="yeti-brand__options">
          {OPTION_IMAGES.map(option => (
            <li key={option.key} className="yeti-brand__option">
              <img
                src={option.src}
                alt=""
                width={720}
                height={option.height}
                loading="lazy"
                className="yeti-brand__option-img"
              />
              <span className="yeti-brand__option-name font-sans text-[13px] font-medium text-[#160F2B]">
                {t.options[option.key]}
              </span>
            </li>
          ))}
        </ul>
        <figcaption className="yeti-brand__caption">{t.optionsCaption}</figcaption>
      </figure>

      <figure className="yeti-panel yeti-brand__panel yeti-brand__panel--paper yeti-brand__palette-panel">
        <ul role="list" className="yeti-brand__palette">
          {SWATCHES.map(swatch => {
            const item = t.swatches[swatch.key]
            return (
              <li key={swatch.key} className="yeti-brand__swatch">
                <span
                  className={`yeti-brand__swatch-plate${swatch.key === 'ink' ? ' yeti-brand__swatch-plate--ink' : ''}`}
                  aria-hidden="true"
                  style={{ '--swatch-bg': swatch.hex } as CSSProperties}
                >
                  {swatch.icon && (
                    <img
                      src={swatch.icon}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      className="yeti-brand__swatch-icon"
                    />
                  )}
                  {item.sample && <span>{item.sample}</span>}
                </span>
                <p className="yeti-brand__swatch-name">{item.name}</p>
                <p className="yeti-brand__swatch-hex">{swatch.hex} · {item.contrast}:1</p>
                <p className="text-body text-ink-2 mt-1">{item.description}</p>
              </li>
            )
          })}
        </ul>
        <figcaption className="yeti-brand__caption">{t.paletteCaption}</figcaption>
      </figure>

      <figure className="yeti-panel yeti-brand__panel yeti-brand__panel--ink">
        <div className="yeti-brand__type">
          <p className="yeti-brand__knewave-word">{t.knewave.word}</p>
          <p className="yeti-brand__knewave-number">{t.knewave.number}</p>
          <p className="yeti-brand__knewave-alphabet" aria-hidden="true">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
          </p>
        </div>
        <figcaption className="yeti-brand__caption">{t.knewave.caption}</figcaption>
      </figure>

      <figure className="yeti-panel yeti-brand__panel yeti-brand__panel--paper">
        <div className="yeti-brand__type">
          <p className="yeti-brand__barlow-name">{t.barlow.name}</p>
          <p className="yeti-brand__barlow-phrase">{t.barlow.phrase}</p>
          <p className="yeti-brand__barlow-alphabet" aria-hidden="true">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ
            <br />
            abcdefghijklmnopqrstuvwxyz 0123456789
          </p>
        </div>
        <figcaption className="yeti-brand__caption">{t.barlow.caption}</figcaption>
      </figure>
    </div>
  )
}

export default YetiBrand
