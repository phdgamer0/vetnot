import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Durak = { ad: string; x: number; y: number; ortam: string; hacim: string; alinan: string; metin: string }
const D: Durak[] = [
  { ad: 'Glomerulus ve Bowman kapsülü', x: 62, y: 62, ortam: 'Korteks, 300', hacim: '125', alinan: 'Süzülme var, geri emilim yok', metin: 'Kan basıncı plazmayı süzer. Oluşan filtratın içeriği, proteinler dışında plazmayla aynıdır.' },
  { ad: 'Proksimal tubul', x: 142, y: 62, ortam: 'Korteks, 300', hacim: '125 → yaklaşık 44', alinan: 'Su, Na⁺ ve Cl⁻’nin %65’i, glikozun %100’ü, amino asitler', metin: 'Na⁺-K⁺ ATPaz bazal yüzden Na⁺ pompalar. Su ozmotik dengeyi, Cl⁻ elektriksel dengeyi sağlamak için Na⁺’u izler.' },
  { ad: 'Henle kulpunun inen kolu', x: 178, y: 160, ortam: 'Medulla, 300’den 1200’e', hacim: 'azalıyor', alinan: 'Yalnızca su', metin: 'Suya geçirgen, solütlere geçirgen değildir. Filtrat yoğun ortama indikçe su kaybeder ve koyulaşır.' },
  { ad: 'Henle kulpunun dibi', x: 200, y: 246, ortam: 'Medulla, 1200', hacim: 'azalmış', alinan: 'Kulbun dönüş noktası', metin: 'Filtratın yoğunluğu burada en yüksek değerine, 1200 mOsm’e ulaşır.' },
  { ad: 'Henle kulpunun çıkan kolu', x: 222, y: 160, ortam: 'Medulla, 1200’den 300’e', hacim: 'değişmez', alinan: 'Na⁺, K⁺ ve Cl⁻', metin: 'Solütlere geçirgen, suya geçirgen değildir. Tuz çıkar, su içeride kalır, filtratın yoğunluğu azalır.' },
  { ad: 'Distal tubul', x: 262, y: 62, ortam: 'Korteks, 300', hacim: 'yaklaşık 16', alinan: 'Vücudun ihtiyacı kadar su', metin: 'Gelen miktar idrar için hâlâ çok yüksektir. Suyun geri emilimini burada ADH ayarlar.' },
  { ad: 'Toplama kanalı', x: 322, y: 200, ortam: 'Korteksten medullaya', hacim: '', alinan: 'Su (ADH), bikarbonat (interkale hücreler)', metin: '' },
]
const YOL = 'M62 62 H118 C130 40 142 90 154 62 C166 36 178 70 178 90 V228 C178 254 222 254 222 228 V90 C222 60 236 40 248 62 C260 88 272 40 284 62 H322 V262'

export default function Nefron() {
  const [i, setI] = useState(0); const [adh, setAdh] = useState(true); const sade = useReducedMotion(); const d = D[i]
  const son = i === D.length - 1
  const dug = 'flex min-h-11 items-center gap-1 rounded-lg border border-[var(--line)] px-4 font-medium cursor-pointer hover:border-[var(--ink-2)] disabled:opacity-40 disabled:cursor-default'
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Filtratla birlikte nefronu gez</h4>
      <p className="text-[var(--ink-2)]">Bir bölüme dokun ya da İleri düğmesini kullan. Sayılar insana ait dakika değerleridir.</p>
      <svg viewBox="0 0 360 290" className="mx-auto mt-3 w-full max-w-lg" role="img" aria-label={`Nefron şeması, seçili bölüm: ${d.ad}`}>
        <rect x="0" y="0" width="360" height="104" rx="10" fill="var(--c3-soft)" /><rect x="0" y="104" width="360" height="186" rx="10" fill="var(--c4-soft)" />
        <text x="8" y="20" fontSize="14" fill="var(--ink)">Korteks</text><text x="8" y="124" fontSize="14" fill="var(--ink)">Medulla</text>
        {[[134, 400], [162, 600], [190, 800], [218, 1000], [246, 1200]].map(([y, m]) => <g key={m}><line x1="60" x2="352" y1={y - 5} y2={y - 5} stroke="var(--line)" strokeDasharray="4 5" /><text x="100" y={y} fontSize="14" fill="var(--ink-2)" textAnchor="end">{m}</text></g>)}
        <path d={YOL} fill="none" stroke="var(--ink-2)" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" /><path d={YOL} fill="none" stroke="var(--surface)" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="62" cy="62" r="25" fill="var(--surface)" stroke="var(--ink-2)" strokeWidth="2.5" /><path d="M50 52 C74 42 78 60 58 62 C44 64 52 82 74 72" fill="none" stroke="var(--c4)" strokeWidth="5" strokeLinecap="round" />
        {D.map((x, k) => <circle key={x.ad} cx={x.x} cy={x.y} r="5" fill={k === i ? 'transparent' : 'var(--ink-2)'} />)}
        <motion.circle r="10" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" initial={false} animate={{ cx: d.x, cy: d.y }} transition={{ duration: sade ? 0 : 0.45 }} />
      </svg>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" className={dug} disabled={i === 0} onClick={() => setI(i - 1)}><ChevronLeft size={18} aria-hidden="true" />Geri</button>
        <span className="text-[var(--ink-2)] tabular-nums">{i + 1} / {D.length}</span>
        <button type="button" className={dug} disabled={son} onClick={() => setI(i + 1)}>İleri<ChevronRight size={18} aria-hidden="true" /></button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Nefron bölümleri">
        {D.map((x, k) => <button key={x.ad} type="button" aria-pressed={k === i} aria-label={x.ad} onClick={() => setI(k)} className={`min-h-11 min-w-11 cursor-pointer rounded-lg border font-semibold ${k === i ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{k + 1}</button>)}
      </div>
      <div className="mt-3 min-h-64 rounded-xl bg-[var(--surface-2)] p-4 @md:min-h-52" aria-live="polite">
        <p className="font-semibold">{i + 1}. {d.ad}</p>
        <dl className="mt-2 grid gap-x-4 gap-y-1 @md:grid-cols-[auto_1fr]">
          <dt className="text-[var(--ink-2)]">Çevre (mOsm)</dt><dd>{d.ortam}</dd>
          <dt className="text-[var(--ink-2)]">Filtrat (mL/dk)</dt><dd>{son ? (adh ? 'çok azalır' : 'yüksek kalır') : d.hacim}</dd>
          <dt className="text-[var(--ink-2)]">Geri emilen</dt><dd>{d.alinan}</dd>
        </dl>
        <p className="mt-2">{son ? (adh ? 'ADH yüksek: su kanalları açılır, su geri emilir. Az ve yoğun idrar çıkar.' : 'ADH düşük: su geri emilemez. Bol ve seyreltik idrar çıkar.') : d.metin}</p>
        {i >= 5 && <button type="button" aria-pressed={adh} onClick={() => { setAdh(!adh); setI(6) }} className="mt-3 min-h-11 cursor-pointer rounded-lg border border-[var(--accent)] px-4 font-medium">ADH: {adh ? 'yüksek' : 'düşük'} (değiştir)</button>}
      </div>
    </div>
  )
}
