import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { dizin } from 'virtual:dizin'
import type { DersKodu } from './tipler'

export const DERSLER: Record<DersKodu, { ad: string; tanim: string }> = {
  anatomi: { ad: 'Anatomi', tanim: 'Kemikler, eklemler, kaslar, cranial sinirler ve beyin' },
  biyokimya: { ad: 'Biyokimya', tanim: 'Lipid ve karbonhidrat metabolizması, vitaminler' },
  fizyoloji: { ad: 'Fizyoloji', tanim: 'Sindirim, solunum, boşaltım ve hormonlar' },
  viroloji: { ad: 'Viroloji', tanim: 'Virüslerin yapısı, sınıflandırılması ve çoğalması' },
  mikrobiyoloji: { ad: 'Mikrobiyoloji', tanim: 'Bakteriler, genetik, virülans ve laboratuvar' },
}
/* Bölümü olmayan ders menülerde görünmez. */
export const DERS_KODLARI = (Object.keys(DERSLER) as DersKodu[]).filter((d) => dizin[d]?.bolumler.length)
export const TUR_ADI = { dy: 'Doğru / Yanlış', bosluk: 'Boşluk doldurma', test: 'Çoktan seçmeli', uzun: 'Yazılı' } as const
export const SEVIYE = ['', 'Kolay', 'Kolay-orta', 'Orta', 'Zor', 'Çok zor']

/* Özel önizlemede görseller tek dosyadan gelir (tools/onizleme.mjs); sitede img/ klasöründen okunur. */
export const gorselYolu = (s: string) => (globalThis as { __GORSEL?: Record<string, string> }).__GORSEL?.[s] ?? `${import.meta.env.BASE_URL}img/${s}`

/* Tarayıcı belleği: kapalıysa site yine çalışır. */
export function oku<T>(k: string, v: T): T { try { const s = localStorage.getItem('vn-' + k); return s == null ? v : (JSON.parse(s) as T) } catch { return v } }
export function yaz(k: string, v: unknown) { try { localStorage.setItem('vn-' + k, JSON.stringify(v)) } catch { /* bellek kapalı */ } }
export function sil(k: string) { try { localStorage.removeItem('vn-' + k) } catch { /* bellek kapalı */ } }
export function useBellek<T>(k: string, v: T) {
  const [d, setD] = useState<T>(() => oku(k, v))
  const ayarla = useCallback((n: T | ((e: T) => T)) => setD((e) => { const y = typeof n === 'function' ? (n as (e: T) => T)(e) : n; yaz(k, y); return y }), [k])
  return [d, ayarla] as const
}

export function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema ?? 'acik')
  const degistir = () => {
    const y = tema === 'koyu' ? 'acik' : 'koyu'
    document.documentElement.dataset.tema = y; setTema(y)
    try { localStorage.setItem('vn-tema', y) } catch { /* bellek kapalı */ }
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', y === 'koyu' ? '#11151e' : '#f1f3f7')
  }
  return { tema, degistir }
}

export function useBaslik(s: string) { useEffect(() => { document.title = s }, [s]) }

/** Satır içi *italik*, **kalın**, `kod`, <sub>/<sup>. */
export function M({ t }: { t?: string | number | null }): ReactNode {
  if (t == null) return null
  const p = String(t).split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|<su[bp]>[^<]*<\/su[bp]>)/g)
  if (p.length === 1) return p[0]
  return p.map((s, i) => {
    if (s.startsWith('**') && s.length > 4) return <strong key={i}>{s.slice(2, -2)}</strong>
    if (/^\*[^*]+\*$/.test(s)) return <em key={i}>{s.slice(1, -1)}</em>
    if (/^`.+`$/.test(s)) return <code key={i}>{s.slice(1, -1)}</code>
    if (s.startsWith('<sub>')) return <sub key={i}>{s.slice(5, -6)}</sub>
    if (s.startsWith('<sup>')) return <sup key={i}>{s.slice(5, -6)}</sup>
    return s
  })
}

export function karistir<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  if (b.length > 1 && b.every((x, i) => x === a[i])) b.push(b.shift()!)
  return b
}

const sade = (s: string) => s.toLocaleLowerCase('tr').normalize('NFC').replace(/(\d)[.,](\d{3})(?!\d)/g, '$1$2').replace(/(\d)[.,](\d)/g, '$1d$2').replace(/(\d)\s*[-–]\s*(\d)/g, '$1a$2').replace(/[’'`´.,;:!?"()\-–\s]/g, '').replace(/ı/g, 'i').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
export function boslukDogru(cevap: string | undefined, kabul: string) { const c = sade(cevap ?? ''); return !!c && kabul.split('|').some((k) => sade(k) === c) }

export const kaydir = (id: string) => {
  const e = document.getElementById(id); if (!e) return
  e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}
