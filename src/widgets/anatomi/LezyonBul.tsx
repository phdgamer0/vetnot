import { useMemo, useState } from 'react'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'

const AD = ['N. olfactorius', 'N. opticus', 'N. oculomotorius', 'N. trochlearis', 'N. trigeminus', 'N. abducens', 'N. facialis', 'N. vestibulocochlearis', 'N. glossopharyngeus', 'N. vagus', 'N. accessorius', 'N. hypoglossus']
const NO = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
type Vaka = { b: string[]; s: number; c: number[]; a: string; zor?: boolean }
/* b: bulgular, s: doğru sinir, c: çeldiriciler (0 tabanlı), zor: ışık refleksinin yolunu düşünmek gerekir */
const V: Vaka[] = [
  { b: ['Göz dışa ve aşağı kaymış.', 'Hayvan gözünü içe çeviremiyor.'], s: 2, c: [5, 3, 1, 4], a: 'İçe çeken m. rectus medialis çalışmıyor, dışa çeken m. rectus lateralis (VI) sağlam.' },
  { b: ['Göz burun tarafına kaymış.', 'Dışa çevrilemiyor.'], s: 5, c: [2, 3, 6, 4], a: 'M. rectus lateralis felç olunca m. rectus medialis gözü içe çeker.' },
  { b: ['Kedinin göz bebeğinin üst ucu dışa yatmış.', 'Göz kendi ekseninde dönmüş duruyor.'], s: 3, c: [2, 5, 7, 1], a: 'M. obliquus dorsalis çalışmıyor. Bu kasın tek siniri n. trochlearis’tir.' },
  { b: ['Yüzün bir yanında mimik yok.', 'Dudak sarkmış.', 'Göz kapağı kapanmıyor.'], s: 6, c: [4, 2, 11, 8], a: 'Yüz felci. Kapanamayan göz kapağına lagophthalmos denir, m. orbicularis oculi n. facialis’e aittir.' },
  { b: ['Dilin ön kısmında tat kaybolmuş.', 'Tükürük azalmış.'], s: 6, c: [8, 9, 11, 7], a: 'Chorda tympani hasarı: ön 2/3’ün tadı ile çene altı ve dil altı bezleri bu dala bağlıdır.' },
  { b: ['Orta kulak hastalığı geçirmiş.', 'Normal seslere aşırı duyarlı.'], s: 6, c: [7, 4, 9, 8], a: 'Hiperakuzi. N. stapedius ses titreşimini düzenleyen m. stapedius’u çalıştırır, n. facialis’in dalıdır.' },
  { b: ['Bir süre önce sinir hasarı geçirmiş.', 'Yemek yerken gözünden yaş akıyor.'], s: 6, c: [4, 8, 2, 9], a: 'Timsah gözyaşı. Tükürük için gelen lifler n. petrosus major yoluna girmiştir.' },
  { b: ['Baş dönmesi var.', 'Gözlerde istemsiz hareket (nistagmus) görülüyor.', 'Yürürken dengesini yitiriyor.'], s: 7, c: [2, 9, 3, 10], a: 'N. vestibularis etkilenmiş. Bu dal başın hareketini ve konumunu bildirir.' },
  { b: ['Denge normal.', 'İşitme kaybı ve kulak çınlaması var.'], s: 7, c: [6, 8, 4, 9], a: 'N. cochlearis etkilenmiş. Denge normal olduğuna göre n. vestibularis sağlamdır.' },
  { b: ['Yutkunma güçleşmiş.', 'Dilin arka kısmı tat almıyor.', 'Tükürük azalmış.'], s: 8, c: [6, 11, 4, 10], a: 'Arka 1/3’ün tadı ve gl. parotis n. glossopharyngeus’a aittir.' },
  { b: ['At, solurken gürültülü bir ses çıkarıyor.'], s: 9, c: [8, 4, 11, 6], a: 'Roaring. N. laryngeus recurrens, n. vagus’un dalıdır.' },
  { b: ['Larynx, trachea ve esophagus mukozası hissizleşmiş.', 'Sindirim bozulmuş, kalp ritmi düzensiz.'], s: 9, c: [8, 4, 10, 6], a: 'Duyusal ve parasempatik lifleri birlikte bozulan sinir n. vagus’tur.' },
  { b: ['M. trapezius erimiş.', 'Baş ve boyun hareketi kısıtlı.', 'Omuz ile scapula uyumsuz.'], s: 10, c: [9, 11, 8, 6], a: 'N. accessorius spinalis m. trapezius, m. sternocephalicus ve m. cleidocephalicus’u çalıştırır.' },
  { b: ['Dil hareket etmiyor.', 'Hayvan besini ağzında yönlendiremiyor.'], s: 11, c: [4, 8, 6, 9], a: 'Dilin bütün kasları n. hypoglossus’tan sinir alır.' },
  { b: ['Yüzde şiddetli ağrı atakları var.', 'Mimikler normal.'], s: 4, c: [6, 7, 11, 2], a: 'Trigeminal nevralji. Yüzün duyusu n. trigeminus’a, hareketi n. facialis’e aittir.' },
  { b: ['Hayvan çiğneyemiyor.', 'Mimikleri ve dil hareketi normal.'], s: 4, c: [11, 6, 8, 10], a: 'Çiğneme kasları n. trigeminus’un motor lif taşıyan dalı n. mandibularis’ten sinir alır.' },
  { b: ['Işık sol göze tutulunca iki pupilla da daralmıyor.', 'Işık sağ göze tutulunca ikisi de daralıyor.'], s: 1, c: [2, 3, 5, 4], a: 'Sol n. opticus uyarıyı getiremiyor. Sağ gözden gelen uyarı iki pupillayı da daralttığına göre giden kol (III) iki yanda da sağlam.', zor: true },
  { b: ['Hangi göze ışık tutulursa tutulsun sol pupilla geniş kalıyor.', 'Sağ pupilla her seferinde daralıyor.'], s: 2, c: [1, 3, 5, 6], a: 'Uyarı beyne ulaşıyor, çünkü sağ pupilla iki durumda da daralıyor. Sorun giden kolda: sol n. oculomotorius.', zor: true },
]
const N = 8
const karistir = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const sec8 = () => { const z = karistir(V.filter((v) => v.zor)).slice(0, 1); return [...karistir(V.filter((v) => !v.zor)).slice(0, N - z.length), ...z] }

