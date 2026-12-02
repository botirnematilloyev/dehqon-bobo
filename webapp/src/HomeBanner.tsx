import { useMemo } from 'react'
import type { Lang } from './i18n'
import { skyPalette } from './Splash'
import { skyAt, type DayPhase } from './sun'
import { LangSwitch } from './ui'

const greetings: Record<Lang, Record<DayPhase, string>> = {
  uz: { morning: 'Xayrli tong', day: 'Xayrli kun', evening: 'Xayrli kech', night: 'Xayrli tun' },
  ru: { morning: 'Доброе утро', day: 'Добрый день', evening: 'Добрый вечер', night: 'Доброй ночи' },
}
const uzMonths = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
const uzDays = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba']

/** O'zbekiston vaqti (UTC+5) — telefon soat mintaqasidan qat'i nazar. */
function uzParts(d: Date) {
  const t = new Date(d.getTime() + 5 * 3600_000)
  return { day: t.getUTCDate(), month: t.getUTCMonth(), weekday: t.getUTCDay(), hh: t.getUTCHours(), mm: t.getUTCMinutes() }
}
const hhmm = (d: Date) => {
  const p = uzParts(d)
  return `${String(p.hh).padStart(2, '0')}:${String(p.mm).padStart(2, '0')}`
}

export function dateLine(now: Date, lang: Lang): string {
  const p = uzParts(now)
  if (lang === 'ru') {
    return new Date(Date.UTC(2000, p.month, p.day)).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' })
      + ', ' + ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][p.weekday]
  }
  return `${p.day}-${uzMonths[p.month]}, ${uzDays[p.weekday]}`
}

/** Bosh sahifa tepasi: kun qismiga mos osmon, salom, sana, quyosh vaqti. */
export function HomeBanner(props: { lang: Lang; name?: string; onLang?: (l: Lang) => void; langLabel?: string }) {
  const now = useMemo(() => new Date(), [])
  const sky = useMemo(() => skyAt(now), [now])
  const c = skyPalette(sky.phase)
  const night = sky.phase === 'night'
  const p = sky.sunProgress
  // Kunduzi quyosh yo'li bo'ylab; tunda — oy o'ng tomonda (tepada til tugmasi).
  const sun = p != null ? { x: 40 + p * 300, y: 120 - Math.sin(Math.PI * p) * 70 } : { x: 330, y: 100 }
  const greet = greetings[props.lang][sky.phase]

  return (
    <section className={`banner banner-${sky.phase}`} aria-label={greet}>
      <svg className="banner-art" viewBox="0 0 380 170" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="banner-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c.sky[0]} />
            <stop offset="0.6" stopColor={c.sky[1]} />
            <stop offset="1" stopColor={c.sky[2]} />
          </linearGradient>
        </defs>
        <rect width="380" height="170" fill="url(#banner-sky)" />
        {night && [[30, 30], [80, 18], [140, 40], [200, 22], [250, 34], [350, 26], [110, 64], [330, 80]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1} fill="#FFFFFF" opacity="0.8" />
        ))}
        <circle cx={sun.x} cy={sun.y} r="26" fill={c.glow} opacity={night ? 0.2 : 0.4} />
        <circle cx={sun.x} cy={sun.y} r={night ? 13 : 16} fill={c.sun} />
        {night && <circle cx={sun.x + 6} cy={sun.y - 4} r="12" fill={c.sky[0]} />}
        <path d="M0 132 C 80 116, 170 124, 240 118 S 340 112, 380 120 V170 H0 Z" fill={c.hills[0]} />
        <path d="M232 138 V112 Q 278 84 324 112 V138 Z" fill={night ? '#2A3E52' : '#FFFFFF'} opacity={night ? 0.95 : 0.85} />
        {night && <rect x="270" y="118" width="12" height="20" rx="2" fill="#FFD27A" />}
        <path d="M0 146 C 120 134, 260 138, 380 144 V170 H0 Z" fill={c.hills[2]} />
        <path d="M0 158 C 120 150, 260 152, 380 156 V170 H0 Z" fill={c.hills[4]} />
      </svg>
      {props.onLang && <LangSwitch lang={props.lang} onChange={props.onLang} label={props.langLabel ?? 'Til'} className="on-banner" />}
      <div className="banner-text">
        <span className="banner-date" style={{ color: c.sub }}>{dateLine(now, props.lang)}</span>
        <h1 style={{ color: c.title }}>{greet}{props.name ? `, ${props.name}` : ''}</h1>
        <span className="banner-sun" style={{ color: c.sub }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          {hhmm(sky.times.sunrise)} — {hhmm(sky.times.sunset)}
        </span>
      </div>
    </section>
  )
}
