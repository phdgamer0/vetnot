import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, RotateCcw } from 'lucide-react'

/* Üç kemiğin SAĞ hâli çizilir, sol hâli aynalanır. Çizimler şematiktir. */
type Nokta = { x: number; y: number; ad: string }
type Kemik = { ad: string; bakis: string; kural: string; n: Nokta[]; cizim: React.ReactNode }
const K = { stroke: 'var(--ink-2)', strokeWidth: 2.4, strokeLinejoin: 'round' as const }
const KEMIK: Kemik[] = [
  {
    ad: 'Scapula', bakis: 'Spina scapulae sana bakıyor, margo dorsalis yukarıda.',
    kural: 'Spina scapulae laterale, incisura scapulae craniale bakar. Dış yüz sana dönükken incisura hangi yanında kalıyorsa kemik o taraftandır.',
    n: [{ x: 128, y: 120, ad: 'Spina scapulae' }, { x: 154, y: 196, ad: 'Incisura scapulae' }],
    cizim: <><path d="M34 46 C80 30 160 28 206 42 C216 72 206 110 186 140 C170 166 150 184 150 212 C152 236 176 244 176 264 C172 276 150 270 138 276 C126 282 110 274 96 268 C90 252 100 236 98 212 C94 168 62 118 34 46 Z" fill="var(--c3-soft)" {...K} /><path d="M146 40 C142 100 132 170 122 226 L114 224 C120 160 126 100 132 40 Z" fill="var(--surface-2)" {...K} /><ellipse cx="136" cy="110" rx="9" ry="20" fill="var(--surface-2)" {...K} /></>,
  },
  {
    ad: 'Humerus', bakis: 'Caput humeri sana bakıyor, proximal uç yukarıda.',
    kural: 'Caput humeri sana dönükken tuberculum majus ve tuberositas deltoidea hangi taraftaysa kemik o yöne aittir. İkisi de lateraldedir.',
    n: [{ x: 172, y: 46, ad: 'Tuberculum majus' }, { x: 158, y: 116, ad: 'Tuberositas deltoidea' }],
    cizim: <><path d="M84 44 C70 40 60 52 64 66 C68 80 82 86 86 104 C90 140 92 172 80 206 C70 224 58 236 62 256 C66 274 88 280 100 270 C108 264 122 264 128 272 C140 284 166 278 170 258 C174 238 158 224 150 206 C142 184 142 160 144 142 C152 140 164 136 166 124 C168 112 160 104 158 96 C166 86 184 76 186 56 C188 36 168 28 156 36 Z" fill="var(--c5-soft)" {...K} /><ellipse cx="116" cy="52" rx="44" ry="25" fill="var(--surface)" {...K} /><path d="M100 250 C96 226 106 212 116 212 C128 212 134 228 130 250 C120 260 110 258 100 250 Z" fill="var(--surface-2)" {...K} /></>,
  },
  {
    ad: 'Ön kol, arkadan', bakis: 'Kemiğe caudalden bakıyorsun, olecranon yukarıda.',
    kural: 'Caudalden bakınca tuber olecrani hangi yöne eğimliyse kemik o yöne aittir.',
    n: [{ x: 150, y: 34, ad: 'Tuber olecrani' }],
    cizim: <><path d="M74 96 C70 86 84 80 98 80 C120 78 150 80 158 90 C160 102 146 112 144 128 C142 170 146 214 156 250 C158 266 150 274 138 270 L84 272 C72 272 70 262 74 248 C84 214 88 170 86 130 C84 114 78 106 74 96 Z" fill="var(--c2-soft)" {...K} /><path d="M146 18 C162 14 174 28 168 44 C160 60 144 66 142 84 C142 100 146 112 144 130 C142 170 152 220 162 262 C160 276 148 276 144 266 C132 220 126 170 126 130 C126 104 118 90 122 74 C128 54 132 24 146 18 Z" fill="var(--c6-soft)" {...K} /></>,
  },
  {
    ad: 'Ön kol, üstten', bakis: 'Fovea capitis radii’ye üstten bakıyorsun, tuber olecrani (caudal) yukarıda.',
    kural: 'Fovea capitis radii üzerindeki eklem yüzlerinden geniş olanı medialdedir, tuber olecrani caudaldedir. Bu duruşta geniş yüz hangi taraftaysa kemik o yöne aittir.',
    n: [{ x: 162, y: 212, ad: 'Geniş yüz (medial)' }, { x: 98, y: 50, ad: 'Tuber olecrani (caudal)' }],
    cizim: <><path d="M80 34 C94 20 120 26 128 44 C134 66 126 100 134 128 C140 146 150 156 144 168 C130 180 104 178 94 166 C90 150 98 132 92 108 C86 82 68 56 80 34 Z" fill="var(--c6-soft)" {...K} /><path d="M50 200 C46 178 68 164 96 164 C130 160 190 156 204 186 C214 218 192 246 156 252 C122 258 84 258 66 244 C54 232 50 216 50 200 Z" fill="var(--c2-soft)" {...K} /><path d="M104 166 C100 194 100 226 106 254" fill="none" {...K} /></>,
  },
]
/** 04. bölümde ön kol henüz anlatılmadığı için yalnız scapula ve humerus sorulur. */
const kacKemik = () => (location.hash.includes('/04-') ? 2 : KEMIK.length)
const rast = (e?: { k: number; sag: boolean }) => { const n = kacKemik(); let k = Math.floor(Math.random() * n); if (e && k === e.k) k = (k + 1) % n; return { k, sag: Math.random() < 0.5 } }

