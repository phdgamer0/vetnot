import { type ReactNode, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { M } from '../ortak'

export function Cerceve({ baslik, children, etkin, alt, className = '', ic = 'p-4 sm:p-5' }: { ic?: string; baslik?: string; children: ReactNode; etkin?: ReactNode; alt?: ReactNode; className?: string }) {
  return (
    <figure className={`panel @container my-7 overflow-hidden ${className}`}>
      {(baslik || etkin) && (
        <div className="flex min-h-13 flex-wrap items-center justify-between gap-x-3 gap-y-0 border-b border-[var(--line)] px-4 py-2.5 sm:px-5">
          <figcaption className="min-w-0 flex-1 basis-40 font-baslik text-[1.08rem] leading-snug font-semibold"><M t={baslik} /></figcaption>
          <div className="ml-auto shrink-0">{etkin}</div>
        </div>
      )}
      <div className={ic}>{children}</div>
      {alt && <div className="border-t border-[var(--line)] px-4 py-3 text-sm text-[var(--ink-2)] sm:px-5">{alt}</div>}
    </figure>
  )
}

/** Ekranın üstünde açılan pencere: resim büyütme, telefon içindekiler, onay kutuları. */
export function Pencere({ acik, kapat, baslik, children, tur = 'orta' }: { acik: boolean; kapat: () => void; baslik: string; children: ReactNode; tur?: 'orta' | 'alt' | 'tam' }) {
  const r = useRef<HTMLDivElement>(null); const k = useRef(kapat); k.current = kapat
  useEffect(() => {
    if (!acik) return
    const once = document.activeElement as HTMLElement | null
    const f = (e: KeyboardEvent) => {
      if (e.key === 'Escape') k.current()
      if (e.key === 'Tab' && r.current) {
        const L = [...r.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input,textarea')]; if (!L.length) return
        const i = L.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); L.at(-1)!.focus() } else if (!e.shiftKey && i === L.length - 1) { e.preventDefault(); L[0].focus() }
      }
    }
    addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    const z = setTimeout(() => (r.current?.querySelector<HTMLElement>('[data-ilk]') ?? r.current?.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true }), 30)
    return () => { clearTimeout(z); removeEventListener('keydown', f); document.body.style.overflow = ''; once?.focus?.({ preventScroll: true }) }
  }, [acik])
  const kutu = tur === 'alt' ? 'mt-auto w-full max-h-[82dvh] rounded-t-2xl pb-[env(safe-area-inset-bottom)]' : tur === 'tam' ? 'm-auto w-[min(96vw,1180px)] max-h-[94dvh] rounded-xl' : 'm-auto w-[min(92vw,560px)] max-h-[86dvh] rounded-xl'
  return (
    <AnimatePresence>
      {acik && (
        <motion.div className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .16 }} onClick={(e) => e.target === e.currentTarget && kapat()}>
          <motion.div ref={r} role="dialog" aria-modal="true" aria-label={baslik} className={`flex flex-col border border-[var(--line)] bg-[var(--surface)] ${kutu}`} initial={tur === 'alt' ? { y: '100%' } : { y: 10, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={tur === 'alt' ? { y: '100%' } : { y: 6, scale: .98 }} transition={{ type: 'spring', duration: .32, bounce: .08 }}>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-2 pr-2 pl-5">
              <h2 className="text-lg"><M t={baslik} /></h2>
              <button className="dugme dugme-sade w-11 px-0" onClick={kapat} aria-label="Kapat"><X size={20} /></button>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
