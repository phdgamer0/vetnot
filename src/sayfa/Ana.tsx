import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { dizin } from 'virtual:dizin'
import { DERS_KODLARI, DERSLER, oku, useBaslik } from '../ortak'
import type { DersKodu } from '../tipler'
import { Ornek } from './Ornekler'

function Lam({ d }: { d: DersKodu }) {
  const r = useRef<HTMLAnchorElement>(null); const [net, setNet] = useState(false); const B = dizin[d].bolumler
  useEffect(() => { if (matchMedia('(hover: hover)').matches || !r.current) return; const o = new IntersectionObserver(([e]) => setNet(e.isIntersecting), { rootMargin: '-28% 0px -28% 0px' }); o.observe(r.current); return () => o.disconnect() }, [])
  const okunan = oku<string[]>(`okunan-${d}`, []).filter((x) => B.some((b) => b.ad === x)).length
  return (
    <Link ref={r} to={`/ders/${d}`} data-ders={d} data-net={net} className="lam sm:min-h-[176px]" aria-label={`${DERSLER[d].ad}: ${B.length} bölüm, ${dizin[d].sinavlar.length} sınav`}>
      <span className="lam-etiket"><span><span className="block font-baslik text-[clamp(1.15rem,4.6vw,1.6rem)] leading-tight font-semibold [hyphens:auto]" lang="tr">{DERSLER[d].ad}</span></span>
        <span className="mt-3 block text-sm leading-snug text-[var(--ink-2)]">{B.length} bölüm<br />{dizin[d].sinavlar.length} sınav{okunan > 0 && <><br /><span className="font-medium text-[var(--accent)]">{okunan} bölüm bitti</span></>}</span></span>
      <span className="lam-ornek"><Ornek d={d} /></span>
    </Link>
  )
}

export default function Ana() {
  useBaslik('Vetnot: veteriner ders notları')
  const son = oku<{ ders: DersKodu; bolum: string } | null>('son', null); const sb = son && dizin[son.ders]?.bolumler.find((b) => b.ad === son.bolum)
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-14">
      <h1 className="max-w-3xl text-[clamp(2rem,6.4vw,3.5rem)] leading-[1.05]">Bugün hangi dersi çalışıyorsun?</h1>
      <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-[var(--ink-2)]">Bir lam seç. Her derste slaytlardan hazırlanmış bölümler, bölüm sonu soruları ve süreli sınavlar var.</p>
      {sb && son && <Link to={`/ders/${son.ders}/${son.bolum}`} data-ders={son.ders} className="mt-6 inline-flex max-w-full items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] py-2.5 pr-4 pl-4 hover:border-[var(--accent)]"><span className="min-w-0"><span className="block text-sm text-[var(--ink-2)]">Kaldığın yer, {DERSLER[son.ders].ad}</span><span className="block truncate font-medium">{sb.baslik}</span></span><ArrowRight size={18} className="shrink-0 text-[var(--accent)]" /></Link>}
      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">{DERS_KODLARI.map((d) => <Lam key={d} d={d} />)}</div>
    </div>
  )
}
