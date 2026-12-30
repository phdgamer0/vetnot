import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, Target, X } from 'lucide-react'
import { ALT_ORTA, ALT_YARIM, KOKLER } from './beyinCizimi'

type Tip = 'duyusal' | 'motor' | 'karisik' | 'motorpara'
type Sinir = { no: string; ad: string; kisa: string; tr: string; tip: Tip; cikis: string; delik: string; gorev: string; para?: string; lezyon?: string }

const TIP: Record<Tip, { ad: string; renk: string }> = {
  duyusal: { ad: 'Yalnız duyusal', renk: 'c5' },
  motor: { ad: 'Yalnız motor', renk: 'c4' },
  karisik: { ad: 'Karışık', renk: 'c1' },
  motorpara: { ad: 'Motor ve parasempatik', renk: 'c3' },
}
const ORBITA = 'At ve karnivorda fissura orbitalis, ruminantta foramen orbitorotundum'
const JUGULAR = 'Atta foramen lacerum aborale, karnivor ve ruminantta foramen jugulare'
const S: Sinir[] = [
  { no: 'I', ad: 'N. olfactorius', kisa: 'olfactorius', tr: 'Koklama siniri', tip: 'duyusal', cikis: 'Bulbus olfactorius', delik: 'Lamina cribrosa', gorev: 'Koku duyusunu taşır. Thalamus’a uğramayan tek cranial sinirdir.' },
  { no: 'II', ad: 'N. opticus', kisa: 'opticus', tr: 'Görme siniri', tip: 'duyusal', cikis: 'Diencephalon', delik: 'Foramen opticum (canalis opticus)', gorev: 'Görme duyusunu taşır, ışık refleksinin gelen koludur.' },
  { no: 'III', ad: 'N. oculomotorius', kisa: 'oculo\u00admotorius', tr: 'Göz hareket siniri', tip: 'motorpara', cikis: 'Mesencephalon, crus cerebri’nin ventral yüzü', delik: ORBITA, gorev: 'M. rectus dorsalis, ventralis ve medialis, m. obliquus ventralis, m. levator palpebrae superioris.', para: 'Ganglion ciliare üzerinden m. sphincter pupillae ve m. ciliaris', lezyon: 'Göz dışa ve aşağı kayar.' },
  { no: 'IV', ad: 'N. trochlearis', kisa: 'trochlearis', tr: 'Trochlea siniri', tip: 'motor', cikis: 'Mesencephalon, tectum’un arka yüzü (dorsalden çıkan tek sinir)', delik: ORBITA, gorev: 'Yalnız m. obliquus dorsalis. Lifleri çaprazlar, karşı gözün kasına gider.', lezyon: 'Göz kendi ekseninde döner.' },
  { no: 'V', ad: 'N. trigeminus', kisa: 'trigeminus', tr: 'Üçüz sinir', tip: 'karisik', cikis: 'Pons’un yan tarafı', delik: 'N. ophthalmicus: at ve karnivorda fissura orbitalis. N. maxillaris: at ve karnivorda foramen rotundum. İkisi de ruminantta foramen orbitorotundum. N. mandibularis: atta foramen lacerum’un incisura ovalis’i, diğerlerinde foramen ovale', gorev: 'Yüz, ağız ve çenenin duyusu; çiğneme kasları (n. mandibularis).', lezyon: 'Trigeminal nevraljide yüzde şiddetli ağrı olur. Korneal refleks n. ophthalmicus’u sınar.' },
  { no: 'VI', ad: 'N. abducens', kisa: 'abducens', tr: 'Göz dış hareket siniri', tip: 'motor', cikis: 'Medulla oblongata, pyramis’in laterali', delik: ORBITA, gorev: 'M. rectus lateralis ve m. retractor bulbi’nin lateral kısmı.', lezyon: 'Göz içe kayar.' },
  { no: 'VII', ad: 'N. facialis', kisa: 'facialis', tr: 'Yüz siniri', tip: 'karisik', cikis: 'Medulla oblongata, corpus trapezoideum’un laterali', delik: 'Meatus acusticus internus’tan girer, foramen stylomastoideum’dan çıkar', gorev: 'Mimik kasları, m. stylohyoideus, m. digastricus’un caudal parçası; dilin ön 2/3’ünün tadı.', para: 'Ganglion pterygopalatinum üzerinden gl. lacrimalis; ganglion submandibulare üzerinden çene altı ve dil altı bezleri', lezyon: 'Mimik kaybı, dudak sarkması, göz kapağının kapanamaması (lagophthalmos); dilin önünde tat kaybı; hiperakuzi; timsah gözyaşı.' },
  { no: 'VIII', ad: 'N. vestibulocochlearis', kisa: 'vestibulo\u00adcochlearis', tr: 'Denge ve işitme siniri', tip: 'duyusal', cikis: 'Medulla oblongata, corpus trapezoideum’un laterali', delik: 'Meatus acusticus internus’a girer, kafatasını terk etmez', gorev: 'N. vestibularis denge, n. cochlearis işitme.', lezyon: 'Vertigo, nistagmus, dengesizlik; işitme kaybı, tinnitus.' },
  { no: 'IX', ad: 'N. glossopharyngeus', kisa: 'glosso\u00adpharyngeus', tr: 'Dil-yutak siniri', tip: 'karisik', cikis: 'Medulla oblongata’nın ventrolaterali', delik: JUGULAR, gorev: 'M. stylopharyngeus; dilin arka 1/3’ünün tadı, yutak ve orta kulak mukozası, sinus caroticus ile glomus caroticum.', para: 'Ganglion oticum üzerinden gl. parotis', lezyon: 'Yutkunma güçlüğü, dilin arkasında tat kaybı, tükürükte azalma.' },
  { no: 'X', ad: 'N. vagus', kisa: 'vagus', tr: 'Akciğer-mide siniri', tip: 'karisik', cikis: 'Medulla oblongata’nın ventrolaterali', delik: JUGULAR, gorev: 'Larynx, pharynx ve damak kasları; larynx, trachea ve esophagus mukozasının duyusu; dil kökünün tadı.', para: 'İntramural ganglionlar üzerinden kalp, akciğer, mide, bağırsaklar, karaciğer, böbrekler', lezyon: 'N. laryngeus recurrens hasarında atta roaring; sindirim, solunum ve kalp ritmi bozuklukları.' },
  { no: 'XI', ad: 'N. accessorius', kisa: 'accessorius', tr: 'Omurga siniri', tip: 'motor', cikis: 'Medulla oblongata ve medulla spinalis’in boyun bölümü', delik: JUGULAR, gorev: 'M. trapezius, m. sternocephalicus, m. cleidocephalicus.', lezyon: 'M. trapezius’ta güçsüzlük ya da atrofi, baş ve boyun hareketinde kısıtlılık.' },
  { no: 'XII', ad: 'N. hypoglossus', kisa: 'hypo\u00adglossus', tr: 'Dilaltı siniri', tip: 'motor', cikis: 'Medulla oblongata’nın ventrolaterali', delik: 'Foramen hypoglossi (canalis nervi hypoglossi)', gorev: 'Tüm dil kasları: m. genioglossus, m. hyoglossus, m. styloglossus.', lezyon: 'Dil hareketi azalır ya da kaybolur, beslenme ve yutma güçleşir.' },
]
/* [ipucu, sinirin sırası, açıklama] */
const IPUCU: [string, number, string][] = [
  ['Thalamus’a uğramayan tek cranial sinirdir.', 0, 'Koku bilgisi thalamus’tan geçmez.'],
  ['Lifleri kemikteki delikli bir plakadan, lamina cribrosa’dan geçer.', 0, 'Os ethmoidale’nin plakasıdır.'],
  ['Lifleri chiasma opticum’da kısmen çapraz yapar.', 1, 'Sonra tractus opticus adıyla ilerler.'],
  ['Işık refleksinde uyarıyı retina’dan beyne getirir.', 1, 'Giden kol n. oculomotorius’tur.'],
  ['Pupillayı daraltan parasempatik lifleri taşır.', 2, 'Ganglion ciliare’de sinaps yapıp m. sphincter pupillae’ye gider.'],
  ['Felcinde göz dışa ve aşağı kayar.', 2, 'M. rectus lateralis sağlam kaldığı için göz dışa çekilir.'],
  ['Beynin dorsal yüzünden çıkan tek sinirdir, en incesidir.', 3, 'Tectum mesencephali’nin arka yüzünden çıkar.'],
  ['Kasının kirişi kıkırdak bir makaradan döner.', 3, 'M. obliquus dorsalis, trochlea üzerinden döner.'],
  ['Çiğneme kaslarını çalıştırır.', 4, 'Motor lifler n. mandibularis içindedir.'],
  ['Pons’un yan tarafından iki kökle çıkar.', 4, 'Radix sensoria ve radix motoria.'],
  ['Felcinde göz burun tarafına, içe kayar.', 5, 'M. rectus lateralis çalışmaz.'],
  ['Foramen stylomastoideum’dan çıkar.', 6, 'Önce canalis facialis içinde ilerler.'],
  ['Dilin ön 2/3’ünün tat duyusunu alır.', 6, 'Chorda tympani dalıyla.'],
  ['Felcinde dudak sarkar, göz kapağı kapanmaz.', 6, 'Mimik kasları bu sinire aittir.'],
  ['Kafatasını terk etmeyen tek cranial sinirdir.', 7, 'Meatus acusticus internus’a girer, iç kulakta biter.'],
  ['Lezyonunda baş dönmesi ve nistagmus görülür.', 7, 'N. vestibularis etkilenmiştir.'],
  ['Kulak altı tükürük bezini ganglion oticum üzerinden uyarır.', 8, 'Yol n. tympanicus, n. petrosus minor, ganglion oticum diye ilerler.'],
  ['Sinus caroticus’tan kan basıncı bilgisini taşır.', 8, 'Ramus sinus carotici.'],
  ['En uzun cranial sinirdir, karın boşluğuna kadar iner.', 9, 'Truncus vagalis dorsalis ve ventralis karın organlarına dağılır.'],
  ['Atta hasar görünce roaring yapan dal bu sinirden ayrılır.', 9, 'N. laryngeus recurrens.'],
  ['M. trapezius’u çalıştırır.', 10, 'N. accessorius spinalis bölümüyle.'],
  ['Kökleri 6.-7. boyun segmentine kadar iner.', 10, 'Radices spinales.'],
  ['Lezyonunda dil hareket edemez, beslenme güçleşir.', 11, 'Bütün dil kaslarının motor siniridir.'],
]
const SUZGEC: { ad: string; f: (s: Sinir) => boolean }[] = [
  { ad: 'Hepsi', f: () => true },
  { ad: 'Yalnız duyusal', f: (s) => s.tip === 'duyusal' },
  { ad: 'Yalnız motor', f: (s) => s.tip === 'motor' },
  { ad: 'Karışık', f: (s) => s.tip === 'karisik' },
  { ad: 'Parasempatik lif taşıyan', f: (s) => !!s.para },
]
const SORU = 10
const karistir = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

