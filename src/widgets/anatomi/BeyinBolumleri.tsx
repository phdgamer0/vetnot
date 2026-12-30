import { useMemo, useState } from 'react'
import { RotateCcw, Target, X } from 'lucide-react'
import { CALLOSUM, FORNIX, HAYAT_AGACI, KESIT } from './beyinCizimi'

type Uc = 'tel' | 'di' | 'tectum' | 'tegmentum' | 'crus' | 'pons' | 'cer' | 'medulla'
type Bolum = { id: string; ad: string; tr: string; d: number; uc: Uc[]; gorev: string; parca?: string }
const B: Bolum[] = [
  { id: 'enc', ad: 'Encephalon', tr: 'Beyin', d: 0, uc: ['tel', 'di', 'tectum', 'tegmentum', 'crus', 'pons', 'cer', 'medulla'], gorev: 'Vücuttan gelen bilgiyi değerlendirir, uygun yanıtı gönderir. Medulla spinalis ile birlikte merkezi sinir sistemini oluşturur.' },
  { id: 'pro', ad: 'Prosencephalon', tr: 'Ön beyin', d: 1, uc: ['tel', 'di'], gorev: 'Düşünme, hafıza ve duygular; duyuların işlenmesi; otonomik kontrol.' },
  { id: 'tel', ad: 'Telencephalon', tr: 'Uç beyin (son beyin)', d: 2, uc: ['tel'], gorev: 'Bilinçli düşünme, öğrenme, hafıza, duyu algısı ve motor kontrol.', parca: 'Yarımküreler, cortex cerebri, bazal ganglionlar, limbik sistem' },
  { id: 'di', ad: 'Diencephalon', tr: 'Ara beyin', d: 2, uc: ['di'], gorev: 'Duyuları kortekse iletmeden önce işler; sıcaklık, açlık, susuzluk ve hormon dengesini korur.', parca: 'Thalamus, metathalamus, epithalamus, hypothalamus, subthalamus' },
  { id: 'mes', ad: 'Mesencephalon', tr: 'Orta beyin', d: 1, uc: ['tectum', 'tegmentum', 'crus'], gorev: 'Görme ve işitme refleksleri, hareketlerin ince kontrolü.' },
  { id: 'tectum', ad: 'Tectum mesencephali', tr: 'Orta beynin çatısı', d: 2, uc: ['tectum'], gorev: 'Colliculi rostrales görme, colliculi caudales işitme reflekslerini yönetir.', parca: 'Colliculi rostrales, colliculi caudales' },
  { id: 'tegmentum', ad: 'Tegmentum mesencephali', tr: 'Orta bölüm', d: 2, uc: ['tegmentum'], gorev: 'Hareket ve göz kaslarının denetimi, uyanıklık.', parca: 'Substantia nigra, nucleus ruber, III ve IV. sinir çekirdekleri' },
  { id: 'crus', ad: 'Crus cerebri', tr: 'Ventral bölüm', d: 2, uc: ['crus'], gorev: 'Korteksten inen motor yolları taşır. N. oculomotorius’un çıktığı bölgedir.' },
  { id: 'rho', ad: 'Rhombencephalon', tr: 'Yamuk beyin', d: 1, uc: ['pons', 'cer', 'medulla'], gorev: 'Temel yaşamsal işlevlerin kontrolü ve hareketlerin uyumu.' },
  { id: 'met', ad: 'Metencephalon', tr: 'Ard beyin', d: 2, uc: ['pons', 'cer'], gorev: 'Pons ile cerebellum’dan oluşur: iletim ve hareket uyumu.' },
  { id: 'pons', ad: 'Pons', tr: 'Köprü', d: 3, uc: ['pons'], gorev: 'Beyin, beyincik ve omurilik arasında bağlantı; solunum ritmi.' },
  { id: 'cer', ad: 'Cerebellum', tr: 'Beyincik', d: 3, uc: ['cer'], gorev: 'Denge, kas tonusu, hareketlerin koordinasyonu, ince hareketler.', parca: 'Hemispherium cerebelli, vermis' },
  { id: 'mye', ad: 'Myelencephalon', tr: 'İlik beyin', d: 2, uc: ['medulla'], gorev: 'Medulla oblongata’dan oluşur.' },
  { id: 'medulla', ad: 'Medulla oblongata', tr: 'Bulbus', d: 3, uc: ['medulla'], gorev: 'Solunum, kan basıncı ve kalp atışının kontrolü.' },
]
const RENK: Record<Uc, string> = { tel: 'c5', di: 'c3', tectum: 'c1', tegmentum: 'c1', crus: 'c1', pons: 'c2', cer: 'c2', medulla: 'c6' }
const SIRA: Uc[] = ['tel', 'di', 'medulla', 'pons', 'tegmentum', 'crus', 'tectum', 'cer']
const UCLAR = B.filter((b) => b.uc.length === 1 && b.id !== 'mye')
const karistir = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

