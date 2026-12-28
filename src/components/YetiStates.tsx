import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLocale } from '../i18n'
import './yeti-states.css'

type SampleState = 'hover' | 'focus' | 'active' | 'disabled'
type ToggleKey = 'sound' | 'music' | 'vibration' | 'outlines'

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
    primary: 'Drop in!',
    secondary: 'Go again',
    buttonsCaption: 'Button states. The first row is live: hover, press or use Tab.',
    settings: 'Settings',
    switches: {
      sound: 'Sound',
      music: 'Music',
      vibration: 'Vibration',
      reducedMotion: 'Reduced motion',
      outlines: 'Obstacle outlines',
    },
    on: 'On',
    off: 'Off',
    switchesCaption: 'Settings switches. Click or press Space.',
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
    primary: 'Desce!',
    secondary: 'De novo',
    buttonsCaption: 'Estados do botão. A primeira linha é real: passe o mouse, pressione ou use Tab.',
    settings: 'Ajustes',
    switches: {
      sound: 'Som',
      music: 'Música',
      vibration: 'Vibração',
      reducedMotion: 'Movimento reduzido',
      outlines: 'Contorno nos obstáculos',
    },
    on: 'Ligado',
    off: 'Desligado',
    switchesCaption: 'Controles de ajustes. Clique ou aperte Espaço.',
  },
} as const

const LABEL_CLASS = 'font-sans text-[13px] font-medium text-[#160F2B]'

export function YetiStates() {
  const { locale } = useLocale()
  const t = copy[locale]
  const prefersReduced = !!useReducedMotion()
  const [reducedMotion, setReducedMotion] = useState(() => prefersReduced)
  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    sound: true,
    music: true,
    vibration: true,
    outlines: false,
  })

  const reducedMotionOn = prefersReduced || reducedMotion

  const toggle = (key: ToggleKey) => setToggles(current => ({ ...current, [key]: !current[key] }))
  const toggleReducedMotion = () => {
    if (prefersReduced) return
    setReducedMotion(current => !current)
  }

  const rows: { key: string; label: string; state?: SampleState }[] = [
    { key: 'default', label: t.states.default },
    { key: 'hover', label: t.states.hover, state: 'hover' },
    { key: 'focus', label: t.states.focus, state: 'focus' },
    { key: 'pressed', label: t.states.pressed, state: 'active' },
    { key: 'disabled', label: t.states.disabled, state: 'disabled' },
  ]

  const switches: { key: keyof typeof t.switches; checked: boolean; onToggle: () => void }[] = [
    { key: 'sound', checked: toggles.sound, onToggle: () => toggle('sound') },
    { key: 'music', checked: toggles.music, onToggle: () => toggle('music') },
    { key: 'vibration', checked: toggles.vibration, onToggle: () => toggle('vibration') },
    { key: 'reducedMotion', checked: reducedMotionOn, onToggle: toggleReducedMotion },
    { key: 'outlines', checked: toggles.outlines, onToggle: () => toggle('outlines') },
  ]

  return (
    <div
      className="yeti-ui grid gap-5 lg:grid-cols-[3fr_2fr] lg:gap-2.5"
      data-reduced-motion={reducedMotionOn ? 'true' : undefined}
    >
      <figure className="yeti-panel rounded-[10px] bg-[#BFE0EE]">
        <table className="yeti-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader" className={LABEL_CLASS}>{t.stateColumn}</th>
              <th scope="col" role="columnheader" className={LABEL_CLASS}>{t.mainColumn}</th>
              <th scope="col" role="columnheader" className={LABEL_CLASS}>{t.secondaryColumn}</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map(row => {
              const state = row.state
              return (
                <tr key={row.key} role="row">
                  <th scope="row" role="rowheader" className={LABEL_CLASS}>{row.label}</th>
                  <td role="cell">
                    {state ? (
                      <span className="yeti-btn yeti-btn--primary" data-state={state}>{t.primary}</span>
                    ) : (
                      <button type="button" className="yeti-btn yeti-btn--primary">{t.primary}</button>
                    )}
                  </td>
                  <td role="cell">
                    {state ? (
                      <span className="yeti-btn yeti-btn--secondary" data-state={state}>{t.secondary}</span>
                    ) : (
                      <button type="button" className="yeti-btn yeti-btn--secondary">{t.secondary}</button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <figcaption className="mt-2 text-body text-ink-2">{t.buttonsCaption}</figcaption>
      </figure>

      <figure className="yeti-panel rounded-[10px] bg-[#F6F1E4]">
        <div className="yeti-settings">
          <div className={`yeti-settings__title ${LABEL_CLASS}`}>{t.settings}</div>
          <div className="yeti-switch-list">
            {switches.map(item => (
              <button
                key={item.key}
                type="button"
                role="switch"
                aria-checked={item.checked}
                onClick={item.onToggle}
                className="yeti-switch"
              >
                <span className="yeti-switch__label">{t.switches[item.key]}</span>
                <span className="yeti-switch__control">
                  <span className="yeti-switch__state" aria-hidden="true">{item.checked ? t.on : t.off}</span>
                  <span className="yeti-switch__track" aria-hidden="true">
                    <span className="yeti-switch__thumb" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <figcaption className="mt-2 text-body text-ink-2">{t.switchesCaption}</figcaption>
      </figure>
    </div>
  )
}

export default YetiStates
