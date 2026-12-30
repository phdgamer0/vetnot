import { Component, lazy, Suspense, type ComponentType, type ReactNode } from 'react'
import { AlertTriangle, BookOpen, ClipboardCheck, ListChecks, Stethoscope } from 'lucide-react'
import type { Blok } from '../tipler'
import { M } from '../ortak'
import { Adimlar, Agac, Akis, Dongu, Karsilastir, Resim, Svg, Zaman } from './Semalar'
import { Etiketli, Farklar, Kaslar } from './Fotograf'
import { Esles, Gruplandir, Kartlar, Sirala } from './Oyunlar'
import { Grafik } from './Grafik'

const W = import.meta.glob<{ default: ComponentType }>('../widgets/*/*.tsx')
const onbellek = new Map<string, ComponentType>()
function widgetAl(ad: string) {
  if (!onbellek.has(ad)) { const y = W[`../widgets/${ad}.tsx`]; if (!y) return null; onbellek.set(ad, lazy(y)) }
  return onbellek.get(ad)!
}
class Koru extends Component<{ children: ReactNode }, { h: boolean }> {
  state = { h: false }
  static getDerivedStateFromError() { return { h: true } }
  render() { return this.state.h ? <p className="p-4 text-[var(--ink-2)]">Bu etkileşimli bölüm açılamadı. Sayfayı yenileyip tekrar dene.</p> : this.props.children }
}
function Widget({ ad }: { ad: string }) {
  const C = widgetAl(ad)
  return <div className="panel @container my-7 overflow-hidden p-4 sm:p-5 [&_h4]:mb-3 [&_h4]:text-lg"><Koru><Suspense fallback={<div className="h-64" />}>{C ? <C /> : null}</Suspense></Koru></div>
}

const KUTU = {
  onemli: ['Bunu bil', ClipboardCheck, 'var(--accent)', 'var(--accent-soft)'],
  bilgi: ['Bilgi', BookOpen, 'var(--c5)', 'var(--c5-soft)'],
  klinik: ['Klinik bağlantı', Stethoscope, 'var(--c2)', 'var(--c2-soft)'],
  dikkat: ['Karıştırma', AlertTriangle, 'var(--c3)', 'var(--c3-soft)'],
  ozet: ['Özet', ListChecks, 'var(--ink-2)', 'var(--surface-2)'],
} as const
function Kutu({ b }: { b: Extract<Blok, { t: 'kutu' }> }) {
  const [ad, I, renk, zemin] = KUTU[b.tur as keyof typeof KUTU] ?? KUTU.bilgi
  return (
    <aside className="my-6 max-w-[74ch] rounded-lg px-4 py-3.5 sm:px-5" style={{ background: zemin }}>
      <div className="mb-1.5 flex items-center gap-2 font-semibold"><I size={18} style={{ color: renk }} className="shrink-0" aria-hidden="true" /><span>{b.baslik ? <M t={b.baslik} /> : ad}</span></div>
      <div className="metin dar" dangerouslySetInnerHTML={{ __html: b.html }} />
    </aside>
  )
}

export function BlokGoster({ b }: { b: Blok }) {
  switch (b.t) {
    case 'md': return <div className="metin my-5" dangerouslySetInnerHTML={{ __html: b.html }} />
    case 'kutu': return <Kutu b={b} />
    case 'resim': return <Resim b={b} />
    case 'akis': return <Akis b={b} />
    case 'dongu': return <Dongu b={b} />
    case 'agac': return <Agac b={b} />
    case 'adimlar': return <Adimlar b={b} />
    case 'kartlar': return <Kartlar b={b} />
    case 'karsilastir': return <Karsilastir b={b} />
    case 'grafik': return <Grafik b={b} />
    case 'esles': return <Esles b={b} />
    case 'sirala': return <Sirala b={b} />
    case 'gruplandir': return <Gruplandir b={b} />
    case 'zaman': return <Zaman b={b} />
    case 'svg': return <Svg b={b} />
    case 'etiketli': return <Etiketli b={b} />
    case 'farklar': return <Farklar b={b} />
    case 'kaslar': return <Kaslar b={b} />
    case 'widget': return <Widget ad={b.ad} />
  }
}
