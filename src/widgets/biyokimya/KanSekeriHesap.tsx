import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Sekme = 'aclik' | 'tokluk'
const SINIR = {
  aclik: { max: 200, orta: 100, ust: 126, ad: 'Açlık kan şekeri' },
  tokluk: { max: 300, orta: 140, ust: 200, ad: 'Yemekten 2 saat sonra' },
} as const

export default function KanSekeriHesap() {
  const [sekme, setSekme] = useState<Sekme>('aclik')
  const [deger, setDeger] = useState({ aclik: 95, tokluk: 130 })
  const [insulin, setInsulin] = useState(8)
  const sakin = useReducedMotion()
  const s = SINIR[sekme]
  const v = deger[sekme]
  const sinif = v < s.orta ? (sekme === 'aclik' && v < 70 ? 0 : 1) : v < s.ust ? 2 : 3
  const [ad, renk, zemin] = ([
    ['Normalin altında', 'var(--c5)', 'var(--c5-soft)'],
    ['Normal', 'var(--c2)', 'var(--c2-soft)'],
    ['Prediyabet (gizli şeker)', 'var(--c3)', 'var(--c3-soft)'],
    ['Diyabet aralığında', 'var(--c4)', 'var(--c4-soft)'],
  ] as const)[sinif]
  const homa = (deger.aclik * insulin) / 405
  const yuzde = (x: number) => `${(x / s.max) * 100}%`
  return (
    <div className="text-[var(--ink)]">
      <h4 className="m-0 text-lg font-semibold">Kan şekeri ve HOMA-IR</h4>
      <p className="mt-1 mb-4 text-sm text-[var(--ink-2)]">Değeri kaydır, hangi aralığa düştüğünü gör. Sınırlar insan için verilmiştir.</p>
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Ölçüm türü">
        {(['aclik', 'tokluk'] as const).map((k) => (
          <button key={k} type="button" aria-pressed={k === sekme} onClick={() => setSekme(k)}
            className={`min-h-11 rounded-xl border px-3 text-sm font-medium ${k === sekme ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{SINIR[k].ad}</button>
        ))}
      </div>
      <label htmlFor="ks-deger" className="mt-4 flex items-baseline justify-between text-sm font-medium">Kan şekeri <span className="text-2xl font-semibold tabular-nums">{v} <small className="text-sm font-normal text-[var(--ink-2)]">mg/dl</small></span></label>
      <input id="ks-deger" type="range" min={40} max={s.max} value={v} onChange={(e) => setDeger({ ...deger, [sekme]: +e.target.value })} className="h-11 w-full accent-[var(--accent)]" />
      <div className="relative mt-1 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
        <span style={{ width: yuzde(s.orta), background: 'var(--c2)' }} /><span style={{ width: yuzde(s.ust - s.orta), background: 'var(--c3)' }} /><span className="flex-1" style={{ background: 'var(--c4)' }} />
        <motion.i className="absolute top-0 h-4 w-1.5 -translate-x-1/2 rounded bg-[var(--ink)]" initial={false} animate={{ left: yuzde(v) }} transition={sakin ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 26 }} />
      </div>
      <p className="mt-3 rounded-xl p-3 text-sm font-semibold" style={{ background: zemin, borderLeft: `4px solid ${renk}` }} aria-live="polite">{ad}</p>
      <div className="mt-5 border-t border-[var(--line)] pt-4">
        <label htmlFor="ks-ins" className="flex items-baseline justify-between text-sm font-medium">Açlık insülini <span className="text-lg font-semibold tabular-nums">{insulin}</span></label>
        <input id="ks-ins" type="range" min={1} max={40} value={insulin} onChange={(e) => setInsulin(+e.target.value)} className="h-11 w-full accent-[var(--accent)]" />
        <div className="rounded-xl bg-[var(--surface-2)] p-3 text-sm tabular-nums" aria-live="polite">
          <p className="m-0">HOMA-IR = açlık şekeri × açlık insülini ÷ 405</p>
          <p className="m-0 mt-1">{deger.aclik} × {insulin} ÷ 405 = <strong className="text-lg">{homa.toFixed(2).replace('.', ',')}</strong></p>
          <p className="m-0 mt-1 font-semibold" style={{ color: homa > 2.5 ? 'var(--c4)' : 'var(--c2)' }}>{homa > 2.5 ? '2,5’in üzerinde: insülin direnci var' : '2,5’i geçmiyor'}</p>
        </div>
      </div>
    </div>
  )
}
