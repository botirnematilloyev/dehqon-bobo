import type { Lang } from './i18n'
import { useEffect, type ReactNode } from 'react'
import { Icon } from './icons'
import { tg } from './telegram'

// Telegram mijozida (platform != unknown) tizim "Orqaga" tugmasi; brauzerda
// sahifadagi tugma.
const nativeBack = !!tg && tg.platform !== 'unknown'

export function Screen(props: { title?: string; onBack?: () => void; children: ReactNode; bottom?: ReactNode }) {
  const { onBack } = props
  useEffect(() => {
    const app = tg
    if (!nativeBack || !app) return
    if (!onBack) {
      app.BackButton.hide()
      return
    }
    app.BackButton.show()
    app.BackButton.onClick(onBack)
    return () => app.BackButton.offClick(onBack)
  }, [onBack])

  return (
    <main className="screen">
      {(props.title || (onBack && !nativeBack)) && (
        <div className="header">
          {onBack && !nativeBack && (
            <button className="icon-btn" onClick={onBack} aria-label="back">
              <Icon name="back" size={20} strokeWidth={2.2} />
            </button>
          )}
          {props.title && <h2>{props.title}</h2>}
        </div>
      )}
      {props.children}
      {props.bottom && (
        <div className="bottom"><div className="bottom-inner">{props.bottom}</div></div>
      )}
    </main>
  )
}

export function Choice<T extends string | number>(props: {
  options: { value: T; label: string; icon?: string }[]
  value: T | null
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="stack" role="group" aria-label={props.label}>
      <h3>{props.label}</h3>
      <div className="choice-grid">
        {props.options.map((o) => (
          <button key={String(o.value)} className={o.icon ? 'choice with-icon' : 'choice'} aria-label={o.label} aria-pressed={props.value === o.value} onClick={() => props.onChange(o.value)}>
            {o.icon && <span className="bubble"><Icon name={o.icon} size={26} strokeWidth={1.8} /></span>}
            <span>{o.label}</span>
            {props.value === o.value && <span className="tick"><Icon name="check" size={16} strokeWidth={3} /></span>}
          </button>
        ))}
      </div>
    </div>
  )
}

export function fmt(n: number, digits = 1): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(digits).replace(/\.?0+$/, '')
}

export function dateOf(unix: number, lang: string): string {
  return new Date(unix * 1000).toLocaleDateString(lang === 'uz' ? 'uz-Latn' : lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}

/** Raqam maydoni −/+ tugmalari bilan (tayyor qiymat, qo'lda ham yoziladi). */
export function Stepper(props: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  step: number
  min: number
  max: number
  decimals?: number
  hint?: string
  error?: string | null
  decreaseLabel: string
  increaseLabel: string
}) {
  const d = props.decimals ?? 0
  const bump = (dir: 1 | -1) => {
    const cur = Number(props.value.replace(',', '.'))
    const base = Number.isFinite(cur) ? cur : props.min
    const next = Math.min(props.max, Math.max(props.min, Math.round((base + dir * props.step) / props.step) * props.step))
    props.onChange(next.toFixed(d))
  }
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <div className="stepper">
        <button type="button" className="icon-btn" aria-label={props.decreaseLabel} onClick={() => bump(-1)}>−</button>
        <input id={props.id} className="input" inputMode="decimal" value={props.value}
          aria-invalid={!!props.error} onChange={(e) => props.onChange(e.target.value.replace(',', '.'))} />
        <button type="button" className="icon-btn" aria-label={props.increaseLabel} onClick={() => bump(1)}>+</button>
      </div>
      {props.error ? <span className="error">{props.error}</span> : props.hint && <span className="muted small">{props.hint}</span>}
    </div>
  )
}

/** Til tugmasi: joriy tilning dumaloq bayrog'i; bosilsa — ikkinchi tilga o'tadi. */
export function LangSwitch(props: { lang: Lang; onChange: (l: Lang) => void; label: string; className?: string }) {
  const next: Lang = props.lang === 'uz' ? 'ru' : 'uz'
  const nextName = next === 'ru' ? 'Русский' : 'O‘zbekcha'
  return (
    <button type="button" className={`lang-flag ${props.className ?? ''}`} lang={next}
      aria-label={`${props.label}: ${nextName}`} title={nextName} onClick={() => props.onChange(next)}>
      <Flag lang={props.lang} />
    </button>
  )
}

function Flag(props: { lang: Lang }) {
  const id = `flag-${props.lang}`
  return (
    <svg width="100%" height="100%" viewBox="0 0 36 36" aria-hidden="true">
      <defs><clipPath id={id}><circle cx="18" cy="18" r="18" /></clipPath></defs>
      {props.lang === 'uz' ? (
        <g clipPath={`url(#${id})`}>
          <rect width="36" height="12" fill="#0099B5" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <rect y="24" width="36" height="12" fill="#1EB53A" />
          <rect y="11.4" width="36" height="1.2" fill="#CE1126" />
          <rect y="23.4" width="36" height="1.2" fill="#CE1126" />
          <circle cx="10.5" cy="6.2" r="4" fill="#FFFFFF" />
          <circle cx="12" cy="6.2" r="3.4" fill="#0099B5" />
          {[[17, 3.2], [20, 3.2], [23, 3.2], [20, 6.2], [23, 6.2], [17, 9.2], [20, 9.2], [23, 9.2]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.75" fill="#FFFFFF" />
          ))}
        </g>
      ) : (
        <g clipPath={`url(#${id})`}>
          <rect width="36" height="12" fill="#FFFFFF" />
          <rect y="12" width="36" height="12" fill="#0039A6" />
          <rect y="24" width="36" height="12" fill="#D52B1E" />
        </g>
      )}
    </svg>
  )
}
