import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUp } from 'lucide-react'

const DURUM = [
  {
    ad: 'Tokluk', alt: 'insülin yüksek',
    satir: [['Sitrat liyaz', 1], ['Asetil-KoA karboksilaz', 1], ['Malonil-KoA', 1], ['Karnitin palmitoil transferaz I', -1], ['Lipoliz', -1]] as const,
    sentez: 0.9, yikim: 0.15,
    acik: 'İnsülin sitrat liyazı uyarır, lipolizi baskılar. Artan malonil-KoA, yağ asitlerinin mitokondriye girişini kapatır: hücre yağ yapar, yıkmaz.',
  },
  {
    ad: 'Açlık', alt: 'glukagon, epinefrin yüksek',
    satir: [['Sitrat liyaz', -1], ['Asetil-KoA karboksilaz', -1], ['Malonil-KoA', -1], ['Karnitin palmitoil transferaz I', 1], ['Lipoliz', 1]] as const,
    sentez: 0.15, yikim: 0.9,
    acik: 'Glukagon ve epinefrin asetil-KoA karboksilazı baskılar. Malonil-KoA azalınca giriş kapısı açılır; lipolizden gelen yağ asitleri β-oksidasyona girer.',
  },
  {
    ad: 'ATP azaldı', alt: 'AMP yüksek',
    satir: [['AMP-bağımlı kinaz', 1], ['Asetil-KoA karboksilaz', -1], ['Malonil-KoA', -1], ['Karnitin palmitoil transferaz I', 1]] as const,
    sentez: 0.15, yikim: 0.8,
    acik: 'AMP artınca AMP-bağımlı kinaz etkinleşir ve asetil-KoA karboksilazı fosforlayıp durdurur. Hücre harcamayı keser, yakıt yakmaya geçer.',
  },
]

export default function SentezYikimAnahtari() {
  const [i, setI] = useState(0)
  const sakin = useReducedMotion()
  const d = DURUM[i]
  const g = sakin ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 18 }
  return (
    <div className="text-[var(--ink)]">
      <h4 className="m-0 text-lg font-semibold">Sentez mi, yıkım mı?</h4>
      <p className="mt-1 mb-4 text-sm text-[var(--ink-2)]">Hücrenin durumunu değiştir, malonil-KoA üzerinden kurulan anahtarın nasıl döndüğünü izle. Çubuklar şematiktir.</p>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Hücrenin durumu">
        {DURUM.map((x, k) => (
          <button key={x.ad} type="button" aria-pressed={k === i} onClick={() => setI(k)}
            className={`min-h-14 rounded-xl border px-2 py-2 text-sm font-semibold transition-colors ${k === i ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-2)]'}`}>
            {x.ad}<span className="block text-xs font-normal text-[var(--ink-2)]">{x.alt}</span>
          </button>
        ))}
      </div>
      <ul className="m-0 mt-4 list-none space-y-2 p-0">
        {d.satir.map(([ad, y]) => (
          <li key={ad} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-3">
            <span className="text-sm">{ad}</span>
            <motion.span key={`${i}-${ad}`} initial={sakin ? false : { y: y > 0 ? 8 : -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={g}
              className="flex shrink-0 items-center gap-1 text-sm font-semibold" style={{ color: y > 0 ? 'var(--c2)' : 'var(--c4)' }}>
              {y > 0 ? <ArrowUp size={18} /> : <ArrowDown size={18} />}{y > 0 ? 'artar' : 'azalır'}
            </motion.span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-3">
        {([['Yağ asidi sentezi', d.sentez, 'var(--c3)'], ['β-oksidasyon', d.yikim, 'var(--c1)']] as const).map(([ad, v, r]) => (
          <div key={ad}>
            <div className="text-sm font-medium">{ad}</div>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-[var(--surface-2)]"><motion.div className="h-full rounded-full" style={{ background: r }} initial={false} animate={{ width: `${v * 100}%` }} transition={g} /></div>
          </div>
        ))}
      </div>
      <p className="m-0 mt-4 rounded-xl bg-[var(--accent-soft)] p-3 text-sm" aria-live="polite">{d.acik}</p>
    </div>
  )
}
