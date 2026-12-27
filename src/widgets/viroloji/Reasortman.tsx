import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Shuffle } from 'lucide-react'

const S = [
  ['PB2', 'polimeraz (transkriptaz) kompleksi'], ['PB1', 'polimeraz (transkriptaz) kompleksi'], ['PA', 'polimeraz (transkriptaz) kompleksi'], ['HA', 'hemaglutinin'],
  ['NP', 'nükleokapsid proteini'], ['NA', 'nöraminidaz'], ['M', 'matriks proteini ve iyon kanalı'], ['NS', 'NS proteinleri'],
] as const
type Kaynak = 'k' | 'i'
const AD = { k: 'Kanatlı', i: 'İnsan' }, RENK = { k: 'var(--c4)', i: 'var(--c5)' }, ZEMIN = { k: 'var(--c4-soft)', i: 'var(--c5-soft)' }

/** İki influenza virüsünün sekiz segmentinden yeni virüs kurdurur. */
export default function Reasortman() {
  const [d, setD] = useState<Kaynak[]>(['i', 'i', 'i', 'k', 'i', 'i', 'i', 'i'])
  const az = useReducedMotion()
  const n = d.filter((x) => x === 'k').length, ha = d[3] === 'k', na = d[5] === 'k'
  const sonuc = n === 0 ? ['İnsan virüsü', 'Bütün segmentler insan virüsünden geldi, yeni bir virüs oluşmadı.']
    : n === 8 ? ['Kanatlı virüsü', 'Bütün segmentler kanatlı virüsünden geldi, segment değişimi olmadı.']
      : ha ? ['Reassortant: antijen kayması (shift)', `İnsan virüsüne göre ${na ? 'hem hemaglutinin hem nöraminidaz' : 'hemaglutinin'} yeni. Böyle virüslerin pandemi potansiyeli vardır.`]
        : ['Reassortant virüs', na ? 'Nöraminidaz kanatlı virüsünden geldi, hemaglutinin değişmedi.' : 'Segment değişimi oldu, ama hemaglutinin ve nöraminidaz insan virüsündeki gibi kaldı.']

  return (
    <div>
      <h4>Reassortment: iki virüsten yeni virüs kur</h4>
      <p className="text-sm text-[var(--ink-2)]">Aynı hücreye bir kanatlı, bir insan influenza virüsü girdi. Sekiz segmentin her birine dokunup hangi virüsten geleceğini seç.</p>
      <div className="mt-4 grid items-center gap-5 @xl:grid-cols-[1fr_220px]">
        <div className="grid grid-cols-2 gap-2">
          {S.map(([ad, not], i) => (
            <button key={ad} type="button" title={not} aria-label={`${ad}, ${not}. Kaynak: ${AD[d[i]]} virüsü. Değiştir.`} onClick={() => setD(d.map((x, j) => (j === i ? (x === 'k' ? 'i' : 'k') : x)))}
              className="flex min-h-12 items-center justify-between gap-2 rounded-lg border-2 px-3 text-left" style={{ borderColor: RENK[d[i]], background: ZEMIN[d[i]] }}>
              <span className="font-semibold">{i + 1}. {ad}</span><span className="text-sm">{AD[d[i]]}</span>
            </button>
          ))}
          <button type="button" className="dugme col-span-2" onClick={() => setD(d.map(() => (Math.random() < 0.5 ? 'k' : 'i')))}><Shuffle size={18} aria-hidden="true" />Rastgele karıştır</button>
        </div>
        <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[220px]" role="img" aria-label="Oluşan virüs: dışta hemaglutinin ve nöraminidaz çıkıntıları, içte sekiz segment">
          {Array.from({ length: 16 }, (_, i) => { const na_ = i % 4 === 3; const a = (i / 16) * 360; return <g key={i} transform={`rotate(${a} 110 110)`}><line x1="110" y1="34" x2="110" y2="18" stroke={RENK[d[na_ ? 5 : 3]]} strokeWidth="4" />{na_ ? <rect x="102" y="8" width="16" height="10" rx="2" fill={RENK[d[5]]} /> : <circle cx="110" cy="13" r="6" fill={RENK[d[3]]} />}</g> })}
          <circle cx="110" cy="110" r="76" fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth="4" />
          {S.map(([ad], i) => <motion.rect key={ad} x={70 + i * 2} y={64 + i * 12} width={80 - i * 5} height="7" rx="3.5" initial={false} animate={{ fill: RENK[d[i]] }} transition={{ duration: az ? 0 : 0.3 }} />)}
        </svg>
      </div>
      <div className="mt-4 rounded-lg bg-[var(--surface-2)] p-3" aria-live="polite"><strong>{sonuc[0]}</strong><p className="text-[.95rem]">{sonuc[1]}</p><p className="mt-1 text-sm text-[var(--ink-2)]">Kanatlı virüsünden {n}, insan virüsünden {8 - n} segment.</p></div>
      <p className="mt-3 text-sm text-[var(--ink-2)]">Şemada yuvarlak çıkıntılar hemaglutinin, kare çıkıntılar nöraminidazdır. Model şematiktir.</p>
    </div>
  )
}
