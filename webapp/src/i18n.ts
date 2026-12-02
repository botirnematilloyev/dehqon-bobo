import type { I18nName } from './types'

// Ilova matnlari. Server xabarlari (xatolar) API'dan Accept-Language bilan
// keladi; bu yerda faqat interfeys matnlari va kodlar → matn (ogohlantirish,
// maslahat).

// Ilova faqat o'zbek (standart) va rus tilida.
export type Lang = 'uz' | 'ru'

export function langFrom(code: string): Lang {
  const c = code.toLowerCase()
  return c.startsWith('ru') ? 'ru' : 'uz'
}

/** Server profilidagi til (uz, uz_cyr, ru) → ilova tili. */
export function langFromLocale(locale: string | null | undefined): Lang | null {
  if (!locale) return null
  return locale === 'ru' ? 'ru' : 'uz'
}

/** Ko'p tilli nom: tanlangan til → o'zbekcha → birinchisi. */
export function pickName(name: I18nName | undefined, lang: Lang): string {
  if (!name) return ''
  return name[lang] ?? name.uz ?? Object.values(name)[0] ?? ''
}

const uz = {
  loading: 'Yuklanmoqda…',
  language: 'Til',
  motto: 'Mehnatning tagi — rohat',
  openInTelegram: 'Ilovani Telegram orqali oching',
  openInTelegramHint: 'Botda /start yuboring va «Ilovani ochish» tugmasini bosing.',
  retry: 'Qayta urinish',
  back: 'Orqaga',
  save: 'Saqlash',

  onbTitle: 'Xo‘jaligingizni sozlaymiz',
  onbHint: 'Uch savol — retsept shunga qarab hisoblanadi.',
  region: 'Viloyat',
  district: 'Tuman yoki shahar',
  waterSource: 'Suv manbai',
  system: 'Yetishtirish tizimi',
  continue: 'Davom etish',
  ws_well: 'Quduq', ws_canal: 'Ariq / kanal', ws_tap: 'Vodoprovod', ws_filter: 'Filtr / osmos',
  sys_greenhouse_soil: 'Issiqxona, tuproq', sys_substrate: 'Substrat yoki tuvak', sys_hydroponics: 'Gidroponika', sys_open_field: 'Ochiq dala',

  hello: 'Assalomu alaykum',
  mixSolution: 'Eritma tayyorlash',
  mixSolutionHint: 'Ekin va bosqichni tanlang — grammlarni hisoblaymiz',
  journal: 'Jurnal',
  measure: 'O‘lchash',
  water: 'Suv',
  waterEstimate: 'taxminiy',
  lastRecipes: 'Oxirgi eritmalar',
  noRecipes: 'Hali eritma tayyorlanmagan.',
  emptyJournalTitle: 'Jurnal hali bo‘sh',
  emptyJournalText: 'Birinchi eritmani tayyorlang — u shu yerda saqlanadi: grammlar, EC va o‘lchovlar.',
  emptyRecipesTitle: 'Birinchi eritmangizni tayyorlaylik',
  emptyRecipesText: 'Ekin va bosqichni tanlang — har bir tuzdan necha gramm kerakligini hisoblaymiz.',
  measured: 'O‘lchandi',
  noRecipeToCompare: 'Retsept tanlanmagan — taqqoslash uchun avval eritma tayyorlab, jurnalga saqlang.',
  saved2: 'O‘lchov saqlandi',
  all: 'Hammasi',

  crop: 'Ekin',
  stage: 'Bosqich',
  st_seedling: 'Ko‘chat', st_vegetative: 'O‘sish', st_fruiting: 'Hosil',
  tankVolume: 'Bak hajmi, litr',
  strength: 'Eritma kuchi, %',
  strengthHint: '100% — tavsiya etilgan. Yosh yoki nimjon o‘simlikka kamroq, issiqda 80–90%.',
  decrease: 'Kamaytirish',
  increase: 'Ko‘paytirish',
  acids: 'Kislota (suvdagi bikarbonat uchun)',
  calculate: 'Hisoblash',
  tankA: 'A bak — kalsiy va nitratlar',
  tankB: 'B bak — sulfat, fosfat, mikro',
  oneTank: 'Bitta bakka: avval 1-guruhni to‘liq eriting, keyin 2-guruhni.',
  group1: 'Kalsiy va nitratlar',
  group2: 'Sulfat, fosfat, mikro',
  acidsTitle: 'Kislota',
  expectedEC: 'Kutilgan EC',
  phRange: 'pH oralig‘i',
  grams: 'g',
  ml: 'ml',
  saveToJournal: 'Jurnalga saqlash',
  saved: 'Jurnalga saqlandi',
  markMixed: 'Tayyorladim',
  mixedDone: 'Tayyorlangan',
  planned: 'Tayyorlanmagan',
  measureNow: 'EC va pH ni o‘lchash',
  agronomNotReviewed: 'Agronom hali tasdiqlamagan',
  agronomReviewed: 'Agronom ko‘rdi ✓',

  ecIn: 'EC, mS/sm — bakdagi eritma',
  phIn: 'pH — bakdagi eritma',
  ecDrain: 'EC, mS/sm — drenaj',
  expected: (v: string) => `kutilgan: ${v}`,
  prefillHint: 'Qiymatlar retseptdan oldindan qo‘yildi — o‘lchagan raqamingizni kiriting.',
  ecTooHigh: 'EC mS/sm’da bo‘ladi (odatda 0.5–4). µS/sm’da o‘lchagan bo‘lsangiz 1000 ga bo‘ling: 2400 → 2.4',
  phOutOfRange: 'pH 0 dan 14 gacha bo‘ladi (odatda 5.5–6.5)',
  drainOutOfRange: 'Drenaj 0–100% oralig‘ida bo‘ladi',
  drainPct: 'Drenaj, %',
  optional: 'ixtiyoriy',
  result: 'Natija',
  st_low: 'past', st_ok: 'me’yorida', st_high: 'yuqori',
  addWater: (l: number) => `Bakka ${l} litr suv qo‘shing.`,
  addSalts: (pct: number) => `Retsept tuzlaridan yana ${pct}% qo‘shing (kislotasiz):`,
  injector: (n: number) => `Injektor nisbatini 1:${n} ga o‘zgartiring.`,
  allGood: 'Hammasi me’yorida',
} satisfies Record<string, unknown>

