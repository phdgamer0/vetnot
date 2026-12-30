import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Target, X } from 'lucide-react'
import { karistir } from '../../ortak'

const BOLGE = [
  { ad: 'Cervical', tr: 'boyun', lat: 'vertebrae cervicales', renk: 'var(--c1)', zemin: 'var(--c1-soft)' },
  { ad: 'Thoracal', tr: 'sırt', lat: 'vertebrae thoracicae', renk: 'var(--c5)', zemin: 'var(--c5-soft)' },
  { ad: 'Lumbal', tr: 'bel', lat: 'vertebrae lumbales', renk: 'var(--c2)', zemin: 'var(--c2-soft)' },
  { ad: 'Sacral', tr: 'sağrı', lat: 'vertebrae sacrales', renk: 'var(--c3)', zemin: 'var(--c3-soft)' },
  { ad: 'Caudal', tr: 'kuyruk', lat: 'vertebrae caudales', renk: 'var(--c4)', zemin: 'var(--c4-soft)' },
]
/* Sayılar ders tablosundan: [en az, en çok] */
const TUR: { ad: string; s: [number, number][] }[] = [
  { ad: 'Equidae', s: [[7, 7], [18, 18], [6, 6], [5, 5], [17, 21]] },
  { ad: 'Büyük ruminant', s: [[7, 7], [13, 13], [6, 6], [5, 5], [18, 21]] },
  { ad: 'Küçük ruminant', s: [[7, 7], [13, 13], [6, 7], [4, 4], [16, 22]] },
  { ad: 'Domuz', s: [[7, 7], [14, 14], [6, 6], [4, 4], [18, 23]] },
  { ad: 'Karnivor', s: [[7, 7], [13, 13], [7, 7], [3, 3], [18, 22]] },
]
const yaz = ([a, b]: [number, number]) => (a === b ? String(a) : `${a}-${b}`)

function Omurga({ t, sec, setSec }: { t: number; sec: number; setSec: (n: number) => void }) {
  const az = useReducedMotion()
  return (
    <div className="flex flex-col gap-1.5">
      {BOLGE.map((b, k) => { const [en, cok] = TUR[t].s[k]; const a = sec === k; return (
        <button key={b.ad} type="button" aria-pressed={a} onClick={() => setSec(k)} aria-label={`${b.ad}, ${b.tr}: ${yaz(TUR[t].s[k])} omur`} className="grid min-h-12 grid-cols-[5rem_1fr_3.6rem] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left" style={{ borderColor: a ? b.renk : 'transparent', background: a ? b.zemin : 'var(--surface-2)' }}>
          <span className="leading-tight"><span className="block font-semibold">{b.ad}</span><span className="block text-sm text-[var(--ink-2)]">{b.tr}</span></span>
          <span className="flex flex-wrap gap-[3px]" aria-hidden="true">{Array.from({ length: cok }, (_, n) => <motion.span key={`${t}-${n}`} initial={{ opacity: 0, scaleY: 0.3 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: az ? 0 : 0.18, delay: az ? 0 : n * 0.012 }} className="h-4 w-2 rounded-[2px] @md:h-5 @md:w-2.5" style={n < en ? { background: b.renk } : { border: `2px solid ${b.renk}` }} />)}</span>
          <span className="text-right text-lg font-bold whitespace-nowrap tabular-nums">{yaz(TUR[t].s[k])}</span>
        </button>) })}
    </div>
  )
}

