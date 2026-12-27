import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Durum = 'etkin' | 'durdu' | 'azaldi'
const RENK: Record<Durum, string> = { etkin: 'var(--c6)', azaldi: 'var(--c3)', durdu: 'var(--c4)' }
const YAZI: Record<Durum, string> = { etkin: 'Etkin', azaldi: 'Azaldı', durdu: 'Durdu' }

function evre(ph: number) {
  if (ph >= 6.2) return { ad: 'Dengeli rumen', metin: 'pH 6,2-6,8 aralığı fermentasyon için uygundur. Oluşan az miktardaki laktik asit, sekonder bakterilerce propiyonata çevrilir.' }
  if (ph >= 5.8) return { ad: 'Propiyonat bakterileri devre dışı', metin: 'pH 6,2’nin altında propiyonat üreten bakteriler etkisizleşir. Laktik asidi tüketen azalır, pH düşmeyi sürdürür.' }
  if (ph >= 5.2) return { ad: 'Motilite yavaşlıyor', metin: 'pH 5,8’in altında rumen hareketleri azalır ve şişkinlik gelişebilir. Amilolitik bakteriler hâlâ asit üretir.' }
  return { ad: 'Ruminal asidoz', metin: 'pH 5,2’nin altında amilolitik bakteriler de etkisizleşir. Laktobasiller hayatta kalır ve pH’yı 4,6’ya kadar indirir. Rumen hareketleri durur: ruminal stazis.' }
}

export default function RumenPh() {
  const [ph, setPh] = useState(6.5)
  const sade = useReducedMotion()
  const e = evre(ph)
  const satirlar: { ad: string; d: Durum }[] = [
    { ad: 'Propiyonat bakterileri', d: ph >= 6.2 ? 'etkin' : 'durdu' },
    { ad: 'Amilolitik bakteriler', d: ph >= 5.2 ? 'etkin' : 'durdu' },
    { ad: 'Laktobasiller', d: 'etkin' },
    { ad: 'Rumen hareketleri', d: ph >= 5.8 ? 'etkin' : ph >= 5.2 ? 'azaldi' : 'durdu' },
  ]
  const yuzde = ((ph - 4.6) / (7 - 4.6)) * 100
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Rumen pH’sı düşerse kim ayakta kalır?</h4>
      <p className="mt-1 text-[var(--ink-2)]">Kaydırıcıyı sola çek, nişastadan zengin yemin etkisini izle.</p>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <label htmlFor="rumen-ph" className="font-medium">Rumen pH’sı</label>
        <output htmlFor="rumen-ph" className="text-2xl font-bold tabular-nums">{ph.toFixed(1).replace('.', ',')}</output>
      </div>
      <input id="rumen-ph" type="range" min={4.6} max={7} step={0.1} value={ph} onChange={(x) => setPh(+x.target.value)}
        aria-valuetext={`pH ${ph.toFixed(1)}, ${e.ad}`} className="h-10 w-full cursor-pointer accent-[var(--accent)]" />
      <div className="relative h-3 overflow-hidden rounded-full border border-[var(--line)]" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 bg-[var(--c4-soft)]" style={{ width: '25%' }} />
        <div className="absolute inset-y-0 bg-[var(--c3-soft)]" style={{ left: '25%', width: '41.7%' }} />
        <div className="absolute inset-y-0 bg-[var(--c6-soft)]" style={{ left: '66.7%', right: 0 }} />
        <motion.div className="absolute inset-y-0 w-1 bg-[var(--ink)]" animate={{ left: `${yuzde}%` }} transition={{ duration: sade ? 0 : 0.2 }} style={{ marginLeft: -2 }} />
      </div>
      <div className="relative mt-1 h-6 text-sm text-[var(--ink-2)]" aria-hidden="true">
        <span className="absolute left-0">4,6</span>
        <span className="absolute -translate-x-1/2" style={{ left: '25%' }}>5,2</span>
        <span className="absolute -translate-x-1/2" style={{ left: '50%' }}>5,8</span>
        <span className="absolute -translate-x-1/2" style={{ left: '66.7%' }}>6,2</span>
        <span className="absolute right-0">7,0</span>
      </div>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {satirlar.map((s) => (
          <li key={s.ad} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
            <span>{s.ad}</span>
            <span className="flex items-center gap-2 font-semibold">
              <span className="inline-block size-3 rounded-full transition-colors" style={{ backgroundColor: RENK[s.d] }} />
              {YAZI[s.d]}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 min-h-36 rounded-xl bg-[var(--accent-soft)] p-4 sm:min-h-24" aria-live="polite">
        <p className="font-semibold">{e.ad}</p>
        <p className="mt-1">{e.metin}</p>
      </div>
    </div>
  )
}
