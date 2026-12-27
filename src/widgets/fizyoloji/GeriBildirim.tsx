import { useState } from 'react'

type Yon = 'art' | 'az' | 'normal'
type Olgu = { ad: string; hasta: number; crh: Yon; acth: Yon; kort: Yon; tur: string; metin: string }
const O: Olgu[] = [
  { ad: 'Sağlıklı', hasta: -1, crh: 'normal', acth: 'normal', kort: 'normal', tur: 'Denge', metin: 'Kortizol yükselince hipotalamusu ve ön hipofizi baskılar, CRH ve ACTH azalır. Kortizol kendi yapımını frenler.' },
  { ad: 'Sorun hipotalamusta', hasta: 0, crh: 'art', acth: 'art', kort: 'art', tur: 'Sekonder aşırı salgı', metin: 'Hipotalamus aşırı CRH üretir. Kortizol çok yükselse de fren tutmaz, üç hormon da yüksektir.' },
  { ad: 'Sorun ön hipofizde', hasta: 1, crh: 'az', acth: 'art', kort: 'art', tur: 'Sekonder aşırı salgı', metin: 'Hipofiz kendi başına ACTH üretir. Yüksek kortizol hipotalamusu baskılar: CRH düşük, ACTH yüksektir.' },
  { ad: 'Sorun adrenal kortekste', hasta: 2, crh: 'az', acth: 'az', kort: 'art', tur: 'Primer aşırı salgı', metin: 'Bez kendi başına kortizol üretir. Yüksek kortizol hem hipotalamusu hem hipofizi baskılar: CRH ve ACTH düşüktür.' },
  { ad: 'Dışarıdan kortizol verildi', hasta: 3, crh: 'az', acth: 'az', kort: 'az', tur: 'Dış kaynaklı kortizol', metin: 'Verilen kortizol dokuda etkisini gösterir, ama CRH ve ACTH’yi baskılar. Bezin kendi kortizol üretimi azalır.' },
]
const RENK: Record<Yon, string> = { art: 'var(--c4)', az: 'var(--c5)', normal: 'var(--c6)' }
const ZEMIN: Record<Yon, string> = { art: 'var(--c4-soft)', az: 'var(--c5-soft)', normal: 'var(--c6-soft)' }
const YAZI: Record<Yon, string> = { art: '↑ yüksek', az: '↓ düşük', normal: 'normal' }

export default function GeriBildirim() {
  const [i, setI] = useState(0); const o = O[i]
  const kat: [string, string, Yon][] = [['Hipotalamus', 'CRH', o.crh], ['Ön hipofiz', 'ACTH', o.acth], ['Adrenal korteks', i === 4 ? 'bezin kortizolü' : 'Kortizol', o.kort]]
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Sorun nerede? Hormonlardan bul</h4>
      <p className="text-[var(--ink-2)]">Bir durum seç, üç hormonun birlikte nasıl değiştiğini izle.</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Durum">
        {O.map((x, k) => <button key={x.ad} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 cursor-pointer rounded-lg border px-3 py-2 text-left font-medium transition-colors ${k === i ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink-2)]'}`}>{x.ad}</button>)}
      </div>
      <ol className="mt-5 grid gap-0 @lg:max-w-lg">
        {kat.map(([yer, ad, y], k) => (
          <li key={yer}>
            <div className="flex min-h-16 items-center justify-between gap-3 rounded-xl border-2 px-4 py-2 transition-colors" style={{ background: ZEMIN[y], borderColor: k === o.hasta ? 'var(--ink)' : 'transparent' }}>
              <span><strong>{yer}</strong>{k === o.hasta && <span> (sorun burada)</span>}<br /><span className="text-[var(--ink-2)]">{ad}</span></span>
              <span className="shrink-0 font-bold" style={{ color: 'var(--ink)' }}><span aria-hidden="true" className="mr-2 inline-block size-3 rounded-full" style={{ background: RENK[y] }} />{YAZI[y]}</span>
            </div>
            {k < 2 && <div aria-hidden="true" className="mx-auto h-5 w-0.5 bg-[var(--ink-2)]" />}
          </li>
        ))}
      </ol>
      <div className="mt-4 min-h-36 rounded-xl bg-[var(--surface-2)] p-4 @md:min-h-28" aria-live="polite">
        <p className="font-semibold">{o.tur}</p><p className="mt-1">{o.metin}</p>
      </div>
    </div>
  )
}
