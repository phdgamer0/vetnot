import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { RotateCcw, Scissors } from 'lucide-react'

const ADLAR: Record<number, string> = { 16: 'palmitat', 18: 'stearat' }

export default function BetaOksidasyon() {
  const [n, setN] = useState(16)
  const [tur, setTur] = useState(0)
  const sakin = useReducedMotion()
  const toplamTur = n / 2 - 1
  const bitti = tur >= toplamTur
  const kalan = n - tur * 2
  const asetil = bitti ? n / 2 : tur
  const atp = toplamTur * 2 + toplamTur * 3 + (n / 2) * 12
  const degis = (v: number) => { setN(v); setTur(0) }
  return (
    <div className="text-[var(--ink)]">
      <h4 className="m-0 text-lg font-semibold">β-oksidasyon hesaplayıcı</h4>
      <p className="mt-1 mb-4 text-sm text-[var(--ink-2)]">Çift karbonlu, doymuş bir yağ asidi seç; her turda karboksil ucundan iki karbon kes.</p>
      <label className="block text-sm font-medium" htmlFor="beta-n">Karbon sayısı: <span className="tabular-nums">{n}</span>{ADLAR[n] ? ` (${ADLAR[n]})` : ''}</label>
      <input id="beta-n" type="range" min={4} max={20} step={2} value={n} onChange={(e) => degis(+e.target.value)} className="h-11 w-full accent-[var(--accent)]" />
      <div className="mt-3 rounded-xl bg-[var(--surface-2)] p-4">
        <p className="m-0 mb-2 text-sm text-[var(--ink-2)]">Zincirde kalan: {bitti ? 'son parça da asetil-KoA oldu' : `${kalan} karbonlu açil-KoA`}</p>
        <div className="flex min-h-9 flex-wrap items-center gap-1" aria-hidden="true">
          <AnimatePresence initial={false}>
            {Array.from({ length: bitti ? 0 : kalan }, (_, k) => (
              <motion.span key={k} exit={sakin ? undefined : { opacity: 0, y: 14 }} transition={{ duration: sakin ? 0 : 0.35 }}
                className="size-4 rounded-full" style={{ background: k >= kalan - 2 ? 'var(--c4)' : 'var(--c1)' }} />
            ))}
          </AnimatePresence>
          {!bitti && <span className="ml-1 text-sm font-semibold">KoA</span>}
        </div>
        <p className="mt-4 mb-2 text-sm text-[var(--ink-2)]">Oluşan asetil-KoA: {asetil}</p>
        <div className="flex min-h-7 flex-wrap gap-2" aria-hidden="true">
          {Array.from({ length: asetil }, (_, k) => (
            <motion.span key={k} initial={sakin ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-0.5 rounded-full bg-[var(--c4-soft)] px-1.5 py-1.5">
              <i className="size-3 rounded-full bg-[var(--c4)]" /><i className="size-3 rounded-full bg-[var(--c4)]" />
            </motion.span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" disabled={bitti} onClick={() => setTur(tur + 1)} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ust)] disabled:opacity-40">
          <Scissors size={17} /> {bitti ? 'Tamamlandı' : `${tur + 1}. turu çalıştır`}
        </button>
        <button type="button" onClick={() => setTur(0)} className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] px-4 text-sm font-medium"><RotateCcw size={16} /> Baştan</button>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm" aria-live="polite">
        {[['Tur', `${tur} / ${toplamTur}`], ['FADH₂', tur], ['NADH', tur]].map(([a, b]) => (
          <div key={a} className="rounded-xl border border-[var(--line)] p-2"><dt className="text-[var(--ink-2)]">{a}</dt><dd className="m-0 text-lg font-semibold tabular-nums">{b}</dd></div>
        ))}
      </dl>
      <div className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm">
        <p className="m-0 font-semibold">{n} karbon için ATP hesabı</p>
        <ul className="m-0 mt-2 list-none space-y-1 p-0 tabular-nums">
          <li>{toplamTur} FADH₂ × 2 = {toplamTur * 2}</li>
          <li>{toplamTur} NADH × 3 = {toplamTur * 3}</li>
          <li>{n / 2} asetil-KoA × 12 = {(n / 2) * 12}</li>
          <li>Etkinleştirme: − 2</li>
        </ul>
        <p className="m-0 mt-2 text-base font-semibold tabular-nums">Net {atp - 2} ATP</p>
      </div>
    </div>
  )
}
