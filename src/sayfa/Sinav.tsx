import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Flag, Play } from 'lucide-react'
import { sinavYukle } from 'virtual:dizin'
import type { DersKodu, Sinav, Soru } from '../tipler'
import { DERSLER, oku, SEVIYE, sil, TUR_ADI, useBaslik, yaz } from '../ortak'
import { CevapKutusu, cevapli, dogruMu, SoruGovde, type Cevap } from '../blok/Sorular'
import { Pencere } from '../blok/Cerceve'
import { SoruGorseli } from '../blok/Fotograf'
import { Bulunamadi, Yukleniyor } from './Parcalar'

type Durum = { bitis: number; cevap: Record<number, Cevap>; bayrak: number[]; i: number }
const puan = (q: Soru) => (q.t === 'uzun' ? 5 : 1)
const sureYaz = (sn: number) => { const s = Math.max(0, Math.ceil(sn)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` }

export default function SinavSayfasi() {
  const { ders, no } = useParams() as { ders: DersKodu; no: string }
  const [S, setS] = useState<Sinav | null | undefined>()
  useEffect(() => { let iptal = false; setS(undefined); const y = sinavYukle[ders]; if (!y) { setS(null); return } y().then((m) => !iptal && setS(m.default.find((x) => x.no === +no) ?? null)); return () => { iptal = true } }, [ders, no])
  useBaslik(S ? `${S.ad}, ${DERSLER[ders].ad} | Vetnot` : 'Sınav | Vetnot')
  if (S === undefined) return <Yukleniyor />
  if (S === null) return <Bulunamadi />
  return <Calistir key={`${ders}-${no}`} ders={ders} S={S} />
}

function Calistir({ ders, S }: { ders: DersKodu; S: Sinav }) {
  const k = `sinav-${ders}-${S.no}`
  const [d, setD] = useState<Durum | null>(() => oku<Durum | null>(k, null))
  const [sonuc, setSonuc] = useState<{ cevap: Record<number, Cevap>; gecen: number; sureDoldu: boolean } | null>(null)
  const kaydet = useCallback((f: (e: Durum) => Durum) => setD((e) => { if (!e) return e; const y = f(e); yaz(k, y); return y }), [k])
  const bitir = useCallback((sureDoldu = false) => { setD((e) => { if (e) setSonuc({ cevap: e.cevap, gecen: Math.min(S.sure * 60, S.sure * 60 - (e.bitis - Date.now()) / 1000), sureDoldu }); return null }); sil(k); scrollTo(0, 0) }, [k, S.sure])
  const basla = () => { const y: Durum = { bitis: Date.now() + S.sure * 60000, cevap: {}, bayrak: [], i: 0 }; yaz(k, y); setSonuc(null); setD(y); scrollTo(0, 0) }
  return (
    <div data-ders={ders} className="mx-auto w-full max-w-5xl px-4 pt-5 pb-24 sm:px-6">
      {!d && <Link to={`/ders/${ders}`} className="dugme dugme-sade -ml-3 px-3"><ArrowLeft size={18} />{DERSLER[ders].ad}</Link>}
      {sonuc ? <Sonuc S={S} {...sonuc} ders={ders} tekrar={basla} /> : d ? <Suren S={S} d={d} kaydet={kaydet} bitir={bitir} /> : <Giris S={S} ders={ders} basla={basla} />}
    </div>
  )
}

function Giris({ S, ders, basla }: { S: Sinav; ders: DersKodu; basla: () => void }) {
  const n = (t: Soru['t']) => S.sorular.filter((q) => q.t === t).length; const eniyi = oku<number | null>(`puan-${ders}-${S.no}`, null)
  return (
    <div className="panel mt-4 max-w-2xl p-6 sm:p-8">
      <h1 className="text-3xl">{S.ad}</h1>
      <p className="mt-2 text-lg text-[var(--ink-2)]">{S.aciklama}</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        {[['Zorluk', SEVIYE[S.seviye] ?? ''], ['Süre', `${S.sure} dakika`], ['Soru', String(S.sorular.length)], ['En iyi puan', eniyi == null ? 'Henüz yok' : `${eniyi}/100`]].map(([a, b]) => <div key={a}><dt className="text-sm text-[var(--ink-2)]">{a}</dt><dd className="font-baslik text-lg font-semibold">{b}</dd></div>)}
      </dl>
      <ul className="mt-6 list-disc space-y-1 pl-5 leading-relaxed">
        <li>{(['test', 'dy', 'bosluk', 'uzun'] as const).filter((t) => n(t)).map((t) => `${n(t)} ${TUR_ADI[t].toLocaleLowerCase('tr')}`).join(', ')} soru var.</li>
        <li>Süre, düğmeye bastığın anda başlar; sıfıra inince sınav kendiliğinden biter.</li>
        <li>Yanlış cevap puan götürmez. Sayfayı kapatırsan süre işlemeye devam eder.</li>
        {n('uzun') > 0 && <li>Yazılı soruları sonunda örnek cevaba bakarak kendin puanlarsın.</li>}
      </ul>
      <button className="dugme dugme-ana mt-7 min-h-12 px-6 text-lg" onClick={basla}><Play size={19} />Sınavı başlat</button>
    </div>
  )
}

function Suren({ S, d, kaydet, bitir }: { S: Sinav; d: Durum; kaydet: (f: (e: Durum) => Durum) => void; bitir: (s?: boolean) => void }) {
  const [kalan, setKalan] = useState((d.bitis - Date.now()) / 1000); const [onay, setOnay] = useState(false); const [liste, setListe] = useState(false); const bas = useRef<HTMLDivElement>(null)
  useEffect(() => { const f = () => { const s = (d.bitis - Date.now()) / 1000; setKalan(s); if (s <= 0) bitir(true) }; f(); const z = setInterval(f, 500); return () => clearInterval(z) }, [d.bitis, bitir])
  const q = S.sorular[d.i]; const n = S.sorular.length; const yapilan = S.sorular.filter((x, i) => cevapli(x, d.cevap[i])).length; const az = kalan < Math.min(300, S.sure * 12)
  const git = (i: number) => { if (i < 0 || i >= n) return; kaydet((e) => ({ ...e, i })); setListe(false); bas.current?.scrollIntoView({ block: 'start' }) }
  const Izgara = (
    <div className="grid grid-cols-6 gap-1.5 lg:grid-cols-5">
      {S.sorular.map((x, i) => <button key={i} onClick={() => git(i)} aria-label={`${i + 1}. soru${cevapli(x, d.cevap[i]) ? ', cevaplandı' : ''}${d.bayrak.includes(i) ? ', işaretli' : ''}`} aria-current={i === d.i} className={`relative grid h-11 place-items-center rounded-md border text-[.95rem] font-medium tabular-nums lg:h-10 ${i === d.i ? 'border-[var(--ink)] ring-1 ring-[var(--ink)]' : 'border-[var(--line)]'} ${cevapli(x, d.cevap[i]) ? 'bg-[var(--accent-soft)]' : 'bg-[var(--surface)]'}`}>{i + 1}{d.bayrak.includes(i) && <Flag size={11} className="absolute top-1 right-1 fill-[var(--c3)] text-[var(--c3)]" />}</button>)}
    </div>
  )
  return (
    <div ref={bas} className="scroll-mt-20">
      <div className="sticky top-14 z-20 -mx-4 border-b border-[var(--line)] bg-[var(--bg)] px-4 py-2 sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1"><div className="truncate font-baslik font-semibold">{S.ad}</div><div className="text-sm text-[var(--ink-2)] tabular-nums">{yapilan} / {n} cevaplandı</div></div>
          <div role="timer" aria-label="Kalan süre" className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-baslik text-xl font-semibold tabular-nums ${az ? 'bg-[var(--kotu-soft)] text-[var(--kotu)]' : 'bg-[var(--surface-2)]'}`}><Clock size={18} />{sureYaz(kalan)}</div>
          <button className="dugme dugme-ana px-3 sm:px-4" onClick={() => setOnay(true)}>Bitir</button>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--surface-2)]"><div className={`h-full transition-[width] duration-500 ${az ? 'bg-[var(--kotu)]' : 'bg-[var(--accent)]'}`} style={{ width: `${Math.max(0, (kalan / (S.sure * 60)) * 100)}%` }} /></div>
      </div>
      <span className="sr-only" aria-live="assertive">{az ? 'Süre azalıyor' : ''}</span>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_250px]">
        <div>
          <div className="panel p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between text-sm text-[var(--ink-2)]"><span>{TUR_ADI[q.t]}{q.t === 'uzun' && ', 5 puan'}</span>
              <button className="dugme dugme-sade -my-2 -mr-2 px-3 text-sm" aria-pressed={d.bayrak.includes(d.i)} onClick={() => kaydet((e) => ({ ...e, bayrak: e.bayrak.includes(e.i) ? e.bayrak.filter((x) => x !== e.i) : [...e.bayrak, e.i] }))}><Flag size={15} className={d.bayrak.includes(d.i) ? 'fill-[var(--c3)] text-[var(--c3)]' : ''} />{d.bayrak.includes(d.i) ? 'İşareti kaldır' : 'Sonra bak'}</button></div>
            <SoruGovde key={d.i} q={q} no={d.i + 1} c={d.cevap[d.i]} goster={false} setC={(c) => kaydet((e) => ({ ...e, cevap: { ...e.cevap, [e.i]: c } }))} />
          </div>
          <div className="mt-4 flex justify-between gap-2">
            <button className="dugme px-3 whitespace-nowrap sm:px-4" disabled={d.i === 0} onClick={() => git(d.i - 1)}><ChevronLeft size={18} />Önceki</button>
            <button className="dugme px-3 whitespace-nowrap tabular-nums sm:px-4 lg:hidden" onClick={() => setListe(true)}>{d.i + 1} / {n}</button>
            {d.i === n - 1 ? <button className="dugme dugme-ana px-3 whitespace-nowrap sm:px-4" onClick={() => setOnay(true)}>Sınavı bitir</button> : <button className="dugme dugme-ana px-3 whitespace-nowrap sm:px-4" onClick={() => git(d.i + 1)}>Sonraki<ChevronRight size={18} /></button>}
          </div>
        </div>
        <aside className="hidden lg:block"><div className="panel sticky top-36 p-4"><h2 className="mb-3 text-base">Sorular</h2>{Izgara}</div></aside>
      </div>
      <Pencere acik={liste} kapat={() => setListe(false)} baslik="Sorular" tur="alt">{Izgara}</Pencere>
      <Pencere acik={onay} kapat={() => setOnay(false)} baslik="Sınavı bitir">
        <p className="leading-relaxed">{n - yapilan ? `${n - yapilan} soru boş. Bitirirsen cevaplarını değiştiremezsin.` : 'Bütün soruları cevapladın. Bitirince sonuçların açılacak.'}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2"><button className="dugme" onClick={() => setOnay(false)}>Sınava dön</button><button className="dugme dugme-ana" data-ilk onClick={() => bitir()}>Sınavı bitir</button></div>
      </Pencere>
    </div>
  )
}

