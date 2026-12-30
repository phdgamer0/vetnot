import { useMemo, useState } from 'react'
import { ListOrdered, RotateCcw } from 'lucide-react'
import { ALAN_ADI, BOLGELER, ISLEVLER, KASLAR, SINIRLER, type Alan, type Kas } from './kaslar'

const ALANLAR: Alan[] = ['origo', 'insertio', 'fonksiyon', 'innervasyon']
const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/[.'’()]/g, ' ').replace(/\s+/g, ' ')
const METIN = new Map<Kas, string>(KASLAR.map((k) => [k, sade([k.ad, k.bolge, k.origo, k.insertio, k.fonksiyon, k.innervasyon, k.not].filter(Boolean).join(' '))]))
const ISLEV_ADI = Object.fromEntries(ISLEVLER.flatMap((g) => g.liste))

export default function KasAtlasi() {
  const [ara, setAra] = useState('')
  const [bolge, setBolge] = useState('')
  const [sinir, setSinir] = useState('')
  const [islev, setIslev] = useState('')
  const [kadavra, setKadavra] = useState(false)
  const [acik, setAcik] = useState<string[]>([])

  const L = useMemo(() => {
    const parca = sade(ara).trim().split(' ').filter(Boolean)
    const l = KASLAR.filter((k) => (!bolge || k.bolge === bolge) && (!sinir || k.sinir?.includes(sinir)) && (!islev || k.islev?.includes(islev)) && (!kadavra || k.no) && parca.every((p) => METIN.get(k)!.includes(p)))
    return kadavra ? [...l].sort((a, b) => a.no! - b.no!) : l
  }, [ara, bolge, sinir, islev, kadavra])

  const suzgec = !!(ara || bolge || sinir || islev || kadavra)
  const hepsi = L.length > 0 && L.every((k) => acik.includes(k.ad))
  const secici = 'girdi w-full text-base text-[var(--ink)]'

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Kas atlası</h4>
      <p className="text-[.95rem] text-[var(--ink-2)]">Kas adı, kemik çıkıntısı ya da sinir yazarak ara; bölgeye, sinire ve işleve göre süz.</p>

      <label className="mt-3 block">
        <span className="sr-only">Kaslarda ara</span>
        <input type="search" value={ara} onChange={(e) => setAra(e.target.value)} placeholder="Örnek: trochanter major, radialis, soleus" className="girdi w-full" />
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3 @md:grid-cols-3">
        <label className="grid gap-1 text-sm text-[var(--ink-2)]">Bölge
          <select className={secici} value={bolge} onChange={(e) => setBolge(e.target.value)}>
            <option value="">Hepsi</option>{BOLGELER.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm text-[var(--ink-2)]">Sinir
          <select className={secici} value={sinir} onChange={(e) => setSinir(e.target.value)}>
            <option value="">Hepsi</option>{SINIRLER.map((g) => <optgroup key={g.grup} label={g.grup}>{g.liste.map(([v, a]) => <option key={v} value={v}>{a}</option>)}</optgroup>)}
          </select>
        </label>
        <label className="col-span-2 grid gap-1 text-sm text-[var(--ink-2)] @md:col-span-1">İşlev
          <select className={secici} value={islev} onChange={(e) => setIslev(e.target.value)}>
            <option value="">Hepsi</option>{ISLEVLER.map((g) => <optgroup key={g.grup} label={g.grup}>{g.liste.map(([v, a]) => <option key={v} value={v}>{a}</option>)}</optgroup>)}
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={kadavra} onClick={() => setKadavra((x) => !x)} className={`dugme px-3 text-[.95rem] ${kadavra ? 'dugme-ana' : ''}`}><ListOrdered size={17} aria-hidden="true" />Kadavra listesi</button>
        {suzgec && <button type="button" className="dugme dugme-sade px-3 text-[.95rem]" onClick={() => { setAra(''); setBolge(''); setSinir(''); setIslev(''); setKadavra(false) }}><RotateCcw size={16} aria-hidden="true" />Süzgeci temizle</button>}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[.95rem] text-[var(--ink-2)]" aria-live="polite">{kadavra ? `${new Set(L.map((k) => k.no)).size} madde, ` : ''}{L.length} kas</p>
        {L.length > 0 && <button type="button" className="dugme dugme-sade -mr-2 px-3 text-[.95rem]" onClick={() => setAcik(hepsi ? [] : L.map((k) => k.ad))}>{hepsi ? 'Hepsini kapat' : 'Hepsini aç'}</button>}
      </div>

      <ul className="mt-1 max-h-[34rem] divide-y divide-[var(--line)] overflow-y-auto overscroll-contain rounded-[10px] border border-[var(--line)]" aria-label="Kas listesi">
        {L.map((k) => {
          const a = acik.includes(k.ad); const alanlar = ALANLAR.filter((x) => k[x])
          return (
            <li key={k.ad}>
              <button type="button" aria-expanded={a} onClick={() => setAcik((x) => (a ? x.filter((y) => y !== k.ad) : [...x, k.ad]))} className="flex min-h-12 w-full items-center gap-3 px-3.5 py-2 text-left hover:bg-[var(--surface-2)]">
                {kadavra && <span className="w-6 shrink-0 text-right font-semibold text-[var(--accent)] tabular-nums">{k.no}</span>}
                <span className="min-w-0 flex-1"><span className="font-semibold">{k.ad}</span><span className="block text-[.9rem] text-[var(--ink-2)]">{k.bolge}{k.islev && `: ${k.islev.map((i) => ISLEV_ADI[i]).map((t) => t[0].toLocaleLowerCase('tr') + t.slice(1)).join(', ')}`}</span></span>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-sm leading-none font-semibold transition-transform duration-200 ${a ? 'rotate-45 border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--line)] text-[var(--ink-2)]'}`} aria-hidden="true">+</span>
              </button>
              {a && (
                <div className={`px-3.5 pb-3.5 text-[.97rem] leading-snug ${kadavra ? 'pl-12.5' : ''}`}>
                  {alanlar.length > 0 && <dl className="grid gap-x-4 gap-y-1.5 @md:grid-cols-[6.5rem_1fr]">{alanlar.map((x) => <div key={x} className="contents"><dt className="text-[.93rem] font-medium text-[var(--accent)]">{ALAN_ADI[x]}</dt><dd>{k[x]}</dd></div>)}</dl>}
                  {k.not && <p className={`text-[var(--ink-2)] ${alanlar.length ? 'mt-2' : ''}`}>{k.not}</p>}
                  {!alanlar.length && <p className="mt-1 text-[var(--ink-2)]">Slaytta origo, insertio, fonksiyon ve sinir verilmemiştir.</p>}
                </div>
              )}
            </li>
          )
        })}
        {!L.length && <li className="px-3.5 py-5 text-[var(--ink-2)]">Bu süzgece uyan kas yok. Bir ölçütü kaldırıp yeniden dene.</li>}
      </ul>
    </div>
  )
}
