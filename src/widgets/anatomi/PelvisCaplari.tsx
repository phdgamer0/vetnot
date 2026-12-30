import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Eye, Shuffle } from 'lucide-react'

type Gorunum = 'yan' | 'on' | 'ust'
type Cap = { id: string; ad: string; kisa: string; g: Gorunum; a: [number, number]; b: [number, number]; uc: string; tanim: string }
const SY: [number, number] = [262, 318]
const PR: [number, number] = [160, 118]
const FP: [number, number] = [262, 113]

const CAPLAR: Cap[] = [
  { id: 'con', ad: 'Diameter conjugata', kisa: 'Conjugata', g: 'yan', a: SY, b: PR, uc: "Symphysis pelvina'nın ön ucu ile promontorium", tanim: "Symphysis'in ön ucundan sacrum'daki promontorium'a çizilen eğik uzunluk." },
  { id: 'ver', ad: 'Diameter verticalis', kisa: 'Verticalis', g: 'yan', a: SY, b: FP, uc: "Symphysis pelvina'nın ön ucu ile sacrum'un facies pelvina'sı", tanim: "Aynı uçtan başlar, ama sacrum'un pelvis'e bakan yüzüne dik uzanır." },
  { id: 'inc', ad: 'Inclinatio pelvis', kisa: 'Inclinatio (açı)', g: 'yan', a: SY, b: PR, uc: 'Conjugata ile verticalis arasındaki açı', tanim: 'Bir uzunluk değil, iki çapın symphysis ucunda yaptığı açıdır.' },
  { id: 'dor', ad: 'Diameter transversa, dorsal', kisa: 'Dorsal', g: 'on', a: [204, 148], b: [316, 148], uc: 'İki ala ossis sacri', tanim: 'Pelvis girişindeki üç enine çaptan üstte olanı.' },
  { id: 'ort', ad: 'Diameter transversa, orta (intermedier)', kisa: 'Orta', g: 'on', a: [166, 236], b: [354, 236], uc: 'İki tuberculum m. psoas minoris', tanim: 'Pelvis girişinin orta düzeyindeki enine çap.' },
  { id: 'ven', ad: 'Diameter transversa, ventral', kisa: 'Ventral', g: 'on', a: [191, 334], b: [329, 334], uc: 'İki eminentia iliopubica', tanim: 'Pelvis girişindeki üç enine çaptan altta olanı.' },
  { id: 'oon', ad: 'Cavum pelvis ön çapı', kisa: 'Ön', g: 'ust', a: [172, 200], b: [348, 200], uc: 'İki incisura ischiadica major', tanim: 'Pelvis boşluğunun ön enine çapı.' },
  { id: 'oor', ad: 'Cavum pelvis orta çapı', kisa: 'Orta', g: 'ust', a: [189, 262], b: [331, 262], uc: 'İki spina ischiadica', tanim: 'Pelvis boşluğunun orta enine çapı.' },
  { id: 'oar', ad: 'Cavum pelvis arka çapı', kisa: 'Arka', g: 'ust', a: [180, 408], b: [340, 408], uc: "İki tuber ischiadicum'un iç kısımları", tanim: 'Pelvis boşluğunun arka enine çapı.' },
]
const GRUP: [string, string[]][] = [
  ["Symphysis'ten sacrum'a", ['con', 'ver', 'inc']],
  ['Apertura pelvis cranialis (giriş)', ['dor', 'ort', 'ven']],
  ['Cavum pelvis (boşluk)', ['oon', 'oor', 'oar']],
]
const GAD: Record<Gorunum, string> = { yan: 'Yandan, ortadan kesilmiş görünüm', on: 'Önden, pelvis girişine bakış', ust: 'Üstten (dorsal) görünüm' }
const bul = (id: string) => CAPLAR.find((c) => c.id === id)!
const CIZGI = { stroke: 'var(--ink-2)', strokeWidth: 2.2, strokeLinejoin: 'round' } as const
const Ayna = ({ children }: { children: ReactNode }) => <><g transform="translate(520 0) scale(-1 1)">{children}</g>{children}</>
const Yon = ({ x, y, t, a = 'middle' }: { x: number; y: number; t: string; a?: 'start' | 'middle' | 'end' }) => <text x={x} y={y} fontSize="17" textAnchor={a} fill="var(--ink-2)">{t}</text>

