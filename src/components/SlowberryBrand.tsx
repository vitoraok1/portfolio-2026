import type { CSSProperties } from 'react'
import { useLocale } from '../i18n'
import './slowberry-brand.css'

type SwatchKey = 'lona' | 'terracota' | 'morango' | 'mel' | 'costura' | 'creme' | 'grafite' | 'noite'
type SwatchTone = 'light' | 'dark'

const OPTION_IMAGES = [
  { key: 'night', src: '/projects/slowberry-farm/brand/option-night.webp' },
  { key: 'seal', src: '/projects/slowberry-farm/brand/option-seal.webp' },
] as const

const SWATCHES: { key: SwatchKey; hex: string; tone: SwatchTone; sample?: string; icon?: string }[] = [
  { key: 'lona', hex: '#47614E', tone: 'light', sample: 'Nv 8' },
  { key: 'terracota', hex: '#963E40', tone: 'light', sample: '9+' },
  { key: 'morango', hex: '#C23B3F', tone: 'light', icon: '/projects/slowberry-farm/icons/semente-morango-m.png' },
  { key: 'mel', hex: '#E7A741', tone: 'dark', sample: '40/90' },
  { key: 'costura', hex: '#F6D997', tone: 'dark', sample: '×6' },
  { key: 'creme', hex: '#FFF5D9', tone: 'dark', sample: 'Mochila' },
  { key: 'grafite', hex: '#352C28', tone: 'light', sample: '125' },
  { key: 'noite', hex: '#1F2F4A', tone: 'light', sample: '1 h 41' },
]

const copy = {
  en: {
    logoCaption: 'Final logo: a stitched canvas label with a sleeping strawberry.',
    optionsCaption: 'Other explored directions left out.',
    options: {
      night: 'Night and fireflies',
      seal: 'Artisan seal',
    },
    paletteCaption: 'Each color has a job. Contrast is measured against paper or graphite.',
    swatches: {
      lona: { name: 'Canvas', contrast: '6.26', description: 'Labels, tool case and main action' },
      terracota: { name: 'Terracotta', contrast: '6.31', description: 'Ribbons, spine and alerts' },
      morango: { name: 'Strawberry', contrast: '4.84', description: 'Mascot, with cream outline' },
      mel: { name: 'Honey', contrast: '6.48', description: 'Progress and coins' },
      costura: { name: 'Stitching', contrast: '9.91', description: 'Stitches and thin edges' },
      creme: { name: 'Paper', contrast: '12.52', description: 'Pages and light text' },
      grafite: { name: 'Graphite', contrast: '12.52', description: 'Text and outlines' },
      noite: { name: 'Night', contrast: '12.35', description: 'Splash and night scenes' },
    },
    type: {
      word: 'Good harvest!',
      phrase: 'Water the bed',
      caption: 'Fazenda Pixel, derived from Pixelify Sans, used across the game.',
    },
    digits: {
      beforeLabel: 'Before',
      afterLabel: 'After',
      beforeAria: 'Original Pixelify Sans digits: 23 68 98 25',
      hudOldAria: 'Original Pixelify Sans digits at HUD size: 125',
      caption: 'I redrew 2, 3, 6 and 9 so they no longer read as 8 at small sizes.',
    },
  },
  pt: {
    logoCaption: 'Logo final: etiqueta de lona costurada, com um morango dormindo.',
    optionsCaption: 'Outras direções exploradas e descartadas.',
    options: {
      night: 'Noite e vaga-lumes',
      seal: 'Selo artesanal',
    },
    paletteCaption: 'Cada cor tem uma função. O contraste foi medido com o papel ou com o grafite.',
    swatches: {
      lona: { name: 'Lona', contrast: '6,26', description: 'Etiquetas, estojo e ação principal' },
      terracota: { name: 'Terracota', contrast: '6,31', description: 'Fitas, lombada e alertas' },
      morango: { name: 'Morango', contrast: '4,84', description: 'Mascote, com contorno creme' },
      mel: { name: 'Mel', contrast: '6,48', description: 'Progresso e moedas' },
      costura: { name: 'Costura', contrast: '9,91', description: 'Pesponto e bordas finas' },
      creme: { name: 'Papel', contrast: '12,52', description: 'Páginas e texto claro' },
      grafite: { name: 'Grafite', contrast: '12,52', description: 'Texto e contornos' },
      noite: { name: 'Noite', contrast: '12,35', description: 'Abertura e cenas noturnas' },
    },
    type: {
      word: 'Boa colheita!',
      phrase: 'Regue o canteiro',
      caption: 'Fazenda Pixel, derivada da Pixelify Sans, em todo o jogo.',
    },
    digits: {
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      beforeAria: 'Dígitos originais da Pixelify Sans: 23 68 98 25',
      hudOldAria: 'Dígitos originais da Pixelify Sans no tamanho do HUD: 125',
      caption: 'Redesenhei 2, 3, 6 e 9 para não se confundirem com o 8 em tamanhos pequenos.',
    },
  },
} as const

