import { useState } from 'react'
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react'

const DILUSYONLAR = [2, 3, 4, 5, 6]

const USTLER = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']
function ust(n: number): string {
  return String(n)
    .split('')
    .map((k) => USTLER[Number(k)] ?? k)
    .join('')
}

function bilimsel(n: number): string {
  if (!isFinite(n) || n <= 0) return '0'
  const us = Math.floor(Math.log10(n))
  const kat = n / Math.pow(10, us)
  const yuvarlak = Math.round(kat * 100) / 100
  const katMetin = String(yuvarlak).replace('.', ',')
  return `${katMetin} × 10${ust(us)}`
}

export default function LabKoloniSayim() {
  const [us, setUs] = useState(2)
  const [hacim, setHacim] = useState(0.1)
  const [p1, setP1] = useState('320')
  const [p2, setP2] = useState('340')
  const [p3, setP3] = useState('300')

  const sayilar = [p1, p2, p3].map((v) => Number(v.replace(',', '.')))
  const gecerli = sayilar.every((s) => Number.isFinite(s) && s >= 0)
  const ortalama = gecerli ? (sayilar[0] + sayilar[1] + sayilar[2]) / 3 : 0
  const D = Math.pow(10, us)
  const N = gecerli ? (1 / hacim) * ortalama * D : 0
  const aralikta = ortalama >= 10 && ortalama <= 350

  const alan =
    'min-h-[40px] w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-sm text-[var(--ink)]'

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold mb-1">Koloni sayımı ve kob/mL hesabı</h4>
      <p className="text-sm text-[var(--ink-2)] mb-4">
        Bir dilüsyondan ekilen üç petrinin koloni sayısını girin; ortalama ve N = 1/V · X · D sonucu hesaplansın.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <span className="block text-sm font-medium mb-2">Dilüsyon</span>
            <div className="flex flex-wrap gap-2">
              {DILUSYONLAR.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setUs(d)}
                  aria-pressed={us === d}
                  className={`min-h-[40px] min-w-[60px] rounded-lg border px-2 text-sm ${
                    us === d
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                      : 'border-[var(--line)] bg-[var(--surface-2)]'
                  }`}
                >
                  10<sup>-{d}</sup>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium mb-2">Ekilen inokulum (V)</span>
            <div className="flex gap-2">
              {[0.1, 1].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHacim(h)}
                  aria-pressed={hacim === h}
                  className={`min-h-[40px] rounded-lg border px-3 text-sm ${
                    hacim === h
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                      : 'border-[var(--line)] bg-[var(--surface-2)]'
                  }`}
                >
                  {String(h).replace('.', ',')} mL
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="text-sm">
              1. petri
              <input className={alan} inputMode="numeric" value={p1} onChange={(e) => setP1(e.target.value)} />
            </label>
            <label className="text-sm">
              2. petri
              <input className={alan} inputMode="numeric" value={p2} onChange={(e) => setP2(e.target.value)} />
            </label>
            <label className="text-sm">
              3. petri
              <input className={alan} inputMode="numeric" value={p3} onChange={(e) => setP3(e.target.value)} />
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              setUs(2)
              setHacim(0.1)
              setP1('320')
              setP2('340')
              setP3('300')
            }}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 text-sm"
          >
            <RotateCcw size={16} aria-hidden="true" /> Slayttaki örneğe dön
          </button>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3" aria-live="polite">
          {gecerli ? (
            <>
              <p className="text-sm">
                Ortalama koloni sayısı (X): <strong>{ortalama.toFixed(1).replace('.', ',')}</strong>
              </p>
              <p className="mt-1 text-sm">
                Dilüsyonun ters logaritması (D): <strong>10<sup>{us}</sup></strong>
              </p>
              <p className="mt-2 text-sm">
                N = 1 / {String(hacim).replace('.', ',')} × {ortalama.toFixed(1).replace('.', ',')} × 10
                <sup>{us}</sup>
              </p>
              <p className="mt-2 text-base font-semibold">N ≈ {bilimsel(N)} kob/mL</p>
              <p
                className={`mt-3 flex items-start gap-2 rounded-lg border px-2 py-2 text-sm ${
                  aralikta
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)]'
                }`}
              >
                {aralikta ? (
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                )}
                {aralikta
                  ? 'Ortalama 10-350 aralığında; bu plaklar değerlendirmeye alınabilir.'
                  : 'Koloni sayısı 350\u2019den fazla ve 10\u2019dan az olmamalıdır; bu dilüsyon değerlendirmeye uygun değil.'}
              </p>
            </>
          ) : (
            <p className="text-sm text-[var(--ink-2)]">Üç petri için de sayı girin.</p>
          )}
        </div>
      </div>
    </div>
  )
}