function Harita({ vurgu, uygun, sec }: { vurgu: number | null; uygun: boolean[]; sec?: (i: number) => void }) {
  const kok = KOKLER.map(([d, w], i) => {
    const v = vurgu === i
    return (
      <g key={i} onClick={sec && (() => sec(i))} style={{ cursor: sec ? 'pointer' : undefined }} opacity={v ? 1 : vurgu == null && uygun[i] ? 0.9 : uygun[i] ? 0.5 : 0.18}>
        <path d={d} fill="none" stroke="transparent" strokeWidth="30" strokeLinecap="round" />
        {v && <path d={d} fill="none" stroke="var(--accent-soft)" strokeWidth={w + 16} strokeLinecap="round" />}
        <path d={d} fill="none" stroke={v ? 'var(--accent)' : 'var(--c4)'} strokeWidth={v ? w + 4 : w} strokeLinecap="round" />
      </g>
    )
  })
  const Yari = ({ ayna }: { ayna?: boolean }) => <g transform={ayna ? 'matrix(-1 0 0 1 520 0)' : undefined}>{kok}</g>
  return (
    <svg viewBox="50 0 420 780" className="mx-auto block max-h-80 w-full @2xl:max-h-[26rem]" aria-hidden="true">
      <g opacity=".75">
        <g dangerouslySetInnerHTML={{ __html: ALT_YARIM }} /><g transform="matrix(-1 0 0 1 520 0)" dangerouslySetInnerHTML={{ __html: ALT_YARIM }} /><g dangerouslySetInnerHTML={{ __html: ALT_ORTA }} />
      </g>
      <Yari /><Yari ayna />
    </svg>
  )
}

