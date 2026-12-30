import { useMemo, useState } from 'react'
import { AnimatePresence, motion, Reorder } from 'motion/react'
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, GripVertical, RotateCcw, Shuffle, X } from 'lucide-react'
import type { Blok } from '../tipler'
import { karistir, M } from '../ortak'
import { Cerceve } from './Cerceve'

type B<T extends Blok['t']> = Extract<Blok, { t: T }>
const Yenile = ({ f, ad = 'Baştan' }: { f: () => void; ad?: string }) => <button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={f}><RotateCcw size={15} />{ad}</button>

export function Kartlar({ b }: { b: B<'kartlar'> }) {
  const [L, setL] = useState(b.kartlar); const [i, setI] = useState(0); const [arka, setArka] = useState(false); const k = L[i]
  const git = (d: number) => { setArka(false); setI((x) => (x + d + L.length) % L.length) }
  return (
    <Cerceve baslik={b.baslik ?? 'Hatırlatma kartları'} etkin={<button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => { setL(karistir(L)); setI(0); setArka(false) }}><Shuffle size={15} />Karıştır</button>}>
      <button onClick={() => setArka((x) => !x)} className="mx-auto block w-full max-w-lg" style={{ perspective: 1200 }} aria-label={arka ? `Cevap: ${k.arka}` : `${k.on}. Cevabı görmek için çevir`}>
        <span key={i + String(L === b.kartlar)} className="kart-ic relative block h-52" style={{ transform: `rotateY(${arka ? 180 : 0}deg)` }}>
          <span className="kart-yuz absolute inset-0 grid place-items-center overflow-auto rounded-xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center"><span className="font-baslik text-xl font-semibold"><M t={k.on} /></span></span>
          <span className="kart-yuz absolute inset-0 grid place-items-center overflow-auto rounded-xl border-2 border-[var(--accent)] bg-[var(--accent-soft)] p-6 text-center" style={{ transform: 'rotateY(180deg)' }}><span className="text-[1.05rem] leading-snug"><M t={k.arka} /></span></span>
        </span>
      </button>
      <div className="mx-auto mt-4 flex max-w-lg items-center justify-between">
        <button className="dugme w-12 px-0" onClick={() => git(-1)} aria-label="Önceki kart"><ChevronLeft size={20} /></button>
        <span className="text-sm text-[var(--ink-2)] tabular-nums">{i + 1} / {L.length}, çevirmek için karta dokun</span>
        <button className="dugme w-12 px-0" onClick={() => git(1)} aria-label="Sonraki kart"><ChevronRight size={20} /></button>
      </div>
    </Cerceve>
  )
}

export function Esles({ b }: { b: B<'esles'> }) {
  const [tur, setTur] = useState(0)
  const [sol, sag] = useMemo(() => [karistir(b.ciftler.map((_, i) => i)), karistir(b.ciftler.map((_, i) => i))], [b, tur])
  const [sec, setSec] = useState<number | null>(null); const [tamam, setTamam] = useState<number[]>([]); const [yanlis, setYanlis] = useState<number | null>(null); const [hata, setHata] = useState(0)
  const dene = (j: number) => {
    if (sec == null || tamam.includes(j)) return
    if (sec === j) { setTamam((x) => [...x, j]); setSec(null) } else { setYanlis(j); setHata((h) => h + 1); setTimeout(() => setYanlis(null), 450) }
  }
  const bitti = tamam.length === b.ciftler.length
  const st = (d: boolean, s: boolean, y: boolean) => `min-h-12 w-full rounded-lg border px-2.5 py-2 text-left break-words sm:px-3 text-[.97rem] leading-snug transition-colors ${d ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : y ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : s ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`
  return (
    <Cerceve baslik={b.baslik ?? 'Eşleştir'} etkin={<Yenile f={() => { setTur((t) => t + 1); setSec(null); setTamam([]); setHata(0) }} />} alt={<span aria-live="polite">{bitti ? `Tamamlandı. ${hata ? `${hata} yanlış denemeyle bitirdin.` : 'Hiç hata yapmadın.'}` : sec == null ? 'Önce soldan bir öge seç, sonra sağdaki karşılığına dokun.' : 'Şimdi sağdaki karşılığını seç.'}</span>}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        <ul className="flex flex-col gap-2">{sol.map((i) => <li key={i}><button className={st(tamam.includes(i), sec === i, false)} disabled={tamam.includes(i)} aria-pressed={sec === i} onClick={() => setSec(sec === i ? null : i)}><M t={b.ciftler[i][0]} /></button></li>)}</ul>
        <ul className="flex flex-col gap-2">{sag.map((j) => <motion.li key={j} animate={yanlis === j ? { x: [0, -5, 5, -3, 0] } : { x: 0 }} transition={{ duration: .3 }}><button className={st(tamam.includes(j), false, yanlis === j)} disabled={tamam.includes(j)} onClick={() => dene(j)}><M t={b.ciftler[j][1]} /></button></motion.li>)}</ul>
      </div>
    </Cerceve>
  )
}

