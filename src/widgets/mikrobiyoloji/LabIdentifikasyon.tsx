import { useState } from 'react'

type Test = {
  ad: string
  grup: 'Gram negatif ayrımı' | 'Gram pozitif ayrımı' | 'Genel'
  arar: string
  pozitif: string
  negatif: string
  pozitifRenk: string
  negatifRenk: string
  bicim: 'tup' | 'lam'
  /** Yalnız pozitif sonuçta çizilen ek işaret. */
  ek?: 'halka' | 'pihti' | 'kabarcik'
}

/** Sarımsı besiyeri; koyu temada da açık kalsın diye karışım. */
const SARI = 'color-mix(in srgb, var(--c3) 38%, white)'

const TESTLER: Test[] = [
  {
    ad: 'Üreaz',
    grup: 'Genel',
    arar: 'Üreyi hidrolize ederek amonyak oluşturma yeteneği',
    pozitif: 'Amonyak oluşur, pH yükselir, besiyeri pembeleşir',
    negatif: 'Besiyeri sarı-turuncu kalır',
    pozitifRenk: 'var(--c4)',
    negatifRenk: 'var(--c3)',
    bicim: 'tup',
  },
  {
    ad: 'Oksidaz',
    grup: 'Genel',
    arar: 'Hücre içi oksidaz (sitokrom C oksidaz) enziminin varlığı',
    pozitif: 'Sitokrom oksidaz var, koyu mor renk oluşur',
    negatif: 'Sitokrom oksidaz saptanmaz, renk oluşmaz',
    pozitifRenk: 'var(--c1)',
    negatifRenk: 'var(--surface-2)',
    bicim: 'lam',
  },
  {
    ad: 'İndol',
    grup: 'Gram negatif ayrımı',
    arar: 'Triptofanaz enzimiyle triptofandan indol oluşturma',
    pozitif: 'İndol oluşur, üstte kırmızı halka görülür',
    negatif: 'İndol oluşmaz, halka sarı kalır',
    pozitifRenk: SARI,
    negatifRenk: SARI,
    bicim: 'tup',
    ek: 'halka',
  },
  {
    ad: 'Metil kırmızısı (MR)',
    grup: 'Gram negatif ayrımı',
    arar: 'Glukoz fermentasyonunda organik asit son ürünü',
    pozitif: 'Organik asit oluşmuş, renk kırmızı',
    negatif: 'Organik asit saptanmaz, renk sarı',
    pozitifRenk: 'var(--c4)',
    negatifRenk: SARI,
    bicim: 'tup',
  },
  {
    ad: 'Voges-Proskauer (VP)',
    grup: 'Gram negatif ayrımı',
    arar: 'Glukoz fermentasyonunda nötral son ürün asetoin',
    pozitif: 'Asetoin oluşmuş, renk kırmızı',
    negatif: 'Asetoin saptanmaz, kırmızı renk oluşmaz',
    pozitifRenk: 'var(--c4)',
    negatifRenk: SARI,
    bicim: 'tup',
  },
  {
    ad: 'Sitrat',
    grup: 'Gram negatif ayrımı',
    arar: 'Sitratın tek karbon kaynağı olarak kullanılması',
    pozitif: 'Mavi renk (Prusya mavisi)',
    negatif: 'Besiyerinin orijinal yeşil rengi değişmez',
    pozitifRenk: 'var(--c5)',
    negatifRenk: 'var(--c6)',
    bicim: 'tup',
  },
  {
    ad: 'Katalaz',
    grup: 'Gram pozitif ayrımı',
    arar: 'Hidrojen peroksiti su ve oksijene parçalayan katalaz enzimi',
    pozitif: 'Hidrojen peroksit damlatılınca kabarcıklar çıkar',
    negatif: 'Kabarcık çıkmaz',
    pozitifRenk: 'var(--surface-2)',
    negatifRenk: 'var(--surface-2)',
    bicim: 'lam',
    ek: 'kabarcik',
  },
  {
    ad: 'Koagülaz',
    grup: 'Gram pozitif ayrımı',
    arar: 'Fibrinojeni fibrine çevirip plazmayı pıhtılaştıran enzim',
    pozitif: 'Sulandırılmış plazma pıhtılaşır',
    negatif: 'Plazma sıvı kalır',
    pozitifRenk: SARI,
    negatifRenk: SARI,
    bicim: 'tup',
    ek: 'pihti',
  },
  {
    ad: 'Eskülin ayrışması',
    grup: 'Gram pozitif ayrımı',
    arar: 'Bir glikozid olan eskülinin enzimlerle hidrolizi',
    pozitif: 'Eskülin ayrışır, besiyeri koyu kahverengi-siyah olur',
    negatif: 'Eskülin ayrışmaz, renk koyulaşmaz',
    pozitifRenk: 'color-mix(in srgb, var(--c3) 25%, black)',
    negatifRenk: SARI,
    bicim: 'tup',
  },
]

