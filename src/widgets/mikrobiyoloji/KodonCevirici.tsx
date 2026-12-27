import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'

const AA: Record<string, [string, string]> = {}
const ekle = (k: string, kisa: string, ad: string) => k.split(' ').forEach((x) => (AA[x] = [kisa, ad]))
ekle('UUU UUC', 'Phe', 'Fenilalanin'); ekle('UUA UUG CUU CUC CUA CUG', 'Leu', 'Lösin'); ekle('AUU AUC AUA', 'Ile', 'İzolösin'); ekle('AUG', 'Met', 'Metiyonin')
ekle('GUU GUC GUA GUG', 'Val', 'Valin'); ekle('UCU UCC UCA UCG AGU AGC', 'Ser', 'Serin'); ekle('CCU CCC CCA CCG', 'Pro', 'Prolin'); ekle('ACU ACC ACA ACG', 'Thr', 'Treonin')
ekle('GCU GCC GCA GCG', 'Ala', 'Alanin'); ekle('UAU UAC', 'Tyr', 'Tirozin'); ekle('UAA UAG UGA', 'Stop', 'Stop kodonu'); ekle('CAU CAC', 'His', 'Histidin'); ekle('CAA CAG', 'Gln', 'Glutamin')
ekle('AAU AAC', 'Asn', 'Asparajin'); ekle('AAA AAG', 'Lys', 'Lizin'); ekle('GAU GAC', 'Asp', 'Aspartik asit'); ekle('GAA GAG', 'Glu', 'Glutamik asit'); ekle('UGU UGC', 'Cys', 'Sistein')
ekle('UGG', 'Trp', 'Triptofan'); ekle('CGU CGC CGA CGG AGA AGG', 'Arg', 'Arjinin'); ekle('GGU GGC GGA GGG', 'Gly', 'Glisin')

const ORNEK = [
  { ad: 'Örnek 1', dna: 'ATGTCCACTGCGGTCCTGGAA' },
  { ad: 'Örnek 2', dna: 'ATGCCGTATGCTCTTTAA' },
  { ad: 'Örnek 3', dna: 'ATGGCGTTACGTTAT' },
]
const ES: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }
const SIRA = ['A', 'T', 'G', 'C']
const RENK: Record<string, string> = { A: 'var(--c1-soft)', T: 'var(--c3-soft)', U: 'var(--c3-soft)', G: 'var(--c2-soft)', C: 'var(--c5-soft)' }
const ucle = (s: string) => s.match(/.{3}/g) ?? []

