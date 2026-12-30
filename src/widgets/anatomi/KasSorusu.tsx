import { useState } from 'react'
import { Check, ChevronRight, RotateCcw, X } from 'lucide-react'
import { ALAN_ADI, KASLAR, SINIRLER, SORU, TAKIMLAR, type Alan, type Deger, type Kas } from './kaslar'

type Secenek = { m: string; ok: boolean }
type Soru = { kas: Kas; alan: Alan; sinir?: string; metin: string; secenekler: Secenek[] }
type Bekleyen = { ad: string; alan: Alan; kalan: number }

const ALANLAR: Alan[] = ['innervasyon', 'insertio', 'origo', 'fonksiyon']
const FIIL: Record<Alan, string> = { innervasyon: 'hangi sinirle çalışır?', insertio: 'nerede sonlanır?', origo: 'nereden başlar?', fonksiyon: 'ne yapar?' }
const SINIR_ADI = Object.fromEntries(SINIRLER.flatMap((g) => g.liste))
const TUM = KASLAR.filter((k) => SORU[k.ad])

function karistir<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}
const biri = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]
const ortak = (a: string[], b: string[]) => a.some((x) => b.includes(x))
const kucuk = (s: string) => s[0].toLowerCase() + s.slice(1)

/** Bir kasın bir alanını sorar. Çeldiriciler aynı alandan gelir; bu kas için doğru sayılabilecek bir şey söylemez, birbirleriyle de ortak anahtar taşımaz. */
function degerSor(kas: Kas, alan: Alan, yakin: Kas[]): Soru {
  const [dogru, soyledigi, ayrica = []] = SORU[kas.ad][alan]!
  const kapali = [...soyledigi, ...ayrica]
  const sec: Deger[] = []
  for (const k of [...karistir(yakin), ...karistir(TUM)]) {
    const v = SORU[k.ad][alan]
    if (!v || k.ad === kas.ad || v[0] === dogru || ortak(v[1], kapali) || sec.some((s) => s[0] === v[0] || ortak(s[1], v[1]))) continue
    sec.push(v)
    if (sec.length === 3) break
  }
  return { kas, alan, metin: `${kas.ad} ${FIIL[alan]}`, secenekler: karistir([{ m: dogru, ok: true }, ...sec.map((s) => ({ m: s[0], ok: false }))]) }
}

/** Tersinden: siniri verir, kası sorar. */
function sinirSor(kas: Kas, yakin: Kas[]): Soru | null {
  const sinir = biri((kas.sinir ?? []).filter((s) => SINIR_ADI[s] && !kas.ekSinir?.includes(s))); if (!sinir) return null
  const uygun = (k: Kas) => { const v = SORU[k.ad].innervasyon; return !!v && !v[1].includes(sinir) && !v[2]?.includes(sinir) }
  const sec: Kas[] = []
  for (const k of [...karistir(yakin.filter(uygun)), ...karistir(TUM.filter(uygun))]) { if (!sec.includes(k)) sec.push(k); if (sec.length === 3) break }
  return { kas, alan: 'innervasyon', sinir, metin: `Hangi kası ${kucuk(SINIR_ADI[sinir])} çalıştırır?`, secenekler: karistir([{ m: kas.ad, ok: true }, ...sec.map((k) => ({ m: k.ad, ok: false }))]) }
}

function uret(takim: number, alan: Alan | '', son: string[], zorla?: Bekleyen): Soru {
  const yakin = takim < 0 ? TUM : TUM.filter((k) => TAKIMLAR[takim].bolgeler.includes(k.bolge))
  if (zorla) return degerSor(KASLAR.find((k) => k.ad === zorla.ad)!, zorla.alan, yakin)
  const a = alan || biri(ALANLAR.filter((x) => yakin.some((k) => SORU[k.ad][x])))
  const aday = yakin.filter((k) => SORU[k.ad][a]); const taze = aday.filter((k) => !son.includes(k.ad)); const kas = biri(taze.length ? taze : aday)
  return (a === 'innervasyon' && Math.random() < 0.4 && sinirSor(kas, yakin)) || degerSor(kas, a, yakin)
}