export type Strings = typeof uz

const ru: Strings = {
  language: 'Язык',
  loading: 'Загрузка…',
  motto: 'Терпение и труд всё перетрут',
  openInTelegram: 'Откройте приложение через Telegram',
  openInTelegramHint: 'Отправьте боту /start и нажмите «Открыть приложение».',
  retry: 'Повторить',
  back: 'Назад',
  save: 'Сохранить',

  onbTitle: 'Настроим ваше хозяйство',
  onbHint: 'Три вопроса — по ним считается рецепт.',
  region: 'Область',
  district: 'Район или город',
  waterSource: 'Источник воды',
  system: 'Система выращивания',
  continue: 'Продолжить',
  ws_well: 'Скважина', ws_canal: 'Арык / канал', ws_tap: 'Водопровод', ws_filter: 'Фильтр / осмос',
  sys_greenhouse_soil: 'Теплица, грунт', sys_substrate: 'Субстрат или горшки', sys_hydroponics: 'Гидропоника', sys_open_field: 'Открытый грунт',

  hello: 'Здравствуйте',
  mixSolution: 'Приготовить раствор',
  mixSolutionHint: 'Выберите культуру и фазу — посчитаем граммы',
  journal: 'Журнал',
  measure: 'Измерить',
  water: 'Вода',
  waterEstimate: 'примерно',
  lastRecipes: 'Последние растворы',
  noRecipes: 'Растворов пока нет.',
  emptyJournalTitle: 'Журнал пока пуст',
  emptyJournalText: 'Приготовьте первый раствор — он сохранится здесь: граммы, EC и измерения.',
  emptyRecipesTitle: 'Приготовим первый раствор',
  emptyRecipesText: 'Выберите культуру и фазу — посчитаем, сколько граммов каждой соли нужно.',
  measured: 'Измерено',
  noRecipeToCompare: 'Рецепт не выбран — чтобы сравнить, сначала приготовьте раствор и сохраните в журнал.',
  saved2: 'Измерение сохранено',
  all: 'Все',

  crop: 'Культура',
  stage: 'Фаза',
  st_seedling: 'Рассада', st_vegetative: 'Рост', st_fruiting: 'Плодоношение',
  tankVolume: 'Объём бака, л',
  strength: 'Концентрация раствора, %',
  strengthHint: '100% — рекомендуемая. Молодым или ослабленным растениям меньше, в жару 80–90%.',
  decrease: 'Уменьшить',
  increase: 'Увеличить',
  acids: 'Кислота (для бикарбонатов воды)',
  calculate: 'Рассчитать',
  tankA: 'Бак A — кальций и нитраты',
  tankB: 'Бак B — сульфаты, фосфаты, микро',
  oneTank: 'В один бак: сначала полностью растворите группу 1, затем группу 2.',
  group1: 'Кальций и нитраты',
  group2: 'Сульфаты, фосфаты, микро',
  acidsTitle: 'Кислота',
  expectedEC: 'Ожидаемая EC',
  phRange: 'Диапазон pH',
  grams: 'г',
  ml: 'мл',
  saveToJournal: 'Сохранить в журнал',
  saved: 'Сохранено в журнал',
  markMixed: 'Приготовил',
  mixedDone: 'Приготовлен',
  planned: 'Не приготовлен',
  measureNow: 'Измерить EC и pH',
  agronomNotReviewed: 'Агроном ещё не проверил',
  agronomReviewed: 'Проверено агрономом ✓',

  ecIn: 'EC, мСм/см — раствор в баке',
  phIn: 'pH — раствор в баке',
  ecDrain: 'EC, мСм/см — дренаж',
  expected: (v: string) => `ожидается: ${v}`,
  prefillHint: 'Значения подставлены из рецепта — введите то, что намерили.',
  ecTooHigh: 'EC указывается в мСм/см (обычно 0.5–4). Если мерили в мкСм/см — разделите на 1000: 2400 → 2.4',
  phOutOfRange: 'pH бывает от 0 до 14 (обычно 5.5–6.5)',
  drainOutOfRange: 'Дренаж — от 0 до 100%',
  drainPct: 'Дренаж, %',
  optional: 'необязательно',
  result: 'Результат',
  st_low: 'низкий', st_ok: 'в норме', st_high: 'высокий',
  addWater: (l: number) => `Добавьте в бак ${l} л воды.`,
  addSalts: (pct: number) => `Добавьте ещё ${pct}% солей рецепта (без кислоты):`,
  injector: (n: number) => `Измените пропорцию инжектора на 1:${n}.`,
  allGood: 'Всё в норме',
}


