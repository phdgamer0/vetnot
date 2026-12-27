import { useState } from 'react'

type Tur = 'At' | 'Köpek (20 kg)' | 'Kedi (4 kg)'
// İnspirasyon yedek, tidal, ekspirasyon yedek, rezidüel (litre)
const VERI: Record<Tur, [number, number, number, number]> = { At: [24, 6, 15, 10], 'Köpek (20 kg)': [1.1, 0.2, 0.7, 0.5], 'Kedi (4 kg)': [0.13, 0.03, 0.09, 0.05] }
const SINIR = [14, 104, 136, 196, 236] // çizimdeki sabit düzey çizgileri: üst, tidal üst, tidal alt, tam ekspirasyon, taban
const OLCU: { k: string; ad: string; p: number[]; t: string }[] = [
  { k: 'TV', ad: 'Solunum volümü', p: [1], t: 'Tidal volüm. Solunum tipi ne olursa olsun, bir inspirasyonla alınan ve ekspirasyonla verilen gaz.' },
  { k: 'İYV', ad: 'İnspirasyon yedek volümü', p: [0], t: 'Normal bir inspirasyonun sonundan başlayıp en derin inspirasyonla alınabilen hava.' },
  { k: 'EYV', ad: 'Ekspirasyon yedek volümü', p: [2], t: 'Normal bir ekspirasyonun sonundan başlayıp en güçlü ekspirasyonla çıkarılabilen hava.' },
  { k: 'RV', ad: 'Rezidüel volüm', p: [3], t: 'En kuvvetli ekspirasyondan sonra bile akciğerde kalan gaz.' },
  { k: 'İK', ad: 'İnspirasyon kapasitesi', p: [0, 1], t: 'Dinlenirken ekspirasyon sonundan başlayan en derin inspirasyonla alınan hava. TV + İYV.' },
  { k: 'FRK', ad: 'Fonksiyonel rezidüel kapasite', p: [2, 3], t: 'Ekspirasyon sonunda akciğerde bulunan hava. EYV + RV.' },
  { k: 'VK', ad: 'Vital kapasite', p: [0, 1, 2], t: 'En derin inspirasyondan sonra en güçlü ekspirasyonla çıkarılan hava. İYV + TV + EYV.' },
  { k: 'TAK', ad: 'Total akciğer kapasitesi', p: [0, 1, 2, 3], t: 'En derin inspirasyonun sonunda akciğerdeki tüm hava. Vital kapasite + rezidüel volüm.' },
]
const say = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 })
const dugme = (a: boolean) => `min-h-11 rounded-lg border px-3 py-2 text-left font-medium cursor-pointer transition-colors ${a ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink-2)]'}`

export default function AkcigerHacimleri() {
  const [tur, setTur] = useState<Tur>('At')
  const [sec, setSec] = useState(0)
  const [tv, setTv] = useState(500); const [ss, setSs] = useState(12); const [ob, setOb] = useState(150)
  const v = VERI[tur]; const o = OLCU[sec]
  const deger = o.p.reduce((t, i) => t + v[i], 0)
  const y1 = SINIR[o.p[0]]; const y2 = SINIR[o.p[o.p.length - 1] + 1]
  const kaydir: [string, string, number, (n: number) => void, number, number, number, string][] = [
    ['ah-tv', 'Solunum volümü (TV)', tv, setTv, 200, 1000, 50, 'mL'], ['ah-ss', 'Solunum sayısı (SS)', ss, setSs, 6, 30, 1, '/dk'], ['ah-ob', 'Ölü boşluk (ÖB)', ob, setOb, 50, 200, 10, 'mL'],
  ]
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Akciğer hacimlerini keşfet</h4>
      <p className="text-[var(--ink-2)]">Bir tür ve bir ölçü seç. Çizimde o ölçünün nereye karşılık geldiğini gör.</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tür">
        {(Object.keys(VERI) as Tur[]).map((t) => <button key={t} type="button" aria-pressed={t === tur} onClick={() => setTur(t)} className={dugme(t === tur)}>{t}</button>)}
      </div>
      <svg viewBox="0 0 360 250" className="mt-4 w-full max-w-xl" role="img" aria-label={`${o.ad}: ${say(deger)} litre`}>
        <rect x="6" y={y1} width="348" height={y2 - y1} rx="4" fill="var(--accent-soft)" style={{ transition: 'all .25s' }} />
        {SINIR.map((y) => <line key={y} x1="6" x2="354" y1={y} y2={y} stroke="var(--line)" strokeWidth="1.5" strokeDasharray={y === 236 || y === 14 ? undefined : '5 5'} />)}
        <path d="M14 136 C24 136 26 104 36 104 S48 136 58 136 S70 104 80 104 S92 136 102 136 C122 136 128 14 148 14 S178 196 200 196 S216 136 226 136 S238 104 248 104 S260 136 270 136" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" />
        <g fontSize="15" fill="var(--ink)" textAnchor="end">
          <text x="350" y="64">{say(v[0])} L</text><text x="350" y="126">{say(v[1])} L</text><text x="350" y="171">{say(v[2])} L</text><text x="350" y="221">{say(v[3])} L</text>
        </g>
      </svg>
      <div className="mt-2 grid grid-cols-1 gap-2 @md:grid-cols-2">
        {OLCU.map((x, i) => <button key={x.k} type="button" aria-pressed={i === sec} onClick={() => setSec(i)} className={dugme(i === sec)}>{x.ad} <span className="text-[var(--ink-2)]">({x.k})</span></button>)}
      </div>
      <div className="mt-3 min-h-32 rounded-xl bg-[var(--surface-2)] p-4 @md:min-h-24" aria-live="polite">
        <p className="font-semibold">{o.ad}: {say(deger)} L{o.p.length > 1 && <span className="font-normal text-[var(--ink-2)]"> = {o.p.map((i) => say(v[i])).join(' + ')}</span>}</p>
        <p className="mt-1">{o.t}</p>
      </div>

      <h4 className="mt-7 text-lg font-semibold">Ventilasyonu hesapla</h4>
      <p className="text-[var(--ink-2)]">Başlangıç değerleri insan örneğidir: 500 mL, dakikada 12 solunum, 150 mL ölü boşluk.</p>
      {kaydir.map(([id, ad, d, f, a, b, s, bir]) => (
        <div key={id} className="mt-3">
          <div className="flex justify-between gap-2"><label htmlFor={id}>{ad}</label><output htmlFor={id} className="font-semibold tabular-nums">{d} {bir}</output></div>
          <input id={id} type="range" min={a} max={b} step={s} value={d} onChange={(e) => f(+e.target.value)} className="h-10 w-full cursor-pointer accent-[var(--accent)]" />
        </div>
      ))}
      <div className="mt-2 grid gap-2 @md:grid-cols-2" aria-live="polite">
        <div className="rounded-xl border border-[var(--line)] p-3"><p className="text-[var(--ink-2)]">Dakika akciğer volümü = TV × SS</p><p className="text-xl font-bold tabular-nums">{say(tv * ss)} mL/dk</p></div>
        <div className="rounded-xl border border-[var(--line)] p-3"><p className="text-[var(--ink-2)]">Alveolar ventilasyon = (TV − ÖB) × SS</p><p className="text-xl font-bold tabular-nums">{say((tv - ob) * ss)} mL/dk</p></div>
      </div>
    </div>
  )
}
