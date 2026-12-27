import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const NOKTA: [number, number][] = [[0, 1], [8, 1], [12, 3], [18, 6], [24, 9], [30, 9], [36, 6], [42, 1]]
const DONEM = [
  { ad: 'Latent dönem', bas: 0, son: 8, renk: 'c5', m: 'Üreme gözlenmez ama hücre boş durmaz: metabolizma artmıştır, gerekli enzimler ve maddeler sentezlenir. Bakteri ortama uyum sağlar.' },
  { ad: 'Logaritmik dönem', bas: 8, son: 24, renk: 'c2', m: 'Bakteriler kendi jenerasyon sürelerinde bölünür, eğri dik yükselir. Hücreler çok aktiftir; fiziksel ve kimyasal etkenlere de çok duyarlıdır.' },
  { ad: 'Durma dönemi', bas: 24, son: 30, renk: 'c3', m: 'Besin azalır, metabolizma artıkları ve toksik maddeler birikir. Bir kısım bakteri bölünmeyi sürdürse de toplam sayı bir süre değişmez.' },
  { ad: 'Ölme dönemi', bas: 30, son: 42, renk: 'c4', m: 'Canlı bakteri sayısı logaritmik olarak azalır. Bütün bakteriler ölmeyebilir.' },
]
const BAKTERI: [string, string, number, string][] = [
  ['Escherichia coli', 'glukoz-tuzlar', 17, '17'], ['Bacillus megaterium', 'sukroz-tuzlar', 25, '25'], ['Streptococcus lactis', 'süt', 26, '26'],
  ['Staphylococcus aureus', 'kalp infüzyon buyyon', 28.5, '27-30'], ['Streptococcus lactis', 'laktoz buyyon', 48, '48'], ['Lactobacillus acidophilus', 'süt', 76.5, '66-87'],
  ['Rhizobium japonicum', 'mannitol-tuzlar-maya ekstraktı', 402.5, '344-461'], ['Mycobacterium tuberculosis', 'sentetik', 862, '792-932'], ['Treponema pallidum', 'tavşan testisi', 1980, '1.980'],
]
const X = (t: number) => 52 + t * 10.6
const Y = (l: number) => 232 - l * 20
const log = (t: number) => { for (let i = 1; i < NOKTA.length; i++) { const [a, p] = NOKTA[i - 1], [b, q] = NOKTA[i]; if (t <= b) return p + ((q - p) * (t - a)) / (b - a) } return 1 }
const s1 = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 })
const Us = ({ n }: { n: number }) => <>10<sup>{s1(n)}</sup></>

