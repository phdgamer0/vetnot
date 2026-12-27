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
}

const TESTLER: Test[] = [
  {
    ad: 'Üreaz',
    grup: 'Genel',
    arar: 'Üreyi hidrolize ederek amonyak oluşturma yeteneği',
    pozitif: 'Amonyak oluşur, pH yükselir',
    negatif: 'Besiyerinde değişiklik olmaz',
    pozitifRenk: 'var(--c2)',
    negatifRenk: 'var(--c6-soft)',
    bicim: 'tup',
  },
  {
    ad: 'Oksidaz',
    grup: 'Genel',
    arar: 'Hücre içi oksidaz (sitokrom C oksidaz) enziminin varlığı',
    pozitif: 'Aerobik bakteride sitokrom oksidaz sistemi var',
    negatif: 'Sitokrom oksidaz saptanmaz',
    pozitifRenk: 'var(--c5)',
    negatifRenk: 'var(--surface-2)',
    bicim: 'lam',
  },
  {
    ad: 'İndol',
    grup: 'Gram negatif ayrımı',
    arar: 'Triptofanaz enzimiyle triptofandan indol oluşturma',
    pozitif: 'İndol oluşur',
    negatif: 'İndol oluşmaz',
    pozitifRenk: 'var(--c2)',
    negatifRenk: 'var(--c6-soft)',
    bicim: 'tup',
  },
  {
    ad: 'Metil kırmızısı (MR)',
    grup: 'Gram negatif ayrımı',
    arar: 'Glukoz fermentasyonunda organik asit son ürünü',
    pozitif: 'Organik asit oluşmuş',
    negatif: 'Organik asit saptanmaz',
    pozitifRenk: 'var(--c2)',
    negatifRenk: 'var(--c6-soft)',
    bicim: 'tup',
  },
  {
    ad: 'Voges-Proskauer (VP)',
    grup: 'Gram negatif ayrımı',
    arar: 'Glukoz fermentasyonunda nötral son ürün asetoin',
    pozitif: 'Asetoin oluşmuş',
    negatif: 'Asetoin saptanmaz',
    pozitifRenk: 'var(--c2)',
    negatifRenk: 'var(--c6-soft)',
    bicim: 'tup',
  },
  {
    ad: 'Sitrat',
    grup: 'Gram negatif ayrımı',
    arar: 'Sitratın tek karbon kaynağı olarak kullanılması',
    pozitif: 'Mavi renk (Prusya mavisi)',
    negatif: 'Besiyerinin orijinal yeşil rengi değişmez',
    pozitifRenk: 'var(--c5)',
    negatifRenk: 'var(--c3)',
    bicim: 'tup',
  },
  {
    ad: 'Katalaz',
    grup: 'Gram pozitif ayrımı',
    arar: 'Hidrojen peroksiti su ve oksijene parçalayan katalaz enzimi',
    pozitif: 'Taze hidrojen peroksit damlatılınca reaksiyon görülür',
    negatif: 'Reaksiyon görülmez',
    pozitifRenk: 'var(--c1)',
    negatifRenk: 'var(--surface-2)',
    bicim: 'lam',
  },
  {
    ad: 'Koagülaz',
    grup: 'Gram pozitif ayrımı',
    arar: 'Fibrinojeni fibrine çevirip plazmayı pıhtılaştıran enzim',
    pozitif: 'Sulandırılmış plazma pıhtılaşır',
    negatif: 'Plazma sıvı kalır',
    pozitifRenk: 'var(--c1)',
    negatifRenk: 'var(--c6-soft)',
    bicim: 'tup',
  },
  {
    ad: 'Eskülin ayrışması',
    grup: 'Gram pozitif ayrımı',
    arar: 'Bir glikozid olan eskülinin enzimlerle hidrolizi',
    pozitif: 'Eskülin ayrışır',
    negatif: 'Eskülin ayrışmaz',
    pozitifRenk: 'var(--ink)',
    negatifRenk: 'var(--c6-soft)',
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
        Bir test seçin, pozitif ve negatif sonucu karşılaştırın. Görseller şematiktir; renkler yalnız iki sonucu ayırt
        etmek içindir.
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
                <rect x="82" y="10" width="56" height="10" rx="5" fill="var(--surface-2)" stroke="var(--line)" />
              </>
            ) : (
              <>
                <rect x="30" y="40" width="160" height="90" rx="6" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
                <circle cx="110" cy="85" r="26" fill={renk} opacity="0.85" stroke="var(--line)" />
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
