import { Link, useParams } from 'react-router'
import { Check, Clock } from 'lucide-react'
import { dizin } from 'virtual:dizin'
import { DERSLER, oku, SEVIYE, useBaslik } from '../ortak'
import type { DersKodu } from '../tipler'
import { Bulunamadi } from './Parcalar'
import { Ornek } from './Ornekler'

export default function Ders() {
  const { ders } = useParams() as { ders: DersKodu }; const D = dizin[ders]; useBaslik(`${DERSLER[ders]?.ad ?? 'Ders'} | Vetnot`)
  if (!D) return <Bulunamadi />
  const okunan = oku<string[]>(`okunan-${ders}`, []); const G: [string, typeof D.bolumler][] = []
  D.bolumler.forEach((b) => { const g = G.find((x) => x[0] === b.grup); g ? g[1].push(b) : G.push([b.grup, [b]]) })
  const n = D.bolumler.filter((b) => okunan.includes(b.ad)).length; const sira = new Map(D.bolumler.map((b, i) => [b.ad, i + 1]))
  return (
    <div data-ders={ders} className="pb-24">
      <div className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="absolute inset-y-0 right-0 w-[36%] opacity-70 sm:w-[46%] sm:opacity-100 [&>svg]:h-full [&>svg]:w-full [mask-image:linear-gradient(90deg,transparent,#000_45%)]"><Ornek d={ders} /></div>
        <div className="relative mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
          <h1 className="text-[clamp(2.1rem,6vw,3.25rem)]">{DERSLER[ders].ad}</h1>
          <p className="mt-2 max-w-[64%] text-lg leading-snug text-[var(--ink-2)] sm:max-w-md">{DERSLER[ders].tanim}</p>
          <div className="mt-6 max-w-[64%] sm:max-w-sm"><div className="mb-1.5 text-[.95rem]">{n ? `${D.bolumler.length} bölümün ${n} tanesini bitirdin` : `${D.bolumler.length} bölüm, ${D.sinavlar.length} sınav`}</div><div className="h-2 overflow-hidden rounded-full bg-[var(--surface-2)]"><div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${(n / Math.max(1, D.bolumler.length)) * 100}%` }} /></div></div>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-9 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div>
          {G.map(([g, L]) => (
            <section key={g} className="mb-10"><h2 className="mb-2 text-xl">{g}</h2>
              <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {L.map((b) => <li key={b.ad}><Link to={`/ders/${ders}/${b.ad}`} className="group flex gap-4 py-4 sm:gap-5">
                  <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[.95rem] font-semibold tabular-nums ${okunan.includes(b.ad) ? 'bg-[var(--accent)] text-[var(--accent-ust)]' : 'bg-[var(--accent-soft)]'}`}>{okunan.includes(b.ad) ? <Check size={17} aria-label="Bitti" /> : sira.get(b.ad)}</span>
                  <span className="min-w-0"><span className="block font-baslik text-[1.15rem] leading-snug font-semibold group-hover:text-[var(--accent)]">{b.baslik}</span><span className="mt-1 block max-w-[62ch] leading-snug text-[var(--ink-2)]">{b.ozet}</span><span className="mt-1.5 block text-sm text-[var(--ink-2)]">{b.sure} dk okuma, {b.soru} soru</span></span>
                </Link></li>)}
              </ol></section>
          ))}
        </div>
        <aside><div className="lg:sticky lg:top-20"><h2 className="mb-2 text-xl" id="sinavlar">Sınavlar</h2>
          <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {D.sinavlar.map((s) => { const p = oku<number | null>(`puan-${ders}-${s.no}`, null); return <li key={s.no}><Link to={`/ders/${ders}/sinav/${s.no}`} className="panel block h-full px-4 py-3.5 hover:border-[var(--accent)]">
              <span className="flex items-baseline justify-between gap-3"><span className="font-baslik text-[1.08rem] font-semibold">{s.ad}</span>{p != null && <span className="text-sm font-medium text-[var(--accent)] tabular-nums">{p}/100</span>}</span>
              <span className="mt-1.5 flex items-center gap-2 text-sm"><span className="flex gap-0.5" aria-hidden="true">{[1, 2, 3, 4, 5].map((k) => <span key={k} className={`h-2 w-3.5 rounded-sm ${k <= s.seviye ? 'bg-[var(--accent)]' : 'bg-[var(--surface-2)]'}`} />)}</span>{SEVIYE[s.seviye]}</span>
              <span className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--ink-2)]"><Clock size={14} />{s.sure} dakika, {s.soru} soru</span>
            </Link></li> })}
          </ol></div></aside>
      </div>
    </div>
  )
}
