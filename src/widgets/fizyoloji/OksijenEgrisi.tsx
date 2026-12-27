import { useState } from 'react'
import { RotateCcw } from 'lucide-react'

const N = 2.8
const p50 = (t: number, ph: number, co2: number, bpg: number) => 27 * 10 ** (0.024 * (t - 37)) * 10 ** (0.48 * (7.4 - ph)) * (co2 / 40) ** 0.25 * [0.8, 1, 1.22][bpg]
const doy = (p: number, h: number) => { const k = (p / h) ** N; return (100 * k) / (1 + k) }
const X = (p: number) => 44 + (p / 120) * 300
const Y = (s: number) => 224 - (s / 100) * 200
const egri = (h: number) => Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${X(i * 2).toFixed(1)} ${Y(doy(i * 2, h)).toFixed(1)}`).join('')
const v = (n: number, d = 0) => n.toFixed(d).replace('.', ',')

export default function OksijenEgrisi() {
  const [t, setT] = useState(37); const [ph, setPh] = useState(7.4); const [co2, setCo2] = useState(40); const [bpg, setBpg] = useState(1); const [po2, setPo2] = useState(40)
  const h = p50(t, ph, co2, bpg); const fark = h - 27
  const yon = Math.abs(fark) < 0.3 ? 'Başlangıç eğrisi' : fark > 0 ? 'Eğri sağa kaydı: hemoglobin O₂’yi daha kolay bırakır.' : 'Eğri sola kaydı: hemoglobin O₂’yi daha sıkı tutar.'
  const K: [string, string, number, (n: number) => void, number, number, number, string][] = [
    ['oe-t', 'Sıcaklık', t, setT, 20, 42, 1, `${v(t)} °C`], ['oe-ph', 'pH', ph, setPh, 7.2, 7.6, 0.05, v(ph, 2)],
    ['oe-co2', 'PCO₂', co2, setCo2, 20, 60, 5, `${co2} mmHg`], ['oe-bpg', '2,3-BPG', bpg, setBpg, 0, 2, 1, ['azalmış', 'normal', 'artmış'][bpg]],
    ['oe-po2', 'Kandaki PO₂', po2, setPo2, 0, 120, 1, `${po2} mmHg`],
  ]
  const s = doy(po2, h)
  return (
    <div className="text-[var(--ink)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-lg font-semibold">Oksijen-hemoglobin eğrisi</h4>
        <button type="button" onClick={() => { setT(37); setPh(7.4); setCo2(40); setBpg(1); setPo2(40) }} className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] px-3 font-medium hover:border-[var(--ink-2)]"><RotateCcw size={16} aria-hidden="true" />Sıfırla</button>
      </div>
      <p className="text-[var(--ink-2)]">Değerleri değiştir, eğrinin hangi yöne kaydığını izle. Kesikli çizgi başlangıç eğrisidir.</p>
      <div className="mt-3 grid gap-5 @2xl:grid-cols-[3fr_2fr]">
        <svg viewBox="0 0 360 270" className="w-full" role="img" aria-label={`PO2 ${po2} mmHg iken doygunluk yüzde ${v(s)}. ${yon}`}>
          {[0, 20, 40, 60, 80, 100].map((d) => <g key={d}><line x1="44" x2="344" y1={Y(d)} y2={Y(d)} stroke="var(--line)" /><text x="38" y={Y(d) + 5} fontSize="14" textAnchor="end" fill="var(--ink-2)">{d}</text></g>)}
          {[0, 40, 80, 120].map((d) => <text key={d} x={X(d)} y="243" fontSize="14" textAnchor="middle" fill="var(--ink-2)">{d}</text>)}
          <text x="194" y="263" fontSize="14" textAnchor="middle" fill="var(--ink)">PO₂ (mmHg)</text>
          <text x="44" y="14" fontSize="14" fill="var(--ink)">Doygunluk (%)</text>
          <path d={egri(27)} fill="none" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="5 5" />
          <path d={egri(h)} fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={X(po2)} x2={X(po2)} y1={Y(s)} y2="224" stroke="var(--c5)" strokeWidth="2" />
          <line x1="44" x2={X(po2)} y1={Y(s)} y2={Y(s)} stroke="var(--c5)" strokeWidth="2" />
          <circle cx={X(po2)} cy={Y(s)} r="7" fill="var(--c5)" stroke="var(--surface)" strokeWidth="2" />
        </svg>
        <div>
          {K.map(([id, ad, d, f, a, b, st, y]) => (
            <div key={id}>
              <div className="flex justify-between gap-2"><label htmlFor={id}>{ad}</label><output htmlFor={id} className="font-semibold tabular-nums">{y}</output></div>
              <input id={id} type="range" min={a} max={b} step={st} value={d} aria-valuetext={y} onChange={(e) => f(+e.target.value)} className="h-10 w-full cursor-pointer accent-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 min-h-36 rounded-xl bg-[var(--surface-2)] p-4 @md:min-h-28" aria-live="polite">
        <p><strong>PO₂ {po2} mmHg iken doygunluk: %{v(s)}</strong></p>
        <p className="mt-1">{yon}</p>
        <p className="mt-1 text-[var(--ink-2)]">Akciğerde (100 mmHg) %{v(doy(100, h))}, dokuda (40 mmHg) %{v(doy(40, h))}. Eğri şematik bir modeldir.</p>
      </div>
    </div>
  )
}
