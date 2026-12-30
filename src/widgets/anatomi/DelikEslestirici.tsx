import { useMemo, useState } from 'react'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'

type Tur = 'Equidae' | 'Ruminant' | 'Karnivor' | 'Domuz'
type Delik = {
  ad: string
  kemik: string
  /** Soruda "hangi kemikte" sorulmasın: kemik slaytta açık değil ya da iki kemiğin arasında. */
  belirsiz?: boolean
  bolge?: string
  gecen?: string
  /** Boşsa slayt tür ayırmaz. */
  tur?: Tur[]
  not?: string
  /** Aynı kümedeki cevaplar birbirine benzer, tek soruda yan yana gelmez. */
  kume?: string
  /** Geçen yapı "damar ve sinir" gibi geneldir, sorulmaz. */
  genel?: boolean
}

const D: Delik[] = [
  { ad: 'Foramen magnum', kemik: 'Os occipitale', gecen: 'Beyin sapı', not: 'Kafatasının dışında medulla spinalis ile birleşir.' },
  { ad: 'Canalis nervi hypoglossi', kemik: 'Os occipitale', bolge: 'Pars lateralis', gecen: 'N. hypoglossus', not: 'Ağzına foramen hypoglossi denir. Sinir dili hareket ettirir.' },
  { ad: 'Foramen lacerum', kemik: 'Os occipitale', belirsiz: true, bolge: 'Os occipitale ile os basisphenoidale arasında', gecen: 'A. carotis interna, sinir ve venler', tur: ['Equidae', 'Domuz'], not: 'Atta n. mandibularis de buradaki incisura ovalis’ten çıkar.', kume: 'mand' },
  { ad: 'Foramen ovale', kemik: 'Os basisphenoidale', bolge: 'Ala temporalis', gecen: 'N. mandibularis', tur: ['Ruminant', 'Karnivor'], kume: 'mand' },
  { ad: 'Canalis pterygoideus', kemik: 'Os basisphenoidale', bolge: 'Corpus', gecen: 'N. canalis pterygoidei (Vidi siniri)', not: 'Parasempatik ve sempatik lif taşır.' },
  { ad: 'Foramen alare aborale', kemik: 'Os basisphenoidale', bolge: 'Ala temporalis', tur: ['Equidae', 'Karnivor'], not: 'Öteki adı foramen alare caudale.' },
  { ad: 'Foramen opticum', kemik: 'Os presphenoidale', bolge: 'Canalis opticus’un ağzı', gecen: 'N. opticus' },
  { ad: 'Fissura orbitalis', kemik: 'Os presphenoidale', bolge: 'Ala orbitalis', gecen: 'N. oculomotorius, n. trochlearis, n. abducens, n. ophthalmicus', tur: ['Equidae', 'Karnivor'], not: 'İlk üçü göz kaslarının siniridir. Ruminantta fissura orbitalis yoktur.', kume: 'orbita' },
  { ad: 'Foramen rotundum', kemik: 'Os presphenoidale', bolge: 'Ala orbitalis', gecen: 'N. maxillaris', tur: ['Equidae', 'Karnivor'], not: 'Ruminantta ayrı bir delik olarak yoktur.', kume: 'orbita' },
  { ad: 'Foramen orbitorotundum', kemik: 'Os presphenoidale', bolge: 'Ala orbitalis', gecen: 'N. oculomotorius, n. trochlearis, n. abducens, n. ophthalmicus, n. maxillaris', tur: ['Ruminant'], not: 'Fissura orbitalis ile foramen rotundum’un işini tek başına görür.', kume: 'orbita' },
  { ad: 'Foramen ethmoidale', kemik: 'Os presphenoidale', bolge: 'Ala orbitalis', not: 'Karnivorda birden çoktur, foramina ethmoidalia adını alır.' },
  { ad: 'Foramen alare orale', kemik: 'Os presphenoidale', bolge: 'Ala orbitalis', tur: ['Equidae', 'Karnivor'], not: 'Öteki adı foramen alare rostrale.' },
  { ad: 'Foramen alare parvum', kemik: 'Os presphenoidale', belirsiz: true, bolge: 'Bu kemiğin listesinde sayılır', tur: ['Equidae'] },
  { ad: 'Foramen caroticum', kemik: 'Os presphenoidale', belirsiz: true, bolge: 'Bu kemiğin listesinde sayılır', tur: ['Karnivor'] },
  { ad: 'Porus ve meatus acusticus internus', kemik: 'Os temporale', bolge: 'Pars petrosa, iç yüz', gecen: 'N. facialis ve n. vestibulocochlearis', not: 'İç kulağa giden yol. 7. ve 8. kranial sinir.', kume: 'VII' },
  { ad: 'Foramen stylomastoideum', kemik: 'Os temporale', bolge: 'Pars petrosa, alt yüz', gecen: 'N. facialis', not: 'Processus mastoideus ile processus styloideus arasındadır. Sinir yüz kaslarına gider.', kume: 'VII' },
  { ad: 'Fissura petrotympanica', kemik: 'Os temporale', bolge: 'Petroz ile timpanik parça arasında', gecen: 'Chorda tympani', not: 'Glaser yarığı da denir. Chorda tympani, n. facialis’in dalıdır.' },
  { ad: 'Meatus acusticus externus', kemik: 'Os temporale', bolge: 'Pars tympanica', gecen: 'Ses dalgaları', not: 'Dış ağzı porus acusticus externus’tur. Kulak zarında biter.' },
  { ad: 'Foramen retroarticulare', kemik: 'Os temporale', bolge: 'Pars squamosa', gecen: 'Damar ve sinirler', genel: true, not: 'Processus retroarticularis’in hemen arkasındadır.' },
  { ad: 'Foramen supraorbitale', kemik: 'Os frontale', gecen: 'N. supraorbitalis ve damarları', not: 'Göz çukurunun üst kısmındadır.' },
  { ad: 'Lamina cribrosa’nın delikleri', kemik: 'Os ethmoidale', gecen: 'N. olfactorius', not: 'Koku siniri beyin boşluğuna buradan girer.' },
  { ad: 'Foramen lacrimale', kemik: 'Os lacrimale', bolge: 'Facies orbitalis', gecen: 'Gözyaşı kanalı', not: 'Domuzda küçük ve birden çoktur: foramina lacrimalia.' },
  { ad: 'Foramen infraorbitale', kemik: 'Maxilla', bolge: 'Facies facialis', gecen: 'N. infraorbitalis ve damarlar', not: 'Üst dudak ve burun bölgesinin duyusu.' },
  { ad: 'Foramen maxillare', kemik: 'Maxilla', bolge: 'Facies pterygopalatina', gecen: 'Sinirler ve damarlar', genel: true },
  { ad: 'Foramen sphenopalatinum', kemik: 'Maxilla', bolge: 'Facies pterygopalatina', gecen: 'Sinir ve damarlar', genel: true, not: 'Burun boşluğuna açılır.' },
  { ad: 'Foramen palatinum aborale', kemik: 'Maxilla', bolge: 'Facies pterygopalatina', gecen: 'Damak sinirleri', not: 'Öteki adı foramen palatinum caudale. Damağa açılır.' },
  { ad: 'Foramen incisivum', kemik: 'Os incisivum', gecen: 'Kan damarları ve sinirler', genel: true, not: 'Canalis incisivus buradan başlar. Burun ile ağız boşluğunu birbirine bağlar.' },
  { ad: 'Foramen palatinum majus', kemik: 'Os palatinum', bolge: 'Lamina horizontalis', tur: ['Equidae', 'Ruminant', 'Karnivor'] },
  { ad: 'Foramen mandibulae', kemik: 'Mandibula', bolge: 'Ramus, iç yüz', gecen: 'Alt dişlere giden sinir ve damarlar', kume: 'alv', not: 'Canalis mandibulae’nin girişidir.' },
  { ad: 'Canalis mandibulae', kemik: 'Mandibula', bolge: 'Kemiğin içinde', gecen: 'N. alveolaris inferior', kume: 'alv', not: 'Foramen mandibulae’den foramen mentale’ye uzanır.' },
  { ad: 'Foramen mentale', kemik: 'Mandibula', bolge: 'Ön kısım', gecen: 'Sinirler ve damarlar', genel: true, not: 'Karnivorda birden çoktur: foramina mentalia.' },
  { ad: 'Incisura vasorum facialium', kemik: 'Mandibula', bolge: 'Alt kenar', gecen: 'Yüz damarları', not: 'Delik değil çentiktir.' },
]
const KEMIK = [...new Set(D.map((d) => d.kemik))]
const TURLER: Tur[] = ['Equidae', 'Ruminant', 'Karnivor', 'Domuz']
const turMetni = (t?: Tur[]) => !t ? 'Slayt tür ayırmaz' : t.length === 1 ? `Yalnız ${t[0] === 'Equidae' ? 'Equidae' : t[0].toLocaleLowerCase('tr')}` : t.map((x, i) => (i === 0 || x === 'Equidae' ? x : x.toLocaleLowerCase('tr'))).join(', ').replace(/, ([^,]+)$/, ' ve $1')

