import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useLocale } from '../i18n'
import './slowberry-states.css'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function useSystemReducedMotion(): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(REDUCED_MOTION_QUERY).matches
      : false,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const media = window.matchMedia(REDUCED_MOTION_QUERY)
    const update = () => setMatches(media.matches)
    update()

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update)
      return () => media.removeEventListener('change', update)
    }
    media.addListener(update)
    return () => media.removeListener(update)
  }, [])

  return matches
}

type SampleState = 'hover' | 'focus' | 'active' | 'disabled'
type PocketId = 'morango' | 'alface' | 'bloqueado' | 'regador' | 'tesoura' | 'foice' | 'enxada'
type SeedPulse = 'a' | 'b' | undefined

interface PocketConfig {
  id: PocketId
  key: '1' | '2' | '3' | '4' | '5' | '6' | '7'
  name: string
  iconBase?: string
  empty?: boolean
  disabled?: boolean
  water?: number
  levelBadge?: string
}

const UI_PATH = '/projects/slowberry-farm/ui'

const POCKETS: readonly PocketConfig[] = [
  { id: 'morango', key: '1', name: 'Semente de morango', iconBase: 'semente-morango' },
  { id: 'alface', key: '2', name: 'Semente de alface', iconBase: 'semente-alface', empty: true },
  { id: 'bloqueado', key: '3', name: 'Bloqueado', disabled: true, levelBadge: 'Nv 4' },
  { id: 'regador', key: '4', name: 'Regador', iconBase: 'regador', water: 75 },
  { id: 'tesoura', key: '5', name: 'Tesoura', iconBase: 'tesoura' },
  { id: 'foice', key: '6', name: 'Foice', iconBase: 'foice' },
  { id: 'enxada', key: '7', name: 'Enxada', iconBase: 'enxada' },
]

// Decisão 1A: textos de dentro do jogo permanecem em português mesmo em EN.
const GAME_COPY = {
  buy: 'Comprar',
  move: 'Mover',
  storeSeed: 'Guardar semente',
} as const

const copy = {
  en: {
    stateColumn: 'State',
    mainColumn: 'Main action',
    secondaryColumn: 'Secondary',
    states: {
      default: 'Default',
      hover: 'Hover',
      focus: 'Focus',
      pressed: 'Pressed',
      disabled: 'Disabled',
    },
    buttonsCaption: 'Button states. The first row is live: hover, press or use Tab.',
    settings: 'Settings',
    music: 'Music',
    effects: 'Effects',
    fullscreen: 'Fullscreen',
    reduceMotion: 'Reduce motion',
    on: 'On',
    off: 'Off',
    settingsCaption: 'Game settings. "Reduce motion" applies to this panel.',
    caseLegend: 'Tool case',
    caseCaption: 'Tool case built with the game sprites. Pick a pocket by click, arrows or keys 1 to 7.',
    pocketAria: (pocket: PocketConfig, strawberryQty: number) => {
      if (pocket.id === 'morango') return `Pocket 1, ${pocket.name}, ${strawberryQty}`
      if (pocket.id === 'alface') return `Pocket 2, ${pocket.name}, 0`
      if (pocket.id === 'bloqueado') return 'Pocket 3, locked until level 4'
      if (pocket.id === 'regador') return `Pocket 4, ${pocket.name}, water at ${pocket.water}%`
      return `Pocket ${pocket.key}, ${pocket.name}`
    },
  },
  pt: {
    stateColumn: 'Estado',
    mainColumn: 'Ação principal',
    secondaryColumn: 'Secundário',
    states: {
      default: 'Padrão',
      hover: 'Hover',
      focus: 'Foco',
      pressed: 'Pressionado',
      disabled: 'Desabilitado',
    },
    buttonsCaption: 'Estados do botão. A primeira linha é real: passe o mouse, pressione ou use Tab.',
    settings: 'Configurações',
    music: 'Música',
    effects: 'Efeitos',
    fullscreen: 'Tela cheia',
    reduceMotion: 'Reduzir movimento',
    on: 'Ligado',
    off: 'Desligado',
    settingsCaption: 'Configurações do jogo. "Reduzir movimento" vale para este painel.',
    caseLegend: 'Estojo de ferramentas',
    caseCaption: 'Estojo com os sprites do jogo. Escolha um bolso com clique, setas ou teclas 1 a 7.',
    pocketAria: (pocket: PocketConfig, strawberryQty: number) => {
      if (pocket.id === 'morango') return `Bolso 1, ${pocket.name}, ${strawberryQty}`
      if (pocket.id === 'alface') return `Bolso 2, ${pocket.name}, 0`
      if (pocket.id === 'bloqueado') return 'Bolso 3, bloqueado até o nível 4'
      if (pocket.id === 'regador') return `Bolso 4, ${pocket.name}, água em ${pocket.water}%`
      return `Bolso ${pocket.key}, ${pocket.name}`
    },
  },
} as const

