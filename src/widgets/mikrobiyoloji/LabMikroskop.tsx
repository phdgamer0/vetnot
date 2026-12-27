import { useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Droplet, Lightbulb, RotateCcw } from 'lucide-react'

const OKULERLER = [5, 7, 10, 15, 20, 25]
const OBJEKTIFLER: { deger: number; ad: string }[] = [
  { deger: 4, ad: 'scanning power' },
  { deger: 10, ad: 'low power' },
  { deger: 40, ad: 'high power' },
  { deger: 100, ad: 'immersiyon' },
]

type Hucre = { x: number; y: number; r: number; a: number }

export default function LabMikroskop() {
  const [okuler, setOkuler] = useState(10)
  const [objektif, setObjektif] = useState(40)
  const [netleme, setNetleme] = useState(-6)
  const [yag, setYag] = useState(false)
  const [isik, setIsik] = useState(true)
  const azAnimasyon = useReducedMotion()

  const buyutme = okuler * objektif
  const yagGerekli = objektif === 100
  const yagEksik = yagGerekli && !yag
  const yagFazla = !yagGerekli && yag

  // Büyütme arttıkça saha daralır: hücre sayısı azalır, hücreler büyür.
  const kat = objektif / 10
  const hucreler = useMemo<Hucre[]>(() => {
    const adet = Math.max(8, Math.round(30 / (objektif / 10)))
    const liste: Hucre[] = []
    let t = 7
    for (let i = 0; i < adet; i++) {
      t = (t * 1103515245 + 12345) % 2147483648
      const x = 40 + ((t >> 7) % 220)
      t = (t * 1103515245 + 12345) % 2147483648
      const y = 30 + ((t >> 7) % 140)
      t = (t * 1103515245 + 12345) % 2147483648
      liste.push({ x, y, r: 2 + ((t >> 9) % 3), a: (t >> 5) % 180 })
    }
    return liste
  }, [objektif])

  const bulanik = Math.min(6, Math.abs(netleme) / 2.2 + (yagEksik ? 3 : 0))
  const boy = Math.min(2.6, 0.8 + kat * 0.3)
  const parlaklik = isik ? 1 : 0.25
  const net = bulanik < 0.6 && !yagEksik

  let durum = 'Saha net. İncelemeye geçebilirsiniz.'
  if (!isik) durum = 'Işık kaynağı kapalı: saha karanlık görünür.'
  else if (yagEksik) durum = '100X immersiyon objektifinde sedir yağı olmadan görüntü netleşmez.'
  else if (bulanik >= 0.6) durum = 'Görüntü bulanık: mikrovida ile netlik ayarı yapın.'
  if (yagFazla && isik && net) durum = 'Saha net, ancak immersiyon yağı yalnız 100X objektifte kullanılır.'

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold mb-1">Büyütme ve netleme denemesi</h4>
      <p className="text-sm text-[var(--ink-2)] mb-4">
        Oküler ile objektifi seçin, gereken yerde sedir yağını ekleyin ve mikrovidayla netleyin. Saha şematiktir.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-4">
          <div>
            <span className="block text-sm font-medium mb-2">Oküler büyütmesi</span>
            <div className="flex flex-wrap gap-2">
              {OKULERLER.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOkuler(o)}
                  aria-pressed={okuler === o}
                  className={`min-h-[40px] min-w-[52px] rounded-lg border px-3 text-sm transition-colors ${
                    okuler === o
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                      : 'border-[var(--line)] bg-[var(--surface-2)]'
                  }`}
                >
                  {o}X
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium mb-2">Objektif</span>
            <div className="flex flex-wrap gap-2">
              {OBJEKTIFLER.map((o) => (
                <button
                  key={o.deger}
                  type="button"
                  onClick={() => setObjektif(o.deger)}
                  aria-pressed={objektif === o.deger}
                  className={`min-h-[40px] rounded-lg border px-3 text-left text-sm transition-colors ${
                    objektif === o.deger
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                      : 'border-[var(--line)] bg-[var(--surface-2)]'
                  }`}
                >
                  {o.deger}X
                  <span className="block text-[11px] text-[var(--ink-2)]">{o.ad}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="lab-mikroskop-netleme" className="block text-sm font-medium mb-1">
              Mikrovida (netlik)
            </label>
            <input
              id="lab-mikroskop-netleme"
              type="range"
              min={-10}
              max={10}
              step={1}
              value={netleme}
              onChange={(e) => setNetleme(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setYag(!yag)}
              aria-pressed={yag}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 text-sm ${
                yag ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface-2)]'
              }`}
            >
              <Droplet size={16} aria-hidden="true" /> Sedir yağı
            </button>
            <button
              type="button"
              onClick={() => setIsik(!isik)}
              aria-pressed={isik}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 text-sm ${
                isik ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface-2)]'
              }`}
            >
              <Lightbulb size={16} aria-hidden="true" /> Işık kaynağı
            </button>
            <button
              type="button"
              onClick={() => {
                setOkuler(10)
                setObjektif(40)
                setNetleme(-6)
                setYag(false)
                setIsik(true)
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 text-sm"
            >
              <RotateCcw size={16} aria-hidden="true" /> Sıfırla
            </button>
          </div>
        </div>

        <div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
            <svg viewBox="0 0 300 200" className="w-full" role="img" aria-label="Mikroskop sahasının şematik görüntüsü">
              <defs>
                <clipPath id="labmikroskop-saha">
                  <circle cx="150" cy="100" r="92" />
                </clipPath>
              </defs>
              <circle cx="150" cy="100" r="92" fill="var(--surface)" stroke="var(--line)" />
              <g
                clipPath="url(#labmikroskop-saha)"
                style={{
                  filter: `blur(${bulanik.toFixed(2)}px)`,
                  opacity: parlaklik,
                  transition: azAnimasyon ? undefined : 'filter .25s ease, opacity .25s ease',
                }}
              >
                {hucreler.map((h, i) => (
                  <ellipse
                    key={i}
                    cx={h.x}
                    cy={h.y}
                    rx={h.r * 1.6 * boy}
                    ry={h.r * boy}
                    transform={`rotate(${h.a} ${h.x} ${h.y})`}
                    fill="var(--c1)"
                    opacity="0.85"
                  />
                ))}
              </g>
              <circle cx="150" cy="100" r="92" fill="none" stroke="var(--line)" strokeWidth="2" />
            </svg>
            <p className="mt-2 text-center text-sm">
              Toplam büyütme:{' '}
              <strong>
                {okuler} × {objektif} = {buyutme}
              </strong>
            </p>
          </div>
          <p
            className={`mt-3 rounded-lg border px-3 py-2 text-sm ${
              net && isik
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-2)]'
            }`}
            role="status"
          >
            {durum}
          </p>
        </div>
      </div>
    </div>
  )
}