const karistir = <T,>(L: T[]) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
type Soru = { s: string; vurgu: string; o: string[]; c: string; d: Delik }

function soruYap(d: Delik): Soru {
  const tur: ('gecen' | 'ters' | 'kemik' | 'tur')[] = []
  if (d.gecen && !d.genel) tur.push('gecen', 'ters')
  if (!d.belirsiz) tur.push('kemik')
  if (d.tur && d.tur.length < 3) tur.push('tur', 'tur')
  const t = tur[Math.floor(Math.random() * tur.length)]
  const baska = karistir(D.filter((x) => x.gecen && !x.genel && x.ad !== d.ad && !(d.kume && x.kume === d.kume)))
  const tek = (L: string[], c: string) => karistir([c, ...[...new Set(L)].filter((x) => x !== c).slice(0, 3)])
  if (t === 'gecen') {
    const L: Delik[] = []; for (const x of baska) if (!L.some((y) => y.kume && y.kume === x.kume)) L.push(x)
    return { s: 'İçinden ne geçer?', vurgu: d.ad, o: tek(L.map((x) => x.gecen!), d.gecen!), c: d.gecen!, d }
  }
  if (t === 'ters') return { s: 'Hangi açıklıktan geçer?', vurgu: d.gecen!, o: tek(baska.map((x) => x.ad), d.ad), c: d.ad, d }
  if (t === 'kemik') return { s: 'Hangi kemiktedir?', vurgu: d.ad, o: tek(karistir(KEMIK), d.kemik), c: d.kemik, d }
  const c = turMetni(d.tur)
  return { s: 'Hangi türde bulunur?', vurgu: d.ad, o: tek(karistir(['Yalnız Equidae', 'Yalnız ruminant', 'Yalnız karnivor', 'Equidae ve karnivor', 'Ruminant ve karnivor', 'Equidae ve domuz']), c), c, d }
}
const turYap = () => karistir(D.filter((d) => (d.gecen && !d.genel) || d.tur)).slice(0, 10).map(soruYap)

