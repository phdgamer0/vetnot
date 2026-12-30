import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { Eye, Play, Shuffle } from 'lucide-react'

type Ad = 'Flexion' | 'Extension' | 'Abduction' | 'Adduction' | 'Pronation' | 'Supination' | 'Circumduction' | 'Rotation'
const H: Record<Ad, { tanim: string; ornek: string; tersi?: Ad; gor: string }> = {
  Flexion: { tanim: 'Eklem açısı küçülür.', ornek: 'Dirseğin bükülmesi ya da dizin bükülüp bacağın arkaya çekilmesi.', tersi: 'Extension', gor: 'Diz eklemi, yandan' },
  Extension: { tanim: 'Eklem açısı büyür, uzuv uzatılır.', ornek: 'Dirseğin ya da dizin açılıp uzvun düz hâle gelmesi.', tersi: 'Flexion', gor: 'Diz eklemi, yandan' },
  Abduction: { tanim: 'Uzuv vücudun orta hattından uzaklaşır.', ornek: 'Bacağın yana doğru açılması.', tersi: 'Adduction', gor: 'Arka bacaklar, arkadan' },
  Adduction: { tanim: 'Uzuv vücudun orta hattına yaklaşır.', ornek: 'Yana açılmış bacağın gövdeye doğru kapanması.', tersi: 'Abduction', gor: 'Arka bacaklar, arkadan' },
  Pronation: { tanim: 'Ön kol ya da ayak içe doğru döner.', ornek: 'Avuç içinin aşağı bakacak biçimde çevrilmesi.', tersi: 'Supination', gor: 'Ön kol ve pati, üstten' },
  Supination: { tanim: 'Ön kol ya da ayak dışa doğru döner.', ornek: 'Avuç içinin yukarı bakacak biçimde çevrilmesi.', tersi: 'Pronation', gor: 'Ön kol ve pati, üstten' },
  Circumduction: { tanim: 'Uzuv, eklem merkezi sabit kalarak bir koni çizer.', ornek: 'Flexion, extension, abduction ve adduction arka arkaya yapılır.', gor: 'Kalça ekleminden sarkan bacak, yandan' },
  Rotation: { tanim: 'Kemik kendi ekseni etrafında döner.', ornek: "Atlas'ın dens etrafında dönmesiyle başın sağa ya da sola çevrilmesi.", gor: "Baş ve atlas, üstten (mavi nokta: dens)" },
}
const ADLAR = Object.keys(H) as Ad[]
const kemik = { fill: 'var(--c3-soft)', stroke: 'var(--ink-2)', strokeWidth: 2.4, strokeLinejoin: 'round' } as const
const kari = (a: number, b: number, t: number) => a + (b - a) * t

/** İki ucu yuvarlak, ortası dar kemik: (0,0) noktasından aşağı doğru çizilir. */
const uzun = (l: number, g = 9, u = 14) => `M${-u} 0 C${-u} ${-u * 1.2} ${u} ${-u * 1.2} ${u} 0 C${u} ${u} ${g} ${u} ${g} ${u * 1.6} L${g} ${l - u * 1.6} C${g} ${l - u} ${u} ${l - u} ${u} ${l} C${u} ${l + u} ${-u} ${l + u} ${-u} ${l} C${-u} ${l - u} ${-g} ${l - u} ${-g} ${l - u * 1.6} L${-g} ${u * 1.6} C${-g} ${u} ${-u} ${u} ${-u} 0 Z`

