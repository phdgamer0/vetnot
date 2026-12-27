import { useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const say = (n: number, k = 1) => n.toLocaleString('tr-TR', { minimumFractionDigits: k, maximumFractionDigits: k })

/** R₀ ve bağışık oranı ile etkin üreme sayısını ve beş kuşaklık zinciri gösterir (şematik). */
export default function BulasmaZinciri() {
  const [r0, setR0] = useState(3)
  const [bagisik, setBagisik] = useState(0)
  const az = useReducedMotion()
  const re = r0 * (1 - bagisik / 100)

  const kusaklar = useMemo(() => {
    const L: number[] = [1]
    for (let i = 0; i < 4; i++) L.push(L[L.length - 1] * re)
    return L
  }, [re])

  const durum = re > 1.05 ? { ad: 'Salgın büyüyor', renk: 'var(--kotu)' } : re < 0.95 ? { ad: 'Salgın sönüyor', renk: 'var(--iyi)' } : { ad: 'Salgın sabit seyrediyor', renk: 'var(--c3)' }
  const enBuyuk = Math.max(...kusaklar, 1)

  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-[650] text-lg">Bulaşma zinciri: R₀ ve toplum bağışıklığı</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">
        R₀ hiç kimsenin bağışık olmadığı toplum için geçerlidir. Bağışık oranı arttıkça gerçek yayılmayı gösteren etkin üreme sayısı (Rₑ) düşer.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between text-sm font-[550]">
            <span>R₀ (temel üreme sayısı)</span>
            <span className="tabular-nums">{say(r0)}</span>
          </span>
          <input
            type="range" min={0.5} max={18} step={0.1} value={r0}
            onChange={(e) => setR0(+e.target.value)}
            className="mt-2 h-11 w-full accent-[var(--accent)]"
            aria-label="R sıfır değeri"
          />
        </label>
        <label className="block">
          <span className="flex justify-between text-sm font-[550]">
            <span>Bağışık kişi oranı</span>
            <span className="tabular-nums">%{bagisik}</span>
          </span>
          <input
            type="range" min={0} max={100} step={1} value={bagisik}
            onChange={(e) => setBagisik(+e.target.value)}
            className="mt-2 h-11 w-full accent-[var(--accent)]"
            aria-label="Bağışık kişi oranı"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {[['Kızamık', 15], ['COVID-19', 3.5], ['Ebola', 1.75], ['Mevsimsel grip', 1.4]].map(([ad, v]) => (
          <button key={ad as string} type="button" onClick={() => setR0(v as number)}
            className="dugme px-3 text-sm">{ad as string}</button>
        ))}
      </div>

      <div className="mt-4 rounded-[10px] border border-[var(--line)] bg-[var(--surface-2)] p-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-sm text-[var(--ink-2)]">Etkin üreme sayısı</span>
          <strong className="text-2xl tabular-nums" style={{ color: durum.renk }}>Rₑ = {say(re, 2)}</strong>
          <span className="text-sm font-[550]" style={{ color: durum.renk }}>{durum.ad}</span>
        </div>
        <p className="mt-1 text-sm text-[var(--ink-2)]">
          {re < 0.95
            ? 'Her hasta birden az kişiye bulaştırıyor, zincir kırılıyor.'
            : re > 1.05
              ? 'Her hasta birden fazla kişiye bulaştırıyor, vaka sayısı kuşaktan kuşağa katlanıyor.'
              : 'Her hasta ortalama bir kişiye bulaştırıyor, vaka sayısı değişmiyor.'}
        </p>
      </div>

      <ol className="mt-4 space-y-2" aria-label="Kuşaklara göre vaka sayısı">
        {kusaklar.map((n, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-sm text-[var(--ink-2)]">{i + 1}. kuşak</span>
            <span className="h-5 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]">
              <span
                className="block h-full rounded-full bg-[var(--accent)]"
                style={{ width: `${Math.max(2, (n / enBuyuk) * 100)}%`, transition: az ? 'none' : 'width .4s ease' }}
              />
            </span>
            <span className="w-16 shrink-0 text-right text-sm tabular-nums">
              {n < 10 ? say(n) : Math.round(n).toLocaleString('tr-TR')}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-[var(--ink-2)]">
        Hastalık düğmeleri derste verilen R₀ aralığının orta değerini seçer. Model şematiktir: her kuşakta vaka sayısı Rₑ ile çarpılır, duyarlı kişi tükenmesi hesaba katılmaz.
      </p>
    </div>
  )
}