export function SlowberryBrand() {
  const { locale } = useLocale()
  const t = copy[locale]

  return (
    <div className="slowberry-ui slowberry-brand">
      <figure className="slowberry-brand__panel slowberry-brand__panel--logo">
        <img
          src="/projects/slowberry-farm/brand/logo.webp"
          alt="Slowberry Farm"
          loading="lazy"
          decoding="async"
          className="slowberry-brand__logo"
        />
        <figcaption className="slowberry-brand__caption">{t.logoCaption}</figcaption>
      </figure>

      <figure className="slowberry-brand__panel slowberry-brand__panel--creme">
        <ul role="list" className="slowberry-brand__options">
          {OPTION_IMAGES.map(option => (
            <li key={option.key} className="slowberry-brand__option">
              <img
                src={option.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="slowberry-brand__option-img"
              />
              <span className="slowberry-brand__option-name">{t.options[option.key]}</span>
            </li>
          ))}
        </ul>
        <figcaption className="slowberry-brand__caption">{t.optionsCaption}</figcaption>
      </figure>

      <figure className="slowberry-brand__panel slowberry-brand__panel--creme slowberry-brand__palette-panel">
        <ul role="list" className="slowberry-brand__palette">
          {SWATCHES.map(swatch => {
            const item = t.swatches[swatch.key]
            return (
              <li key={swatch.key} className="slowberry-brand__swatch">
                <span
                  className={`slowberry-brand__swatch-plate slowberry-brand__swatch-plate--${swatch.tone}`}
                  aria-hidden="true"
                  style={{ '--swatch-bg': swatch.hex } as CSSProperties}
                >
                  {swatch.icon ? (
                    <img
                      src={swatch.icon}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      className="slowberry-brand__swatch-icon"
                    />
                  ) : (
                    swatch.sample
                  )}
                </span>
                <p className="slowberry-brand__swatch-name">{item.name}</p>
                <p className="slowberry-brand__swatch-hex">{swatch.hex} · {item.contrast}:1</p>
                <p className="slowberry-brand__swatch-desc">{item.description}</p>
              </li>
            )
          })}
        </ul>
        <figcaption className="slowberry-brand__caption">{t.paletteCaption}</figcaption>
      </figure>

      <figure className="slowberry-brand__panel slowberry-brand__panel--lona">
        <div className="slowberry-brand__type">
          <p className="slowberry-brand__type-word">{t.type.word}</p>
          <p className="slowberry-brand__type-phrase">{t.type.phrase}</p>
          <p className="slowberry-brand__type-alphabet" aria-hidden="true">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </p>
        </div>
        <figcaption className="slowberry-brand__caption">{t.type.caption}</figcaption>
      </figure>

      <figure className="slowberry-brand__panel slowberry-brand__panel--creme">
        <div className="slowberry-brand__digits">
          <div className="slowberry-brand__digit-row">
            <span className="slowberry-brand__digit-label">{t.digits.beforeLabel}</span>
            <p
              role="img"
              aria-label={t.digits.beforeAria}
              className="slowberry-brand__digit-old"
            >
              23 68 98 25
            </p>
          </div>
          <div className="slowberry-brand__digit-row">
            <span className="slowberry-brand__digit-label">{t.digits.afterLabel}</span>
            <p className="slowberry-brand__digit-new">23 68 98 25</p>
          </div>
          <div className="slowberry-brand__hud-pair">
            <span role="img" aria-label={t.digits.hudOldAria} className="slowberry-brand__hud-old">
              125
            </span>
            <span className="slowberry-brand__hud-divider" aria-hidden="true">|</span>
            <span className="slowberry-brand__hud-new">125</span>
          </div>
        </div>
        <figcaption className="slowberry-brand__caption">{t.digits.caption}</figcaption>
      </figure>
    </div>
  )
}

export default SlowberryBrand
