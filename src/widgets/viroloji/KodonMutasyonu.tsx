import { useState } from 'react'

const B = ['U', 'C', 'A', 'G'] as const
type Baz = (typeof B)[number]
// Standart genetik kod, 1.-2.-3. baz sırası U C A G
const AA = 'Phe Phe Leu Leu Ser Ser Ser Ser Tyr Tyr Stop Stop Cys Cys Stop Trp Leu Leu Leu Leu Pro Pro Pro Pro His His Gln Gln Arg Arg Arg Arg Ile Ile Ile Met Thr Thr Thr Thr Asn Asn Lys Lys Ser Ser Arg Arg Val Val Val Val Ala Ala Ala Ala Asp Asp Glu Glu Gly Gly Gly Gly'.split(' ')
const cevir = (k: Baz[]) => AA[B.indexOf(k[0]) * 16 + B.indexOf(k[1]) * 4 + B.indexOf(k[2])]
const TAM: Record<string, string> = { Phe: 'Fenilalanin', Leu: 'Lösin', Ser: 'Serin', Tyr: 'Tirozin', Stop: 'Stop kodonu', Cys: 'Sistein', Trp: 'Triptofan', Pro: 'Prolin', His: 'Histidin', Gln: 'Glutamin', Arg: 'Arjinin', Ile: 'İzolösin', Met: 'Metionin', Thr: 'Treonin', Asn: 'Asparagin', Lys: 'Lizin', Val: 'Valin', Ala: 'Alanin', Asp: 'Aspartik asit', Glu: 'Glutamik asit', Gly: 'Glisin' }
const DOGAL: Baz[] = ['A', 'U', 'G', 'U', 'A', 'U', 'C', 'U', 'U', 'G', 'A', 'A', 'G', 'G', 'C']
const RENK: Record<Baz, string> = { U: 'var(--c5-soft)', C: 'var(--c3-soft)', A: 'var(--c2-soft)', G: 'var(--c1-soft)' }
const uclu = (d: Baz[]) => Array.from({ length: Math.floor(d.length / 3) }, (_, i) => d.slice(i * 3, i * 3 + 3))
const oku = (d: Baz[]) => { const r: string[] = []; for (const k of uclu(d)) { const a = cevir(k); r.push(a); if (a === 'Stop') break } return r }

/** Dizide baz değiştir, ekle ya da sil; protein dizisine etkisini gör. */
export default function KodonMutasyonu() {
  const [d, setD] = useState<Baz[]>(DOGAL)
  const [sec, setSec] = useState(5)
  const [son, setSon] = useState<{ tur: 'yok' | 'nokta' | 'kalip'; kodon: number }>({ tur: 'yok', kodon: 0 })
  const p = oku(d), p0 = oku(DOGAL)

  const degis = (b: Baz) => {
    const y = [...DOGAL]; y[sec] = b; setD(y); setSon({ tur: b === DOGAL[sec] ? 'yok' : 'nokta', kodon: Math.floor(sec / 3) })
  }
  const ekle = () => { const y = [...DOGAL]; y.splice(sec, 0, 'A'); setD(y); setSon({ tur: 'kalip', kodon: Math.floor(sec / 3) }) }
  const cikar = () => { const y = [...DOGAL]; y.splice(sec, 1); setD(y); setSon({ tur: 'kalip', kodon: Math.floor(sec / 3) }) }
  const sifirla = () => { setD(DOGAL); setSon({ tur: 'yok', kodon: 0 }) }

  const eski = p0[son.kodon], yeni = p[son.kodon]
  const sonuc = son.tur === 'yok'
    ? ['Doğal dizi', 'Bir baz seç, sonra yerine başka bir baz koy ya da baz ekle, sil.']
    : son.tur === 'kalip'
      ? ['Kalıp değiştirme (frameshift)', 'Bu noktadan sonra üçlüler kayar, okunan amino asitler değişir. Geri dönüşü yoktur.']
      : yeni === eski
        ? ['Belirsiz (silent) mutasyon', `Kodon değişti ama amino asit aynı kaldı: ${TAM[yeni]}.`]
        : yeni === 'Stop'
          ? ['Anlamsız (nonsense) mutasyon', `${TAM[eski]} kodonu stop kodonuna dönüştü, polipeptid sentezi burada durur.`]
          : ['Yanlış anlamlı (missense) mutasyon', `Tek amino asit değişti: ${TAM[eski]} yerine ${TAM[yeni]}.`]

  return (
    <div>
      <h4>Mutasyon atölyesi: bir baz neyi değiştirir?</h4>
      <p className="text-sm text-[var(--ink-2)]">Önce mRNA'dan bir baz seç, sonra ne yapacağını söyle. Her işlem doğal diziden başlar.</p>
      <div className="mt-4 flex flex-wrap gap-x-2 gap-y-3" role="group" aria-label="mRNA dizisi">
        {DOGAL.map((_, i) => i % 3 === 0 && (
          <span key={i} className="flex rounded-lg border border-[var(--line)] p-0.5">
            {[i, i + 1, i + 2].map((j) => (
              <button key={j} type="button" aria-pressed={sec === j} aria-label={`${j + 1}. baz: ${DOGAL[j]}`} onClick={() => setSec(j)}
                className="grid h-11 w-10 place-items-center rounded-md font-semibold" style={{ background: RENK[DOGAL[j]], boxShadow: sec === j ? 'inset 0 0 0 3px var(--accent)' : 'none' }}>{DOGAL[j]}</button>
            ))}
          </span>
        ))}
      </div>
      <p className="mt-2 text-sm">Seçili: {sec + 1}. baz ({DOGAL[sec]}), {Math.floor(sec / 3) + 1}. kodon</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {B.filter((b) => b !== DOGAL[sec]).map((b) => <button key={b} type="button" className="dugme" onClick={() => degis(b)}>{DOGAL[sec]} yerine {b}</button>)}
        <button type="button" className="dugme" onClick={ekle}>A ekle</button>
        <button type="button" className="dugme" onClick={cikar}>Bazı sil</button>
        <button type="button" className="dugme dugme-sade" onClick={sifirla}>Doğal diziye dön</button>
      </div>
      <div className="mt-4 rounded-lg bg-[var(--surface-2)] p-3" aria-live="polite">
        <strong>{sonuc[0]}</strong>
        <p className="text-[.95rem]">{sonuc[1]}</p>
        <ol className="mt-3 flex flex-wrap gap-2" aria-label="Kodonlar ve amino asitler">
          {uclu(d).map((k, i) => {
            const var_ = i < p.length; const fark = var_ && p[i] !== p0[i]
            return <li key={i} className="min-w-14 rounded-md border bg-[var(--surface)] px-2 py-1 text-center" style={{ borderColor: fark ? 'var(--c4)' : 'var(--line)', opacity: var_ ? 1 : .45 }}>
              <span className="block text-sm tracking-wider text-[var(--ink-2)]">{k.join('')}</span><span className="block font-semibold">{var_ ? p[i] : 'yok'}</span></li>
          })}
        </ol>
      </div>
      <p className="mt-3 text-sm text-[var(--ink-2)]">Dizi örnek amaçlıdır; kodon karşılıkları dersteki genetik kod tablosuna göredir.</p>
    </div>
  )
}
