import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, List } from 'lucide-react'
import { bolumYukle, dizin } from 'virtual:dizin'
import type { Bolum, DersKodu } from '../tipler'
import { DERSLER, kaydir, M, oku, useBaslik, yaz } from '../ortak'
import { BlokGoster } from '../blok/Bloklar'
import { BolumSorulari } from '../blok/Sorular'
import { Pencere } from '../blok/Cerceve'
import { Bulunamadi, Yukleniyor } from './Parcalar'

export default function BolumSayfasi() {
  const { ders, bolum } = useParams() as { ders: DersKodu; bolum: string }; const k = `${ders}/${bolum}`
  const [b, setB] = useState<{ k: string; b: Bolum } | null | undefined>(); const yer = useLocation()
  useEffect(() => { let iptal = false; const y = bolumYukle[k]; if (!y) { setB(null); return } y().then((m) => { if (iptal) return; setB({ k, b: m.default }); yaz('son', { ders, bolum }) }); return () => { iptal = true } }, [k, ders, bolum])
  const hedef = (yer.state as { kesit?: string } | null)?.kesit
  useEffect(() => { if (b && b.k === k && hedef) { const z = setTimeout(() => kaydir(hedef), 80); return () => clearTimeout(z) } }, [b, k, hedef])
  useBaslik(b ? `${b.b.baslik} | ${DERSLER[ders].ad}` : 'Vetnot')
  if (b === null) return <Bulunamadi />
  if (!b || b.k !== k) return <Yukleniyor />
  return <Icerik key={k} b={b.b} ders={ders} ad={bolum} />
}

