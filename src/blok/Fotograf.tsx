import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eye, EyeOff, Maximize2, RotateCcw, Target, X } from 'lucide-react'
import type { Blok, Cerceve4, Gorsel, Isaret } from '../tipler'
import { gorselYolu, karistir, M } from '../ortak'
import { Cerceve, Pencere } from './Cerceve'

type B<T extends Blok['t']> = Extract<Blok, { t: T }>
/* Fotoğraf üstü işaretler iki temada da aynı fotoğrafın üstünde durur; renkleri bu yüzden sabittir. */
const ISARET = '#ffb224'

/** Büyütülen görsel ekrana sığmazsa ortasından açılsın. */
const ortala = (e: HTMLDivElement | null) => { if (e) requestAnimationFrame(() => { e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2 }) }

/* ---------- Etiketli görsel: incele, büyüt, "bul" oyunu ---------- */
type Nokta = B<'etiketli'>['noktalar'][number]
type Oyun = { sira: number[]; k: number; deneme: number; ilk: number; buldu: number[]; kotu: number | null; mesaj: { iyi: boolean; m: string } | null }

function aralik(N: Nokta[], oran: number) {
  let m = 100
  for (let a = 0; a < N.length; a++) for (let b = a + 1; b < N.length; b++) m = Math.min(m, Math.hypot(N[a].x - N[b].x, (N[a].y - N[b].y) * oran))
  return m
}