export default function LabIdentifikasyon() {
  const [secili, setSecili] = useState(0)
  const [pozitif, setPozitif] = useState(true)
  const t = TESTLER[secili]
  const renk = pozitif ? t.pozitifRenk : t.negatifRenk

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold mb-1">Biyokimyasal test paneli</h4>
      <p className="text-sm text-[var(--ink-2)] mb-4">
        Bir test seç, pozitif ve negatif sonucu karşılaştır. Görseller şematiktir; renkler gerçek
        tüp ve lamların rengine yakındır.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {TESTLER.map((test, n) => (
          <button
            key={test.ad}
            type="button"
            onClick={() => setSecili(n)}
            aria-pressed={secili === n}
            className={`min-h-[40px] rounded-lg border px-3 text-sm ${
              secili === n
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold'
                : 'border-[var(--line)] bg-[var(--surface-2)]'
            }`}
          >
            {test.ad}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
          <svg viewBox="0 0 220 180" className="w-full max-w-[220px] mx-auto" role="img" aria-label={`${t.ad} testi, ${pozitif ? 'pozitif' : 'negatif'} görünüm, şematik`}>
            {t.bicim === 'tup' ? (
              <>
                <path
                  d="M86 16 h48 v120 a24 24 0 0 1 -48 0 z"
                  fill="var(--surface)"
                  stroke="var(--line)"
                  strokeWidth="2"
                />
                <path d="M88 70 h44 v66 a22 22 0 0 1 -44 0 z" fill={renk} opacity="0.85" />
                {pozitif && t.ek === 'halka' && <rect x="88" y="70" width="44" height="14" fill="var(--c4)" />}
                {pozitif && t.ek === 'pihti' && (
                  <path d="M90 122 q8 -10 18 -4 q12 -8 22 4 v14 a20 20 0 0 1 -40 0 z" fill="color-mix(in srgb, var(--c3) 10%, white)" stroke="var(--c3)" strokeWidth="2" />
                )}
                <rect x="82" y="10" width="56" height="10" rx="5" fill="var(--surface-2)" stroke="var(--line)" />
              </>
            ) : (
              <>
                <rect x="30" y="40" width="160" height="90" rx="6" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
                <circle cx="110" cy="85" r="26" fill={renk} opacity="0.85" stroke="var(--line)" />
                {pozitif &&
                  t.ek === 'kabarcik' &&
                  [[100, 76, 4], [114, 72, 5], [122, 86, 4], [106, 90, 6], [94, 92, 3], [116, 99, 4], [104, 102, 3]].map(([x, y, r]) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="var(--surface)" stroke="var(--ink-2)" />
                  ))}
              </>
            )}
          </svg>
          <p className="mt-2 text-center text-sm font-semibold">{pozitif ? 'Pozitif' : 'Negatif'}</p>
          <div className="mt-2 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setPozitif(true)}
              aria-pressed={pozitif}
              className={`min-h-[40px] rounded-lg border px-3 text-sm ${
                pozitif ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold' : 'border-[var(--line)] bg-[var(--surface)]'
              }`}
            >
              Pozitif
            </button>
            <button
              type="button"
              onClick={() => setPozitif(false)}
              aria-pressed={!pozitif}
              className={`min-h-[40px] rounded-lg border px-3 text-sm ${
                !pozitif ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold' : 'border-[var(--line)] bg-[var(--surface)]'
              }`}
            >
              Negatif
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3" aria-live="polite">
          <p className="text-sm">
            <span className="text-[var(--ink-2)]">Kullanım alanı:</span> {t.grup}
          </p>
          <p className="mt-2 text-sm">
            <span className="text-[var(--ink-2)]">Ne arar:</span> {t.arar}
          </p>
          <p className="mt-2 text-sm">
            <span className="text-[var(--ink-2)]">Seçili sonuç:</span>{' '}
            <strong>{pozitif ? t.pozitif : t.negatif}</strong>
          </p>
        </div>
      </div>
    </div>
  )
}