function Egri() {
  const [t, setT] = useState(4)
  const az = useReducedMotion()
  const d = DONEM.find((x) => t <= x.son) ?? DONEM[3]
  const l = log(t)
  return (
    <div>
      <p className="text-sm text-[var(--ink-2)]">Zamanı kaydır ya da bir döneme dokun.</p>
      <svg viewBox="0 0 520 300" className="mt-3 mx-auto block h-auto w-full max-w-[620px]" role="img" aria-label="Sıvı besiyerinde bakteri üreme eğrisi">
        {DONEM.map((x) => (
          <g key={x.ad} onClick={() => setT(Math.round((x.bas + x.son) / 2))} style={{ cursor: 'pointer' }}>
            <rect x={X(x.bas)} y="24" width={X(x.son) - X(x.bas)} height="208" fill={`var(--${x.renk}-soft)`} opacity={x === d ? 1 : 0.45} />
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((v) => <g key={v}><path d={`M52 ${Y(v)}H498`} stroke="var(--line)" /><text x="44" y={Y(v) + 7} fontSize="19" textAnchor="end" fill="var(--ink-2)">{v}</text></g>)}
        {[0, 10, 20, 30, 40].map((v) => <text key={v} x={X(v)} y="256" fontSize="19" textAnchor="middle" fill="var(--ink-2)">{v}</text>)}
        <text x="275" y="288" fontSize="20" textAnchor="middle" fill="var(--ink-2)">Zaman (saat)</text>
        <text x="8" y="17" fontSize="19" fill="var(--ink-2)">log canlı hücre/ml</text>
        <path d={'M' + NOKTA.map(([a, b]) => `${X(a)} ${Y(b)}`).join('L')} fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
        <motion.g initial={false} animate={{ x: X(t), y: Y(l) }} transition={{ duration: az ? 0 : 0.25 }}>
          <circle r="12" fill={`var(--${d.renk})`} stroke="var(--surface)" strokeWidth="4" />
        </motion.g>
      </svg>
      <input type="range" min={0} max={42} step={1} value={t} onChange={(e) => setT(+e.target.value)} className="h-11 w-full accent-[var(--accent)]" aria-label="Zaman, saat" aria-valuetext={`${t}. saat, ${d.ad}`} />
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Dönemler">
        {DONEM.map((x) => <button key={x.ad} type="button" aria-pressed={x === d} onClick={() => setT(Math.round((x.bas + x.son) / 2))} className={`dugme px-2 text-sm ${x === d ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : ''}`}>{x.ad}</button>)}
      </div>
      <div className="mt-3 rounded-lg p-3 text-[.95rem]" style={{ background: `var(--${d.renk}-soft)` }} aria-live="polite">
        <p className="flex flex-wrap justify-between gap-x-4 font-[650]"><span>{d.ad}</span><span className="tabular-nums">{t}. saat, yaklaşık <Us n={l} />/ml</span></p>
        <p className="mt-1">{d.m}</p>
      </div>
    </div>
  )
}

function Hesap() {
  const [a, setA] = useState(3); const [b, setB] = useState(9); const [T, setTT] = useState(960)
  const gecerli = b > a
  const N = (b - a) / 0.3; const G = T / N
  const yakin = BAKTERI.reduce((x, y) => (Math.abs(Math.log(y[2] / G)) < Math.abs(Math.log(x[2] / G)) ? y : x))
  const kaydir = (ad: string, deg: React.ReactNode, v: number, f: (n: number) => void, min: number, max: number, step: number) => (
    <label className="block">
      <span className="flex justify-between gap-3 text-sm font-[550]"><span>{ad}</span><span className="tabular-nums">{deg}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => f(+e.target.value)} className="mt-1 h-11 w-full accent-[var(--accent)]" aria-label={ad} />
    </label>
  )
  return (
    <div>
      <p className="text-sm text-[var(--ink-2)]">Başlangıç ve son sayıyı, geçen süreyi ayarla; jenerasyon sayısı (N) ve süresi (G) adım adım hesaplansın.</p>
      <div className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-3">
        {kaydir('Başlangıç sayısı (A)', <Us n={a} />, a, setA, 1, 8, 1)}
        {kaydir('Son sayı (B)', <Us n={b} />, b, setB, 2, 10, 1)}
        {kaydir('Süre (T)', `${T.toLocaleString('tr-TR')} dk (${s1(T / 60)} saat)`, T, setTT, 60, 2880, 60)}
      </div>
      {gecerli ? (
        <div aria-live="polite">
          <ol className="mt-3 space-y-2 rounded-lg bg-[var(--surface-2)] p-3 text-[.95rem] tabular-nums">
            <li><span className="text-[var(--ink-2)]">1. Jenerasyon sayısı:</span> N = (log B − log A) / log 2 = ({b} − {a}) / 0,3 = <strong>{s1(N)}</strong></li>
            <li><span className="text-[var(--ink-2)]">2. Jenerasyon süresi:</span> G = T / N = {T} / {s1(N)} = <strong>{s1(G)} dakika</strong></li>
          </ol>
          <p className="mt-3 text-[.95rem]">Popülasyon {T.toLocaleString('tr-TR')} dakikada yaklaşık {s1(N)} kez ikiye katlandı. Tabloda buna en yakın değer: <em>{yakin[0]}</em> ({yakin[1]}), {yakin[3]} dakika.</p>
        </div>
      ) : <p className="mt-3 rounded-lg bg-[var(--kotu-soft)] p-3" role="alert">Son sayı başlangıçtan büyük olmalı. B değerini artır.</p>}
      <button type="button" className="dugme mt-3 text-sm" onClick={() => { setA(3); setB(9); setTT(960) }}>Ders örneğine dön (10³ → 10⁹, 960 dk)</button>
    </div>
  )
}

export default function UremeHesabi() {
  const [s, setS] = useState<'egri' | 'hesap'>('egri')
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-[650]">Üreme eğrisi ve jenerasyon süresi</h4>
      <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Araç seçimi">
        <button type="button" aria-pressed={s === 'egri'} onClick={() => setS('egri')} className={`dugme ${s === 'egri' ? 'dugme-ana' : ''}`}>Eğriyi gez</button>
        <button type="button" aria-pressed={s === 'hesap'} onClick={() => setS('hesap')} className={`dugme ${s === 'hesap' ? 'dugme-ana' : ''}`}>Süreyi hesapla</button>
      </div>
      {s === 'egri' ? <Egri /> : <Hesap />}
    </div>
  )
}
