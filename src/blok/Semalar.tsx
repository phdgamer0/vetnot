import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2, Minus, Pause, Play, Plus } from 'lucide-react'
import type { AgacDugum, Blok, Gorsel } from '../tipler'
import { gorselYolu, M } from '../ortak'
import { Cerceve, Pencere } from './Cerceve'

type B<T extends Blok['t']> = Extract<Blok, { t: T }>

function OkDikey({ etiket }: { etiket?: string }) {
  return (
    <div className="flex items-center gap-3 pl-5">
      <svg width="16" height={etiket ? 40 : 28} viewBox={`0 0 16 ${etiket ? 40 : 28}`} className="shrink-0 overflow-visible" aria-hidden="true">
        <line x1="8" y1="0" x2="8" y2={etiket ? 32 : 20} stroke="var(--accent)" strokeWidth="2" className="akis-ok" />
        <path d={`M3 ${etiket ? 31 : 19} L8 ${etiket ? 39 : 27} L13 ${etiket ? 31 : 19} Z`} fill="var(--accent)" />
      </svg>
      {etiket && <span className="py-1 text-sm leading-snug font-medium text-[var(--accent)]"><M t={etiket} /></span>}
    </div>
  )
}
export function Akis({ b }: { b: B<'akis'> }) {
  const yatay = b.yon === 'yatay' && b.dugumler.length <= 4
  return (
    <Cerceve baslik={b.baslik}>
      <ol className={yatay ? 'flex flex-col @2xl:flex-row @2xl:items-stretch' : 'flex max-w-xl flex-col'}>
        {b.dugumler.map((d, i) => (
          <li key={i} className={yatay ? 'contents' : ''}>
            <div className={`rounded-lg border border-[var(--line)] border-l-4 border-l-[var(--accent)] bg-[var(--bg)] px-4 py-2.5 ${yatay ? '@2xl:flex @2xl:flex-1 @2xl:flex-col @2xl:justify-center @2xl:border-t-4 @2xl:border-l @2xl:border-t-[var(--accent)] @2xl:border-l-[var(--line)]' : ''}`}>
              <div className="font-semibold"><M t={d.ad} /></div>
              {d.not && <div className="mt-0.5 text-[.95rem] leading-snug text-[var(--ink-2)]"><M t={d.not} /></div>}
            </div>
            {i < b.dugumler.length - 1 && (
              <>
                <div className={yatay ? '@2xl:hidden' : ''}><OkDikey etiket={d.ok} /></div>
                {yatay && (
                  <div className="hidden min-w-12 max-w-32 flex-col items-center justify-center gap-1 px-1.5 @2xl:flex">
                    {d.ok && <span className="text-center text-[.82rem] leading-tight font-medium text-[var(--accent)]"><M t={d.ok} /></span>}
                    <svg width="38" height="14" viewBox="0 0 38 14" aria-hidden="true"><line x1="0" y1="7" x2="29" y2="7" stroke="var(--accent)" strokeWidth="2" className="akis-ok" /><path d="M28 2 L37 7 L28 12 Z" fill="var(--accent)" /></svg>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ol>
    </Cerceve>
  )
}

export function Dongu({ b }: { b: B<'dongu'> }) {
  const [i, setI] = useState(0); const [oynat, setOynat] = useState(false); const az = useReducedMotion(); const kim = useId()
  const n = b.dugumler.length; const R = 118; const C = 160
  useEffect(() => { if (!oynat) return; const z = setInterval(() => setI((x) => (x + 1) % n), 1900); return () => clearInterval(z) }, [oynat, n])
  const p = (k: number, r = R) => { const a = (k / n) * 2 * Math.PI - Math.PI / 2; return [C + r * Math.cos(a), C + r * Math.sin(a)] }
  const sec = b.dugumler[i]
  return (
    <Cerceve baslik={b.baslik} etkin={<button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => setOynat((x) => !x)}>{oynat ? <Pause size={16} /> : <Play size={16} />}{oynat ? 'Durdur' : 'Oynat'}</button>}>
      <div className="grid items-center gap-5 @2xl:grid-cols-[320px_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[320px]">
          <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs><marker id={kim} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)" /></marker></defs>
            {b.dugumler.map((_, k) => {
              const bosluk = 25 / R; const a1 = (k / n) * 2 * Math.PI - Math.PI / 2 + bosluk; const a2 = ((k + 1) / n) * 2 * Math.PI - Math.PI / 2 - bosluk
              return <path key={k} d={`M${C + R * Math.cos(a1)} ${C + R * Math.sin(a1)} A${R} ${R} 0 0 1 ${C + R * Math.cos(a2)} ${C + R * Math.sin(a2)}`} fill="none" stroke="var(--accent)" strokeWidth={k === i ? 3.5 : 2} opacity={k === i ? 1 : .4} markerEnd={`url(#${kim})`} className={k === i && !az ? 'akis-ok' : ''} />
            })}
          </svg>
          {b.dugumler.map((d, k) => { const [x, y] = p(k); return (
            <button key={k} onClick={() => { setI(k); setOynat(false) }} aria-label={d.ad} aria-pressed={k === i} className={`absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 font-semibold transition-colors ${k === i ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]'}`} style={{ left: `${x / 3.2}%`, top: `${y / 3.2}%` }}>{k + 1}</button>
          ) })}
          <div className="absolute inset-[25%] grid place-items-center text-center">
            <div><div className="font-baslik text-[1.05rem] leading-tight font-semibold"><M t={sec.ad} /></div>{b.merkez && <div className="mt-1.5 text-sm leading-tight text-[var(--ink-2)]"><M t={b.merkez} /></div>}</div>
          </div>
        </div>
        <ol className="flex flex-col">
          {b.dugumler.map((d, k) => (
            <li key={k} className={`rounded-lg transition-colors ${k === i ? 'bg-[var(--accent-soft)]' : ''}`}>
              <button className="flex min-h-11 w-full items-baseline gap-3 px-3 py-2 text-left" onClick={() => { setI(k); setOynat(false) }} aria-expanded={k === i}>
                <span className="w-5 shrink-0 text-right font-semibold text-[var(--accent)]">{k + 1}</span>
                <span><span className="font-medium"><M t={d.ad} /></span>{d.ok && <span className="text-sm text-[var(--ink-2)]"> (sonraki adım: <M t={d.ok} />)</span>}
                  <AnimatePresence initial={false}>{k === i && d.not && <motion.span className="block overflow-hidden text-[.95rem] leading-snug" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .2 }}><span className="block pt-1"><M t={d.not} /></span></motion.span>}</AnimatePresence>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Cerceve>
  )
}

function Dal({ d, kok, acikMi }: { d: AgacDugum; kok?: boolean; acikMi: boolean }) {
  const [acik, setAcik] = useState(acikMi); const var_ = !!d.alt?.length
  const ic = <><span className={kok ? 'font-baslik text-lg font-semibold' : 'font-medium'}><M t={d.ad} /></span>{d.not && <span className="block text-[.93rem] leading-snug text-[var(--ink-2)]"><M t={d.not} /></span>}</>
  return (
    <li className="relative">
      {!kok && <span className="absolute top-[1.35rem] -left-4 h-px w-3.5 bg-[var(--line)]" aria-hidden="true" />}
      {var_ ? (
        <button onClick={() => setAcik((x) => !x)} aria-expanded={acik} className="flex min-h-11 w-full items-start gap-2 rounded-lg px-2 py-2 text-left hover:bg-[var(--surface-2)]">
          <span className="mt-1 grid h-4.5 w-4.5 shrink-0 place-items-center rounded border border-[var(--accent)] text-[var(--accent)]">{acik ? <Minus size={12} /> : <Plus size={12} />}</span><span>{ic}</span>
        </button>
      ) : <div className="flex min-h-10 items-start gap-2.5 px-2 py-2"><span className="mt-2 ml-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" /><span>{ic}</span></div>}
      {var_ && (
        <AnimatePresence initial={false}>
          {acik && <motion.ul className="ml-4 overflow-hidden border-l border-[var(--line)] pl-4" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: .22 }}>{d.alt!.map((a, i) => <Dal key={i} d={a} acikMi={acikMi} />)}</motion.ul>}
        </AnimatePresence>
      )}
    </li>
  )
}
export function Agac({ b }: { b: B<'agac'> }) {
  const [s, setS] = useState({ k: 0, acik: true })
  return <Cerceve baslik={b.baslik} etkin={<button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => setS((x) => ({ k: x.k + 1, acik: !x.acik }))}>{s.acik ? 'Dalları kapat' : 'Dalları aç'}</button>}><ul key={s.k}><Dal d={b.kok} kok acikMi={s.acik} /></ul></Cerceve>
}

export function Adimlar({ b }: { b: B<'adimlar'> }) {
  const [[i, yon], setI] = useState<[number, number]>([0, 1]); const a = b.adimlar[i]; const n = b.adimlar.length
  const git = (k: number) => k >= 0 && k < n && setI(([e]) => [k, k > e ? 1 : -1])
  return (
    <Cerceve baslik={b.baslik} etkin={<span className="text-sm text-[var(--ink-2)] tabular-nums">{i + 1} / {n}</span>}>
      <div className="mb-4 flex gap-1" role="tablist" aria-label="Adımlar">
        {b.adimlar.map((x, k) => <button key={k} role="tab" aria-selected={k === i} aria-label={`${k + 1}. adım: ${x.ad}`} onClick={() => git(k)} className="group flex h-8 flex-1 items-center"><span className={`h-1.5 w-full rounded-full transition-colors ${k <= i ? 'bg-[var(--accent)]' : 'bg-[var(--surface-2)] group-hover:bg-[var(--line)]'}`} /></button>)}
      </div>
      <div className="relative overflow-hidden" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false} custom={yon}>
          <motion.div key={i} initial={{ x: 36 * yon, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -36 * yon, opacity: 0 }} transition={{ duration: .22 }} className={a.gorsel ? 'grid items-center gap-5 @2xl:grid-cols-2' : ''}>
            <div><h4 className="mb-2 text-lg"><span className="text-[var(--accent)]">{i + 1}. </span><M t={a.ad} /></h4><div className="metin dar" dangerouslySetInnerHTML={{ __html: a.html }} /></div>
            {a.gorsel && <img src={gorselYolu(a.gorsel.src)} width={a.gorsel.w} height={a.gorsel.h} alt={a.ad} loading="lazy" className="mx-auto max-h-80 w-auto rounded-lg border border-[var(--line)] bg-white object-contain" />}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex justify-between gap-3">
        <button className="dugme" onClick={() => git(i - 1)} disabled={i === 0}><ChevronLeft size={18} />Geri</button>
        {i === n - 1 ? <button className="dugme" onClick={() => setI([0, -1])}>Başa dön</button> : <button className="dugme dugme-ana" onClick={() => git(i + 1)}>İleri<ChevronRight size={18} /></button>}
      </div>
    </Cerceve>
  )
}

export function Karsilastir({ b }: { b: B<'karsilastir'> }) {
  return (
    <Cerceve baslik={b.baslik} className="[&>div:last-child]:p-0">
      <div className="@2xl:hidden">
        {b.satirlar.map((s, i) => (
          <div key={i} className={i ? 'border-t border-[var(--line)]' : ''}>
            <div className="bg-[var(--surface-2)] px-4 py-1.5 text-[.95rem] font-semibold"><M t={s.ozellik} /></div>
            <dl className="grid gap-2 px-4 py-3">{b.sutunlar.map((k, j) => <div key={j} className="grid grid-cols-[minmax(6.5rem,34%)_1fr] gap-3"><dt className="text-[.92rem] font-medium text-[var(--accent)]"><M t={k} /></dt><dd className="text-[.97rem] leading-snug"><M t={s.degerler[j]} /></dd></div>)}</dl>
          </div>
        ))}
      </div>
      <div className="hidden overflow-x-auto @2xl:block">
        <table className="w-full border-collapse text-[.97rem] leading-snug">
          <thead><tr className="bg-[var(--surface-2)]"><th className="px-4 py-3 text-left font-semibold"><span className="sr-only">Özellik</span></th>{b.sutunlar.map((k, i) => <th key={i} className="px-4 py-3 text-left font-semibold text-[var(--accent)]"><M t={k} /></th>)}</tr></thead>
          <tbody>{b.satirlar.map((s, i) => <tr key={i} className="border-t border-[var(--line)] align-top hover:bg-[var(--bg)]"><th scope="row" className="px-4 py-3 text-left font-semibold"><M t={s.ozellik} /></th>{s.degerler.map((d, j) => <td key={j} className="px-4 py-3"><M t={d} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    </Cerceve>
  )
}

export function Zaman({ b }: { b: B<'zaman'> }) {
  return (
    <Cerceve baslik={b.baslik}>
      <ol className="relative ml-1.5 border-l-2 border-[var(--line)]">
        {b.olaylar.map((o, i) => (
          <li key={i} className="relative pb-5 pl-6 last:pb-0">
            <span className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]" />
            <div className="font-semibold text-[var(--accent)]">{o.yil}</div>
            <div className="font-medium"><M t={o.ad} /></div>
            {o.not && <div className="max-w-[65ch] text-[.97rem] leading-snug text-[var(--ink-2)]"><M t={o.not} /></div>}
          </li>
        ))}
      </ol>
    </Cerceve>
  )
}

export function Svg({ b }: { b: B<'svg'> }) {
  const [buyuk, setBuyuk] = useState(false)
  return (
    <>
      <Cerceve ic="p-1.5 sm:p-5" baslik={b.baslik} alt={b.aciklama ? <M t={b.aciklama} /> : undefined} etkin={<button className="dugme dugme-sade -mr-2 w-11 px-0" onClick={() => setBuyuk(true)} aria-label="Şemayı büyüt"><Maximize2 size={17} /></button>}>
        <div className="cizim mx-auto max-w-[620px]" role="img" aria-label={b.aciklama ?? b.baslik} dangerouslySetInnerHTML={{ __html: b.kod }} />
      </Cerceve>
      <Pencere acik={buyuk} kapat={() => setBuyuk(false)} baslik={b.baslik ?? 'Şema'} tur="tam"><div className="overflow-x-auto"><div className="cizim mx-auto w-full max-w-[900px] min-w-[620px]" dangerouslySetInnerHTML={{ __html: b.kod }} /></div></Pencere>
    </>
  )
}

export function Resim({ b }: { b: { gorseller: Gorsel[] } }) {
  const [i, setI] = useState<number | null>(null); const G = b.gorseller; const g = i == null ? null : G[i]
  return (
    <>
      <div className={`my-7 grid gap-4 ${G.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : ''} ${G.length === 3 ? 'lg:grid-cols-3' : ''}`}>
        {G.map((r, k) => (
          <figure key={k} className={G.length === 1 ? 'w-fit max-w-full' : ''}>
            <button onClick={() => setI(k)} aria-label={`Büyüt: ${r.alt}`} className={`block overflow-hidden rounded-lg border border-[var(--line)] ${G.length > 1 ? 'w-full bg-[var(--surface-2)]' : 'bg-white'}`}>
              <img src={gorselYolu(r.src)} width={r.w} height={r.h} alt={r.alt ?? ''} loading="lazy" className={G.length > 1 ? 'h-52 w-full object-contain' : 'max-h-[460px] w-auto object-contain'} style={G.length === 1 ? { width: r.src.endsWith('.svg') ? 320 : Math.min(r.w * 1.35, 720) } : undefined} />
            </button>
            {r.alt && <figcaption className="mt-2 max-w-[60ch] text-sm leading-snug text-[var(--ink-2)]"><M t={r.alt} /></figcaption>}
          </figure>
        ))}
      </div>
      <Pencere acik={!!g} kapat={() => setI(null)} baslik="Görsel" tur="tam">{g && <figure><img src={gorselYolu(g.src)} alt={g.alt ?? ''} className="mx-auto max-h-[72dvh] w-auto rounded bg-white object-contain" style={{ minWidth: 'min(100%, 480px)' }} /><figcaption className="mt-3 text-center text-[var(--ink-2)]"><M t={g.alt} /></figcaption></figure>}</Pencere>
    </>
  )
}

export function Etiketli({ b }: { b: B<'etiketli'> }) {
  const [i, setI] = useState<number | null>(null)
  return (
    <Cerceve baslik={b.baslik} etkin={<span className="text-sm text-[var(--ink-2)]">Noktalara dokun</span>}>
      <div className="grid gap-5 @3xl:grid-cols-[1.35fr_1fr]">
        <div className="relative mx-auto h-fit w-full" style={{ maxWidth: b.gorsel ? Math.min(b.gorsel.w * 1.4, 720) : 560 }}>
          {b.gorsel ? <img src={gorselYolu(b.gorsel.src)} width={b.gorsel.w} height={b.gorsel.h} alt={b.baslik ?? ''} loading="lazy" className="w-full rounded-lg bg-white" /> : <div className="cizim" dangerouslySetInnerHTML={{ __html: b.svg! }} />}
          {b.noktalar.map((n, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={n.ad} aria-pressed={i === k} className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              <span className={`grid place-items-center rounded-full border-2 border-white text-[.82rem] font-bold shadow-[0_1px_4px_rgb(0_0_0/.45)] transition-all ${i === k ? 'h-8 w-8 bg-[var(--ink)] text-[var(--bg)]' : 'h-6.5 w-6.5 bg-[var(--accent)] text-[var(--accent-ust)]'}`}>{k + 1}</span>
            </button>
          ))}
        </div>
        <ol className="flex flex-col gap-0.5">
          {b.noktalar.map((n, k) => (
            <li key={k}><button onClick={() => setI(i === k ? null : k)} aria-expanded={i === k} className={`flex min-h-10 w-full gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${i === k ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]'}`}>
              <span className="w-5 shrink-0 text-right font-semibold text-[var(--accent)]">{k + 1}</span><span><span className="font-medium"><M t={n.ad} /></span>{i === k && n.not && <span className="block text-[.95rem] leading-snug"><M t={n.not} /></span>}</span>
            </button></li>
          ))}
        </ol>
      </div>
    </Cerceve>
  )
}