export function SlowberryStates() {
  const { locale } = useLocale()
  const t = copy[locale]
  const prefersReduced = useSystemReducedMotion()

  const [music, setMusic] = useState(70)
  const [effects, setEffects] = useState(80)
  const [fullscreen, setFullscreen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [selectedPocket, setSelectedPocket] = useState<PocketId>('regador')
  const [strawberryQty, setStrawberryQty] = useState(5)
  const [seedPulse, setSeedPulse] = useState<SeedPulse>(undefined)
  const [reducedFlash, setReducedFlash] = useState(false)
  const [seedAnnouncement, setSeedAnnouncement] = useState<{
    locale: typeof locale
    text: string
  } | null>(null)

  const inputRefs = useRef<Partial<Record<PocketId, HTMLInputElement | null>>>({})
  const flashTimerRef = useRef<number | null>(null)
  const pulseTimerRef = useRef<number | null>(null)

  const reducedMotionOn = prefersReduced || reducedMotion

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current)
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
    }
  }, [])

  const toggleReducedMotion = () => {
    if (prefersReduced) return
    setReducedMotion(current => !current)
  }

  const handleCaseKeyDown = (event: KeyboardEvent<HTMLFieldSetElement>) => {
    if (event.key < '1' || event.key > '7') return
    const pocket = POCKETS[Number(event.key) - 1]
    if (!pocket || pocket.disabled) return
    event.preventDefault()
    setSelectedPocket(pocket.id)
    inputRefs.current[pocket.id]?.focus()
  }

  const handleStoreSeed = () => {
    const nextQty = strawberryQty >= 9 ? 5 : strawberryQty + 1
    setStrawberryQty(nextQty)
    setSeedAnnouncement({ locale, text: t.pocketAria(POCKETS[0], nextQty) })

    if (reducedMotionOn) {
      setSeedPulse(undefined)
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current)
      setReducedFlash(true)
      flashTimerRef.current = window.setTimeout(() => {
        setReducedFlash(false)
        flashTimerRef.current = null
      }, 300)
      return
    }

    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current)
    setSeedPulse(current => (current === 'a' ? 'b' : 'a'))
    pulseTimerRef.current = window.setTimeout(() => {
      setSeedPulse(undefined)
      pulseTimerRef.current = null
    }, 180)
  }

  const rows: { key: string; label: string; state?: SampleState }[] = [
    { key: 'default', label: t.states.default },
    { key: 'hover', label: t.states.hover, state: 'hover' },
    { key: 'focus', label: t.states.focus, state: 'focus' },
    { key: 'pressed', label: t.states.pressed, state: 'active' },
    { key: 'disabled', label: t.states.disabled, state: 'disabled' },
  ]

  return (
    <div
      className="slowberry-ui slowberry-states"
      data-reduced-motion={reducedMotionOn ? 'true' : undefined}
    >
      <figure className="slowberry-states__panel slowberry-states__panel--creme">
        <table className="slowberry-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader" className="slowberry-states__heading">
                {t.stateColumn}
              </th>
              <th scope="col" role="columnheader" className="slowberry-states__heading">
                {t.mainColumn}
              </th>
              <th scope="col" role="columnheader" className="slowberry-states__heading">
                {t.secondaryColumn}
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map(row => {
              const state = row.state
              return (
                <tr key={row.key} role="row">
                  <th scope="row" role="rowheader" className="slowberry-states__heading">
                    {row.label}
                  </th>
                  <td role="cell">
                    {state ? (
                      <span className="slowberry-btn slowberry-btn--lona" data-state={state}>
                        <span className="slowberry-btn__label">{GAME_COPY.buy}</span>
                      </span>
                    ) : (
                      <button type="button" className="slowberry-btn slowberry-btn--lona">
                        <span className="slowberry-btn__label">{GAME_COPY.buy}</span>
                      </button>
                    )}
                  </td>
                  <td role="cell">
                    {state ? (
                      <span className="slowberry-btn slowberry-btn--papel" data-state={state}>
                        <span className="slowberry-btn__label">{GAME_COPY.move}</span>
                      </span>
                    ) : (
                      <button type="button" className="slowberry-btn slowberry-btn--papel">
                        <span className="slowberry-btn__label">{GAME_COPY.move}</span>
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <figcaption className="slowberry-states__caption">{t.buttonsCaption}</figcaption>
      </figure>

      <figure className="slowberry-states__panel slowberry-states__panel--creme">
        <div className="slowberry-settings">
          <div className="slowberry-settings__title slowberry-states__heading">{t.settings}</div>
          <div className="slowberry-settings__list">
            <div className="slowberry-settings__row">
              <div className="slowberry-settings__row-head">
                <label htmlFor="slowberry-music" className="slowberry-settings__label">
                  {t.music}
                </label>
                <span className="slowberry-settings__value">{music}%</span>
              </div>
              <span className="slowberry-slider-wrap">
                <input
                  id="slowberry-music"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={music}
                  onChange={event => setMusic(Number(event.target.value))}
                  aria-valuetext={`${music}%`}
                  className="slowberry-slider"
                />
              </span>
            </div>

            <div className="slowberry-settings__row">
              <div className="slowberry-settings__row-head">
                <label htmlFor="slowberry-effects" className="slowberry-settings__label">
                  {t.effects}
                </label>
                <span className="slowberry-settings__value">{effects}%</span>
              </div>
              <span className="slowberry-slider-wrap">
                <input
                  id="slowberry-effects"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={effects}
                  onChange={event => setEffects(Number(event.target.value))}
                  aria-valuetext={`${effects}%`}
                  className="slowberry-slider"
                />
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={fullscreen}
              onClick={() => setFullscreen(current => !current)}
              className="slowberry-switch"
            >
              <span className="slowberry-switch__label">{t.fullscreen}</span>
              <span className="slowberry-switch__control">
                <span className="slowberry-switch__state" aria-hidden="true">
                  {fullscreen ? t.on : t.off}
                </span>
                <span className="slowberry-switch__track" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={reducedMotionOn}
              aria-disabled={prefersReduced || undefined}
              onClick={toggleReducedMotion}
              className="slowberry-switch"
            >
              <span className="slowberry-switch__label">{t.reduceMotion}</span>
              <span className="slowberry-switch__control">
                <span className="slowberry-switch__state" aria-hidden="true">
                  {reducedMotionOn ? t.on : t.off}
                </span>
                <span className="slowberry-switch__track" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
        <figcaption className="slowberry-states__caption">{t.settingsCaption}</figcaption>
      </figure>

      <figure className="slowberry-states__panel slowberry-states__panel--lona">
        <fieldset className="slowberry-case__fieldset" onKeyDown={handleCaseKeyDown}>
          <legend className="sr-only">{t.caseLegend}</legend>

          <div className="slowberry-case__stage">
            <div className="slowberry-case__bar">
              <img
                src={`${UI_PATH}/lona.png`}
                alt=""
                aria-hidden="true"
                className="slowberry-case__lona"
              />

              <div className="slowberry-case__pockets">
                {POCKETS.map((pocket, index) => {
                  const isActive = selectedPocket === pocket.id
                  const isDisabled = !!pocket.disabled
                  const isWateringActive = pocket.id === 'regador' && isActive
                  const inputId = `slowberry-pocket-${pocket.id}`
                  const quantity =
                    pocket.id === 'morango'
                      ? strawberryQty
                      : pocket.id === 'alface'
                        ? 0
                        : undefined
                  const iconDesktop = isWateringActive
                    ? `${UI_PATH}/regador-ativo-d.png`
                    : `${UI_PATH}/${pocket.iconBase}-d.png`
                  const iconMobile = isWateringActive
                    ? `${UI_PATH}/regador-ativo-m.png`
                    : `${UI_PATH}/${pocket.iconBase}-m.png`
                  const showSeedPulse = pocket.id === 'morango' && seedPulse
                  const showFocusFlash = pocket.id === 'morango' && reducedFlash

                  return (
                    <div key={pocket.id} className="slowberry-case__pocket">
                      <input
                        ref={el => {
                          inputRefs.current[pocket.id] = el
                        }}
                        id={inputId}
                        type="radio"
                        name="slowberry-pocket"
                        value={pocket.id}
                        checked={isActive}
                        disabled={isDisabled}
                        onChange={() => setSelectedPocket(pocket.id)}
                        aria-label={t.pocketAria(pocket, strawberryQty)}
                        className="sr-only slowberry-case__input"
                      />

                      <label
                        htmlFor={inputId}
                        className={`slowberry-case__label${isDisabled ? ' slowberry-case__label--disabled' : ''}`}
                      >
                        <span aria-hidden="true">
                          {isActive && (
                            <picture className="slowberry-case__picture">
                              <source media="(min-width: 768px)" srcSet={`${UI_PATH}/fita-d.png`} />
                              <img
                                src={`${UI_PATH}/fita-m.png`}
                                alt=""
                                className="slowberry-case__fita"
                              />
                            </picture>
                          )}

                          <img
                            src={`${UI_PATH}/${isActive ? 'fundo-ativo.png' : 'fundo-normal.png'}`}
                            alt=""
                            className="slowberry-case__fundo"
                          />

                          <span
                            className={[
                              'slowberry-case__icon-slot',
                              isActive && 'slowberry-case__icon-slot--active',
                              isWateringActive && 'slowberry-case__icon-slot--watering-active',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            data-seed-pulse={showSeedPulse ? seedPulse : undefined}
                          >
                            {isDisabled ? (
                              <>
                                <picture className="slowberry-case__picture">
                                  <source media="(min-width: 768px)" srcSet={`${UI_PATH}/bloqueio-d.png`} />
                                  <img
                                    src={`${UI_PATH}/bloqueio-m.png`}
                                    alt=""
                                    className="slowberry-case__icon"
                                  />
                                </picture>
                                <picture className="slowberry-case__picture">
                                  <source media="(min-width: 768px)" srcSet={`${UI_PATH}/cadeado-d.png`} />
                                  <img
                                    src={`${UI_PATH}/cadeado-m.png`}
                                    alt=""
                                    className="slowberry-case__lock"
                                  />
                                </picture>
                              </>
                            ) : (
                              <picture className="slowberry-case__picture">
                                <source media="(min-width: 768px)" srcSet={iconDesktop} />
                                <img
                                  src={iconMobile}
                                  alt=""
                                  className={`slowberry-case__icon${pocket.empty ? ' slowberry-case__icon--empty' : ''}`}
                                />
                              </picture>
                            )}
                          </span>

                          <img
                            src={`${UI_PATH}/${isActive ? 'frente-ativo.png' : 'frente-normal.png'}`}
                            alt=""
                            className={`slowberry-case__frente${isActive ? ' slowberry-case__frente--active' : ''}`}
                          />

                          {index > 0 && (
                            <img
                              src={`${UI_PATH}/juncao.png`}
                              alt=""
                              className="slowberry-case__juncao"
                            />
                          )}

                          {isActive && (
                            <img
                              src={`${UI_PATH}/aro-ativo.png`}
                              alt=""
                              className="slowberry-case__aro"
                            />
                          )}

                          <span
                            className={`slowberry-case__keycap${isActive ? ' slowberry-case__keycap--active' : ''}`}
                          >
                            <img
                              src={`${UI_PATH}/tecla.png`}
                              alt=""
                              className="slowberry-case__keycap-bg"
                            />
                            <span className="slowberry-case__keycap-text">{pocket.key}</span>
                          </span>

                          {quantity !== undefined && (
                            <span className="slowberry-case__qty">
                              <img
                                src={`${UI_PATH}/quantidade.png`}
                                alt=""
                                className="slowberry-case__qty-bg"
                              />
                              <span className="slowberry-case__qty-text">×{quantity}</span>
                            </span>
                          )}

                          {pocket.water !== undefined && (
                            <span className="slowberry-case__water">
                              <img
                                src={`${UI_PATH}/agua-trilho.png`}
                                alt=""
                                className="slowberry-case__water-track"
                              />
                              <span className="slowberry-case__water-fill-wrap">
                                <img
                                  src={`${UI_PATH}/agua-carga.png`}
                                  alt=""
                                  className="slowberry-case__water-fill"
                                />
                              </span>
                            </span>
                          )}

                          {pocket.levelBadge && (
                            <span className="slowberry-case__level">{pocket.levelBadge}</span>
                          )}

                          <span
                            className={`slowberry-case__focus${showFocusFlash ? ' slowberry-case__focus--flash' : ''}`}
                          />
                        </span>
                      </label>
                    </div>
                  )
                })}
              </div>

              <img
                src={`${UI_PATH}/ponta-esq.png`}
                alt=""
                aria-hidden="true"
                className="slowberry-case__ponta slowberry-case__ponta--esq"
              />
              <img
                src={`${UI_PATH}/ponta-dir.png`}
                alt=""
                aria-hidden="true"
                className="slowberry-case__ponta slowberry-case__ponta--dir"
              />
            </div>

            <button
              type="button"
              onClick={handleStoreSeed}
              className="slowberry-btn slowberry-btn--papel"
            >
              <span className="slowberry-btn__label">{GAME_COPY.storeSeed}</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {seedAnnouncement?.locale === locale ? seedAnnouncement.text : ''}
            </span>
          </div>
        </fieldset>

        <figcaption className="slowberry-states__caption">{t.caseCaption}</figcaption>
      </figure>
    </div>
  )
}

export default SlowberryStates
