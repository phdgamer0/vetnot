import { useState } from 'react'
import { ArrowRight, Target, X } from 'lucide-react'

type D = 'medianum' | 'sagittale' | 'transversale' | 'horizontale'
const DUZLEM: Record<D, { ad: string; renk: string; tanim: string; ayirir: string; ek: [string, string]; kaydir?: [string, string] }> = {
  medianum: { ad: 'Planum medianum', renk: 'var(--c1)', tanim: 'Baştan kuyruğa, sırttan karna doğru ve tam ortadan geçer.', ayirir: 'Sağ ile solu', ek: ['Terimleri', 'median, medialis, lateralis'] },
  sagittale: { ad: 'Planum sagittale', renk: 'var(--c5)', tanim: 'Baştan kuyruğa, sırttan karna doğru, planum medianum’a paralel geçer.', ayirir: 'İçte kalanla (medialis) dışta kalanı (lateralis)', ek: ['Terimleri', 'sagitta, sagittalis'], kaydir: ['Sağ', 'Sol'] },
  transversale: { ad: 'Planum transversale', renk: 'var(--c4)', tanim: 'Sırttan karna, sağdan sola ya da soldan sağa geçer.', ayirir: 'Baş tarafı ile kuyruk tarafını', ek: ['Öteki adı', 'planum transversum'], kaydir: ['Baş', 'Kuyruk'] },
  horizontale: { ad: 'Planum horizontale', renk: 'var(--c6)', tanim: 'Sırta paralel olarak baştan kuyruğa, sağdan sola ya da soldan sağa geçen yatay düzlemdir.', ayirir: 'Sırt tarafı ile karın tarafını', ek: ['Terimi', 'horizontalis (yatay olan)'], kaydir: ['Sırt', 'Karın'] },
}
const SIRA: D[] = ['medianum', 'sagittale', 'transversale', 'horizontale']

/* Aynı hayvan üç yönden: yandan, önden, üstten (şematik). */
const YAN = 'M50 134 C46 126 48 116 56 110 C72 98 88 82 104 70 C110 64 118 61 128 62 C146 68 176 90 214 96 C256 102 306 100 350 94 C384 90 414 92 432 106 C444 118 448 140 450 164 C452 186 452 206 446 226 C443 231 438 229 439 222 C441 200 440 178 436 158 C437 172 435 184 429 194 C425 206 431 214 433 224 C433 244 426 258 425 274 L425 290 L429 304 L404 304 L407 290 C407 274 411 256 410 240 C408 228 398 216 388 206 C376 196 368 190 362 182 C320 198 276 204 236 196 C232 212 226 226 224 242 C223 258 222 274 221 290 L224 304 L200 304 L203 290 C203 274 202 258 201 242 C199 224 196 208 190 194 C178 186 170 172 164 158 C156 144 142 136 128 136 C112 138 98 144 84 146 C68 148 54 146 50 134 Z'
const YAN_ARKA = 'M222 186 C226 210 232 226 232 242 C232 258 231 274 230 290 L227 304 L250 304 L248 290 C249 274 251 258 251 242 C251 224 256 208 262 192 Z M352 176 C362 196 378 208 382 224 C386 240 380 256 379 272 L378 290 L375 304 L398 304 L396 290 C398 272 402 256 404 240 L412 190 Z M116 66 C112 52 116 42 124 36 C130 46 132 56 130 68 Z'
const ON = 'M60 70 C36 74 26 96 28 122 C29 138 33 150 38 158 C39 178 40 196 40 212 L36 226 L60 226 L57 212 C58 196 60 180 64 168 C74 172 86 172 96 168 C100 180 102 196 103 212 L100 226 L124 226 L120 212 C120 196 121 178 122 158 C127 150 131 138 132 122 C134 96 124 74 100 70 Z'
const YAN_GOVDE = 'M50 134 C46 126 48 116 56 110 C72 98 88 82 104 70 C110 64 118 61 128 62 C146 68 176 90 214 96 C256 102 306 100 350 94 C384 90 414 92 432 106 C444 118 448 140 450 164 C452 186 452 206 446 226 C443 231 438 229 439 222 C441 200 440 178 436 158 C436 172 432 184 422 190 C402 200 380 194 362 182 C320 198 276 204 236 196 C218 200 204 200 190 194 C178 186 170 172 164 158 C156 144 142 136 128 136 C112 138 98 144 84 146 C68 148 54 146 50 134 Z'
const ON_GOVDE = 'M60 70 C36 74 26 96 28 122 C29 138 33 150 38 158 C46 166 54 169 64 168 C74 172 86 172 96 168 C106 169 114 166 122 158 C127 150 131 138 132 122 C134 96 124 74 100 70 Z'
const ON_BAS = 'M62 34 C58 48 60 62 65 76 C69 88 69 98 71 106 C74 114 86 114 89 106 C91 98 91 88 95 76 C100 62 102 48 98 34 C90 26 70 26 62 34 Z M60 38 C48 36 40 28 36 16 C50 16 60 22 65 32 Z M100 38 C112 36 120 28 124 16 C110 16 100 22 95 32 Z'
const UST = 'M6 60 C8 50 18 46 30 45 C42 42 50 42 60 46 C74 48 84 48 94 40 C108 30 134 30 154 34 C176 38 198 34 214 36 C232 38 240 48 242 58 L262 58 C266 59 266 63 262 64 L242 64 C240 74 232 84 214 86 C198 88 176 84 154 88 C134 92 108 92 94 82 C84 74 74 74 60 76 C50 80 42 80 30 77 C18 76 8 72 6 60 Z'
const UST_KULAK = 'M56 46 C56 34 62 26 72 24 C74 34 72 42 66 49 Z M56 76 C56 88 62 96 72 98 C74 88 72 80 66 73 Z'

