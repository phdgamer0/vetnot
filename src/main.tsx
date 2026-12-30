import '@fontsource-variable/onest'
import '@fontsource-variable/bricolage-grotesque'
import './stil.css'
import { lazy, StrictMode, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router'
import { MotionConfig } from 'motion/react'
import { Moon, Search, Sun } from 'lucide-react'
import { dizin } from 'virtual:dizin'
import { DERS_KODLARI, DERSLER, useTema } from './ortak'
import { Pencere } from './blok/Cerceve'
import { Bulunamadi, Yukleniyor } from './sayfa/Parcalar'
import Ana from './sayfa/Ana'
import Ders from './sayfa/Ders'
const Bolum = lazy(() => import('./sayfa/Bolum')); const Sinav = lazy(() => import('./sayfa/Sinav')); const Hakkinda = lazy(() => import('./sayfa/Hakkinda'))

const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/[çğöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ö: 'o', ş: 's', ü: 'u' })[c]!)
function Arama({ acik, kapat }: { acik: boolean; kapat: () => void }) {
  const [q, setQ] = useState(''); const git = useNavigate()
  const D = useMemo(() => DERS_KODLARI.flatMap((d) => dizin[d].bolumler.flatMap((b) => [{ d, b: b.ad, m: b.baslik, ust: DERSLER[d].ad, k: undefined as string | undefined }, ...b.kesitler.map((k: { id: string; baslik: string }) => ({ d, b: b.ad, m: k.baslik, ust: `${DERSLER[d].ad}, ${b.baslik}`, k: k.id as string | undefined }))])), [])
  const L = useMemo(() => { const W = sade(q).split(/\s+/).filter(Boolean); if (!W.length) return []; return D.filter((x) => { const s = sade(x.m + ' ' + x.ust); return W.every((w) => s.includes(w)) }).sort((a, b) => +sade(b.m).includes(W[0]) - +sade(a.m).includes(W[0])).slice(0, 30) }, [q, D])
  useEffect(() => { if (!acik) setQ('') }, [acik])
  return (
    <Pencere acik={acik} kapat={kapat} baslik="Konu ara">
      <form onSubmit={(e) => { e.preventDefault(); const x = L[0]; if (x) { git(`/ders/${x.d}/${x.b}`, { state: { kesit: x.k } }); kapat() } }}><input data-ilk value={q} onChange={(e) => setQ(e.target.value)} placeholder="Örneğin: gram boyama" aria-label="Aranacak konu" className="girdi w-full" /></form>
      <ul className="mt-3 min-h-40">{L.map((x, i) => <li key={i}><button data-ders={x.d} onClick={() => { git(`/ders/${x.d}/${x.b}`, { state: { kesit: x.k } }); kapat() }} className="block min-h-12 w-full rounded-lg px-3 py-2 text-left hover:bg-[var(--surface-2)]"><span className="block font-medium">{x.m}</span><span className="block text-sm text-[var(--ink-2)]">{x.ust}</span></button></li>)}
        {q.trim() && !L.length && <li className="px-3 py-6 text-[var(--ink-2)]">“{q}” için başlık bulunamadı. Daha kısa bir sözcükle dene.</li>}
        {!q.trim() && <li className="px-3 py-6 text-[var(--ink-2)]">Bölüm ve konu başlıklarında arar.</li>}</ul>
    </Pencere>
  )
}

function Ust() {
  const { tema, degistir } = useTema(); const [ara, setAra] = useState(false)
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setAra(true) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const yol = useLocation().pathname
  return (
    <header className="yazdirma sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-1 px-3 sm:px-6">
        <Link to="/" className="mr-auto flex min-h-11 items-center gap-2.5 px-1 font-baslik text-xl font-semibold"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="9" width="28" height="14" rx="2.5" fill="#5b3fb8" /><rect x="2" y="9" width="8" height="14" rx="2.5" fill="#cfc6f2" /><circle cx="17" cy="16" r="2.6" fill="#fff" /><circle cx="22" cy="14" r="2" fill="#f3a7bd" /><circle cx="23" cy="19" r="1.7" fill="#fff" /></svg>Vetnot</Link>
        <nav aria-label="Dersler" className="mr-2 hidden items-center md:flex">{DERS_KODLARI.map((d) => { const s = yol.startsWith(`/ders/${d}`); return <Link key={d} to={`/ders/${d}`} data-ders={d} aria-current={s ? 'page' : undefined} className={`flex h-14 items-center border-b-[3px] px-3 text-[.97rem] font-medium transition-colors ${s ? 'border-[var(--accent)] text-[var(--ink)]' : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'}`}>{DERSLER[d].ad}</Link> })}</nav>
        <button className="dugme dugme-sade w-11 px-0" onClick={() => setAra(true)} aria-label="Konu ara"><Search size={20} /></button>
        <button className="dugme dugme-sade w-11 px-0" onClick={degistir} aria-label={tema === 'koyu' ? 'Açık temaya geç' : 'Koyu temaya geç'}>{tema === 'koyu' ? <Sun size={20} /> : <Moon size={20} />}</button>
      </div>
      <Arama acik={ara} kapat={() => setAra(false)} />
    </header>
  )
}

/* Metin içi bağlantılar #/ders/... biçimindedir; bellekteki yönlendiricide tıklamayı elle karşılar. */
function IcBaglanti() { const git = useNavigate(); useEffect(() => { const f = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest?.('a[href^="#/"]'); if (a) { e.preventDefault(); git(a.getAttribute('href')!.slice(1)) } }; document.addEventListener('click', f); return () => document.removeEventListener('click', f) }, [git]); return null }
function Basa() { const y = useLocation(); const ilk = useRef(true); useEffect(() => { if (ilk.current) { ilk.current = false; return } if (!(y.state as { kesit?: string } | null)?.kesit) scrollTo(0, 0) }, [y.pathname]); return null }

/* Önizleme claude.ai içinde açılır; orada adres çubuğu yolu taşıyamadığı için yol bellekte tutulur. */
const ONIZLEME = !!import.meta.env.VITE_ONIZLEME
const Yonlendirici = ({ children }: { children: ReactNode }) => (ONIZLEME ? <MemoryRouter initialEntries={['/ders/anatomi']}>{children}</MemoryRouter> : <HashRouter>{children}</HashRouter>)

createRoot(document.getElementById('root')!).render(
  <StrictMode><MotionConfig reducedMotion="user"><Yonlendirici>
    <a href="#icerik" onClick={(e) => { e.preventDefault(); document.getElementById('icerik')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[var(--surface)] focus:px-4 focus:py-2">İçeriğe geç</a>
    <Basa />{ONIZLEME && <IcBaglanti />}<Ust />
    <main id="icerik" tabIndex={-1} className="outline-none"><Suspense fallback={<Yukleniyor />}><Routes>
      <Route path="/" element={<Ana />} /><Route path="/ders/:ders" element={<Ders />} /><Route path="/ders/:ders/sinav/:no" element={<Sinav />} /><Route path="/ders/:ders/:bolum" element={<Bolum />} /><Route path="/kaynaklar" element={<Hakkinda />} /><Route path="*" element={<Bulunamadi />} />
    </Routes></Suspense></main>
    <footer className="yazdirma border-t border-[var(--line)]"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-5 text-sm text-[var(--ink-2)] sm:px-6"><span>Veteriner fakültesi ders slaytlarından derlendi.</span><Link to="/kaynaklar" className="flex min-h-11 items-center underline underline-offset-3">Kaynaklar</Link></div></footer>
  </Yonlendirici></MotionConfig></StrictMode>,
)
