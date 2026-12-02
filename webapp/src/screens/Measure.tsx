import { useEffect, useState } from 'react'
import { ApiError } from '../api'
import { useApp } from '../ctx'
import { adviceText, pickName } from '../i18n'
import { haptic } from '../telegram'
import type { Assessment, BatchDetail } from '../types'
import { Screen, Stepper, fmt } from '../ui'
import { Icon } from '../icons'
import { AllGoodArt, EmptyRecipesArt } from '../illustrations'

const num = (s: string): number | undefined => {
  const v = Number(s.replace(',', '.'))
  return s.trim() === '' || Number.isNaN(v) ? undefined : v
}

/**
 * O'lchov: EC, pH (substrat/gidroponikada drenaj ham) → baholash va tuzatish.
 * Maydonlar oxirgi (yoki tanlangan) retseptdan kutilgan qiymatlar bilan
 * oldindan to'ldiriladi; dehqon o'lchaganini yozadi yoki −/+ bilan tuzatadi.
 */
export function Measure(props: { batchId?: number }) {
  const { api, t, lang, overview, back, go } = useApp()
  const [ecIn, setEcIn] = useState('')
  const [phIn, setPhIn] = useState('6.0')
  const [ecDrain, setEcDrain] = useState('')
  const [drainPct, setDrainPct] = useState('')
  const [batch, setBatch] = useState<BatchDetail | null>(null)
  const [result, setResult] = useState<Assessment | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const drain = overview.farm.has_drain

  // Retsept: berilgani yoki eng oxirgisi — kutilgan EC va pH oralig'i shundan.
  useEffect(() => {
    let alive = true
    const load = async () => {
      const id = props.batchId ?? (await api.recipes(overview.farm.id, 1)).recipes[0]?.id
      if (id == null) return
      const b = await api.recipe(overview.farm.id, id)
      if (!alive) return
      setBatch(b)
      setEcIn(b.target_ec.toFixed(1))
      setPhIn(((b.recipe.ph.min + b.recipe.ph.max) / 2).toFixed(1))
    }
    load().catch(() => undefined) // retseptsiz ham o'lchov mumkin
    return () => { alive = false }
  }, [api, overview.farm.id, props.batchId])

  const ec = num(ecIn), ph = num(phIn), ecD = num(ecDrain), dp = num(drainPct)
  const ecError = ec !== undefined && (ec < 0 || ec > 20) ? t.ecTooHigh : null
  const ecDrainError = ecD !== undefined && (ecD < 0 || ecD > 20) ? t.ecTooHigh : null
  const phError = ph !== undefined && (ph < 0 || ph > 14) ? t.phOutOfRange : null
  const drainError = dp !== undefined && (dp < 0 || dp > 100) ? t.drainOutOfRange : null
  const invalid = !!(ecError || ecDrainError || phError || drainError)

  const submit = async () => {
    setBusy(true)
    setError(null)
    try {
      const body: Record<string, unknown> = {
        ec_in: ec, ph_in: ph,
        ...(drain ? { ec_drain: ecD, drain_pct: dp } : {}),
        ...(batch ? { batch_id: batch.id } : {}),
      }
      const res = await api.measure(overview.farm.id, body)
      setResult(res.assessment)
      haptic(res.assessment.advice.length ? 'warning' : 'success')
    } catch (e) {
      haptic('error')
      setError(e instanceof ApiError ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const step = { decreaseLabel: t.decrease, increaseLabel: t.increase }

  if (result) {
    const c = result.correction
    return (
      <Screen title={t.result} onBack={back} bottom={<button className="btn" onClick={back}>OK</button>}>
        {/* O'lchangan qiymatlar doim ko'rinadi; retsept bo'lsa — kutilgan bilan. */}
        <div className="stat-row">
          {ec !== undefined && (
            <div className={`stat-tile ${result.ec ? (result.ec.status === 'ok' ? 'ok' : 'warn') : ''}`}>
              <span className="muted small">EC · {result.ec ? t[`st_${result.ec.status}`] : t.measured}</span>
              <b>{fmt(ec, 2)}</b>
              {result.ec && <span className="muted small">{t.expected(fmt(result.ec.expected, 2))}</span>}
            </div>
          )}
          {ph !== undefined && (
            <div className={`stat-tile ${result.ph ? (result.ph.status === 'ok' ? 'ok' : 'warn') : ''}`}>
              <span className="muted small">pH · {result.ph ? t[`st_${result.ph.status}`] : t.measured}</span>
              <b>{fmt(ph)}</b>
              {result.ph && <span className="muted small">{t.expected(`${fmt(result.ph.min)}–${fmt(result.ph.max)}`)}</span>}
            </div>
          )}
          {drain && ecD !== undefined && (
            <div className={`stat-tile ${result.drain?.ec_status === 'high' ? 'warn' : ''}`}>
              <span className="muted small">EC · drenaj</span>
              <b>{fmt(ecD, 2)}</b>
            </div>
          )}
        </div>
        {!result.ec && !result.ph && (
          <div className="card empty">
            <EmptyRecipesArt label={t.emptyRecipesTitle} />
            <p>{t.noRecipeToCompare}</p>
            <button className="btn" onClick={() => go({ name: 'recipe' })}>{t.mixSolution}</button>
          </div>
        )}
        {c && (
          <div className="card">
            <span className="bubble sm"><Icon name={c.action === 'add_water' ? 'drop' : c.action === 'add_salts' ? 'flask' : 'gauge'} size={20} /></span>
            {c.action === 'add_water' && <p>{t.addWater(c.water_l ?? 0)}</p>}
            {c.action === 'adjust_injector' && <p>{t.injector(c.injector_ratio ?? 0)}</p>}
            {c.action === 'add_salts' && (
              <>
                <p>{t.addSalts(Math.round((c.fraction ?? 0) * 100))}</p>
                <div className="list">
                  {c.items?.map((it) => (
                    <div key={it.code} className="list-row"><span>{pickName(it.name, lang) || it.code}</span><span className="amount">{fmt(it.grams, 3)} {t.grams}</span></div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        {result.advice.map((a) => adviceText(lang, a)).filter(Boolean).map((text) => (
          <p key={text} className="note"><Icon name="alert" size={18} /><span>{text}</span></p>
        ))}
        {!c && result.advice.length === 0 && (result.ec || result.ph) && (
          <div className="empty">
            <AllGoodArt label={t.allGood} />
            <h3>{t.allGood}</h3>
          </div>
        )}
        {!result.ec && !result.ph && !c && result.advice.length === 0 && (
          <p className="result-ok"><Icon name="check" size={22} strokeWidth={2.6} />{t.saved2}</p>
        )}
      </Screen>
    )
  }

  const ready = (ec !== undefined || ph !== undefined || ecD !== undefined) && !invalid
  return (
    <Screen title={t.measure} onBack={back}
      bottom={<button className="btn" disabled={!ready || busy} onClick={() => void submit()}>{t.save}</button>}>
      {batch && <p className="muted small">{t.prefillHint}</p>}
      <Stepper id="ec_in" label={t.ecIn} value={ecIn} onChange={setEcIn} step={0.1} min={0} max={20} decimals={1}
        hint={batch ? t.expected(batch.target_ec.toFixed(1)) : undefined} error={ecError} {...step} />
      <Stepper id="ph_in" label={t.phIn} value={phIn} onChange={setPhIn} step={0.1} min={0} max={14} decimals={1}
        hint={batch ? t.expected(`${fmt(batch.recipe.ph.min)}–${fmt(batch.recipe.ph.max)}`) : undefined} error={phError} {...step} />
      {drain && (
        <Stepper id="ec_drain" label={`${t.ecDrain} · ${t.optional}`} value={ecDrain} onChange={setEcDrain}
          step={0.1} min={0} max={20} decimals={1} error={ecDrainError} {...step} />
      )}
      {drain && (
        <Stepper id="drain_pct" label={`${t.drainPct} · ${t.optional}`} value={drainPct} onChange={setDrainPct}
          step={5} min={0} max={100} error={drainError} {...step} />
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </Screen>
  )
}