function Sekil({ d, k }: { d: D; k: number }) {
  const r = DUZLEM[d].renk; const yuzey = { fill: r, fillOpacity: 0.42, stroke: r, strokeWidth: 3 }; const cizgi = { stroke: r, strokeWidth: 5, strokeLinecap: 'round' as const }
  const boyuna = d === 'medianum' || d === 'sagittale'; const s = d === 'medianum' ? 0 : k
  const govde = { fill: 'var(--surface-2)', stroke: 'var(--ink-2)', strokeWidth: 2.4, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 520 540" className="mx-auto w-full max-w-lg" role="img" aria-label={`Düzlemin yandan, önden ve üstten görünüşü. ${boyuna ? 'Yandan bakınca bütün yüzey, önden ve üstten bakınca çizgi görünür.' : d === 'transversale' ? 'Önden bakınca bütün yüzey, yandan ve üstten bakınca çizgi görünür.' : 'Üstten bakınca bütün yüzey, yandan ve önden bakınca çizgi görünür.'}`}>
      <g fontSize="21" fill="var(--ink-2)"><text x="6" y="24">Yandan</text><text x="6" y="350">Önden</text><text x="236" y="350">Üstten</text></g>
      <path d={YAN_ARKA} {...govde} fill="var(--line)" /><path d={YAN} {...govde} /><path d="M128 70 C130 56 138 48 150 46 C150 58 146 70 136 78 Z" {...govde} /><circle cx="103" cy="92" r="3.2" fill="var(--ink-2)" />
      <g transform="translate(34 300) scale(1.02)"><path d={ON} {...govde} />{d === 'transversale' && <path d={ON_GOVDE} {...yuzey} />}<path d={ON_BAS} {...govde} fill="var(--line)" /></g>
      <g transform="translate(236 356) scale(1.04)"><path d={UST} {...govde} /><path d={UST_KULAK} {...govde} fill="var(--line)" />{d === 'horizontale' && <path d={UST} {...yuzey} />}</g>
      {boyuna && <><path d={YAN_GOVDE} {...yuzey} /><line x1={115.6 + s * 42} x2={115.6 + s * 42} y1="306" y2="536" {...cizgi} /><line x1="230" x2="516" y1={419.4 + s * 24} y2={419.4 + s * 24} {...cizgi} /></>}
      {d === 'transversale' && <><line x1={305 + k * 105} x2={305 + k * 105} y1="66" y2="316" {...cizgi} /><line x1={409 + k * 66} x2={409 + k * 66} y1="368" y2="472" {...cizgi} /></>}
      {d === 'horizontale' && <><line x1="26" x2="474" y1={150 + k * 34} y2={150 + k * 34} {...cizgi} /><line x1="44" x2="188" y1={418 + k * 30} y2={418 + k * 30} {...cizgi} /></>}
    </svg>
  )
}