export default function KodonCevirici() {
  const az = useReducedMotion()
  const [sec, setSec] = useState(0)
  const [dna, setDna] = useState(ORNEK[0].dna)
  const [adim, setAdim] = useState(0)
  const asil = ORNEK[sec].dna
  const kod = useMemo(() => ucle(dna), [dna])
  const mrna = useMemo(() => kod.map((k) => k.replace(/T/g, 'U')), [kod])
  const basla = mrna[0] === 'AUG'
  const stop = mrna.findIndex((k) => AA[k][0] === 'Stop')
  const son = stop === -1 ? kod.length : stop + 1
  const okunan = basla ? Math.min(adim, son) : 0
  const zincir = mrna.slice(0, okunan).filter((k) => AA[k][0] !== 'Stop')
  useEffect(() => { setAdim((a) => Math.min(a, son)) }, [son])

  const ornek = (i: number) => { setSec(i); setDna(ORNEK[i].dna); setAdim(0) }
  const degis = (i: number) => setDna((d) => d.slice(0, i) + SIRA[(SIRA.indexOf(d[i]) + 1) % 4] + d.slice(i + 1))
  const farklar = kod.map((k, i) => ({ i, eski: ucle(asil)[i].replace(/T/g, 'U'), yeni: k.replace(/T/g, 'U') })).filter((f) => f.eski !== f.yeni)

  const durum = !basla
    ? 'İlk kodon AUG değil. Başlatıcı tRNA bağlanamaz, translasyon başlamaz.'
    : okunan === 0
      ? 'mRNA hazır. "Sonraki kodon" ile ribozomu ilerlet.'
      : AA[mrna[okunan - 1]][0] === 'Stop'
        ? `${mrna[okunan - 1]} stop kodonudur. A bölgesine tRNA yerine serbest bırakma faktörü girer, polipeptid ayrılır.`
        : `${mrna[okunan - 1]} kodonu okundu: ${AA[mrna[okunan - 1]][1]}.` + (okunan === son ? ' Bu parçada stop kodonu yok, dizi burada bitiyor.' : '')

  return (
    <div className="space-y-4 text-[var(--ink)]">
      <div>
        <h4 className="text-lg font-semibold">Kodon çevirici</h4>
        <p className="mt-1 text-sm text-[var(--ink-2)]">Kodlayan iplikçikteki bir baza dokun, baz değişsin. Mutasyonun proteine etkisini izle.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Örnek dizi seç">
        {ORNEK.map((o, i) => (
          <button key={o.ad} type="button" onClick={() => ornek(i)} aria-pressed={sec === i}
            className={`min-h-[44px] rounded-lg border px-3 text-sm font-medium ${sec === i ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>{o.ad}</button>
        ))}
        <button type="button" onClick={() => ornek(sec)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-sm"><RotateCcw size={16} aria-hidden /> Sıfırla</button>
      </div>

      <div className="flex flex-wrap gap-2">
        {kod.map((k, i) => {
          const aktif = basla && okunan - 1 === i
          const gecti = basla && i < okunan
          const kapali = stop !== -1 && i > stop
          return (
            <div key={i} className="rounded-lg border-2 p-1.5 transition-colors" style={{ borderColor: aktif ? 'var(--accent)' : 'var(--line)', background: aktif ? 'var(--accent-soft)' : 'var(--surface)', opacity: kapali ? 0.5 : 1 }}>
              <div className="flex gap-1">
                {[...k].map((b, j) => {
                  const n = i * 3 + j
                  const m = asil[n] !== b
                  return (
                    <button key={j} type="button" onClick={() => degis(n)} aria-label={`${n + 1}. baz ${b}, değiştir`}
                      className="h-10 w-[30px] rounded-md border text-base font-bold" style={{ background: RENK[b], borderColor: m ? 'var(--kotu)' : 'transparent', borderWidth: 2 }}>{b}</button>
                  )
                })}
              </div>
              <div className="mt-1 flex gap-1 text-center text-sm text-[var(--ink-2)]" aria-hidden>{[...k].map((b, j) => <span key={j} className="w-[30px]">{ES[b]}</span>)}</div>
              <div className="mt-1 flex gap-1 text-center text-base font-bold">{[...mrna[i]].map((b, j) => <span key={j} className="w-[30px]">{b}</span>)}</div>
              <div className="mt-1 text-center text-sm font-semibold" style={{ color: AA[mrna[i]][0] === 'Stop' ? 'var(--kotu)' : 'var(--ink)', visibility: gecti ? 'visible' : 'hidden' }}>{AA[mrna[i]][0]}</div>
            </div>
          )
        })}
      </div>
      <p className="text-sm text-[var(--ink-2)]">Kutularda yukarıdan aşağıya: kodlayan DNA (5' → 3'), kalıp DNA, mRNA, amino asit.</p>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={okunan === 0} onClick={() => setAdim(okunan - 1)} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 disabled:opacity-50"><ChevronLeft size={18} aria-hidden /> Geri</button>
        <button type="button" disabled={!basla || okunan >= son} onClick={() => setAdim(okunan + 1)} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[var(--accent)] px-4 font-medium text-[var(--accent-ust)] disabled:opacity-50">Sonraki kodon <ChevronRight size={18} aria-hidden /></button>
        <span className="text-sm text-[var(--ink-2)]">{okunan} / {son}</span>
      </div>

      <p aria-live="polite" className="min-h-[3em] rounded-lg bg-[var(--surface-2)] p-3 text-[0.95rem]">{durum}</p>

      <div>
        <p className="mb-2 text-sm font-medium">Polipeptid (NH₂ ucundan COOH ucuna)</p>
        <div className="flex min-h-[48px] flex-wrap items-center gap-1.5">
          <AnimatePresence>
            {zincir.map((k, i) => (
              <motion.span key={i} initial={az ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={az ? undefined : { scale: 0.4, opacity: 0 }}
                title={AA[k][1]} className="grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--c2)] bg-[var(--c2-soft)] text-sm font-semibold">{AA[k][0]}</motion.span>
            ))}
          </AnimatePresence>
          {!zincir.length && <span className="text-sm text-[var(--ink-2)]">Henüz amino asit yok.</span>}
        </div>
      </div>

      {farklar.length > 0 && (
        <ul className="space-y-1 rounded-lg border border-[var(--line)] p-3 text-[0.95rem]">
          {farklar.map((f) => (
            <li key={f.i}>
              <strong>{f.i + 1}. kodon:</strong> {f.eski} → {f.yeni}.{' '}
              {f.i === 0 ? 'Başlangıç kodonu bozuldu.' : AA[f.eski][0] === AA[f.yeni][0] ? `Amino asit değişmedi (${AA[f.yeni][1]}).` : AA[f.yeni][0] === 'Stop' ? 'Erken stop oluştu, polipeptid yarım kalır.' : AA[f.eski][0] === 'Stop' ? `Stop kodonu kayboldu, yerine ${AA[f.yeni][1]} geldi.` : `${AA[f.eski][1]} yerine ${AA[f.yeni][1]} geldi.`}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