function Sonuc({ S, ders, cevap, gecen, sureDoldu, tekrar }: { S: Sinav; ders: DersKodu; cevap: Record<number, Cevap>; gecen: number; sureDoldu: boolean; tekrar: () => void }) {
  const [olcut, setOlcut] = useState<Record<string, boolean>>({}); const [suz, setSuz] = useState<'hepsi' | 'yanlis'>('hepsi')
  const top = S.sorular.reduce((a, q) => a + puan(q), 0)
  const al = (q: Soru, i: number) => (q.t === 'uzun' ? (5 * q.olcut.filter((_, k) => olcut[`${i}-${k}`]).length) / q.olcut.length : dogruMu(q, cevap[i]) ? 1 : 0)
  const p = Math.round((S.sorular.reduce((a, q, i) => a + al(q, i), 0) / top) * 100)
  useEffect(() => { const e = oku<number | null>(`puan-${ders}-${S.no}`, null); if (e == null || p > e) yaz(`puan-${ders}-${S.no}`, p) }, [p, ders, S.no])
  const O = S.sorular.map((q, i) => ({ q, i })).filter((x) => x.q.t !== 'uzun'); const d = O.filter((x) => al(x.q, x.i)).length; const bos = O.filter((x) => !cevapli(x.q, cevap[x.i])).length
  const turler = useMemo(() => (['test', 'dy', 'bosluk'] as const).map((t) => { const L = O.filter((x) => x.q.t === t); return { t, n: L.length, d: L.filter((x) => al(x.q, x.i)).length } }).filter((x) => x.n), [S])
  const yazili = S.sorular.some((q) => q.t === 'uzun')
  return (
    <div className="mt-3">
      <div className="panel p-6 sm:p-8">
        <h1 className="text-2xl">{sureDoldu ? 'Süre doldu, sınav bitti' : 'Sınav bitti'}</h1>
        <p className="text-[var(--ink-2)]">{S.ad}, {DERSLER[ders].ad}</p>
        <div className="mt-5 flex flex-wrap items-end gap-x-10 gap-y-5">
          <div><div className="font-baslik text-6xl leading-none font-semibold text-[var(--accent)] tabular-nums">{p}<span className="text-2xl text-[var(--ink-2)]">/100</span></div></div>
          <dl className="flex flex-wrap gap-x-7 gap-y-2">{[['Doğru', d], ['Yanlış', O.length - d - bos], ['Boş', bos], ['Süre', sureYaz(gecen)]].map(([a, b]) => <div key={a}><dt className="text-sm text-[var(--ink-2)]">{a}</dt><dd className="text-xl font-semibold tabular-nums">{b}</dd></div>)}</dl>
        </div>
        <div className="mt-6 grid max-w-xl gap-2.5">{turler.map((x) => <div key={x.t} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-3 text-[.95rem]"><span>{TUR_ADI[x.t]}</span><span className="h-2 overflow-hidden rounded-full bg-[var(--surface-2)]"><span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${(x.d / x.n) * 100}%` }} /></span><span className="text-right tabular-nums">{x.d} / {x.n}</span></div>)}</div>
        {yazili && <p className="mt-5 max-w-[65ch] text-[.97rem] leading-relaxed">Yazılı soruların puanı sende: aşağıda örnek cevapla karşılaştırıp karşıladığın ölçütleri işaretle, puanın güncellensin.</p>}
        <div className="mt-6 flex flex-wrap gap-2"><button className="dugme dugme-ana" onClick={tekrar}>Sınavı yeniden çöz</button><Link className="dugme" to={`/ders/${ders}`}>Derse dön</Link></div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl">Cevapların</h2>
        <div className="flex gap-1 rounded-lg bg-[var(--surface-2)] p-1">{(['hepsi', 'yanlis'] as const).map((x) => <button key={x} aria-pressed={suz === x} onClick={() => setSuz(x)} className={`min-h-10 rounded-md px-3 text-[.95rem] font-medium ${suz === x ? 'bg-[var(--surface)] shadow-sm' : 'text-[var(--ink-2)]'}`}>{x === 'hepsi' ? 'Tümü' : 'Yanlış ve boş'}</button>)}</div></div>
      <ol className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3">
        {S.sorular.map((q, i) => { const ok = al(q, i) > 0; if (suz === 'yanlis' && q.t !== 'uzun' && ok) return null; return (
          <li key={i} className={`panel border-l-4 p-4 sm:p-5 ${q.t === 'uzun' ? 'border-l-[var(--accent)]' : ok ? 'border-l-[var(--iyi)]' : 'border-l-[var(--kotu)]'}`}>
            {q.t !== 'uzun' && !cevapli(q, cevap[i]) && <div className="mb-1 text-sm font-medium text-[var(--kotu)]">Boş bıraktın</div>}
            {q.t === 'uzun' ? <>{q.g && <SoruGorseli g={q.g} n={q.n} />}<p className="text-[1.05rem] leading-relaxed"><span className="mr-2 font-semibold text-[var(--accent)]">{i + 1}.</span>{q.s}</p><div className="mt-3 rounded-lg border border-[var(--line)] px-4 py-3 whitespace-pre-line"><div className="mb-1 font-semibold">Senin cevabın</div>{(cevap[i] as string) || <span className="text-[var(--ink-2)]">Boş bıraktın.</span>}</div></> : <SoruGovde q={q} c={cevap[i]} setC={() => {}} goster no={i + 1} />}
            <CevapKutusu q={q} />
            {q.t === 'uzun' && <fieldset className="mt-3"><legend className="mb-1 font-semibold">Kendini puanla ({al(q, i).toLocaleString('tr', { maximumFractionDigits: 1 })} / 5)</legend>{q.olcut.map((o, k) => <label key={k} className="flex min-h-10 cursor-pointer items-center gap-3 leading-snug"><input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={!!olcut[`${i}-${k}`]} onChange={(e) => setOlcut((x) => ({ ...x, [`${i}-${k}`]: e.target.checked }))} />{o}</label>)}</fieldset>}
          </li>) })}
      </ol>
    </div>
  )
}