export default function Duzlemler() {
  const [d, setD] = useState<D>('medianum'); const [k, setK] = useState(0.6)
  const [s, setS] = useState<{ hedef: D; cevap: D | null; n: number; dogru: number } | null>(null)
  const b = DUZLEM[d]; const orta = d === 'sagittale' && Math.abs(k) < 0.08
  const sor = (n: number, dogru: number) => { const L = SIRA.filter((x) => x !== s?.hedef); const h = L[Math.floor(Math.random() * L.length)]; setK(h === 'sagittale' ? 0.62 : Math.random() - 0.5); setS({ hedef: h, cevap: null, n, dogru }) }
  const sec = (x: D) => { if (!s) { setD(x); if (x !== d) setK(x === 'sagittale' ? 0.6 : 0) } else if (!s.cevap) setS({ ...s, cevap: x, dogru: s.dogru + (x === s.hedef ? 1 : 0) }) }
  return (
    <div className="text-[var(--ink)]">
      <div className="flex flex-wrap items-start justify-between gap-x-3">
        <h4 className="min-w-0 flex-1 font-semibold">Vücut düzlemlerini üç yönden gör</h4>
        <button type="button" className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => (s ? setS(null) : sor(1, 0))}>{s ? <><X size={16} aria-hidden />Düzlemlere dön</> : <><Target size={16} aria-hidden />Kendini sına</>}</button>
      </div>
      <p className="mb-3 text-[.95rem] text-[var(--ink-2)]">{s ? `${s.n}. soru: boyanan düzlemin adı ne?` : 'Bir düzlem seç. Boyalı yüzey düzlemin kendisidir, kalın çizgi ona yandan baktığını gösterir.'}</p>
      <div className="grid items-center gap-5 @3xl:grid-cols-[1.1fr_1fr]">
        <Sekil d={s ? s.hedef : d} k={k} />
        <div>
          <div className="grid grid-cols-1 gap-2 @sm:grid-cols-2" role="group" aria-label="Düzlemler">
            {SIRA.map((x) => { const a = s ? s.cevap === x : d === x; const iyi = s?.cevap && x === s.hedef; const kotu = s?.cevap === x && x !== s.hedef; return (
              <button key={x} type="button" aria-pressed={a} onClick={() => sec(x)} className="flex min-h-11 items-center gap-2.5 rounded-lg border px-3 py-1.5 text-left leading-tight font-medium" style={{ borderColor: iyi ? 'var(--iyi)' : kotu ? 'var(--kotu)' : a ? DUZLEM[x].renk : 'var(--line)', background: iyi ? 'var(--iyi-soft)' : kotu ? 'var(--kotu-soft)' : a ? 'var(--surface-2)' : 'var(--surface)', boxShadow: a && !s ? `inset 3px 0 0 ${DUZLEM[x].renk}` : undefined }}>
                {!s && <span className="h-3.5 w-3.5 shrink-0 rounded-sm" style={{ background: DUZLEM[x].renk }} aria-hidden="true" />}{DUZLEM[x].ad}
              </button>) })}
          </div>
          {!s && b.kaydir && (
            <div className="mt-4">
              <label htmlFor="duzlem-kaydir" className="text-[.95rem] font-medium">Düzlemi kaydır</label>
              <input id="duzlem-kaydir" type="range" min={-1} max={1} step={0.05} value={k} onChange={(e) => setK(+e.target.value)} className="block h-10 w-full cursor-pointer" style={{ accentColor: b.renk }} aria-valuetext={k < -0.08 ? b.kaydir[0] + ' tarafa yakın' : k > 0.08 ? b.kaydir[1] + ' tarafa yakın' : 'ortada'} />
              <div className="flex justify-between text-sm text-[var(--ink-2)]"><span>{b.kaydir[0]}</span><span>{b.kaydir[1]}</span></div>
            </div>
          )}
          <div className="mt-4 rounded-lg bg-[var(--surface-2)] p-4 @3xl:min-h-44" aria-live="polite">
            {s ? (s.cevap ? <>
              <p className={`font-semibold ${s.cevap === s.hedef ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{s.cevap === s.hedef ? 'Doğru' : `Doğrusu ${DUZLEM[s.hedef].ad}`}</p>
              <p className="mt-1">{DUZLEM[s.hedef].tanim}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3"><button type="button" className="dugme dugme-ana" onClick={() => sor(s.n + 1, s.dogru)}>Sonraki<ArrowRight size={18} aria-hidden /></button><span className="text-sm text-[var(--ink-2)]">{s.n} soruda {s.dogru} doğru</span></div>
            </> : <p className="text-[var(--ink-2)]">Üç görünüşe birlikte bak, sonra adını seç.</p>) : <>
              <p className="font-semibold">{orta ? 'Tam ortada: artık planum medianum' : b.ad}</p>
              <p className="mt-1">{b.tanim}</p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[.95rem]"><dt className="text-[var(--ink-2)]">Ayırdığı</dt><dd>{b.ayirir}</dd><dt className="text-[var(--ink-2)]">{b.ek[0]}</dt><dd>{b.ek[1]}</dd></dl>
            </>}
          </div>
        </div>
      </div>
    </div>
  )
}