function Kesit({ yanan, sec }: { yanan: Uc[]; sec?: (u: Uc) => void }) {
  const y = (u: Uc) => yanan.includes(u)
  return (
    <svg viewBox="0 0 520 310" className="mx-auto block w-full max-w-xl" aria-hidden="true">
      <path d={KESIT.spin} fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth="2" />
      {SIRA.map((u) => {
        const c = RENK[u]
        const ozn = { fill: `var(--${c})`, stroke: y(u) ? 'var(--ink)' : `var(--${c})`, strokeWidth: y(u) ? 2.6 : 1.6, strokeLinejoin: 'round' as const, style: { fillOpacity: y(u) ? 0.72 : 0.13, transition: 'fill-opacity .25s' } }
        return (
          <g key={u} onClick={sec && (() => sec(u))} style={{ cursor: sec ? 'pointer' : undefined }}>
            <path d={KESIT[u]} fill="var(--surface)" />
            {u === 'tel' && <><path d={KESIT.bulbus} fill="var(--surface)" /><path d={KESIT.bulbus} {...ozn} /></>}
            <path d={KESIT[u]} {...ozn} />
            {u === 'tel' && <><path d={CALLOSUM} fill="var(--surface)" fillOpacity={y(u) ? 0.75 : 0.6} stroke={`var(--${c})`} strokeWidth="1.6" /><path d={FORNIX} fill="none" stroke="var(--surface)" strokeWidth="4" strokeLinecap="round" opacity=".8" /></>}
            {u === 'di' && <><circle cx="252" cy="196" r="23" fill="var(--surface)" fillOpacity=".5" stroke={`var(--${c})`} strokeWidth="1.6" /><path d="M226 262 L232 278 H242 V263 Z M218 289 a22 11.5 0 1 0 44 0 a22 11.5 0 1 0 -44 0 M185 252 a13 8.5 0 1 0 26 0 a13 8.5 0 1 0 -26 0" {...ozn} /></>}
            {u === 'cer' && <path d={HAYAT_AGACI} fill="none" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" opacity={y(u) ? 0.85 : 0.6} />}
          </g>
        )
      })}
      <path d="M284 190 C298 196 316 204 332 208 C339 209.6 344 209.4 349 209.6" fill="none" stroke="var(--surface)" strokeWidth="4" />
      <g fontSize="15" fill="var(--ink-2)"><text x="6" y="300">burun tarafı</text><text x="514" y="300" textAnchor="end">omurilik tarafı</text></g>
    </svg>
  )
}

const ANA = B.filter((b) => b.d === 1)
const altlar = (a: Bolum) => { const i = B.indexOf(a); const j = B.findIndex((x, k) => k > i && x.d <= 1); return B.slice(i + 1, j < 0 ? undefined : j) }
function Dugme({ x, s, sec, ana }: { x: Bolum; s: boolean; sec: (id: string) => void; ana?: boolean }) {
  return (
    <button type="button" onClick={() => sec(x.id)} aria-pressed={s} className={`flex min-h-10 items-center gap-2 rounded-lg border px-2.5 py-1 text-left text-[.95rem] leading-tight transition-colors ${ana ? 'w-full font-semibold' : ''} ${s ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}>
      {(!ana || x.id === 'mes') && <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: `var(--${RENK[x.uc[0]]})` }} aria-hidden="true" />}
      <span>{x.ad}{ana && <span className="font-normal text-[var(--ink-2)]"> {x.tr.toLocaleLowerCase('tr')}</span>}</span>
    </button>
  )
}

export default function BeyinBolumleri() {
  const [id, setId] = useState('mes'); const [q, setQ] = useState<{ L: Bolum[]; k: number; cevap: string | null; d: number } | null>(null)
  const b = B.find((x) => x.id === id)!; const bitti = !!q && q.k >= q.L.length; const hedef = q && !bitti ? q.L[q.k] : null
  const basla = () => setQ({ L: karistir(UCLAR), k: 0, cevap: null, d: 0 })
  const siklar = useMemo(() => (hedef ? karistir([hedef, ...karistir(UCLAR.filter((x) => x.id !== hedef.id)).slice(0, 3)]) : []), [hedef])
  const ustler = useMemo(() => { const i = B.indexOf(b); const R: Bolum[] = []; let d = b.d; for (let k = i - 1; k >= 0 && d > 0; k--) if (B[k].d < d) { R.unshift(B[k]); d = B[k].d } return R }, [b])
  return (
    <div className="text-[var(--ink)]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="text-lg font-semibold">Beynin bölümleri</h4>
        <button type="button" className="dugme dugme-sade -mt-1 px-3 text-sm" onClick={() => (q ? setQ(null) : basla())}>{q ? <><X size={16} />Gezgine dön</> : <><Target size={16} />Parlayan bölümü bil</>}</button>
      </div>
      <p className="text-[var(--ink-2)]">{q ? 'Şemada parlayan bölümün adını seç.' : 'Bir bölüm seç, orta kesitte parlasın. Çizim şematiktir.'}</p>
      <div className={`mt-3 ${q ? '' : 'grid items-center gap-4 @2xl:grid-cols-[1.45fr_1fr]'}`}>
        <Kesit yanan={q ? hedef?.uc ?? [] : b.uc} sec={q ? undefined : (u) => setId(u)} />
        {!q && (
          <div className="min-h-40 self-stretch rounded-xl bg-[var(--surface-2)] p-4" aria-live="polite">
            {ustler.length > 0 && <p className="text-sm text-[var(--ink-2)]">{ustler.map((x) => x.ad).join(' › ')}</p>}
            <p className="text-[1.1rem] leading-tight font-semibold">{b.ad}</p><p className="text-[var(--ink-2)]">{b.tr}</p>
            <p className="mt-2 leading-snug">{b.gorev}</p>
            {b.parca && <p className="mt-2 text-[.95rem] leading-snug"><span className="font-medium text-[var(--accent)]">Parçaları: </span>{b.parca}</p>}
          </div>
        )}
      </div>
      {!q && (
        <div className="mt-4 grid gap-3" role="group" aria-label="Beynin bölümleri">
          <Dugme x={B[0]} s={id === B[0].id} sec={setId} ana />
          <div className="grid gap-3 @2xl:grid-cols-3">
            {ANA.map((a) => (
              <div key={a.id} className="rounded-lg border border-[var(--line)] p-2">
                <Dugme x={a} s={id === a.id} sec={setId} ana />
                <div className="mt-1.5 flex flex-wrap gap-1.5">{altlar(a).map((x) => <Dugme key={x.id} x={x} s={id === x.id} sec={setId} />)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {q && (
        <div className="mt-3" aria-live="polite">
          {hedef ? (
            <>
              <p className="mb-2 text-sm text-[var(--ink-2)]">{q.k + 1} / {q.L.length}</p>
              <div className="grid grid-cols-2 gap-2">
                {siklar.map((x) => { const bak = q.cevap != null; const d = bak && x.id === hedef.id; const y = bak && q.cevap === x.id && !d; return (
                  <button key={x.id} type="button" disabled={bak} onClick={() => setQ({ ...q, cevap: x.id, d: q.d + (x.id === hedef.id ? 1 : 0) })} className="min-h-12 rounded-lg border px-3 py-1.5 text-left leading-tight enabled:hover:border-[var(--ink-2)] disabled:cursor-default" style={{ background: d ? 'var(--iyi-soft)' : y ? 'var(--kotu-soft)' : 'var(--bg)', borderColor: d ? 'var(--iyi)' : y ? 'var(--kotu)' : 'var(--line)' }}>{x.ad}</button>) })}
              </div>
              <div className="mt-3 flex min-h-12 flex-wrap items-center gap-3">
                {q.cevap != null && <><p className="flex-1 leading-snug"><strong className={q.cevap === hedef.id ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}>{q.cevap === hedef.id ? 'Doğru.' : `Bu ${hedef.ad}.`}</strong> {hedef.gorev}</p><button type="button" className="dugme dugme-ana" onClick={() => setQ({ ...q, k: q.k + 1, cevap: null })}>{q.k + 1 === q.L.length ? 'Sonucu gör' : 'Sonraki'}</button></>}
              </div>
            </>
          ) : <div className="rounded-xl bg-[var(--surface-2)] p-4"><p>{q.L.length} bölümden <strong>{q.d}</strong> tanesini tanıdın.</p><button type="button" className="dugme mt-3" onClick={basla}><RotateCcw size={16} />Yeniden dene</button></div>}
        </div>
      )}
    </div>
  )
}