function Ust() {
  return (
    <g {...CIZGI}>
      <Ayna>
        <path d="M284 34 C291 23 306 27 308 42 C320 74 358 90 408 76 C416 58 431 58 436 72 C454 86 463 108 453 126 C443 135 430 128 420 133 C398 146 388 168 386 190 C385 208 392 224 402 240 C414 254 414 286 400 302 C388 311 374 314 367 326 C360 342 364 360 378 374 C396 388 420 398 427 414 C432 432 418 444 402 440 C374 438 350 434 328 426 C306 418 284 412 260 412 L260 275 C284 275 308 270 331 258 C334 240 343 224 348 208 C351 192 338 180 324 164 C304 134 290 86 284 34 Z" fill="var(--c5-soft)" />
        <ellipse cx="304" cy="329" rx="25" ry="36" transform="rotate(17 304 329)" fill="var(--surface)" />
        <path d="M347 212 C342 228 332 242 331 260 C332 284 348 304 366 328" fill="none" strokeWidth="4" strokeLinecap="round" />
      </Ayna>
      <g stroke="none"><Yon x={260} y={26} t="cranial" /><Yon x={260} y={452} t="caudal" /></g>
    </g>
  )
}
function On() {
  return (
    <g {...CIZGI}>
      <Ayna>
        <path d="M300 74 C316 62 352 62 384 52 C402 46 412 26 430 28 C448 30 450 46 456 62 C466 78 470 92 456 100 C440 106 424 108 412 122 C392 144 380 178 378 212 C376 240 384 262 396 284 C400 298 384 304 374 312 C366 332 356 356 340 358 C324 360 318 350 306 354 C292 360 276 366 260 366 L260 344 C284 344 312 342 328 332 C344 314 354 270 354 236 C354 208 344 188 330 172 C318 160 308 150 304 138 C296 118 294 90 300 74 Z" fill="var(--c5-soft)" />
        <path d="M354 236 C354 270 344 314 328 332" fill="none" strokeWidth="4" strokeLinecap="round" />
      </Ayna>
      <path d="M250 28 C254 20 266 20 270 28 L276 66 L244 66 Z" fill="var(--c3-soft)" />
      <path d="M260 60 C282 60 296 74 312 84 C322 100 322 126 316 148 C304 140 292 134 284 132 C276 140 244 140 236 132 C228 134 216 140 204 148 C198 126 198 100 208 84 C224 74 238 60 260 60 Z" fill="var(--c3-soft)" />
      <path d="M246 78 C250 68 270 68 274 78 C272 88 248 88 246 78 Z" fill="var(--surface)" />
      <ellipse cx="260" cy="112" rx="29" ry="18" fill="var(--c3-soft)" />
      <g stroke="none"><Yon x={332} y={26} t="dorsal" /><Yon x={260} y={394} t="ventral" /></g>
    </g>
  )
}
function Yan() {
  return (
    <g {...CIZGI}>
      <path d="M148 44 C168 12 232 10 240 44 C246 84 270 134 300 186 C314 210 322 230 322 246 C346 258 380 252 408 236 C428 230 436 254 428 278 C416 304 398 314 380 316 L282 332 C262 334 250 322 258 306 C264 290 264 272 258 254 C246 222 214 154 186 112 C166 92 146 70 148 44 Z" fill="var(--surface-2)" />
      <ellipse cx="336" cy="288" rx="30" ry="14" transform="rotate(-10 336 288)" fill="var(--surface)" />
      <path d="M66 64 L142 60 C146 74 150 98 156 116 L74 114 C68 98 66 80 66 64 Z M90 63 L96 22 C104 16 116 16 120 24 L124 61 Z" fill="var(--c3-soft)" />
      <path d="M150 64 L364 84 C370 92 370 104 366 112 C330 112 292 112 262 113 C226 114 192 116 160 118 C154 100 150 82 150 64 Z M166 66 L176 34 C184 28 194 30 196 38 L200 69 Z M218 71 L230 44 C238 38 246 40 248 48 L250 74 Z M268 75 L280 54 C288 50 294 52 296 58 L298 78 Z M314 79 L324 64 C332 60 338 62 340 68 L341 82 Z" fill="var(--c4-soft)" />
      <path d="M374 88 L402 96 L400 118 L372 112 Z M408 100 L430 112 L426 130 L406 120 Z M434 116 L450 130 L444 144 L430 133 Z" fill="var(--c3-soft)" />
      <path d="M262 318 C266 306 286 308 304 306 L388 296 C404 294 410 306 402 314 C394 322 300 336 280 336 C266 336 258 328 262 318 Z" fill="var(--c2-soft)" />
      <g stroke="none"><Yon x={56} y={214} t="cranial" a="start" /><Yon x={464} y={214} t="caudal" a="end" /><Yon x={345} y={362} t="symphysis pelvina" /><Yon x={258} y={98} t="sacrum" /></g>
    </g>
  )
}