export function Sirala({ b }: { b: B<'sirala'> }) {
  const dogru = b.ogeler; const [L, setL] = useState(() => karistir(dogru)); const [bak, setBak] = useState(false)
  const tas = (i: number, d: number) => { const y = [...L]; const j = i + d; if (j < 0 || j >= y.length) return; [y[i], y[j]] = [y[j], y[i]]; setL(y); setBak(false) }
  const n = L.filter((x, i) => x === dogru[i]).length
  return (
    <Cerceve baslik={b.baslik ?? 'Sırala'} etkin={<Yenile f={() => { setL(karistir(dogru)); setBak(false) }} ad="Karıştır" />}>
      <Reorder.Group axis="y" values={L} onReorder={(y) => { setL(y); setBak(false) }} className="flex flex-col gap-2">
        {L.map((x, i) => (
          <Reorder.Item key={x} value={x} className={`flex cursor-grab items-center gap-2 rounded-lg border py-1 pr-1 pl-2 select-none active:cursor-grabbing ${bak ? (x === dogru[i] ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : 'border-[var(--kotu)] bg-[var(--kotu-soft)]') : 'border-[var(--line)] bg-[var(--bg)]'}`}>
            <GripVertical size={16} className="shrink-0 text-[var(--ink-2)]" /><span className="w-5 shrink-0 text-center font-semibold text-[var(--accent)]">{i + 1}</span><span className="min-w-0 flex-1 py-1.5 leading-snug"><M t={x} /></span>
            <button className="grid h-10 w-9 place-items-center rounded text-[var(--ink-2)] hover:text-[var(--ink)] disabled:opacity-25" onClick={() => tas(i, -1)} disabled={i === 0} aria-label={`${x}: yukarı taşı`}><ArrowUp size={17} /></button>
            <button className="grid h-10 w-9 place-items-center rounded text-[var(--ink-2)] hover:text-[var(--ink)] disabled:opacity-25" onClick={() => tas(i, 1)} disabled={i === L.length - 1} aria-label={`${x}: aşağı taşı`}><ArrowDown size={17} /></button>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button className="dugme dugme-ana" onClick={() => setBak(true)}>Sıramı denetle</button>
        <button className="dugme dugme-sade" onClick={() => { setL([...dogru]); setBak(true) }}>Doğru sırayı göster</button>
        <span aria-live="polite" className="text-[.95rem]">{bak && (n === L.length ? <span className="font-medium text-[var(--iyi)]">Sıra doğru.</span> : `${L.length} ögeden ${n} tanesi yerinde.`)}</span>
      </div>
    </Cerceve>
  )
}

export function Gruplandir({ b }: { b: B<'gruplandir'> }) {
  const G = Object.keys(b.gruplar); const [tur, setTur] = useState(0)
  const hepsi = useMemo(() => karistir(G.flatMap((g) => b.gruplar[g].map((x) => ({ x: String(x), g })))), [b, tur])
  const [i, setI] = useState(0); const [yer, setYer] = useState<Record<string, { x: string; ok: boolean }[]>>({}); const [son, setSon] = useState<{ ok: boolean; m: string } | null>(null)
  const o = hepsi[i]; const d = Object.values(yer).flat().filter((x) => x.ok).length
  const koy = (g: string) => { const ok = g === o.g; setYer((y) => ({ ...y, [o.g]: [...(y[o.g] ?? []), { x: o.x, ok }] })); setSon({ ok, m: ok ? `Doğru: ${o.x}, ${o.g}.` : `${o.x} buraya ait değil. Doğru grup: ${o.g}.` }); setI(i + 1) }
  return (
    <Cerceve baslik={b.baslik ?? 'Gruplandır'} etkin={<Yenile f={() => { setTur((t) => t + 1); setI(0); setYer({}); setSon(null) }} />}>
      <div className="mb-4 grid min-h-24 place-items-center rounded-lg border border-dashed border-[var(--line)] bg-[var(--bg)] p-3 text-center">
        <AnimatePresence mode="wait">{o ? <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .14 }}><div className="font-baslik text-lg font-semibold"><M t={o.x} /></div><div className="mt-1 text-sm text-[var(--ink-2)]">Hangi gruba girer? ({i + 1} / {hepsi.length})</div></motion.div> : <motion.div key="son" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{hepsi.length} ögeden <strong>{d}</strong> tanesini doğru yerleştirdin.</motion.div>}</AnimatePresence>
      </div>
      <p aria-live="polite" className={`mb-3 min-h-6 text-[.95rem] ${son?.ok ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}><M t={son?.m} /></p>
      <div className="grid grid-cols-1 gap-3 @lg:grid-cols-2">
        {G.map((g) => (
          <div key={g} className="rounded-lg border border-[var(--line)]">
            <button className="dugme w-full rounded-b-none border-0 border-b border-[var(--line)] bg-[var(--accent-soft)]" disabled={!o} onClick={() => koy(g)} style={{ opacity: 1 }}><M t={g} /></button>
            <ul className="flex min-h-12 flex-wrap gap-1.5 p-2.5">{(yer[g] ?? []).map((x, k) => <motion.li key={k} initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[.92rem] ${x.ok ? 'bg-[var(--iyi-soft)]' : 'bg-[var(--kotu-soft)]'}`}>{x.ok ? <Check size={13} /> : <X size={13} />}<M t={x.x} /></motion.li>)}</ul>
          </div>
        ))}
      </div>
    </Cerceve>
  )
}
