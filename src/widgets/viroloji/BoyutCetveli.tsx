import { useState } from 'react'

type Oge = { ad: string; nm: number; not: string; tur: 'virus' | 'diger' }

/** Slaytta verilen büyüklükleri logaritmik cetvelde karşılaştırır. */
const OGELER: Oge[] = [
  { ad: 'Parvovirus (en küçük virüs)', nm: 20, not: '13-27 nm', tur: 'virus' },
  { ad: 'Circoviridae', nm: 20, not: '17-23 nm virion', tur: 'virus' },
  { ad: 'Picornaviridae', nm: 30, not: '30 nm virion', tur: 'virus' },
  { ad: 'Hepadnaviridae', nm: 42, not: '42 nm virion', tur: 'virus' },
  { ad: 'Papillomaviridae', nm: 52, not: '50-55 nm virion', tur: 'virus' },
  { ad: 'Adenoviridae', nm: 80, not: '70-90 nm virion', tur: 'virus' },
  { ad: 'Orthomyxoviridae', nm: 100, not: '80-120 nm virion', tur: 'virus' },
  { ad: 'Rhabdoviridae', nm: 180, not: '75 x 180 nm, mermi biçimli', tur: 'virus' },
  { ad: 'Paramyxoviridae', nm: 225, not: '150-300 nm virion', tur: 'virus' },
  { ad: 'Poxviridae', nm: 300, not: '200 x 300 nm, ışık mikroskobunda görülebilir', tur: 'virus' },
  { ad: 'Filoviridae', nm: 800, not: '80 x 800 nm, ipliksi', tur: 'virus' },
  { ad: 'Mimivirus (en büyük virüs)', nm: 750, not: '750 nm', tur: 'virus' },
  { ad: 'Filtre poru', nm: 220, not: 'Virüsler geçer, bakteriler geçmez', tur: 'diger' },
  { ad: 'Işık mikroskobu sınırı', nm: 300, not: '300 nm altı ışık mikroskobunda görülmez', tur: 'diger' },
]

const EN_AZ = 10, EN_COK = 1000
const yer = (nm: number) => ((Math.log10(nm) - Math.log10(EN_AZ)) / (Math.log10(EN_COK) - Math.log10(EN_AZ))) * 100

export default function BoyutCetveli() {
  const [secili, setSecili] = useState(OGELER[0].ad)
  const s = OGELER.find((o) => o.ad === secili)!

  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-[650] text-lg">Virüs büyüklükleri cetveli</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">
        Virüs büyüklükleri nanometre ile ölçülür (1 nm = 10⁻⁹ m). Bir aile seç, ölçeğin neresine düştüğünü gör. Cetvel logaritmiktir.
      </p>

      <div className="mt-4">
        <div className="relative h-24">
          <div className="absolute inset-x-0 top-10 h-2 rounded-full bg-[var(--surface-2)]" />
          <div
            className="absolute top-10 h-2 rounded-full bg-[var(--accent-soft)]"
            style={{ left: `${yer(20)}%`, width: `${yer(500) - yer(20)}%` }}
            title="Virüslerin genel aralığı: 20-500 nm"
          />
          {OGELER.map((o) => {
            const aktif = o.ad === secili
            return (
              <button
                key={o.ad}
                type="button"
                onClick={() => setSecili(o.ad)}
                aria-pressed={aktif}
                title={`${o.ad}: ${o.not}`}
                className="absolute top-4 -ml-5 grid h-14 w-10 place-items-center"
                style={{ left: `${yer(o.nm)}%` }}
              >
                <span
                  className="block rounded-full border-2"
                  style={{
                    width: aktif ? 20 : 12,
                    height: aktif ? 20 : 12,
                    background: o.tur === 'virus' ? 'var(--accent)' : 'var(--surface)',
                    borderColor: o.tur === 'virus' ? 'var(--accent)' : 'var(--ink-2)',
                  }}
                />
                <span className="sr-only">{o.ad}</span>
              </button>
            )
          })}
          {[10, 100, 1000].map((n) => (
            <span key={n} className="absolute top-16 -translate-x-1/2 text-xs text-[var(--ink-2)]" style={{ left: `${yer(n)}%` }}>
              {n} nm
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface-2)] p-3">
        <strong>{s.ad}</strong>
        <p className="text-sm text-[var(--ink-2)]">{s.not}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {OGELER.map((o) => (
          <button
            key={o.ad}
            type="button"
            onClick={() => setSecili(o.ad)}
            aria-pressed={o.ad === secili}
            className={'dugme h-10 min-h-10 px-3 text-sm' + (o.ad === secili ? ' dugme-ana' : '')}
          >
            {o.ad.replace(/ \(.*\)/, '')}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-[var(--ink-2)]">
        Aralık veren değerlerde cetvelde orta nokta gösterilir. Genel virüs aralığı 20-500 nm olarak açık renkle işaretlidir.
      </p>
    </div>
  )
}