export default function PelvisCaplari() {
  const [sec, setSec] = useState('con'); const [sinav, setSinav] = useState(false); const [cevap, setCevap] = useState<string | null>(null); const [puan, setPuan] = useState<[number, number]>([0, 0])
  const sade = useReducedMotion(); const c = bul(sec); const kapali = sinav && cevap == null
  const yeni = () => { const L = CAPLAR.filter((x) => x.id !== sec); setSec(L[Math.floor(Math.random() * L.length)].id); setCevap(null) }
  const bas = (id: string) => {
    if (!sinav) return setSec(id)
    if (cevap != null) return
    setCevap(id); setPuan(([d, n]) => [d + (id === sec ? 1 : 0), n + 1])
  }
  const cizgiler: { a: [number, number]; b: [number, number] }[] = c.id === 'inc' ? [{ a: SY, b: PR }, { a: SY, b: FP }] : [{ a: c.a, b: c.b }]
  const kutu = c.g === 'yan' ? '50 8 420 366' : c.g === 'on' ? '50 8 420 394' : '50 8 420 452'
  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-semibold">Pelvis çaplarını seç ve gör</h4>
      <p className="text-[var(--ink-2)]">{sinav ? 'Çizimdeki çizgi hangi çap? Aşağıdan adını seç.' : 'Bir çapa dokun. Çizgi iki uç noktasını birleştirir.'} Çizimler şematiktir.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!sinav} onClick={() => { setSinav(false); setCevap(null) }} className={`flex min-h-11 items-center gap-2 rounded-lg border px-3.5 font-medium ${!sinav ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)]'}`}><Eye size={17} aria-hidden="true" />İncele</button>
        <button type="button" aria-pressed={sinav} onClick={() => { setSinav(true); setPuan([0, 0]); yeni() }} className={`flex min-h-11 items-center gap-2 rounded-lg border px-3.5 font-medium ${sinav ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)]'}`}><Shuffle size={17} aria-hidden="true" />Tahmin et</button>
        {sinav && puan[1] > 0 && <span className="flex min-h-11 items-center text-[var(--ink-2)] tabular-nums">{puan[1]} sorudan {puan[0]} doğru</span>}
      </div>
      <div className="mt-4 grid gap-5 @2xl:grid-cols-2">
        <div>
          <p className="mb-1 text-center text-sm text-[var(--ink-2)]">{GAD[c.g]}</p>
          <svg viewBox={kutu} className="mx-auto w-full" style={{ maxHeight: 400 }} role="img" aria-label={kapali ? `${GAD[c.g]}, adı sorulan çap çizili` : `${c.ad}: ${c.uc}`}>
            {c.g === 'yan' ? <Yan /> : c.g === 'on' ? <On /> : <Ust />}
            {c.id === 'inc' && <path d="M262 318 L262 236 A82 82 0 0 0 224.700 245 Z" fill="var(--accent)" fillOpacity=".25" />}
            {cizgiler.map((z) => (
              <g key={c.id + z.b.join()}>
                <motion.line x1={z.a[0]} y1={z.a[1]} x2={z.b[0]} y2={z.b[1]} stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" initial={sade ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5 }} />
                {[z.a, z.b].map((p) => <circle key={p.join()} cx={p[0]} cy={p[1]} r="8.500" fill="var(--surface)" stroke="var(--accent)" strokeWidth="4" />)}
              </g>
            ))}
          </svg>
        </div>
        <div>
          {GRUP.map(([ad, L]) => (
            <fieldset key={ad} className="mb-3">
              <legend className="mb-1.5 text-[.95rem] font-medium">{ad}</legend>
              <div className="flex flex-wrap gap-2">
                {L.map((id) => { const x = bul(id); const s = !sinav ? id === sec : cevap != null && id === sec; const y = sinav && cevap === id && id !== sec; return (
                  <button key={id} type="button" aria-pressed={s} onClick={() => bas(id)} className={`min-h-11 rounded-lg border px-3 text-[.97rem] font-medium transition-colors ${s ? (sinav ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : 'border-[var(--accent)] bg-[var(--accent-soft)]') : y ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink-2)]'}`}>{x.kisa}</button>
                ) })}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
      <div className="mt-2 min-h-36 rounded-lg bg-[var(--surface-2)] p-4 @md:min-h-28" aria-live="polite">
        {kapali ? <p className="text-[var(--ink-2)]">Çizginin hangi görünümde ve hangi yapılar arasında olduğuna bak, sonra seçimini yap.</p> : (
          <>
            {sinav && <p className={`mb-1 font-medium ${cevap === sec ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{cevap === sec ? 'Doğru.' : `Olmadı, seçtiğin: ${bul(cevap!).ad}.`}</p>}
            <p className="font-semibold">{c.ad}</p>
            <p className="mt-1"><span className="text-[var(--ink-2)]">{c.id === 'inc' ? 'Tanım: ' : 'Uç noktalar: '}</span>{c.uc}</p>
            <p className="mt-1">{c.tanim}</p>
            {sinav && <button type="button" onClick={yeni} className="mt-3 min-h-11 rounded-lg border border-[var(--accent)] px-4 font-medium">Yeni çap</button>}
          </>
        )}
      </div>
    </div>
  )
}