export default function KasSorusu() {
  const [takim, setTakim] = useState(0)
  const [alan, setAlan] = useState<Alan | ''>('')
  const [q, setQ] = useState<Soru>(() => uret(0, '', []))
  const [cevap, setCevap] = useState<number | null>(null)
  const [p, setP] = useState({ dogru: 0, toplam: 0, seri: 0 })
  const [son, setSon] = useState<string[]>([])
  const [bekleyen, setBekleyen] = useState<Bekleyen[]>([])

  const yenile = (t: number, a: Alan | '') => { setTakim(t); setAlan(a); setBekleyen([]); setSon([]); setCevap(null); setQ(uret(t, a, [])) }
  const sec = (i: number) => {
    if (cevap != null) return
    const ok = q.secenekler[i].ok
    setCevap(i)
    setP((x) => ({ dogru: x.dogru + (ok ? 1 : 0), toplam: x.toplam + 1, seri: ok ? x.seri + 1 : 0 }))
    if (!ok) setBekleyen((b) => [...b.filter((x) => x.ad !== q.kas.ad || x.alan !== q.alan), { ad: q.kas.ad, alan: q.alan, kalan: 3 }])
  }
  const sonraki = () => {
    const yeniSon = [...son, q.kas.ad].slice(-6); const b = bekleyen.map((x) => ({ ...x, kalan: x.kalan - 1 })); const hazir = b.find((x) => x.kalan <= 0)
    setBekleyen(b.filter((x) => x !== hazir)); setSon(yeniSon); setCevap(null); setQ(uret(takim, alan, yeniSon, hazir))
  }

  const bitti = cevap != null; const bildi = bitti && q.secenekler[cevap].ok
  const kardes = q.sinir ? TUM.filter((k) => k.ad !== q.kas.ad && k.sinir?.includes(q.sinir!) && !k.ekSinir?.includes(q.sinir!)).map((k) => k.ad) : []
  const kart = (['origo', 'insertio', 'fonksiyon', 'innervasyon'] as Alan[]).filter((a) => q.kas[a])

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Kas soruları</h4>
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1 text-sm text-[var(--ink-2)]">Bölge
          <select className="girdi w-full text-base text-[var(--ink)]" value={takim} onChange={(e) => yenile(+e.target.value, alan)}>
            {TAKIMLAR.map((t, i) => <option key={t.ad} value={i}>{t.ad}</option>)}
            <option value={-1}>Bütün kaslar</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm text-[var(--ink-2)]">Soru türü
          <select className="girdi w-full text-base text-[var(--ink)]" value={alan} onChange={(e) => yenile(takim, e.target.value as Alan | '')}>
            <option value="">Karışık</option>
            {ALANLAR.map((a) => <option key={a} value={a}>{ALAN_ADI[a]}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[.95rem] text-[var(--ink-2)]">
        <span className="tabular-nums">{p.toplam ? `${p.toplam} sorudan ${p.dogru} doğru` : 'Henüz soru çözmedin'}{p.seri >= 3 && `, art arda ${p.seri} doğru`}</span>
        {p.toplam > 0 && <button type="button" className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => { setP({ dogru: 0, toplam: 0, seri: 0 }); yenile(takim, alan) }}><RotateCcw size={15} aria-hidden="true" />Sıfırla</button>}
      </div>

      <div className="mt-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
        <p className="text-sm font-medium text-[var(--accent)]">{ALAN_ADI[q.alan]}</p>
        <p className="mt-0.5 text-[1.1rem] leading-snug font-semibold" id="kas-sorusu">{q.metin}</p>
        <div className="mt-3 grid gap-2" role="group" aria-labelledby="kas-sorusu">
          {q.secenekler.map((s, i) => {
            const renk = bitti && s.ok ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : bitti && cevap === i ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : 'border-[var(--line)] bg-[var(--surface)] enabled:hover:border-[var(--ink-2)]'
            return (
              <button key={s.m} type="button" disabled={bitti} onClick={() => sec(i)} className={`flex min-h-11 items-center gap-3 rounded-lg border px-3.5 py-2 text-left leading-snug transition-colors disabled:cursor-default ${renk}`}>
                <span className="flex-1">{s.m}</span>
                {bitti && s.ok && <Check size={18} className="shrink-0 text-[var(--iyi)]" aria-label="Doğru cevap" />}
                {bitti && cevap === i && !s.ok && <X size={18} className="shrink-0 text-[var(--kotu)]" aria-label="Senin cevabın, yanlış" />}
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {bitti && (
            <div className="mt-4 rounded-lg bg-[var(--surface-2)] px-4 py-3">
              <p className={`font-semibold ${bildi ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{bildi ? 'Doğru' : 'Bu kez olmadı, aynı soru birazdan yine gelecek'}</p>
              <p className="mt-2 font-semibold">{q.kas.ad}</p>
              <dl className="mt-1 grid gap-x-4 gap-y-1.5 text-[.97rem] leading-snug @md:grid-cols-[6.5rem_1fr]">
                {kart.map((a) => <div key={a} className="contents"><dt className="text-[.93rem] font-medium text-[var(--accent)]">{ALAN_ADI[a]}</dt><dd>{q.kas[a]}</dd></div>)}
              </dl>
              {q.kas.not && <p className="mt-2 text-[.95rem] leading-snug text-[var(--ink-2)]">{q.kas.not}</p>}
              {kardes.length > 0 && <p className="mt-2 text-[.95rem] leading-snug"><span className="font-medium">Aynı sinirin öteki kasları:</span> {kardes.map(kucuk).join(', ')}</p>}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex min-h-12 justify-end">{bitti && <button type="button" className="dugme dugme-ana" onClick={sonraki}>Sonraki soru<ChevronRight size={18} aria-hidden="true" /></button>}</div>
    </div>
  )
}