function Diz({ p, soluk }: { p: number; soluk?: boolean }) {
  const a = kari(-20, -108, p); const f = ((90 + a) * Math.PI) / 180
  return (
    <g opacity={soluk ? .28 : 1} transform="translate(22 0) scale(.88)">
      {!soluk && <path d={`M150 140 L166.1 87.4 A55 55 0 0 1 ${150 + 55 * Math.cos(f)} ${140 + 55 * Math.sin(f)} Z`} fill="var(--accent)" fillOpacity=".3" />}
      <g transform={`translate(150 140) rotate(${a})`}>
        <path d={uzun(104)} {...kemik} fill="var(--c2-soft)" />
        <g transform={`translate(0 118) rotate(${kari(24, 60, p)})`}><path d="M9 -8 C4 -14 -8 -12 -10 -4 L-10 44 C-24 48 -40 54 -42 64 C-42 72 6 72 12 66 C14 40 12 10 9 -8 Z" {...kemik} fill="var(--c1-soft)" /></g>
      </g>
      {!soluk && <g transform="translate(180 42) rotate(17)"><path d={uzun(92)} {...kemik} /><circle cy="0" r="20" {...kemik} fill="var(--c5-soft)" /></g>}
    </g>
  )
}
function Bacaklar({ p, soluk }: { p: number; soluk?: boolean }) {
  const b = (x: number, d: number) => <g transform={`translate(${x} 96) rotate(${d})`}><path d={uzun(76)} {...kemik} /><g transform="translate(0 96)"><path d={uzun(62, 7, 11)} {...kemik} fill="var(--c2-soft)" /></g><path d="M-13 174 C-8 166 8 166 13 174 L15 190 H-15 Z" {...kemik} fill="var(--c1-soft)" /></g>
  if (soluk) return <g opacity=".28">{b(222, kari(-2, -38, p))}</g>
  return (
    <g>
      <path d="M96 84 C100 34 142 18 180 18 C218 18 260 34 264 84 C250 104 220 100 206 92 C196 104 164 104 154 92 C140 100 110 104 96 84 Z" fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth="2.4" />
      <path d="M180 8 V292" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="7 6" />
      {b(138, 2)}{b(222, kari(-2, -38, p))}
    </g>
  )
}
function Kol({ p, soluk }: { p: number; soluk?: boolean }) {
  const f = Math.PI * p; const c = Math.cos(f); const y = 150 + 30 * c; const k = Math.abs(c) < .16 ? .16 * (c < 0 ? -1 : 1) : c
  if (soluk) return null
  return (
    <g>
      <g fontSize="15" fill="var(--ink-2)"><text x="96" y="122">ulna</text><text x="96" y="208">radius</text></g>
      <path d="M34 122 C22 134 22 166 34 178 L64 174 L64 126 Z" {...kemik} fill="var(--c5-soft)" />
      <path d="M62 132 L212 136 C222 138 222 160 212 162 L62 150 C54 146 54 136 62 132 Z" {...kemik} />
      <path d={`M60 158 C110 ${kari(158, 164, p)} 160 ${y + 8 * p} 210 ${y - 9} C222 ${y - 8} 222 ${y + 8} 212 ${y + 9} C164 ${y + 14} 108 ${kari(180, 186, p)} 60 174 C54 170 54 162 60 158 Z`} {...kemik} fill="var(--c2-soft)" />
      <g transform={`translate(224 150) scale(1 ${k})`}>
        <path d="M-6 -30 C14 -46 40 -46 52 -40 C70 -52 96 -48 98 -36 C100 -28 92 -24 82 -22 C104 -24 118 -18 118 -8 C118 0 108 2 98 2 C112 4 116 14 110 20 C102 28 88 24 80 22 C90 30 90 42 78 44 C64 46 50 40 44 38 C24 44 4 40 -6 30 Z" {...kemik} fill="var(--c1-soft)" />
        {c > 0 ? <g fill="var(--c4)"><ellipse cx="32" cy="0" rx="20" ry="17" /><ellipse cx="80" cy="-36" rx="9" ry="6" /><ellipse cx="98" cy="-10" rx="10" ry="6" /><ellipse cx="94" cy="13" rx="9" ry="6" /><ellipse cx="66" cy="33" rx="9" ry="6" /></g>
          : <g stroke="var(--ink-2)" strokeWidth="2.4" fill="none"><path d="M98 -36 L112 -40 M118 -8 L132 -9 M110 20 L123 25 M78 44 L88 53" strokeWidth="5" strokeLinecap="round" /><path d="M20 -28 L62 -32 M22 -9 L74 -10 M22 9 L72 12 M20 25 L52 30" /></g>}
      </g>
    </g>
  )
}
function Koni({ p, soluk }: { p: number; soluk?: boolean }) {
  if (soluk) return null
  const f = Math.PI + 2 * Math.PI * p; const x = 180 + 96 * Math.cos(f); const y = 226 - 30 * Math.sin(f); const L = Math.hypot(x - 180, y - 60); const a = (Math.atan2(x - 180, y - 60) * -180) / Math.PI
  const arka = Math.sin(f) > .05; const bacak = <g transform={`translate(180 60) rotate(${a}) scale(1 ${L / 176})`}><path d={uzun(84)} {...kemik} /><g transform="translate(0 106)"><path d={uzun(56, 7, 11)} {...kemik} fill="var(--c2-soft)" /></g></g>
  return (
    <g>
      <path d="M180 60 L84 226 A96 30 0 0 0 276 226 Z" fill="var(--accent-soft)" opacity=".55" />
      {arka && bacak}
      <ellipse cx="180" cy="226" rx="96" ry="30" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="8 6" />
      {!arka && bacak}
      <path d="M150 50 C152 26 208 26 210 50 C206 72 154 72 150 50 Z" {...kemik} fill="var(--c5-soft)" />
      <circle cx={x} cy={y} r="8" fill="var(--accent)" />
    </g>
  )
}
function Bas({ p, soluk }: { p: number; soluk?: boolean }) {
  const a = kari(-34, 34, p)
  return (
    <g opacity={soluk ? .22 : 1}>
      {!soluk && <path d="M152 292 L156 236 C160 226 200 226 204 236 L208 292 Z" {...kemik} />}
      <g transform={`rotate(${a} 180 206)`}>
        <path d="M150 176 C132 150 134 104 152 78 C160 48 166 24 180 20 C194 24 200 48 208 78 C226 104 228 150 210 176 C196 186 164 186 150 176 Z" {...kemik} fill="var(--surface-2)" />
        <path d="M152 88 C140 74 128 76 124 90 C130 106 142 112 150 106 Z M208 88 C220 74 232 76 236 90 C230 106 218 112 210 106 Z" {...kemik} fill="var(--surface-2)" />
        <path d="M144 190 C116 182 92 192 92 212 C98 232 126 232 146 224 C166 236 194 236 214 224 C234 232 262 232 268 212 C268 192 244 182 216 190 C196 180 164 180 144 190 Z" {...kemik} fill="var(--c5-soft)" />
      </g>
      {!soluk && <text x="180" y="276" fontSize="15" fill="var(--ink)" textAnchor="middle">axis</text>}
      {!soluk && <circle cx="180" cy="207" r="13" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />}
    </g>
  )
}
/** t: hareketin ilerleyişi (0 başlangıç, 1 bitiş). Zıt hareketler aynı çizimin tersidir. */
function Sahne({ ad, t }: { ad: Ad; t: number }) {
  const ters = ad === 'Extension' || ad === 'Adduction' || ad === 'Supination'; const p = ters ? 1 - t : t; const p0 = ters ? 1 : 0
  const C = ad === 'Flexion' || ad === 'Extension' ? Diz : ad === 'Abduction' || ad === 'Adduction' ? Bacaklar : ad === 'Pronation' || ad === 'Supination' ? Kol : ad === 'Rotation' ? Bas : Koni
  return <><C p={p0} soluk /><C p={p} /></>
}