export default function OmurFormulu() {
  const [t, setT] = useState(0); const [sec, setSec] = useState(1); const [q, setQ] = useState<{ L: number[]; i: number; c: number | null; d: number } | null>(null)
  const h = q && q.i < q.L.length ? q.L[q.i] : null
  const kucuk = (s: string) => s.toLocaleLowerCase('tr').replace('equidae', 'Equidae'); const [enAz, enCok] = TUR[t].s[sec]
  const ayni = TUR.filter((x, n) => n !== t && yaz(x.s[sec]) === yaz(TUR[t].s[sec])).map((x) => kucuk(x.ad))
  /* Aralıklı sayılar kesişebilir: küçük ruminantta 6-7 olan bel omuru, karnivordaki 7 ile örtüşür. */
  const ortusen = TUR.filter((x, n) => n !== t && yaz(x.s[sec]) !== yaz(TUR[t].s[sec]) && x.s[sec][0] <= enCok && enAz <= x.s[sec][1]).map((x) => `${kucuk(x.ad)} (${yaz(x.s[sec])})`)
  return (
    <div className="text-[var(--ink)]">
      <div className="flex flex-wrap items-start justify-between gap-x-3">
        <h4 className="min-w-0 flex-1 font-semibold">Omur formülü</h4>
        <button type="button" className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => setQ(q ? null : { L: karistir(TUR.map((_, n) => n)), i: 0, c: null, d: 0 })}>{q ? <><X size={16} aria-hidden />Tabloya dön</> : <><Target size={16} aria-hidden />Kendini sına</>}</button>
      </div>
      {q ? (h != null ? (
        <div>
          <p className="text-[var(--ink-2)]">{q.i + 1} / {TUR.length}. Bu formül hangi türün?</p>
          <dl className="mt-3 grid grid-cols-5 gap-1 text-center">{BOLGE.map((b, k) => <div key={b.ad} className="rounded-lg px-0.5 py-2" style={{ background: b.zemin }}><dt className="text-[.8rem] leading-tight @md:text-sm">{b.ad}</dt><dd className="text-lg font-bold tabular-nums @md:text-xl">{yaz(TUR[h].s[k])}</dd></div>)}</dl>
          <div className="mt-3 grid grid-cols-2 gap-2 @lg:grid-cols-3" role="group" aria-label="Türler">
            {TUR.map((x, n) => { const y = q.c != null && n === h; const k = q.c === n && !y; return <button key={x.ad} type="button" disabled={q.c != null && !y && !k} onClick={() => q.c == null && setQ({ ...q, c: n, d: q.d + (n === h ? 1 : 0) })} className="dugme" style={y ? { background: 'var(--iyi-soft)', borderColor: 'var(--iyi)' } : k ? { background: 'var(--kotu-soft)', borderColor: 'var(--kotu)' } : undefined}>{x.ad}</button> })}
          </div>
          <div className="mt-3 flex min-h-12 flex-wrap items-center gap-3" aria-live="polite">{q.c != null && <><span className={`font-semibold ${q.c === h ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{q.c === h ? 'Doğru' : `Doğrusu: ${TUR[h].ad}`}</span><button type="button" className="dugme dugme-ana" onClick={() => setQ({ ...q, i: q.i + 1, c: null })}>{q.i + 1 === TUR.length ? 'Sonucu gör' : 'Sonraki'}<ArrowRight size={18} aria-hidden /></button></>}</div>
        </div>
      ) : <p className="py-4 text-lg" aria-live="polite">{TUR.length} formülden <strong>{q.d}</strong> tanesini doğru türe verdin.</p>) : (
        <>
          <div className="mb-3 grid grid-cols-2 gap-2 @lg:grid-cols-5" role="group" aria-label="Tür seç">{TUR.map((x, n) => <button key={x.ad} type="button" aria-pressed={t === n} onClick={() => setT(n)} className={`min-h-11 rounded-lg border px-2 text-[.95rem] leading-tight font-medium ${t === n ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{x.ad}</button>)}</div>
          <Omurga t={t} sec={sec} setSec={setSec} />
          <p className="mt-3 min-h-18 leading-snug" aria-live="polite"><strong>{TUR[t].ad}, {BOLGE[sec].lat}: {yaz(TUR[t].s[sec])}.</strong> {ayni.length === TUR.length - 1 ? 'Bu sayı bütün türlerde aynıdır.' : ayni.length || ortusen.length ? [ayni.length ? `Aynı sayı: ${ayni.join(', ')}.` : '', ortusen.length ? `Örtüşen aralık: ${ortusen.join(', ')}.` : ''].filter(Boolean).join(' ') : 'Bu sayı yalnız bu türde görülür.'}{TUR[t].s[sec][0] !== TUR[t].s[sec][1] && ' İçi boş kutular, sayının değişebildiğini gösterir.'}</p>
        </>
      )}
    </div>
  )
}