function Sahne({ b, secili, sec, buldu, ipucu, kotu }: { b: B<'etiketli'>; secili: number | null; sec: (k: number) => void; buldu: number[] | null; ipucu: number | null; kotu: number | null }) {
  const N = b.noktalar; const oran = b.gorsel ? b.gorsel.h / b.gorsel.w : 0.8
  const cap = useMemo(() => `clamp(15px, ${(aralik(N, oran) * 0.94).toFixed(2)}cqw, 27px)`, [N, oran])
  return (
    <div className="relative w-full" style={{ containerType: 'inline-size' }}>
      {b.gorsel ? <img src={gorselYolu(b.gorsel.src)} width={b.gorsel.w} height={b.gorsel.h} alt={b.baslik ?? ''} loading="lazy" draggable={false} className="w-full rounded-lg select-none" /> : <div className="cizim" dangerouslySetInnerHTML={{ __html: b.svg! }} />}
      {N.map((n, k) => {
        const s = secili === k; const bul = buldu?.includes(k); const ip = ipucu === k
        return (
          <button key={k} onClick={() => sec(k)} aria-label={buldu && !bul ? `Nokta ${k + 1}` : n.ad} aria-pressed={s} className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `max(${cap}, 30px)`, height: `max(${cap}, 30px)`, zIndex: s || ip ? 2 : 1 }}>
            <span className={`grid place-items-center rounded-full leading-none font-bold transition-[width,height,background-color] duration-150 ${ip ? 'anim-nabiz' : ''}`} style={{ width: s || ip ? `calc(${cap} * 1.4)` : cap, height: s || ip ? `calc(${cap} * 1.4)` : cap, fontSize: `calc(${cap} * .56)`, color: bul ? '#fff' : 'var(--accent-ust)', background: s || ip ? 'transparent' : bul ? 'var(--iyi)' : kotu === k ? 'var(--kotu)' : 'var(--accent)', border: s || ip ? `3px solid ${ISARET}` : '1.5px solid #fff', boxShadow: '0 0 0 1.5px rgb(0 0 0 / .55), 0 1px 4px rgb(0 0 0 / .4)' }}>{s || ip ? '' : k + 1}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Etiketli({ b }: { b: B<'etiketli'> }) {
  const N = b.noktalar; const [i, setI] = useState<number | null>(null); const [buyuk, setBuyuk] = useState(false); const [o, setO] = useState<Oyun | null>(null)
  const adlar = useMemo(() => new Set(N.map((n) => n.ad)).size, [N])
  const hedef = o && o.k < o.sira.length ? o.sira[o.k] : null
  /* Aynı adı taşıyan noktalar (sağ-sol eşler) tek soru sayılır. */
  const basla = () => { const g = new Set<string>(); const t = karistir(N.map((_, k) => k)).filter((k) => !g.has(N[k].ad) && g.add(N[k].ad)); setI(null); setO({ sira: t, k: 0, deneme: 0, ilk: 0, buldu: [], kotu: null, mesaj: null }) }
  const sec = (k: number) => {
    if (!o) return setI(i === k ? null : k)
    if (hedef == null || o.buldu.includes(k)) return
    if (N[k].ad === N[hedef].ad) setO({ ...o, k: o.k + 1, deneme: 0, ilk: o.ilk + (o.deneme ? 0 : 1), kotu: null, buldu: [...o.buldu, ...N.flatMap((n, j) => (n.ad === N[k].ad ? [j] : []))], mesaj: { iyi: true, m: `Doğru, ${N[k].ad} burada.` } })
    else setO({ ...o, deneme: o.deneme + 1, kotu: k, mesaj: { iyi: false, m: `Orası ${N[k].ad}.` } })
  }
  const Serit = (
    <div className="min-h-[3.4rem] rounded-lg bg-[var(--surface-2)] px-3.5 py-2 leading-snug" aria-live="polite">
      {o ? (hedef != null ? <><span className="text-[var(--ink-2)]">Bul ({o.k + 1} / {o.sira.length}): </span><strong><M t={N[hedef].ad} /></strong>{o.mesaj && <span className={`block text-[.95rem] ${o.mesaj.iyi ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}><M t={o.mesaj.m} />{!o.mesaj.iyi && o.deneme >= 2 && ' Doğru yer yanıp sönüyor.'}</span>}</>
        : <><strong>Bitti.</strong> {o.sira.length} yapıdan {o.ilk} tanesini ilk denemede buldun.</>)
        : i == null ? <span className="text-[var(--ink-2)]">Bir noktaya dokun, adı burada görünsün.</span> : <><span className="font-semibold text-[var(--accent)]">{i + 1}. </span><strong><M t={N[i].ad} /></strong>{N[i].not && <span className="block text-[.95rem]"><M t={N[i].not} /></span>}</>}
    </div>
  )
  const sahne = <Sahne b={b} secili={o ? null : i} sec={sec} buldu={o ? o.buldu : null} ipucu={o && o.deneme >= 2 ? hedef : null} kotu={o?.kotu ?? null} />
  return (
    <Cerceve baslik={b.baslik} etkin={
      <span className="-mr-2 flex items-center">
        {adlar >= 3 && (o ? <button className="dugme dugme-sade px-3 text-sm" onClick={() => setO(null)}><X size={16} />Adları göster</button> : <button className="dugme dugme-sade px-3 text-sm" onClick={basla}><Target size={16} />Kendini sına</button>)}
        <button className="dugme dugme-sade w-11 px-0" onClick={() => setBuyuk(true)} aria-label="Görseli büyüt"><Maximize2 size={17} /></button>
      </span>}>
      <div className="grid gap-5 @3xl:grid-cols-[1.35fr_1fr]">
        <div className="mx-auto h-fit w-full" style={{ maxWidth: b.gorsel ? Math.min(b.gorsel.w * 1.4, (560 * b.gorsel.w) / b.gorsel.h, 720) : 560 }}>{sahne}<div className="mt-3">{Serit}</div></div>
        {o ? (
          <div>
            <p className="text-[.95rem] text-[var(--ink-2)]">{o.buldu.length ? 'Bulduğun yapılar:' : 'Adı söylenen yapının noktasına dokun. Bulduğun yapılar burada birikir.'}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">{[...new Set(o.buldu.map((k) => N[k].ad))].map((a) => <motion.li key={a} initial={{ scale: .85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-md bg-[var(--iyi-soft)] px-2 py-0.5 text-[.93rem]"><M t={a} /></motion.li>)}</ul>
            {hedef == null && <button className="dugme mt-4" onClick={basla}><RotateCcw size={16} />Yeniden dene</button>}
          </div>
        ) : (
          <ol className="flex flex-col gap-0.5">
            {N.map((n, k) => (
              <li key={k}><button onClick={() => setI(i === k ? null : k)} aria-expanded={i === k} className={`flex min-h-9 w-full gap-2.5 rounded-lg px-3 py-1.5 text-left transition-colors ${i === k ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]'}`}>
                <span className="w-5 shrink-0 text-right font-semibold text-[var(--accent)]">{k + 1}</span><span><span className="font-medium"><M t={n.ad} /></span>{i === k && n.not && <span className="block text-[.95rem] leading-snug"><M t={n.not} /></span>}</span>
              </button></li>
            ))}
          </ol>
        )}
      </div>
      <Pencere acik={buyuk} kapat={() => setBuyuk(false)} baslik={b.baslik ?? 'Görsel'} tur="tam">
        <div className="sticky -top-5 z-10 -mx-5 -mt-5 bg-[var(--surface)] px-5 pt-3 pb-3">{Serit}</div>
        <div ref={ortala} className="overflow-x-auto"><div className="mx-auto" style={{ width: 'max(100%, min(820px, 230%))', maxWidth: 1000 }}>{sahne}</div></div>
      </Pencere>
    </Cerceve>
  )
}

/* ---------- Tür farkları ---------- */
function Kareler({ L, soluk }: { L?: Cerceve4[]; soluk?: boolean }) {
  return <>{L?.map((c, k) => <motion.span key={c.join() + k} initial={{ opacity: 0, scale: 1.25 }} animate={{ opacity: soluk ? .55 : 1, scale: 1 }} transition={{ duration: .28 }} className="pointer-events-none absolute rounded-[3px]" style={{ left: `${c[0]}%`, top: `${c[1]}%`, width: `${c[2]}%`, height: `${c[3]}%`, border: `2.5px solid ${ISARET}`, boxShadow: '0 0 0 1.5px rgb(0 0 0 / .5), inset 0 0 0 1.5px rgb(0 0 0 / .35)' }} />)}</>
}
export function Farklar({ b }: { b: B<'farklar'> }) {
  const n = b.turler.length; const [i, setI] = useState(0); const f = b.farklar[i]
  const G = useMemo(() => b.farklar.map((x, k) => ({ x, k })).filter(({ x }) => x.gorseller && x.gorseller.filter(Boolean).length === n), [b, n])
  const [q, setQ] = useState<{ sira: number[]; tur: number[]; hedef: number; k: number; cevap: number | null; d: number } | null>(null)
  const soru = (sira: number[], k: number, d: number) => setQ({ sira, k, d, cevap: null, tur: karistir(b.turler.map((_, t) => t)), hedef: Math.floor(Math.random() * n) })
  const qf = q && q.k < q.sira.length ? G[q.sira[q.k]].x : null
  const sutun = `grid gap-3 sm:gap-5 ${n === 2 ? 'grid-cols-2' : n === 3 ? 'grid-cols-2 @xl:grid-cols-3' : 'grid-cols-2 @2xl:grid-cols-4'}`
  return (
    <Cerceve baslik={b.baslik} etkin={G.length > 1 ? <button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => (q ? setQ(null) : soru(karistir(G.map((_, k) => k)), 0, 0))}>{q ? <><X size={16} />Farklara dön</> : <><Target size={16} />Türü tanı</>}</button> : undefined}>
      {q ? (qf ? (
        <div>
          <p className="mb-3 leading-snug"><span className="text-[var(--ink-2)]">{q.k + 1} / {q.sira.length}. </span>Hangisi <strong><M t={b.turler[q.hedef]} /></strong>? <span className="text-[var(--ink-2)]">İpucu: <M t={qf.ad} /></span></p>
          <div className={sutun}>
            {q.tur.map((t) => { const g = qf.gorseller![t]!; const bitti = q.cevap != null; const dogru = t === q.hedef; return (
              <button key={t} disabled={bitti} onClick={() => setQ({ ...q, cevap: t, d: q.d + (dogru ? 1 : 0) })} aria-label={bitti ? b.turler[t] : 'Bu görseli seç'} className={`flex flex-col overflow-hidden rounded-lg border-2 text-left transition-colors ${bitti && dogru ? 'border-[var(--iyi)]' : bitti && q.cevap === t ? 'border-[var(--kotu)]' : 'border-[var(--line)] enabled:hover:border-[var(--ink-2)]'}`}>
                <span className="relative block w-full"><img src={gorselYolu(g.src)} width={g.w} height={g.h} alt="" className="block w-full" />{bitti && <Kareler L={qf.cerceve?.[t]} />}</span>
                {bitti && <span className="px-3 py-2 text-[.95rem] leading-snug"><strong><M t={b.turler[t]} /></strong>: <M t={qf.degerler[t]} /></span>}
              </button>) })}
          </div>
          <div className="mt-4 flex min-h-11 flex-wrap items-center gap-3" aria-live="polite">{q.cevap != null && <><span className={`font-medium ${q.cevap === q.hedef ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{q.cevap === q.hedef ? 'Doğru tanıdın' : 'Bu kez olmadı'}</span><button className="dugme dugme-ana" onClick={() => soru(q.sira, q.k + 1, q.d)}>{q.k + 1 === q.sira.length ? 'Sonucu gör' : 'Sonraki'}</button></>}</div>
        </div>
      ) : <div className="py-4 text-center"><p>{q.sira.length} sorudan <strong>{q.d}</strong> tanesini doğru bildin.</p><button className="dugme mt-3" onClick={() => soru(karistir(G.map((_, k) => k)), 0, 0)}><RotateCcw size={16} />Yeniden dene</button></div>) : (
        <>
          {b.farklar.length > 1 && <div role="tablist" aria-label="Farklar" className="kaydir-gizli -mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">{b.farklar.map((x, k) => <button key={k} role="tab" aria-selected={k === i} onClick={(e) => { setI(k); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }} className={`min-h-10 shrink-0 rounded-full border px-3.5 text-[.95rem] font-medium transition-colors ${k === i ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}><M t={x.ad} /></button>)}</div>}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .12 }}>
              {f.metin && <p className="mb-3 max-w-[70ch] leading-relaxed"><M t={f.metin} /></p>}
              <div className={sutun}>
                {b.turler.map((t, k) => { const g = f.gorseller?.[k]; return (
                  <div key={k} className="min-w-0">
                    <div className="mb-1.5 font-semibold text-[var(--accent)]"><M t={t} /></div>
                    {g && <span className="relative mb-2 block" style={{ maxWidth: (380 * g.w) / g.h }}><img src={gorselYolu(g.src)} width={g.w} height={g.h} alt={`${t}: ${f.degerler[k]}`} loading="lazy" className="block w-full rounded-lg" /><Kareler L={f.cerceve?.[k]} /></span>}
                    <p className="text-[.98rem] leading-snug"><M t={f.degerler[k]} /></p>
                  </div>) })}
              </div>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </Cerceve>
  )
}

/* ---------- Kas kartları ---------- */
const ALAN = [['origo', 'Origo'], ['insertio', 'Insertio'], ['fonksiyon', 'Fonksiyon'], ['innervasyon', 'İnnervasyon'], ['not', 'Özellik']] as const
const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/[ıİ]/g, 'i').replace(/[*.]/g, '')
export function Kaslar({ b }: { b: B<'kaslar'> }) {
  const K = b.kaslar; const [acik, setAcik] = useState<number[]>([0]); const [gizli, setGizli] = useState(false); const [gor, setGor] = useState<string[]>([]); const [q, setQ] = useState('')
  const L = K.map((k, i) => ({ k, i })).filter(({ k }) => !q.trim() || sade(Object.values(k).join(' ')).includes(sade(q.trim())))
  const hepsi = L.length > 0 && L.every(({ i }) => acik.includes(i))
  return (
    <Cerceve baslik={b.baslik} etkin={<button className="dugme dugme-sade -mr-2 px-3 text-sm" aria-pressed={gizli} onClick={() => { setGizli((x) => !x); setGor([]) }}>{gizli ? <><Eye size={16} />Bilgileri göster</> : <><EyeOff size={16} />Kendini sına</>}</button>}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {K.length >= 6 && <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Listede ara" aria-label="Bu listede ara" className="girdi min-w-0 flex-1 sm:max-w-72" />}
        <button className="dugme dugme-sade px-3 text-[.95rem]" onClick={() => setAcik(hepsi ? [] : L.map(({ i }) => i))}>{hepsi ? 'Hepsini kapat' : 'Hepsini aç'}</button>
        {gizli && <span className="text-[.95rem] text-[var(--ink-2)]">Önce sen söyle, sonra kutuya dokunup bak.</span>}
      </div>
      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {L.map(({ k, i }) => { const a = acik.includes(i); return (
          <li key={i}>
            <button onClick={() => setAcik((x) => (a ? x.filter((y) => y !== i) : [...x, i]))} aria-expanded={a} className="flex min-h-12 w-full items-center gap-3 py-2 text-left">
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-sm leading-none font-semibold transition-transform duration-200 ${a ? 'rotate-45 border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--line)] text-[var(--ink-2)]'}`} aria-hidden="true">+</span>
              <span className="min-w-0"><span className="font-semibold"><M t={k.ad} /></span>{!a && !gizli && k.fonksiyon && <span className="block truncate text-[.93rem] text-[var(--ink-2)]"><M t={k.fonksiyon} /></span>}</span>
            </button>
            <AnimatePresence initial={false}>{a && (
              <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .2 }}>
                <dl className="grid gap-y-2 pb-4 pl-9">
                  {ALAN.filter(([a]) => k[a]).map(([a, ad]) => { const id = `${i}-${a}`; const kapali = gizli && !gor.includes(id); return (
                    <div key={a} className="grid gap-x-4 @lg:grid-cols-[7rem_1fr]"><dt className="text-[.93rem] font-medium text-[var(--accent)]">{ad}</dt><dd className="leading-snug">{kapali ? <button onClick={() => setGor((x) => [...x, id])} className="min-h-10 w-full max-w-sm rounded-md border border-dashed border-[var(--ink-2)] bg-[var(--bg)] px-3 text-left text-[.93rem] text-[var(--ink-2)] hover:border-[var(--accent)]">Göster</button> : <M t={k[a]} />}</dd></div>) })}
                </dl>
              </motion.div>)}</AnimatePresence>
          </li>) })}
        {!L.length && <li className="py-5 text-[var(--ink-2)]">“{q}” bu listede yok.</li>}
      </ul>
    </Cerceve>
  )
}

/* ---------- Soru görseli ---------- */
function Isaretli({ g, n, sinif = '' }: { g: Gorsel; n?: Isaret[]; sinif?: string }) {
  return (
    <span className={`relative block ${sinif}`}>
      <img src={gorselYolu(g.src)} width={g.w} height={g.h} alt="Sorunun görseli" className="block w-full rounded-lg select-none" draggable={false} />
      {n?.map((p, k) => (
        <span key={k} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p[0]}%`, top: `${p[1]}%` }}>
          <span className="block h-7 w-7 rounded-full" style={{ border: `3px solid ${ISARET}`, boxShadow: '0 0 0 1.5px rgb(0 0 0 / .6), inset 0 0 0 1.5px rgb(0 0 0 / .4)' }} />
          {p[2] && <span className="absolute -top-3 -right-3 grid h-5.5 min-w-5.5 place-items-center rounded-full px-1 text-[.8rem] leading-none font-bold text-black" style={{ background: ISARET, boxShadow: '0 0 0 1.5px rgb(0 0 0 / .6)' }}>{p[2]}</span>}
        </span>
      ))}
    </span>
  )
}
export function SoruGorseli({ g, n }: { g: Gorsel; n?: Isaret[] }) {
  const [buyuk, setBuyuk] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setBuyuk(true)} aria-label="Sorunun görselini büyüt" className="relative mb-4 block max-w-full cursor-zoom-in" style={{ width: Math.min(g.w * 1.4, (330 * g.w) / g.h, 560) }}>
        <Isaretli g={g} n={n} />
        <span className="absolute right-2 bottom-2 grid h-8 w-8 place-items-center rounded-md bg-black/60 text-white" aria-hidden="true"><Maximize2 size={15} /></span>
      </button>
      <Pencere acik={buyuk} kapat={() => setBuyuk(false)} baslik="Sorunun görseli" tur="tam"><div ref={ortala} className="overflow-x-auto"><Isaretli g={g} n={n} sinif="mx-auto w-[max(100%,min(760px,200%))] max-w-[900px]" /></div></Pencere>
    </>
  )
}