export default function DelikEslestirici() {
  const [mod, setMod] = useState<'incele' | 'soru'>('incele')
  const [kemik, setKemik] = useState('')
  const [tur, setTur] = useState<Tur | ''>('')
  const [ad, setAd] = useState(D[0].ad)
  const [S, setS] = useState<Soru[]>(turYap)
  const [k, setK] = useState(0)
  const [cevap, setCevap] = useState<string | null>(null)
  const [puan, setPuan] = useState(0)

  const L = useMemo(() => D.filter((d) => (!kemik || d.kemik === kemik) && (!tur || !d.tur || d.tur.includes(tur))), [kemik, tur])
  const d = L.find((x) => x.ad === ad) ?? L[0]
  const q = S[k]
  const basla = () => { setS(turYap()); setK(0); setCevap(null); setPuan(0) }
  const sec = 'girdi w-full cursor-pointer'
  const sekme = (m: 'incele' | 'soru', y: string) => <button type="button" role="tab" aria-selected={mod === m} onClick={() => { setMod(m); if (m === 'soru') basla() }} className={`min-h-11 cursor-pointer rounded-full border px-4 text-[.95rem] font-medium ${mod === m ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}>{y}</button>
  const Bilgi = ({ x }: { x: Delik }) => (
    <>
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[1.05rem] leading-snug font-semibold">{x.ad}{x.gecen && <><ArrowRight size={17} className="shrink-0 text-[var(--accent)]" aria-label="içinden geçen" /><span className="text-[var(--accent)]">{x.gecen}</span></>}</p>
      <dl className="mt-2 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 text-[.97rem] leading-snug">
        <dt className="text-[var(--ink-2)]">Kemik</dt><dd>{x.belirsiz ? x.bolge === 'Bu kemiğin listesinde sayılır' ? `${x.kemik} listesinde sayılır` : x.bolge : <>{x.kemik}{x.bolge && `, ${x.bolge.charAt(0).toLocaleLowerCase('tr') + x.bolge.slice(1)}`}</>}</dd>
        <dt className="text-[var(--ink-2)]">Geçen</dt><dd>{x.gecen ?? 'Slaytta yazmıyor'}</dd>
        <dt className="text-[var(--ink-2)]">Tür</dt><dd>{turMetni(x.tur)}</dd>
      </dl>
      {x.not && <p className="mt-2 text-[.97rem] leading-snug">{x.not}</p>}
    </>
  )

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Delik eşleştirici</h4>
      <p className="text-[.95rem] text-[var(--ink-2)]">Kafatasındaki delik, kanal ve yarıklar: hangi kemikte, içinden ne geçer, hangi türde bulunur?</p>
      <div role="tablist" aria-label="Çalışma biçimi" className="mt-3 flex gap-2">{sekme('incele', 'İncele')}{sekme('soru', 'Soru çöz')}</div>

      {mod === 'incele' ? (
        <div className="mt-4">
          <div className="grid grid-cols-2 gap-2.5">
            <label className="text-[.93rem] text-[var(--ink-2)]">Kemik<select value={kemik} onChange={(e) => setKemik(e.target.value)} className={sec}><option value="">Hepsi</option>{KEMIK.map((x) => <option key={x}>{x}</option>)}</select></label>
            <label className="text-[.93rem] text-[var(--ink-2)]">Tür<select value={tur} onChange={(e) => setTur(e.target.value as Tur | '')} className={sec}><option value="">Hepsi</option>{TURLER.map((x) => <option key={x}>{x}</option>)}</select></label>
          </div>
          <div className="mt-3 grid gap-4 @2xl:grid-cols-[1fr_1.05fr]">
            <div className="order-2 @2xl:order-1">
              <p className="mb-1.5 text-[.93rem] text-[var(--ink-2)]">{L.length} açıklık</p>
              <div className="flex max-h-80 flex-wrap content-start gap-1.5 overflow-y-auto">{L.map((x) => <button key={x.ad} type="button" aria-pressed={d === x} onClick={() => setAd(x.ad)} className={`min-h-10 cursor-pointer rounded-lg border px-3 text-left text-[.93rem] ${d === x ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}>{x.ad}</button>)}</div>
            </div>
            <div className="order-1 h-fit min-h-44 rounded-xl bg-[var(--surface-2)] p-4 @2xl:order-2" aria-live="polite">{d ? <Bilgi x={d} /> : 'Bu seçimde delik yok.'}</div>
          </div>
        </div>
      ) : q ? (
        <div className="mt-4">
          <p className="leading-snug"><span className="text-[var(--ink-2)]">{k + 1} / {S.length}. </span><strong className="text-[1.08rem]">{q.vurgu}</strong><span className="block text-[var(--ink-2)]">{q.s}</span></p>
          <div className="mt-3 grid gap-2 @lg:grid-cols-2">
            {q.o.map((x) => { const b = cevap != null; const dg = x === q.c; return (
              <button key={x} type="button" disabled={b} onClick={() => { setCevap(x); if (dg) setPuan(puan + 1) }} className={`flex min-h-12 items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left leading-snug ${b && dg ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : b && cevap === x ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : 'border-[var(--line)] bg-[var(--bg)] enabled:cursor-pointer enabled:hover:border-[var(--ink-2)]'}`}><span>{x}</span>{b && dg && <Check size={18} className="shrink-0 text-[var(--iyi)]" aria-label="Doğru cevap" />}{b && !dg && cevap === x && <X size={18} className="shrink-0 text-[var(--kotu)]" aria-label="Senin cevabın, yanlış" />}</button>) })}
          </div>
          <div aria-live="polite">{cevap != null && <div className="mt-3 rounded-xl bg-[var(--surface-2)] p-4"><p className={`mb-2 font-medium ${cevap === q.c ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{cevap === q.c ? 'Doğru' : 'Bu kez olmadı'}</p><Bilgi x={q.d} /></div>}</div>
          {cevap != null && <button type="button" className="dugme dugme-ana mt-3" onClick={() => { setK(k + 1); setCevap(null) }}>{k + 1 === S.length ? 'Sonucu gör' : 'Sonraki'}</button>}
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-[var(--surface-2)] p-5 text-center" aria-live="polite">
          <p>{S.length} sorudan <strong>{puan}</strong> tanesini doğru bildin.</p>
          <button type="button" className="dugme mt-3" onClick={basla}><RotateCcw size={16} aria-hidden="true" />Yeni sorular</button>
        </div>
      )}
    </div>
  )
}