export default function CranialSinirler() {
  const [i, setI] = useState(0); const [f, setF] = useState(0)
  const [q, setQ] = useState<{ L: number[]; k: number; cevap: number | null; d: number } | null>(null)
  const uygun = useMemo(() => S.map((s) => q != null || SUZGEC[f].f(s)), [f, q])
  const acik = S.map((_, k) => k).filter((k) => uygun[k]); const s = S[i]
  const git = (y: number) => setI(acik[(acik.indexOf(i) + y + acik.length) % acik.length])
  const suz = (k: number) => { setF(k); if (!SUZGEC[k].f(S[i])) setI(S.findIndex(SUZGEC[k].f)) }
  const basla = () => setQ({ L: karistir(IPUCU.map((_, k) => k)).slice(0, SORU), k: 0, cevap: null, d: 0 })
  const bitti = !!q && q.k >= q.L.length; const soru = q && !bitti ? IPUCU[q.L[q.k]] : null
  const sec = (k: number) => {
    if (!q) return setI(k)
    if (soru && q.cevap == null) setQ({ ...q, cevap: k, d: q.d + (k === soru[1] ? 1 : 0) })
  }
  const kutu = (k: number) => {
    if (q) {
      if (soru && q.cevap != null && k === soru[1]) return { background: 'var(--iyi-soft)', borderColor: 'var(--iyi)' }
      if (soru && q.cevap === k) return { background: 'var(--kotu-soft)', borderColor: 'var(--kotu)' }
      return { background: 'var(--bg)', borderColor: 'var(--line)' }
    }
    const r = TIP[S[k].tip].renk
    return { background: k === i ? `var(--${r}-soft)` : 'var(--bg)', borderColor: k === i ? `var(--${r})` : 'var(--line)', opacity: uygun[k] ? 1 : 0.4 }
  }
  const satir: [string, string | undefined][] = [['Beyinden çıkışı', s.cikis], ['Geçtiği delik', s.delik], ['Görevi', s.gorev], ['Parasempatik', s.para], ['Lezyonunda', s.lezyon]]
  return (
    <div className="text-[var(--ink)]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="text-lg font-semibold">On iki cranial sinir</h4>
        <button type="button" className="dugme dugme-sade -mt-1 px-3 text-sm" onClick={() => (q ? setQ(null) : basla())}>{q ? <><X size={16} />Gezgine dön</> : <><Target size={16} />Hangi sinir?</>}</button>
      </div>
      {!q && (
        <div className="kaydir-gizli -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Tipe göre süz">
          {SUZGEC.map((x, k) => <button key={x.ad} type="button" aria-pressed={k === f} onClick={() => suz(k)} className={`min-h-10 shrink-0 rounded-full border px-3.5 text-[.95rem] font-medium ${k === f ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}>{x.ad}</button>)}
        </div>
      )}
      {q && (
        <div className="min-h-32 rounded-xl bg-[var(--surface-2)] p-4" aria-live="polite">
          {soru ? (
            <>
              <p className="text-sm text-[var(--ink-2)]">{q.k + 1} / {q.L.length}. Aşağıdan siniri seç.</p>
              <p className="mt-1 text-[1.05rem] leading-snug font-semibold">{soru[0]}</p>
              {q.cevap != null && (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <p className="flex-1 leading-snug"><strong className={q.cevap === soru[1] ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}>{q.cevap === soru[1] ? 'Doğru: ' : 'Doğrusu: '}{S[soru[1]].ad} ({S[soru[1]].no}).</strong> {soru[2]}</p>
                  <button type="button" className="dugme dugme-ana" onClick={() => setQ({ ...q, k: q.k + 1, cevap: null })}>{q.k + 1 === q.L.length ? 'Sonucu gör' : 'Sonraki'}</button>
                </div>
              )}
            </>
          ) : (
            <><p className="text-[1.05rem]">{q.L.length} ipucundan <strong>{q.d}</strong> tanesinde doğru siniri buldun.</p><button type="button" className="dugme mt-3" onClick={basla}><RotateCcw size={16} />Yeni ipuçlarıyla dene</button></>
          )}
        </div>
      )}
      <div className="mt-3 grid gap-4 @2xl:grid-cols-[minmax(0,15rem)_1fr]">
        <div className={q ? 'max-sm:hidden' : ''}><Harita vurgu={q ? (soru && q.cevap != null ? soru[1] : null) : i} uygun={uygun} sec={q ? undefined : sec} /></div>
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-1.5 @md:grid-cols-3" role="group" aria-label="Cranial sinirler">
            {S.map((x, k) => (
              <button key={x.no} type="button" onClick={() => sec(k)} aria-pressed={q ? q.cevap === k : k === i} disabled={!!q && (bitti || q.cevap != null)} className="flex min-h-11 items-center gap-1.5 overflow-hidden rounded-lg border py-1.5 pr-1.5 text-left leading-tight transition-colors disabled:cursor-default" style={kutu(k)}>
                <span className="-my-1.5 w-1.5 shrink-0 self-stretch" style={{ background: q ? 'transparent' : `var(--${TIP[x.tip].renk})` }} aria-hidden="true" />
                <span className="w-7 shrink-0 text-center font-bold">{x.no}</span><span className="min-w-0 text-[.88rem]" style={{ overflowWrap: 'anywhere', hyphens: 'manual' }}>{x.kisa}</span>
              </button>
            ))}
          </div>
          {!q && (
            <div className="mt-3 rounded-xl bg-[var(--surface-2)] p-4" aria-live="polite">
              <div className="flex items-start justify-between gap-2">
                <div><p className="text-[1.1rem] leading-tight font-semibold">{s.no}. {s.ad}</p><p className="mt-0.5 text-[var(--ink-2)]">{s.tr}</p></div>
                <div className="flex gap-1.5">
                  <button type="button" className="dugme w-11 px-0" onClick={() => git(-1)} aria-label="Önceki sinir"><ChevronLeft size={18} /></button>
                  <button type="button" className="dugme w-11 px-0" onClick={() => git(1)} aria-label="Sonraki sinir"><ChevronRight size={18} /></button>
                </div>
              </div>
              <span className="mt-2 inline-block rounded-md px-2 py-0.5 text-sm font-medium" style={{ background: `var(--${TIP[s.tip].renk}-soft)` }}>{TIP[s.tip].ad}{s.para && s.tip === 'karisik' ? ', parasempatik' : ''}</span>
              <dl className="mt-3 grid gap-2">
                {satir.map(([a, b]) => b && <div key={a} className="grid gap-x-3 @md:grid-cols-[7.5rem_1fr]"><dt className="text-[.93rem] font-medium text-[var(--accent)]">{a}</dt><dd className="leading-snug">{b}</dd></div>)}
              </dl>
            </div>
          )}
        </div>
      </div>
      {!q && <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--ink-2)]">{Object.values(TIP).map((t) => <li key={t.ad} className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm" style={{ background: `var(--${t.renk})` }} />{t.ad}</li>)}</ul>}
    </div>
  )
}