function Icerik({ b, ders, ad }: { b: Bolum; ders: DersKodu; ad: string }) {
  const L = dizin[ders].bolumler; const i = L.findIndex((x) => x.ad === ad); const once = L[i - 1], sonra = L[i + 1]
  const K = useMemo(() => [...b.kesitler.filter((x) => x.baslik).map((x) => ({ id: x.id, baslik: x.baslik })), { id: 'sorular', baslik: 'Bölüm soruları' }], [b])
  const [aktif, setAktif] = useState(''); const [dugme, setDugme] = useState(true); const [menu, setMenu] = useState(false); const [bitti, setBitti] = useState(() => oku<string[]>(`okunan-${ders}`, []).includes(ad))
  const { scrollYProgress } = useScroll(); const x = useSpring(scrollYProgress, { stiffness: 260, damping: 40 })
  useEffect(() => {
    let z = 0; let y0 = scrollY
    const f = () => { cancelAnimationFrame(z); z = requestAnimationFrame(() => { let s = ''; for (const k of K) { const e = document.getElementById(k.id); if (e && e.getBoundingClientRect().top < 140) s = k.id } setAktif(s); if (Math.abs(scrollY - y0) > 12) { setDugme(scrollY < y0 || scrollY < 200); y0 = scrollY } }) }
    f(); addEventListener('scroll', f, { passive: true }); return () => { cancelAnimationFrame(z); removeEventListener('scroll', f) }
  }, [K])
  const isaretle = () => { const o = oku<string[]>(`okunan-${ders}`, []); yaz(`okunan-${ders}`, bitti ? o.filter((y) => y !== ad) : [...o, ad]); setBitti(!bitti) }
  const Liste = ({ sec }: { sec?: () => void }) => <ol className="grid">{K.map((k) => <li key={k.id}><button onClick={() => { sec?.(); setTimeout(() => kaydir(k.id), sec ? 220 : 0) }} aria-current={aktif === k.id ? 'true' : undefined} className={`w-full border-l-2 py-1.5 pl-3.5 text-left text-[.94rem] leading-snug transition-colors max-lg:min-h-11 ${aktif === k.id ? 'border-[var(--accent)] font-medium text-[var(--ink)]' : 'border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)]'}`}>{k.baslik}</button></li>)}</ol>
  return (
    <div data-ders={ders}>
      <motion.div className="yazdirma fixed inset-x-0 top-14 z-30 h-[3px] origin-left bg-[var(--accent)]" style={{ scaleX: x }} aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-5 pb-28 sm:px-6 lg:grid-cols-[minmax(0,1fr)_230px]">
        <article className="min-w-0">
          <Link to={`/ders/${ders}`} className="dugme dugme-sade yazdirma -ml-3 px-3"><ArrowLeft size={18} />{DERSLER[ders].ad}</Link>
          <header className="mt-3 max-w-[74ch]">
            <h1 className="text-[clamp(1.9rem,5.2vw,2.9rem)]">{b.baslik}</h1>
            <p className="mt-3 text-lg leading-relaxed text-[var(--ink-2)]"><M t={b.ozet} /></p>
            {b.hedefler.length > 0 && <div className="mt-6 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-4"><div className="font-semibold">Bu bölümü bitirince</div><ul className="mt-2 grid gap-1.5">{b.hedefler.map((h, k) => <li key={k} className="flex gap-2.5 leading-snug"><Check size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" /><span><M t={h} /></span></li>)}</ul><div className="mt-3 text-sm text-[var(--ink-2)]">Yaklaşık {b.sure} dakika okuma</div></div>}
          </header>
          {b.kesitler.map((k) => <section key={k.id} id={k.id} className="scroll-mt-20 pt-10">{k.baslik && <h2 className="mb-4 max-w-[34ch] text-[clamp(1.5rem,3.6vw,2rem)]">{k.baslik}</h2>}{k.bloklar.map((x, j) => <BlokGoster key={j} b={x} />)}</section>)}
          <BolumSorulari s={b.sorular} anahtar={`${ders}/${ad}`} />
          <div className="yazdirma mt-8 flex justify-center"><button className={`dugme min-h-12 px-6 ${bitti ? '' : 'dugme-ana'}`} aria-pressed={bitti} onClick={isaretle}><Check size={19} />{bitti ? 'Bitti, işareti kaldır' : 'Bu bölümü bitirdim'}</button></div>
          <nav aria-label="Bölümler arası geçiş" className="yazdirma mt-8 grid gap-3 sm:grid-cols-2">
            {once ? <Link to={`/ders/${ders}/${once.ad}`} className="panel flex items-center gap-3 p-4 hover:border-[var(--accent)]"><ArrowLeft size={18} className="shrink-0 text-[var(--accent)]" /><span><span className="block text-sm text-[var(--ink-2)]">Önceki bölüm</span><span className="font-medium">{once.baslik}</span></span></Link> : <span className="max-sm:hidden" />}
            {sonra ? <Link to={`/ders/${ders}/${sonra.ad}`} className="panel flex items-center justify-end gap-3 p-4 text-right hover:border-[var(--accent)]"><span><span className="block text-sm text-[var(--ink-2)]">Sonraki bölüm</span><span className="font-medium">{sonra.baslik}</span></span><ArrowRight size={18} className="shrink-0 text-[var(--accent)]" /></Link> : <Link to={`/ders/${ders}`} className="panel flex items-center justify-end gap-3 p-4 text-right hover:border-[var(--accent)]"><span><span className="block text-sm text-[var(--ink-2)]">Bölümler bitti</span><span className="font-medium">Sınavlara geç</span></span><ArrowRight size={18} className="shrink-0 text-[var(--accent)]" /></Link>}
          </nav>
        </article>
        <aside className="yazdirma hidden lg:block"><nav aria-label="Bu bölümde" className="sticky top-22 max-h-[calc(100dvh-7rem)] overflow-y-auto"><div className="mb-2 font-semibold">Bu bölümde</div><Liste /></nav></aside>
      </div>
      <button onClick={() => setMenu(true)} className="yazdirma dugme fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 min-h-12 rounded-full px-5 shadow-lg lg:hidden" style={dugme ? undefined : { transform: 'translateY(6rem)', opacity: 0, pointerEvents: 'none' }} tabIndex={dugme ? 0 : -1}><List size={19} />İçindekiler</button>
      <Pencere acik={menu} kapat={() => setMenu(false)} baslik="Bu bölümde" tur="alt"><Liste sec={() => setMenu(false)} /></Pencere>
    </div>
  )
}