export default function LezyonBul() {
  const [L, setL] = useState(sec8); const [k, setK] = useState(0); const [cevap, setCevap] = useState<number | null>(null); const [H, setH] = useState<boolean[]>([])
  const v = L[k]; const bitti = k >= L.length
  const siklar = useMemo(() => (v ? [v.s, ...v.c].sort((a, b) => a - b) : []), [v])
  const yenile = () => { setL(sec8()); setK(0); setCevap(null); setH([]) }
  const sec = (i: number) => { if (cevap != null) return; setCevap(i); setH((x) => [...x, i === v.s]) }
  const dogru = H.filter(Boolean).length
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Hangi sinir etkilenmiş?</h4>
      <p className="text-[var(--ink-2)]">Bulguları oku, etkilenen siniri seç. Vakalar her turda değişir.</p>
      <ol className="mt-3 flex gap-1.5" aria-label={`${L.length} vakadan ${H.length} tanesi çözüldü`}>
        {L.map((_, i) => <li key={i} className="h-2 flex-1 rounded-full" style={{ background: i < H.length ? (H[i] ? 'var(--iyi)' : 'var(--kotu)') : i === k ? 'var(--accent)' : 'var(--surface-2)' }} />)}
      </ol>
      {bitti ? (
        <div className="mt-4 rounded-xl bg-[var(--surface-2)] p-4" aria-live="polite">
          <p className="text-[1.05rem]">{L.length} vakadan <strong>{dogru}</strong> tanesinde siniri doğru buldun.</p>
          {dogru < L.length && (
            <><p className="mt-3 font-semibold">Yeniden bakman gerekenler</p>
              <ul className="mt-1 grid gap-2">{L.map((x, i) => !H[i] && <li key={i} className="border-l-4 border-[var(--accent)] pl-3 leading-snug"><strong>{NO[x.s]}. {AD[x.s]}:</strong> {x.a}</li>)}</ul></>
          )}
          <button type="button" className="dugme dugme-ana mt-4" onClick={yenile}><RotateCcw size={16} />Yeni vakalar</button>
        </div>
      ) : (
        <>
          <div className="mt-4 rounded-xl bg-[var(--surface-2)] p-4">
            <p className="text-sm text-[var(--ink-2)]">Vaka {k + 1} / {L.length}{v.zor ? ', ışık refleksinin yolunu düşün' : ''}</p>
            <ul className="mt-1.5 list-disc pl-5 text-[1.05rem] leading-snug font-medium">{v.b.map((x) => <li key={x} className="mt-1">{x}</li>)}</ul>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Sinirler">
            {siklar.map((i) => {
              const bak = cevap != null; const d = bak && i === v.s; const y = bak && i === cevap && i !== v.s
              return (
                <button key={i} type="button" onClick={() => sec(i)} disabled={bak} aria-pressed={cevap === i} className="flex min-h-12 items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors enabled:hover:border-[var(--ink-2)] disabled:cursor-default" style={{ background: d ? 'var(--iyi-soft)' : y ? 'var(--kotu-soft)' : 'var(--bg)', borderColor: d ? 'var(--iyi)' : y ? 'var(--kotu)' : 'var(--line)' }}>
                  <span className="w-8 shrink-0 text-center font-bold text-[var(--accent)]">{NO[i]}</span><span className="flex-1 leading-tight">{AD[i]}</span>
                  {d && <Check size={18} className="shrink-0 text-[var(--iyi)]" aria-label="doğru sinir" />}{y && <X size={18} className="shrink-0 text-[var(--kotu)]" aria-label="yanlış seçim" />}
                </button>
              )
            })}
          </div>
          <div className="mt-3 min-h-28" aria-live="polite">
            {cevap != null && (
              <div className="rounded-xl border border-[var(--line)] p-4">
                <p className="leading-snug"><strong className={cevap === v.s ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}>{cevap === v.s ? 'Doğru.' : `Doğrusu ${AD[v.s]}.`}</strong> {v.a}</p>
                <button type="button" className="dugme dugme-ana mt-3" onClick={() => { setK(k + 1); setCevap(null) }}>{k + 1 === L.length ? 'Sonucu gör' : 'Sonraki vaka'}<ArrowRight size={17} /></button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
