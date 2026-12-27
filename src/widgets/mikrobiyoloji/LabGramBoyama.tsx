import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'

type Renk = 'mor' | 'pembe' | 'renksiz'

type Basamak = {
  ad: string
  sure: string
  aciklama: string
  pozitif: Renk
  negatif: Renk
}

const BASAMAKLAR: Basamak[] = [
  {
    ad: 'Tespit edilmiş preparat',
    sure: 'ısı ile tespit',
    aciklama: 'Kültürden preparat hazırlanır, kurutulur ve ısı ile tespit edilir. Henüz boya yok.',
    pozitif: 'renksiz',
    negatif: 'renksiz',
  },
  {
    ad: 'Kristal viyolet',
    sure: '2-3 dakika',
    aciklama: 'Preparatın üzerine kristal viyolet dökülür. Her iki grup da mor boyanır.',
    pozitif: 'mor',
    negatif: 'mor',
  },
  {
    ad: 'Lugol solüsyonu (mordan)',
    sure: '1-2 dakika',
    aciklama: 'Boya dökülür, lugol konur. Renk değişmez; bu basamak mordan basamağıdır.',
    pozitif: 'mor',
    negatif: 'mor',
  },
  {
    ad: 'Absolut alkol ile dekolorasyon',
    sure: '10-15 saniye',
    aciklama: 'Ayrımın gerçekleştiği basamak. Gram negatif hücre boyayı bırakır ve renksiz kalır, Gram pozitif hücre moru tutar.',
    pozitif: 'mor',
    negatif: 'renksiz',
  },
  {
    ad: 'Safranin-eozin ya da sulu fuksin',
    sure: '30 saniye',
    aciklama: 'Karşıt boya, renksiz kalan Gram negatif hücreleri pembe-kırmızıya boyar. Sonra su ile yıkanıp kurutulur ve x100 büyütmede sedir yağı ile incelenir.',
    pozitif: 'mor',
    negatif: 'pembe',
  },
]

const DOLGU: Record<Renk, string> = {
  mor: 'var(--c5)',
  pembe: 'var(--c2)',
  renksiz: 'var(--surface)',
}

const RENK_ADI: Record<Renk, string> = {
  mor: 'mavi-mor',
  pembe: 'kırmızı-pembe',
  renksiz: 'renksiz',
}

export default function LabGramBoyama() {
  const [i, setI] = useState(0)
  const azAnimasyon = useReducedMotion()
  const b = BASAMAKLAR[i]
  const gecis = azAnimasyon ? undefined : 'fill .4s ease'

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold mb-1">Gram boyama simülasyonu</h4>
      <p className="text-sm text-[var(--ink-2)] mb-4">
        Basamakları ilerletin; solda Gram pozitif kok, sağda Gram negatif basilin aldığı renk değişir. Şematiktir.
      </p>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
        <svg
          viewBox="0 0 300 150"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label={`${b.ad} sonrası preparat görüntüsü`}
        >
          <rect x="4" y="4" width="142" height="142" rx="10" fill="var(--surface)" stroke="var(--line)" />
          <rect x="154" y="4" width="142" height="142" rx="10" fill="var(--surface)" stroke="var(--line)" />
          <text x="75" y="24" textAnchor="middle" fontSize="12" fill="var(--ink-2)">
            Gram pozitif kok
          </text>
          <text x="225" y="24" textAnchor="middle" fontSize="12" fill="var(--ink-2)">
            Gram negatif basil
          </text>
          {[
            [48, 56],
            [62, 68],
            [76, 56],
            [90, 70],
            [60, 86],
            [82, 94],
            [100, 84],
            [44, 76],
          ].map(([cx, cy], n) => (
            <circle key={n} cx={cx} cy={cy} r="8" fill={DOLGU[b.pozitif]} stroke="var(--line)" style={{ transition: gecis }} />
          ))}
          {[
            [188, 52, -14],
            [214, 70, 18],
            [240, 54, 6],
            [196, 88, 24],
            [232, 98, -8],
            [258, 80, 14],
          ].map(([cx, cy, r], n) => (
            <ellipse
              key={n}
              cx={cx}
              cy={cy}
              rx="15"
              ry="7"
              transform={`rotate(${r} ${cx} ${cy})`}
              fill={DOLGU[b.negatif]}
              stroke="var(--line)"
              style={{ transition: gecis }}
            />
          ))}
          <text x="75" y="134" textAnchor="middle" fontSize="12" fill="var(--ink-2)">
            {RENK_ADI[b.pozitif]}
          </text>
          <text x="225" y="134" textAnchor="middle" fontSize="12" fill="var(--ink-2)">
            {RENK_ADI[b.negatif]}
          </text>
        </svg>
      </div>

      <div className="mt-3 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2">
        <p className="text-sm font-semibold">
          {i + 1}. {b.ad} <span className="font-normal text-[var(--ink-2)]">({b.sure})</span>
        </p>
        <p className="mt-1 text-sm text-[var(--ink-2)]">{b.aciklama}</p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setI(Math.max(0, i - 1))}
          disabled={i === 0}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 text-sm disabled:opacity-40"
        >
          <ChevronLeft size={16} aria-hidden="true" /> Geri
        </button>
        <button
          type="button"
          onClick={() => setI(Math.min(BASAMAKLAR.length - 1, i + 1))}
          disabled={i === BASAMAKLAR.length - 1}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 text-sm font-medium disabled:opacity-40"
        >
          İleri <ChevronRight size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setI(0)}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 text-sm"
        >
          <RotateCcw size={16} aria-hidden="true" /> Başa dön
        </button>
        <span className="text-sm text-[var(--ink-2)]">
          {i + 1} / {BASAMAKLAR.length}
        </span>
      </div>
    </div>
  )
}
