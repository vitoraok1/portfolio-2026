import type { ComponentPropsWithoutRef } from 'react'

type Props = Omit<ComponentPropsWithoutRef<'a'> & ComponentPropsWithoutRef<'button'>, 'children'> & {
  as?: 'a' | 'button' | 'span'
  children: string
  /** Rola letra a letra (12ms por letra). Desliga acima de 20 letras. */
  stagger?: boolean
}

const MOVE_MAIN = 'transition-transform duration-450 ease-roll group-hover:-translate-y-full group-focus-visible:-translate-y-full'
const MOVE_DUP = 'translate-y-full transition-transform duration-450 ease-roll group-hover:translate-y-0 group-focus-visible:translate-y-0'

function Layer({ text, letters, move, className, hidden }: { text: string; letters: boolean; move: string; className: string; hidden?: boolean }) {
  if (!letters) return <span aria-hidden={hidden} className={`${className} ${move}`}>{text}</span>
  return (
    <span aria-hidden={hidden} className={className}>
      {[...text].map((ch, i) => (
        <span key={i} className={`inline-block whitespace-pre ${move}`} style={{ transitionDelay: `${i * 12}ms` }}>{ch}</span>
      ))}
    </span>
  )
}

/** Rolling text em CSS puro (SPEC-MOTION §3). Reage a :hover e :focus-visible; repassa data-cursor*. */
export default function RollingLink({ as: Tag = 'a', children, stagger = false, className = '', ...rest }: Props) {
  const letters = stagger && children.length <= 20
  return (
    <Tag {...rest} className={`roll group inline-flex ${className}`}>
      <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
        <Layer text={children} letters={letters} move={MOVE_MAIN} className="roll-main block" />
        <Layer text={children} letters={letters} move={MOVE_DUP} className="roll-dup absolute inset-x-0 top-0 block" hidden />
      </span>
    </Tag>
  )
}