export default function EklemHareketi() {
  const sade = useReducedMotion(); const [ad, setAd] = useState<Ad>('Flexion'); const [t, setT] = useState(0); const [sinav, setSinav] = useState(false); const [cevap, setCevap] = useState<Ad | null>(null); const [puan, setPuan] = useState<[number, number]>([0, 0])
  const dur = useRef<{ stop: () => void } | null>(null)
  const oynat = (x: Ad) => { dur.current?.stop(); if (sade) { setT(1); return } setT(0); dur.current = animate(0, 1, { duration: x === 'Circumduction' ? 3.2 : 1.7, ease: 'easeInOut', onUpdate: setT }) }
  useEffect(() => () => dur.current?.stop(), [])
  const sec = (x: Ad) => { setAd(x); oynat(x) }
  const yeni = (once: Ad) => { const L = ADLAR.filter((x) => x !== once); setCevap(null); sec(L[Math.floor(Math.random() * L.length)]) }
  const bas = (x: Ad) => { if (!sinav) return sec(x); if (cevap) return; setCevap(x); setPuan(([d, n]) => [d + (x === ad ? 1 : 0), n + 1]) }
  const h = H[ad]; const gizli = sinav && !cevap; const koni = ad === 'Circumduction'
  const anlik = koni ? ['flexion', 'abduction', 'extension', 'adduction'][Math.floor(((t * 4 + .5) % 4))] : null
  const sekme = (a: boolean) => `flex min-h-11 items-center gap-2 rounded-lg border px-3.5 font-medium ${a ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)]'}`
  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-semibold">Eklem hareketlerini oynat</h4>
      <p className="text-[var(--ink-2)]">{sinav ? 'Hareketi izle, sonra adını seç. Soluk çizim başlangıç yeridir.' : 'Bir hareket seç ya da kaydırıcıyla kendin yaptır. Soluk çizim başlangıç yeridir.'} Çizimler şematiktir.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!sinav} className={sekme(!sinav)} onClick={() => { setSinav(false); setCevap(null) }}><Eye size={17} aria-hidden="true" />İncele</button>
        <button type="button" aria-pressed={sinav} className={sekme(sinav)} onClick={() => { setSinav(true); setPuan([0, 0]); yeni(ad) }}><Shuffle size={17} aria-hidden="true" />Hareketi tanı</button>
        {sinav && puan[1] > 0 && <span className="flex min-h-11 items-center text-[var(--ink-2)] tabular-nums">{puan[1]} sorudan {puan[0]} doğru</span>}
      </div>
      <div className="mt-4 grid gap-5 @2xl:grid-cols-2">
        <div>
          <p className="mb-1 text-center text-sm text-[var(--ink-2)]">{h.gor}</p>
          <svg viewBox="0 0 360 300" className="mx-auto w-full" style={{ maxHeight: 330 }} role="img" aria-label={gizli ? `${h.gor}, adı sorulan hareket oynuyor` : `${ad}: ${h.tanim}`}>
            <Sahne ad={ad} t={t} />
            {koni && <g fontSize="15" fill="var(--ink-2)" textAnchor="middle"><text x="36" y="231">öne</text><text x="326" y="231">arkaya</text><text x="180" y="284">yana (dışa)</text></g>}
            {(ad === 'Abduction' || ad === 'Adduction') && <text x="172" y="13" fontSize="15" fill="var(--ink-2)" textAnchor="end">orta hat</text>}
          </svg>
          <div className="mt-1 flex items-center gap-3">
            <button type="button" onClick={() => oynat(ad)} className="flex min-h-11 items-center gap-2 rounded-lg border border-[var(--accent)] px-3.5 font-medium"><Play size={16} aria-hidden="true" />Oynat</button>
            <label className="min-w-0 flex-1"><span className="sr-only">Hareketi elle ilerlet</span><input type="range" min={0} max={100} value={Math.round(t * 100)} onChange={(e) => { dur.current?.stop(); setT(+e.target.value / 100) }} className="h-11 w-full cursor-pointer accent-[var(--accent)]" /></label>
          </div>
        </div>
        <div className="grid h-fit grid-cols-2 gap-2" role="group" aria-label="Hareketler">
          {ADLAR.map((x) => { const s = sinav ? !!cevap && x === ad : x === ad; const y = sinav && cevap === x && x !== ad; return (
            <button key={x} type="button" aria-pressed={s} onClick={() => bas(x)} className={`min-h-11 rounded-lg border px-3 text-left font-medium transition-colors ${s ? (sinav ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : 'border-[var(--accent)] bg-[var(--accent-soft)]') : y ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink-2)]'}`}>{x}</button>) })}
        </div>
      </div>
      <div className="mt-4 min-h-36 rounded-lg bg-[var(--surface-2)] p-4 @md:min-h-28" aria-live="polite">
        {gizli ? <p className="text-[var(--ink-2)]">Hangi parça hareket ediyor, hangi yöne gidiyor? Kaçırdıysan Oynat'a yeniden bas.</p> : (
          <>
            {sinav && <p className={`mb-1 font-medium ${cevap === ad ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{cevap === ad ? 'Doğru.' : `Olmadı, seçtiğin: ${cevap}.`}</p>}
            <p className="font-semibold">{ad}{anlik && !sinav && <span className="font-normal text-[var(--ink-2)]"> (şu an: {anlik})</span>}</p>
            <p className="mt-1">{h.tanim} {h.tersi && <span className="text-[var(--ink-2)]">Tersi: {h.tersi}.</span>}</p>
            <p className="mt-1"><span className="text-[var(--ink-2)]">Örnek: </span>{h.ornek}</p>
            {sinav && <button type="button" onClick={() => yeni(ad)} className="mt-3 min-h-11 rounded-lg border border-[var(--accent)] px-4 font-medium">Yeni hareket</button>}
          </>
        )}
      </div>
    </div>
  )
}
