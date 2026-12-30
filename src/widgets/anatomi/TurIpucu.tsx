import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, Lightbulb, RotateCcw, X } from 'lucide-react'

const TURLER = ['At', 'Sığır', 'Koyun', 'Keçi', 'Domuz', 'Köpek'] as const
type Tur = (typeof TURLER)[number]
type Ipucu = { m: string; uyan: Tur[]; ense?: boolean }

/* Her ipucu bölümlerdeki tür bilgisidir. "uyan" slaytta o özelliğin yazıldığı türlerdir. */
const IPUCLARI: Ipucu[] = [
  { m: 'Ense kenarında crista nuchae var.', uyan: ['At', 'Domuz', 'Köpek'], ense: true },
  { m: 'Ense kenarında crista değil, linea nuchae var.', uyan: ['Sığır', 'Koyun', 'Keçi'], ense: true },
  { m: 'Kafatasının üstünde crista sagittalis externa yükseliyor.', uyan: ['At', 'Köpek'] },
  { m: 'Kafa tabanında, pars basilaris’in iki yanında foramen lacerum var.', uyan: ['At', 'Domuz'] },
  { m: 'Os nasale’lerin ucu tek sivri noktada birleşiyor.', uyan: ['At', 'Domuz', 'Koyun'] },
  { m: 'Os nasale’lerin ucu girintili, her kemik iki uçla bitiyor.', uyan: ['Sığır', 'Keçi'] },
  { m: 'Os nasale’lerin ucu orta hatta içe oyuk.', uyan: ['Köpek'] },
  { m: 'Yüzde, orbitanın önünde processus lacrimalis rostralis var.', uyan: ['At'] },
  { m: 'Orbitanın önünde fossa lacrimalis externa var.', uyan: ['Koyun', 'Domuz'] },
  { m: 'Gözyaşı kanalı tek delikten değil, birkaç küçük delikten geçiyor.', uyan: ['Domuz'] },
  { m: 'Bulla tympanica’nın üzerinde processus muscularis yok.', uyan: ['Domuz'] },
  { m: 'Sinus lacrimalis var.', uyan: ['Sığır', 'Koyun', 'Keçi', 'Domuz'] },
  { m: 'Os parietale’de planum parietale ayırt ediliyor.', uyan: ['Koyun', 'Keçi'] },
  { m: 'Os parietale’de planum nuchale ayırt ediliyor.', uyan: ['Sığır'] },
  { m: 'Kafa tabanında foramen caroticum sayılıyor.', uyan: ['Köpek'] },
  { m: 'Mandibulanın arka alt köşesinde processus angularis var.', uyan: ['Köpek'] },
]
const karistir = <T,>(L: readonly T[]) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

/** İpuçları genelden özele gider, sonunda yalnız bir tür kalır. */
function kur(once?: Tur) {
  const hedef = karistir(TURLER.filter((t) => t !== once))[0]
  const L = karistir(IPUCLARI.filter((x) => x.uyan.includes(hedef)))
  const sec = [L.find((x) => x.ense)!]; let kalan = [...sec[0].uyan]
  while (kalan.length > 1) {
    const aday = L.filter((x) => !sec.includes(x)).map((x) => ({ x, k: kalan.filter((t) => x.uyan.includes(t)) })).filter(({ k }) => k.length < kalan.length)
    aday.sort((a, b) => b.k.length - a.k.length)
    sec.push(aday[0].x); kalan = aday[0].k
  }
  return { hedef, ipucu: sec }
}

export default function TurIpucu() {
  const [o, setO] = useState(() => kur()); const [n, setN] = useState(1); const [elenen, setElenen] = useState<Tur[]>([]); const [mesaj, setMesaj] = useState(''); const [bitti, setBitti] = useState(false)
  const [skor, setSkor] = useState({ oyun: 0, puan: 0 }); const sade = useReducedMotion()
  const acik = o.ipucu.slice(0, n); const son = n === o.ipucu.length
  const enCok = 3
  const puan = useMemo(() => Math.max(1, enCok - (n - 1) - elenen.length), [n, elenen])

  const yeni = () => { setO(kur(o.hedef)); setN(1); setElenen([]); setMesaj(''); setBitti(false) }
  const sec = (t: Tur) => {
    if (bitti || elenen.includes(t)) return
    if (t === o.hedef) { setBitti(true); setSkor((s) => ({ oyun: s.oyun + 1, puan: s.puan + puan })); setMesaj(''); return }
    const ters = acik.find((x) => !x.uyan.includes(t))
    setElenen([...elenen, t])
    setMesaj(ters ? `${t} olamaz. Şu ipucuna uymuyor: ${ters.m}` : `${t} bu ipuçlarına uyuyor ama aranan o değil.${son ? '' : ' Yeni bir ipucu açıldı.'}`)
    if (!ters && !son) setN(n + 1)
  }

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Kafatası kimin?</h4>
      <p className="text-[.95rem] text-[var(--ink-2)]">İpuçları genelden özele gider. Ne kadar az ipucuyla bilirsen o kadar çok puan alırsın.</p>
      <ol className="mt-4 grid gap-2" aria-live="polite">
        {acik.map((x, i) => (
          <motion.li key={x.m} initial={sade ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .2 }} className="flex gap-3 rounded-lg bg-[var(--surface-2)] px-3.5 py-2.5 leading-snug">
            <span className="font-semibold text-[var(--accent)]">{i + 1}</span>
            <span>{x.m}{bitti && <span className="mt-0.5 block text-[.93rem] text-[var(--ink-2)]">Uyanlar: {x.uyan.join(', ')}</span>}</span>
          </motion.li>
        ))}
      </ol>
      <div className="mt-4 grid grid-cols-2 gap-2 @lg:grid-cols-3" role="group" aria-label="Tür seç">
        {TURLER.map((t) => { const e = elenen.includes(t); const d = bitti && t === o.hedef; return (
          <button key={t} type="button" disabled={e || bitti} onClick={() => sec(t)} className={`flex min-h-12 items-center justify-between rounded-lg border px-4 text-left font-medium ${d ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : e ? 'border-[var(--line)] text-[var(--ink-2)] line-through' : 'border-[var(--line)] bg-[var(--bg)] enabled:cursor-pointer enabled:hover:border-[var(--ink-2)]'}`}>{t}{d && <Check size={18} className="text-[var(--iyi)]" aria-label="Doğru" />}{e && <X size={16} aria-label="Elendi" />}</button>) })}
      </div>
      <p role="status" className={`mt-3 min-h-6 leading-snug ${bitti ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{bitti ? `Doğru: ${o.hedef}. Bu turdan ${puan} puan aldın.` : mesaj}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {bitti ? <button type="button" className="dugme dugme-ana" onClick={yeni}><RotateCcw size={16} aria-hidden="true" />Yeni kafatası</button>
          : <button type="button" className="dugme" disabled={son} onClick={() => { setN(n + 1); setMesaj('') }}><Lightbulb size={17} aria-hidden="true" />{son ? 'Başka ipucu yok' : 'Bir ipucu daha'}</button>}
        {skor.oyun > 0 && <span className="text-[.95rem] text-[var(--ink-2)] tabular-nums">{skor.oyun} kafatası, {skor.puan} puan</span>}
      </div>
    </div>
  )
}
