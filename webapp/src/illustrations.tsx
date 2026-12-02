// Bo'sh holatlar uchun illyustratsiyalar — splash bilan bir uslubda (yassi,
// yumaloq, yashil). Fon va qog'oz ranglari CSS o'zgaruvchilaridan: qorong'i
// mavzuda ham mos ko'rinadi. Tashqi fayl yo'q.

const LEAF = '#5BA25E'
const LEAF_DARK = '#2E8B47'
const STEM = '#2E6B3A'
const WATER = '#5AA9E6'
const POT = '#C98B5A'
const SUN = '#FBBF24'

function Frame(props: { children: React.ReactNode; label: string; size?: number }) {
  return (
    <svg className="ill" width={props.size ?? 180} height={(props.size ?? 180) * 0.78} viewBox="0 0 200 156" role="img" aria-label={props.label}>
      <ellipse cx="100" cy="86" rx="86" ry="64" fill="var(--primary-soft)" />
      {props.children}
    </svg>
  )
}

const Sprout = (p: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1})`}>
    <path d="M0 0 V-26" stroke={STEM} strokeWidth="4" strokeLinecap="round" />
    <path d="M0 -14 C -16 -14, -26 -24, -28 -38 C -12 -38, -1 -28, 0 -14 Z" fill={LEAF} />
    <path d="M0 -22 C 14 -23, 25 -33, 27 -48 C 11 -48, 1 -37, 0 -22 Z" fill={LEAF_DARK} />
  </g>
)

/** Jurnal bo'sh: ochiq daftar va tuvakdagi nihol. */
export function EmptyJournalArt(props: { label: string }) {
  return (
    <Frame label={props.label}>
      <g transform="translate(40 48)">
        <path d="M0 6 Q 34 -4 60 8 V 82 Q 34 70 0 80 Z" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        <path d="M120 6 Q 86 -4 60 8 V 82 Q 86 70 120 80 Z" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        {[24, 36, 48, 60].map((y) => (
          <g key={y} stroke="var(--line)" strokeWidth="2.5" strokeLinecap="round">
            <path d={`M12 ${y} H 48`} />
            <path d={`M72 ${y} H ${y === 60 ? 92 : 108}`} />
          </g>
        ))}
      </g>
      <path d="M150 128 h 30 l -4 -20 h -22 z" fill={POT} />
      <Sprout x={165} y={108} s={0.8} />
      <path d="M44 38 c0 0 -6 7 -6 11 a6 6 0 0 0 12 0 c0 -4 -6 -11 -6 -11 z" fill={WATER} />
    </Frame>
  )
}

/** Retseptlar yo'q: kolbada eritma va undan o'sib chiqqan nihol. */
export function EmptyRecipesArt(props: { label: string }) {
  return (
    <Frame label={props.label} size={150}>
      <g transform="translate(70 46)">
        <path d="M18 0 h24 v26 l24 52 a10 10 0 0 1 -9 14 H 3 a10 10 0 0 1 -9 -14 l24 -52 z" fill="var(--card)" stroke="var(--line)" strokeWidth="2.5" />
        <path d="M-2 66 h64 l8 16 a8 8 0 0 1 -7 11 H -1 a8 8 0 0 1 -7 -11 z" fill={WATER} opacity="0.75" />
        <circle cx="16" cy="80" r="3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="34" cy="74" r="2" fill="#FFFFFF" opacity="0.8" />
      </g>
      <Sprout x={100} y={46} s={0.9} />
      <circle cx="158" cy="44" r="9" fill={SUN} />
    </Frame>
  )
}

/** Hammasi me'yorida: yashil belgi, barglar va uchqunlar. */
export function AllGoodArt(props: { label: string }) {
  return (
    <Frame label={props.label} size={170}>
      <path d="M58 118 C 40 112, 34 94, 40 80 C 54 86, 62 100, 58 118 Z" fill={LEAF} />
      <path d="M142 118 C 160 112, 166 94, 160 80 C 146 86, 138 100, 142 118 Z" fill={LEAF_DARK} />
      <circle cx="100" cy="82" r="38" fill="var(--primary)" />
      <path d="M82 83 l12 12 l24 -26" fill="none" stroke="var(--primary-ink)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <g fill={SUN}>
        <path d="M150 34 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" />
        <path d="M48 40 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" />
      </g>
    </Frame>
  )
}
