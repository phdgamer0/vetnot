import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { karistir } from '../../ortak'

type K = { tek: string; cok: string; kural: string; ornek: [string, string, string][] }
/* [gövde, tekil ek, çoğul ek] */
const KURAL: K[] = [
  { tek: 'um', cok: 'a', kural: 'Sondaki um kalkar, yerine a gelir.', ornek: [['bacteri', 'um', 'a'], ['ov', 'um', 'a'], ['ligament', 'um', 'a'], ['osti', 'um', 'a'], ['atri', 'um', 'a']] },
  { tek: 'us', cok: 'i', kural: 'Sondaki us kalkar, yerine i gelir.', ornek: [['nerv', 'us', 'i'], ['nucle', 'us', 'i'], ['bronch', 'us', 'i'], ['muscul', 'us', 'i']] },
  { tek: 'a', cok: 'ae', kural: 'Sondaki a kalır, arkasına e eklenir.', ornek: [['vertebr', 'a', 'ae'], ['arteri', 'a', 'ae'], ['ven', 'a', 'ae'], ['glandul', 'a', 'ae'], ['burs', 'a', 'ae']] },
  { tek: 'is', cok: 'es', kural: 'Sondaki is kalkar, yerine es gelir.', ornek: [['anastomos', 'is', 'es'], ['epiphys', 'is', 'es'], ['canal', 'is', 'es'], ['ungu', 'is', 'es']] },
  { tek: 'ix / ex', cok: 'ices', kural: 'Sondaki ix ya da ex kalkar, yerine ices gelir.', ornek: [['ap', 'ex', 'ices'], ['cerv', 'ix', 'ices'], ['forn', 'ix', 'ices'], ['rad', 'ix', 'ices']] },
  { tek: 'on', cok: 'a', kural: 'Sondaki on kalkar, yerine a gelir.', ornek: [['gangli', 'on', 'a'], ['spermatozo', 'on', 'a']] },
]
const HEPSI = KURAL.flatMap((k) => k.ornek.map(([g, t, c]) => ({ g, t, c, kural: k.kural })))
const EK = { cogul: ['a', 'ae', 'i', 'es', 'ices'], tekil: ['um', 'us', 'a', 'is', 'ix', 'ex', 'on'] }
type Yon = keyof typeof EK
const SAYI = 10
const yeni = () => karistir(HEPSI).slice(0, SAYI)
const Ek = ({ children, renk = 'var(--accent)' }: { children: string; renk?: string }) => <span style={{ color: renk }}>{children}</span>

export default function LatinceCogul() {
  const [mod, setMod] = useState<'kural' | Yon>('kural'); const [r, setR] = useState(0)
  const [L, setL] = useState(yeni); const [i, setI] = useState(0); const [c, setC] = useState<string | null>(null); const [d, setD] = useState(0); const az = useReducedMotion()
  const sec = (m: 'kural' | Yon) => { setMod(m); setL(yeni()); setI(0); setC(null); setD(0) }
  const o = L[i]; const yon: Yon = mod === 'tekil' ? 'tekil' : 'cogul'; const dogru = o && (yon === 'cogul' ? o.c : o.t); const iyi = c === dogru
  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-semibold">Tekil mi, çoğul mu?</h4>
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-[var(--surface-2)] p-1" role="group" aria-label="Çalışma biçimi">
        {([['kural', 'Kurallar'], ['cogul', 'Çoğul yap'], ['tekil', 'Tekilini bul']] as const).map(([m, ad]) => <button key={m} type="button" aria-pressed={mod === m} onClick={() => sec(m)} className={`min-h-10 rounded-md px-1.5 text-[.95rem] leading-tight font-medium ${mod === m ? 'bg-[var(--surface)] shadow-sm' : 'text-[var(--ink-2)]'}`}>{ad}</button>)}
      </div>
      {mod === 'kural' ? (
        <div className="mt-4">
          <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3" role="group" aria-label="Çoğul kuralları">
            {KURAL.map((k, n) => <button key={k.tek} type="button" aria-pressed={r === n} onClick={() => setR(n)} className={`min-h-11 rounded-lg border px-3 py-1.5 font-semibold ${r === n ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>-{k.tek} → <Ek>{'-' + k.cok}</Ek></button>)}
          </div>
          <div className="mt-3 rounded-lg bg-[var(--surface-2)] p-4" aria-live="polite">
            <p className="font-medium">{KURAL[r].kural}</p>
            <ul className="mt-2 grid gap-x-6 gap-y-1 @lg:grid-cols-2">{KURAL[r].ornek.map(([g, t, k]) => <li key={g} className="text-[1.05rem]">{g}<Ek renk="var(--ink-2)">{t}</Ek> → <strong>{g}<Ek>{k}</Ek></strong></li>)}</ul>
          </div>
        </div>
      ) : !o ? (
        <div className="mt-5 text-center" aria-live="polite"><p className="text-lg">{SAYI} sözcükten <strong>{d}</strong> tanesini doğru bildin.</p><button type="button" className="dugme mt-3" onClick={() => sec(mod)}><RotateCcw size={16} aria-hidden />Yeniden dene</button></div>
      ) : (
        <div className="mt-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i + mod} initial={{ opacity: 0, x: az ? 0 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: az ? 0 : -20 }} transition={{ duration: az ? 0 : 0.15 }} className="rounded-lg bg-[var(--surface-2)] p-4 text-center">
              <p className="text-sm text-[var(--ink-2)]">{i + 1} / {SAYI}. {yon === 'cogul' ? 'Çoğulu nasıl olur?' : 'Bu çoğulun tekili hangi ekle biter?'}</p>
              <p className="mt-1 text-2xl font-semibold break-words">{o.g}{yon === 'cogul' ? <Ek renk="var(--ink-2)">{o.t}</Ek> : <Ek renk="var(--ink-2)">{o.c}</Ek>}</p>
              <p className="mt-1 min-h-8 text-xl break-words" aria-live="polite">{c ? <>{o.g}<strong><Ek renk="var(--iyi)">{dogru!}</Ek></strong></> : <span className="text-[var(--ink-2)]">{o.g}…</span>}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 flex flex-wrap justify-center gap-2" role="group" aria-label="Ekler">
            {EK[yon].map((e) => { const y = c && e === dogru; const k = c === e && !y; return <button key={e} type="button" disabled={!!c && !y && !k} onClick={() => { if (!c) { setC(e); if (e === dogru) setD((x) => x + 1) } }} className="dugme min-w-16 text-lg font-semibold" style={y ? { background: 'var(--iyi-soft)', borderColor: 'var(--iyi)' } : k ? { background: 'var(--kotu-soft)', borderColor: 'var(--kotu)' } : undefined}>-{e}</button> })}
          </div>
          <div className="mt-3 flex min-h-24 flex-col items-center justify-center gap-2 text-center" aria-live="polite">
            {c && <><p><span className={`font-semibold ${iyi ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{iyi ? 'Doğru.' : 'Olmadı.'}</span> {o.kural}</p><button type="button" className="dugme dugme-ana" onClick={() => { setC(null); setI(i + 1) }}>{i + 1 === SAYI ? 'Sonucu gör' : 'Sonraki'}<ArrowRight size={18} aria-hidden /></button></>}
          </div>
        </div>
      )}
    </div>
  )
}
