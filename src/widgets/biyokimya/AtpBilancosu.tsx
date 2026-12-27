import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EVRE = [
  { ad: 'Glikoliz', yer: 'sitozol', renk: 'var(--c1)', satir: [['2 ATP', 'doğrudan', 2], ['2 NADH × 3', 'solunum zinciri', 6]] as const },
  { ad: 'Piruvat → asetil-KoA', yer: 'mitokondri', renk: 'var(--c3)', satir: [['2 NADH × 3', 'solunum zinciri', 6]] as const },
  { ad: 'TCA döngüsü', yer: 'mitokondri', renk: 'var(--c2)', satir: [['6 NADH × 3', 'solunum zinciri', 18], ['2 FADH₂ × 2', 'solunum zinciri', 4], ['2 GTP × 1', 'doğrudan', 2]] as const },
]

export default function AtpBilancosu() {
  const [oksijen, setOksijen] = useState(true)
  const [acik, setAcik] = useState<boolean[]>([true, false, false])
  const sakin = useReducedMotion()
  const puan = (k: number) => {
    if (!oksijen) return k === 0 ? 2 : 0
    return acik[k] ? EVRE[k].satir.reduce((t, s) => t + s[2], 0) : 0
  }
  const toplam = puan(0) + puan(1) + puan(2)
  const tumu = acik.every(Boolean)
  const g = sakin ? { duration: 0 } : { type: 'spring' as const, stiffness: 130, damping: 20 }
  return (
    <div className="text-[var(--ink)]">
      <h4 className="m-0 text-lg font-semibold">Bir mol glikozdan kaç ATP?</h4>
      <p className="mt-1 mb-4 text-sm text-[var(--ink-2)]">Evreleri aç, katkılarını topla. Sonra oksijeni kes ve farkı gör.</p>
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Oksijen durumu">
        {[true, false].map((o) => (
          <button key={String(o)} type="button" aria-pressed={o === oksijen} onClick={() => setOksijen(o)}
            className={`min-h-11 rounded-xl border px-3 text-sm font-semibold ${o === oksijen ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{o ? 'Oksijen var' : 'Oksijen yok'}</button>
        ))}
      </div>
      <ul className="m-0 mt-4 list-none space-y-2 p-0">
        {EVRE.map((e, k) => {
          const kapali = !oksijen && k > 0
          const gor = oksijen ? acik[k] : k === 0
          return (
            <li key={e.ad} className="rounded-xl border border-[var(--line)]" style={{ opacity: kapali ? 0.5 : 1 }}>
              <button type="button" disabled={!oksijen} aria-expanded={gor} onClick={() => setAcik(acik.map((a, j) => (j === k ? !a : a)))} className="flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left">
                <i className="size-3 shrink-0 rounded-full" style={{ background: e.renk }} />
                <span className="flex-1 text-sm font-semibold">{e.ad} <span className="font-normal text-[var(--ink-2)]">({e.yer})</span></span>
                <span className="text-sm font-semibold tabular-nums">{kapali ? 'durur' : gor ? `${puan(k)} ATP` : 'ekle'}</span>
              </button>
              {gor && (
                <ul className="m-0 list-none space-y-1 px-3 pb-3 pl-9 text-sm tabular-nums text-[var(--ink-2)]">
                  {oksijen ? e.satir.map((s) => <li key={s[0]} className="flex justify-between gap-3"><span>{s[0]} <small>({s[1]})</small></span><span>{s[2]}</span></li>)
                    : <><li className="flex justify-between"><span>2 ATP (doğrudan)</span><span>2</span></li><li>2 NADH, piruvatı laktata indirgerken harcanır</li></>}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
      <div className="mt-4">
        <div className="flex items-baseline justify-between"><span className="text-sm font-medium">Toplam</span><span className="text-2xl font-semibold tabular-nums" aria-live="polite">{toplam} ATP</span></div>
        <div className="mt-1 flex h-4 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
          {EVRE.map((e, k) => <motion.div key={e.ad} className="h-full" style={{ background: e.renk }} initial={false} animate={{ width: `${(puan(k) / 38) * 100}%` }} transition={g} />)}
        </div>
      </div>
      <p className="m-0 mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm">
        {oksijen ? (tumu ? 'Üç evre birlikte 38 mol ATP verir. Kazancın çoğu NADH ve FADH₂ üzerinden, solunum zincirinden gelir.' : 'Kapalı evrelere dokunarak hesabı tamamla.') : 'Oksijensiz ortamda yalnız glikolizin 2 ATP’si kazanılır; piruvat mitokondriye girmez, laktata çevrilir.'}
      </p>
    </div>
  )
}