export const strings: Record<Lang, Strings> = { uz, ru }

// Hisob ogohlantirishlari (server `warnings[].code`).
const warnings: Record<Lang, Record<string, string>> = {
  uz: {
    profile_not_reviewed: 'Bu retseptni agronom hali tasdiqlamagan.',
    water_is_estimate: 'Suv tahlili taxminiy — aniq natija uchun laboratoriya tahlilini kiriting.',
    water_salinity_above_crop_threshold: 'Suvingiz bu ekin uchun sho‘r — hosil kamayishi mumkin.',
    water_exceeds_target: 'Suvda bu element kerakligidan ko‘p.',
    poor_ion_balance: 'Suv tahlili to‘liq emas yoki xato — natija taxminiy.',
    no_acid_selected: 'Suvda bikarbonat ko‘p — kislota tanlang.',
    bicarbonate_left: 'Kislota yetmadi — pH ko‘tarilishi mumkin.',
    acid_over_target: 'Kislota ozuqa me’yoridan ko‘proq berdi.',
    infeasible_salts: 'Bu tuzlar bilan retseptni yig‘ib bo‘lmaydi — agronomga murojaat qiling.',
    micro_fertilizer_missing: 'Mikroelement uchun o‘g‘it yo‘q.',
    solubility_exceeded: 'Konsentrat juda quyuq — tuz erimay qolishi mumkin. Idishni kattaroq oling.',
  },
  ru: {
    profile_not_reviewed: 'Этот рецепт ещё не проверен агрономом.',
    water_is_estimate: 'Анализ воды примерный — для точности внесите лабораторный анализ.',
    water_salinity_above_crop_threshold: 'Вода слишком солёная для этой культуры — урожай может снизиться.',
    water_exceeds_target: 'В воде этого элемента больше, чем нужно.',
    poor_ion_balance: 'Анализ воды неполный или ошибочный — результат примерный.',
    no_acid_selected: 'В воде много бикарбонатов — выберите кислоту.',
    bicarbonate_left: 'Кислоты не хватило — pH может вырасти.',
    acid_over_target: 'Кислота дала больше питания, чем нужно.',
    infeasible_salts: 'Этими солями рецепт не собрать — обратитесь к агроному.',
    micro_fertilizer_missing: 'Нет удобрения для микроэлемента.',
    solubility_exceeded: 'Концентрат слишком густой — соль может не раствориться. Возьмите ёмкость больше.',
  },
}

const advice: Record<Lang, Record<string, string>> = {
  uz: {
    ph_high_add_acid: 'pH yuqori — biroz kislota qo‘shing.',
    ph_low_check_acid: 'pH past — keyingi safar kislotani kamaytiring.',
    drain_ec_high: 'Drenaj EC yuqori — tuz to‘planmoqda, sug‘orishni ko‘paytiring.',
    drain_pct_low: 'Drenaj kam — sug‘orishni biroz ko‘paytiring.',
    drain_pct_high: 'Drenaj ko‘p — sug‘orishni kamaytiring.',
  },
  ru: {
    ph_high_add_acid: 'pH высокий — добавьте немного кислоты.',
    ph_low_check_acid: 'pH низкий — в следующий раз уменьшите кислоту.',
    drain_ec_high: 'EC дренажа высокая — соли накапливаются, увеличьте полив.',
    drain_pct_low: 'Дренажа мало — немного увеличьте полив.',
    drain_pct_high: 'Дренажа много — уменьшите полив.',
  },
}

export function warningText(lang: Lang, code: string): string {
  return warnings[lang][code] ?? warnings.uz[code] ?? code
}

export function adviceText(lang: Lang, code: string): string | null {
  return advice[lang][code] ?? null
}