export default function YonTayini() {
  const [s, setS] = useState(() => rast()); const [c, setC] = useState<boolean | null>(null); const [ip, setIp] = useState(false); const [p, setP] = useState({ n: 0, d: 0 })
  const b = KEMIK[s.k]; const bitti = c != null; const goster = ip || bitti; const X = (x: number) => (s.sag ? x : 240 - x)
  const sec = (v: boolean) => { if (bitti) return; setC(v); setP({ n: p.n + 1, d: p.d + (v === s.sag ? 1 : 0) }) }
  const sonraki = (k?: number) => { setS(k == null ? rast(s) : { k, sag: Math.random() < 0.5 }); setC(null); setIp(false) }
  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-semibold">Sağ mı, sol mu?</h4>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Kemik seç">
        {KEMIK.slice(0, kacKemik()).map((x, k) => <button key={x.ad} type="button" aria-pressed={k === s.k} onClick={() => sonraki(k)} className={`min-h-10 rounded-full border px-3.5 text-[.95rem] font-medium ${k === s.k ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{x.ad}</button>)}
      </div>
      <div className="grid items-center gap-4 @2xl:grid-cols-[minmax(0,280px)_1fr]">
        <svg viewBox="-20 0 280 300" className="mx-auto w-full max-w-[300px]" role="img" aria-label={`${b.ad} şeması. ${b.bakis}`}>
          <g transform={s.sag ? undefined : 'translate(240 0) scale(-1 1)'}>{b.cizim}</g>
          {goster && b.n.map((n, k) => <g key={n.ad}><circle cx={X(n.x)} cy={n.y} r="11" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2.5" /><text x={X(n.x)} y={n.y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--accent-ust)">{k + 1}</text></g>)}
        </svg>
        <div>
          <p className="leading-snug">{b.bakis} Bu kemik hangi taraftan?</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[false, true].map((v) => { const y = bitti && v === s.sag; const k = c === v && !y; return <button key={String(v)} type="button" disabled={bitti && !y && !k} onClick={() => sec(v)} className="dugme min-h-12 text-lg" style={y ? { background: 'var(--iyi-soft)', borderColor: 'var(--iyi)' } : k ? { background: 'var(--kotu-soft)', borderColor: 'var(--kotu)' } : undefined}>{v ? 'Sağ' : 'Sol'}</button> })}
          </div>
          <div className="mt-3 min-h-44 rounded-lg bg-[var(--surface-2)] p-4 @2xl:min-h-52" aria-live="polite">
            {bitti && <p className={`font-semibold ${c === s.sag ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{c === s.sag ? 'Doğru' : 'Olmadı'}, bu {s.sag ? 'sağ' : 'sol'} kemik.</p>}
            {goster ? <><ol className="mt-1 list-decimal pl-5">{b.n.map((n) => <li key={n.ad}>{n.ad}</li>)}</ol>{bitti && <p className="mt-1.5 leading-snug">{b.kural}</p>}</> : <p className="text-[var(--ink-2)]">Yön belirleyen yapıları bul, sonra karar ver. Takılırsan ipucunu aç.</p>}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {bitti ? <button type="button" className="dugme dugme-ana" onClick={() => sonraki()}>Sonraki<ArrowRight size={18} aria-hidden /></button> : <button type="button" className="dugme" onClick={() => setIp(!ip)}>{ip ? <EyeOff size={17} aria-hidden /> : <Eye size={17} aria-hidden />}{ip ? 'İpucunu kapat' : 'İpucu'}</button>}
              {p.n > 0 && <span className="text-sm text-[var(--ink-2)]">{p.n} soruda {p.d} doğru</span>}
              {p.n > 0 && <button type="button" className="dugme dugme-sade w-11 px-0" aria-label="Puanı sıfırla" onClick={() => setP({ n: 0, d: 0 })}><RotateCcw size={16} aria-hidden /></button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
