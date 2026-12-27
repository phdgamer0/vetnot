import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Anahtar = 'tg' | 'pl' | 'ce' | 'ch'
const BILESEN: { k: Anahtar; ad: string; renk: string }[] = [
  { k: 'tg', ad: 'Trigliserid', renk: 'var(--c3)' },
  { k: 'pl', ad: 'Fosfolipid', renk: 'var(--c1)' },
  { k: 'ce', ad: 'Kolesterol esteri', renk: 'var(--c5)' },
  { k: 'ch', ad: 'Serbest kolesterol', renk: 'var(--c2)' },
]
const TUR = [
  { ad: 'Şilomikron', r: 100, v: { tg: 87, pl: 8, ce: 3, ch: 2 }, protein: '%1-2', kaynak: 'Bağırsak', apo: 'B-48, C, E, A', is: 'Besinle alınan trigliseridi bağırsaktan dokulara taşır.', goc: 'Elektroforezde başlangıç çizgisinde kalır.' },
  { ad: 'VLDL', r: 78, v: { tg: 57, pl: 20, ce: 15, ch: 8 }, protein: '%7-10', kaynak: 'Karaciğer', apo: 'B-100, C, E', is: 'Karaciğerde sentezlenen trigliseridi yağ dokusuna taşır.', goc: 'Pre-β lipoproteindir.' },
  { ad: 'LDL', r: 56, v: { tg: 14, pl: 28, ce: 48, ch: 10 }, protein: '%21', kaynak: 'Plazma (VLDL’den)', apo: 'B-100', is: 'Kolesterolü karaciğer dışındaki dokulara taşır.', goc: 'β lipoproteindir.' },
  { ad: 'HDL', r: 40, v: { tg: 16, pl: 43, ce: 31, ch: 10 }, protein: 'yaklaşık yarısı', kaynak: 'Karaciğer, bağırsak', apo: 'A, C, E', is: 'Kolesterolü dokulardan karaciğere geri taşır.', goc: 'α lipoproteindir, en uzağa göç eder.' },
] as const

export default function LipoproteinBilesimi() {
  const [i, setI] = useState(0)
  const sakin = useReducedMotion()
  const t = TUR[i]
  const gecis = sakin ? { duration: 0 } : { type: 'spring' as const, stiffness: 140, damping: 20 }
  const cevre = 2 * Math.PI * 50
  let once = 0
  return (
    <div className="text-[var(--ink)]">
      <h4 className="m-0 text-lg font-semibold">Lipoproteinlerin bileşimi</h4>
      <p className="mt-1 mb-4 text-sm text-[var(--ink-2)]">Bir lipoprotein seç. Halka, lipid kısmının yüzde dağılımını gösterir; boyutlar şematiktir.</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Lipoprotein seçimi">
        {TUR.map((x, k) => (
          <button key={x.ad} type="button" aria-pressed={k === i} onClick={() => setI(k)}
            className={`min-h-11 rounded-xl border px-3 text-sm font-medium transition-colors ${k === i ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-2)]'}`}>
            {x.ad}
          </button>
        ))}
      </div>
      <div className="mt-5 grid items-center gap-5 sm:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[220px]" role="img" aria-label={`${t.ad}: ${BILESEN.map((b) => `${b.ad} yüzde ${t.v[b.k]}`).join(', ')}`}>
          <motion.g initial={false} animate={{ scale: t.r / 100 }} transition={gecis} style={{ transformOrigin: '110px 110px' }}>
            <circle cx="110" cy="110" r="104" fill="var(--surface-2)" stroke="var(--line)" strokeWidth="2" />
            {BILESEN.map((b) => {
              const pay = (t.v[b.k] / 100) * cevre
              const bas = once
              once += pay
              return <motion.circle key={b.k} cx="110" cy="110" r="50" fill="none" stroke={b.renk} strokeWidth="96" initial={false}
                animate={{ strokeDasharray: `${pay} ${cevre - pay}`, strokeDashoffset: -bas }} transition={gecis} transform="rotate(-90 110 110)" />
            })}
          </motion.g>
        </svg>
        <div>
          <ul className="m-0 list-none space-y-2 p-0">
            {BILESEN.map((b) => (
              <li key={b.k} className="m-0">
                <div className="flex justify-between text-sm"><span>{b.ad}</span><span className="font-semibold tabular-nums">%{t.v[b.k]}</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-2)]">
                  <motion.div className="h-full rounded-full" style={{ background: b.renk }} initial={false} animate={{ width: `${t.v[b.k]}%` }} transition={gecis} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm" aria-live="polite">
        {[['Kaynağı', t.kaynak], ['Apoproteinleri', t.apo], ['Protein payı', t.protein], ['Elektroforez', t.goc]].map(([a, b]) => (
          <div key={a} className="rounded-xl bg-[var(--surface-2)] p-3"><dt className="text-[var(--ink-2)]">{a}</dt><dd className="m-0 font-medium">{b}</dd></div>
        ))}
        <div className="col-span-2 rounded-xl bg-[var(--accent-soft)] p-3"><dt className="text-[var(--ink-2)]">Görevi</dt><dd className="m-0 font-medium">{t.is}</dd></div>
      </dl>
    </div>
  )
}
