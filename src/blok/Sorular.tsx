import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Eye, EyeOff, RotateCcw, X } from 'lucide-react'
import type { Bolum, Soru, SoruTuru } from '../tipler'
import { boslukDogru, M, TUR_ADI, useBellek } from '../ortak'
import { SoruGorseli } from './Fotograf'

export type Cevap = boolean | number | string | string[] | null | undefined
const HARF = 'ABCDEFGH'

export function dogruMu(q: Soru, c: Cevap): boolean {
  if (c == null) return false
  if (q.t === 'dy' || q.t === 'test') return c === q.c
  if (q.t === 'bosluk') return Array.isArray(c) && q.c.every((k, i) => boslukDogru(c[i], k))
  return false
}
export const cevapli = (q: Soru, c: Cevap) => c != null && (Array.isArray(c) ? c.some((x) => x?.trim()) : typeof c === 'string' ? !!c.trim() : true)
export const dogruMetin = (q: Soru) => q.t === 'dy' ? (q.c ? 'Doğru' : 'Yanlış') : q.t === 'test' ? `${HARF[q.c]}) ${q.o[q.c]}` : q.t === 'bosluk' ? q.c.map((x) => x.split('|')[0]).join(', ') : ''

/** Soru gövdesi. goster=true iken doğru/yanlış renkleri açılır ve seçim kilitlenir. */
type GovdeOzellik = { q: Soru; c: Cevap; setC: (c: Cevap) => void; goster: boolean; no: number }
export function SoruGovde(p: GovdeOzellik) {
  return <>{p.q.g && <SoruGorseli g={p.q.g} n={p.q.n} />}<SoruIci {...p} /></>
}
function SoruIci({ q, c, setC, goster, no }: GovdeOzellik) {
  if (q.t === 'bosluk') {
    const P = q.s.split(/_{3,}/); const V = Array.isArray(c) ? c : []
    return (
      <div className="text-[1.05rem] leading-[2.6]">
        <span className="mr-2 font-semibold text-[var(--accent)]">{no}.</span>
        {P.map((p, i) => <span key={i}><M t={p} />{i < P.length - 1 && <input value={goster && !V[i]?.trim() ? q.c[i].split('|')[0] : V[i] ?? ''} readOnly={goster} onChange={(e) => { const y = q.c.map((_, k) => V[k] ?? ''); y[i] = e.target.value; setC(y) }} aria-label={`${no}. soru, ${i + 1}. boşluk`} autoComplete="off" autoCapitalize="off" spellCheck={false} style={{ width: `${Math.min(30, Math.max(7, q.c[i].split('|')[0].length + 3))}ch` }} className={`ml-1 ${/^[.,;:)'’!?]/.test(P[i + 1]) ? 'mr-0.5' : 'mr-1'} h-10 max-w-full rounded-md border-2 border-dashed bg-[var(--bg)] px-2 text-center leading-none font-medium ${goster ? (!V[i]?.trim() ? 'border-[var(--iyi)] text-[var(--iyi)]' : boslukDogru(V[i], q.c[i]) ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : 'border-[var(--kotu)] bg-[var(--kotu-soft)]') : 'border-[var(--ink-2)] focus:border-[var(--accent)]'}`} />}</span>)}
      </div>
    )
  }
  return (
    <div>
      <p className="max-w-[72ch] text-[1.05rem] leading-relaxed whitespace-pre-line"><span className="mr-2 font-semibold text-[var(--accent)]">{no}.</span><M t={q.s} /></p>
      {q.t === 'uzun' ? (
        <textarea value={typeof c === 'string' ? c : ''} onChange={(e) => setC(e.target.value)} rows={5} placeholder="Cevabını buraya yaz" aria-label={`${no}. soru, cevabın`} className="girdi mt-3 w-full resize-y leading-relaxed" />
      ) : (
        <div role="radiogroup" aria-label={`${no}. soru`} className={q.t === 'dy' ? 'mt-3 flex gap-2.5' : 'mt-3 grid gap-2'}>
          {(q.t === 'dy' ? [true, false] : q.o.map((_, i) => i)).map((v, i) => {
            const sec = c === v; const d = q.c === v
            const st = goster && d ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : goster && sec ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : sec ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--bg)] enabled:hover:border-[var(--ink-2)]'
            return (
              <button key={i} role="radio" aria-checked={sec} disabled={goster} onClick={() => setC(sec ? null : v)} className={`flex min-h-11 items-center gap-3 rounded-lg border px-3.5 py-2 text-left leading-snug transition-colors disabled:cursor-default ${q.t === 'dy' ? 'flex-1 justify-center font-medium sm:max-w-44' : ''} ${st}`}>
                {q.t === 'test' ? <><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-sm font-semibold ${sec ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{HARF[i]}</span><span className="flex-1"><M t={q.o[i]} /></span></> : <span>{v ? 'Doğru' : 'Yanlış'}</span>}
                {goster && d && <Check size={18} className="shrink-0 text-[var(--iyi)]" aria-label="Doğru cevap" />}{goster && sec && !d && <X size={18} className="shrink-0 text-[var(--kotu)]" aria-label="Senin cevabın, yanlış" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function CevapKutusu({ q }: { q: Soru }) {
  return (
    <div className="mt-3 rounded-lg bg-[var(--surface-2)] px-4 py-3">
      {q.t === 'uzun' ? <><div className="mb-1 font-semibold">Örnek cevap</div><div className="metin dar" dangerouslySetInnerHTML={{ __html: q.c }} /><div className="mt-3 text-[.95rem] text-[var(--ink-2)]"><span className="font-medium">Cevabında bunlar var mı?</span><ul className="mt-1 list-disc pl-5">{q.olcut.map((o, i) => <li key={i}><M t={o} /></li>)}</ul></div></>
        : <><div className="font-semibold">Cevap: <M t={dogruMetin(q)} /></div>{q.a && <p className="mt-1 max-w-[72ch] leading-relaxed"><M t={q.a} /></p>}</>}
    </div>
  )
}

function SoruKarti({ q, no, zorla }: { q: Soru; no: number; zorla: boolean }) {
  const [c, setC] = useState<Cevap>(null); const [acik, setAcik] = useState<boolean | null>(null); const goster = acik ?? zorla
  const d = dogruMu(q, c)
  const sec = (y: Cevap) => { setC(y); if ((q.t === 'dy' || q.t === 'test') && y != null) setAcik(true) }
  return (
    <li className="border-t border-[var(--line)] py-6 first:border-t-0 first:pt-2">
      <SoruGovde q={q} c={c} setC={sec} goster={goster && q.t !== 'uzun'} no={no} />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="dugme px-3 text-[.95rem]" aria-expanded={goster} onClick={() => setAcik(!goster)}>{goster ? <EyeOff size={17} /> : <Eye size={17} />}{goster ? 'Cevabı gizle' : 'Cevabı göster'}</button>
        {q.t !== 'uzun' && goster && cevapli(q, c) && <button className="dugme dugme-sade px-3 text-[.95rem]" onClick={() => { setC(null); setAcik(false) }}><RotateCcw size={16} />Tekrar dene</button>}
        <span aria-live="polite" className="text-[.95rem] font-medium">{q.t !== 'uzun' && goster && cevapli(q, c) && (d ? <span className="text-[var(--iyi)]">Doğru cevapladın</span> : <span className="text-[var(--kotu)]">Bu kez olmadı</span>)}</span>
      </div>
      <AnimatePresence initial={false}>{goster && <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .2 }}><CevapKutusu q={q} /></motion.div>}</AnimatePresence>
    </li>
  )
}

export function BolumSorulari({ s, anahtar }: { s: Bolum['sorular']; anahtar: string }) {
  const T = useMemo(() => (['dy', 'bosluk', 'test', 'uzun'] as SoruTuru[]).filter((t) => s[t]?.length), [s])
  const [tur, setTur] = useBellek<SoruTuru>('soru-tur', 'dy'); const t = T.includes(tur) ? tur : T[0]
  const [hepsi, setHepsi] = useState(false); const [k, setK] = useState(0)
  if (!T.length) return null
  return (
    <section id="sorular" className="panel mt-14 scroll-mt-24 px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl">Bölüm soruları</h2>
        <button className="dugme px-3 text-[.95rem]" aria-pressed={hepsi} onClick={() => { setHepsi((x) => !x); setK((x) => x + 1) }}>{hepsi ? <EyeOff size={17} /> : <Eye size={17} />}{hepsi ? 'Tüm cevapları gizle' : 'Tüm cevapları göster'}</button>
      </div>
      <div role="tablist" aria-label="Soru türü" className="kaydir-gizli -mx-4 mt-4 flex gap-1 overflow-x-auto border-b border-[var(--line)] px-4 sm:mx-0 sm:px-0">
        {T.map((x) => <button key={x} role="tab" aria-selected={x === t} onClick={() => setTur(x)} className={`relative min-h-11 shrink-0 px-3 font-medium whitespace-nowrap transition-colors ${x === t ? 'text-[var(--accent)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'}`}>{TUR_ADI[x]} <span className="text-sm tabular-nums opacity-75">{s[x].length}</span>{x === t && <motion.span layoutId={`sekme-${anahtar}`} className="absolute inset-x-1 -bottom-px h-[3px] rounded-t bg-[var(--accent)]" transition={{ type: 'spring', duration: .35, bounce: .1 }} />}</button>)}
      </div>
      {T.map((x) => <ol key={x} hidden={x !== t} role="tabpanel" className="mt-3">{s[x].map((q, i) => <SoruKarti key={`${anahtar}-${x}-${i}-${k}`} q={q} no={i + 1} zorla={hepsi} />)}</ol>)}
    </section>
  )
}
