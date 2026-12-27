import { useState } from 'react'
import { useReducedMotion } from 'motion/react'

const KONSANTRASYONLAR = [0.5, 1, 2, 4, 8, 16, 32]

export default function LabMikOkuma() {
  // bulanikSayisi: soldan kaç tüpte üreme (bulanıklık) görülüyor
  const [bulanikSayisi, setBulanikSayisi] = useState(3)
  const azAnimasyon = useReducedMotion()

  const hepsiBulanik = bulanikSayisi >= KONSANTRASYONLAR.length
  const mik = hepsiBulanik ? null : KONSANTRASYONLAR[bulanikSayisi]

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold mb-1">Tüp dilüsyonda MİK okuma</h4>
      <p className="text-sm text-[var(--ink-2)] mb-4">
        Her tüpte antibiyotik konsantrasyonu iki kat artar. Kaydırıcıyla bulanık (üreme olan) tüp sayısını değiştirin ve
        MİK değerinin nasıl okunduğunu görün. Şematiktir.
      </p>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3">
        <svg viewBox="0 0 520 170" className="w-full" role="img" aria-label="Artan antibiyotik konsantrasyonu içeren tüp dizisi ve üreme durumu">
          {KONSANTRASYONLAR.map((k, i) => {
            const bulanik = i < bulanikSayisi
            const x = 14 + i * 62
            return (
              <g key={k}>
                <path
                  d={`M${x} 34 h40 v76 a20 20 0 0 1 -40 0 z`}
                  fill="var(--surface)"
                  stroke="var(--line)"
                  strokeWidth="2"
                />
                <path
                  d={`M${x + 2} 62 h36 v48 a18 18 0 0 1 -36 0 z`}
                  fill={bulanik ? 'var(--c4)' : 'var(--c3-soft)'}
                  opacity={bulanik ? 0.9 : 0.45}
                  style={{ transition: azAnimasyon ? undefined : 'fill .25s ease, opacity .25s ease' }}
                />
                <text x={x + 20} y="26" textAnchor="middle" fontSize="15" fill="var(--ink)">
                  {String(k).replace('.', ',')}
                </text>
                <text x={x + 20} y="150" textAnchor="middle" fontSize="15" fill="var(--ink-2)">
                  {bulanik ? 'üreme' : 'berrak'}
                </text>
              </g>
            )
          })}
          <text x="452" y="26" fontSize="15" fill="var(--ink-2)">
            µg/mL
          </text>
        </svg>
      </div>

      <label htmlFor="lab-mik-kaydirici" className="mt-4 block text-sm font-medium">
        Bulanık (üreme görülen) tüp sayısı: {bulanikSayisi}
      </label>
      <input
        id="lab-mik-kaydirici"
        type="range"
        min={0}
        max={KONSANTRASYONLAR.length}
        step={1}
        value={bulanikSayisi}
        onChange={(e) => setBulanikSayisi(Number(e.target.value))}
        className="mt-1 w-full accent-[var(--accent)]"
      />

      <div
        className="mt-3 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-2 text-sm"
        aria-live="polite"
      >
        {bulanikSayisi === 0 ? (
          <>
            Hiçbir tüpte üreme yok. Üremenin engellendiği en düşük konsantrasyon dizinin ilk tüpüdür:{' '}
            <strong>MİK = 0,5 µg/mL</strong> ya da daha düşük bir değerdir.
          </>
        ) : hepsiBulanik ? (
          <>Bütün tüplerde üreme sürüyor; denenen konsantrasyonların hiçbiri üremeyi engellememiş, MİK bu dizinin üstündedir.</>
        ) : (
          <>
            Üreme {String(KONSANTRASYONLAR[bulanikSayisi - 1]).replace('.', ',')} µg/mL'ye kadar sürüyor, ilk berrak tüp{' '}
            {String(mik).replace('.', ',')} µg/mL. Üremeyi önleyen en düşük konsantrasyon olduğu için{' '}
            <strong>MİK = {String(mik).replace('.', ',')} µg/mL</strong>.
          </>
        )}
      </div>

      <p className="mt-3 text-sm text-[var(--ink-2)]">
        Okumadan önce besiyeri kontrolüne bakılır: bakteri inoküle edilmemiş, yalnız besiyeri konmuş tüp berrak
        olmalıdır.
      </p>
    </div>
  )
}
