import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'

type Tur = 'F+' | 'Hfr' | "F'"
const VERICI: { k: Tur; ad: string; acik: string }[] = [
  { k: 'F+', ad: 'F⁺', acik: 'F faktörü bağımsız plazmid' },
  { k: 'Hfr', ad: 'Hfr', acik: 'F faktörü kromozoma katılı' },
  { k: "F'", ad: "F'", acik: 'F plazmidi bir konak geni (a⁺) taşıyor' },
]
const METIN: Record<Tur, string[]> = {
  'F+': [
    'Verici F⁺, alıcı F⁻. Verici seks pilusu yapabilir.',
    'Seks pilusu alıcıya tutunur, konjugasyon köprüsü kurulur.',
    "F plazmidinin bir iplikçiği oriT'den kopar, 5' ucu önde alıcıya geçer. Vericideki iplikçik dönen çemberle tamamlanır.",
    'Alıcıda tamamlayıcı iplikçik sentezlenir, plazmid halkalaşır.',
    'Sonuç: iki hücre de F⁺. Alıcının kromozomu değişmedi.',
  ],
  Hfr: [
    'Verici Hfr, alıcı F⁻. Alıcı a⁻, vericinin kromozomu a⁺ genini taşıyor.',
    'Köprü kurulur.',
    "Aktarım kromozomdaki F'den başlar ve ardındaki kromozom genlerini sürükler.",
    'Gelen doğrusal parça, alıcı kromozomunun homolog bölgesiyle karşı karşıya gelir.',
    '',
  ],
  "F'": [
    "Verici F', alıcı F⁻. Plazmid a⁺ genini de taşıyor. Alıcı a⁻.",
    'Köprü kurulur.',
    "F' plazmidinin bir iplikçiği oriT'den kopup alıcıya geçer. a⁺ geni de onunla gider.",
    'Alıcıda tamamlayıcı iplikçik sentezlenir, plazmid halkalaşır.',
    "Sonuç: alıcı F' oldu. a⁺ geni plazmidde, a⁻ geni kromozomda: hücre a⁺/a⁻.",
  ],
}
const SORU: Record<Tur, { d: number; s: string[] }> = {
  'F+': { d: 0, s: ['F⁺ olur', 'F⁻ kalır', "F' olur"] },
  Hfr: { d: 1, s: ['F⁺ olur', 'F⁻ kalır, gen kazanabilir', "F' olur"] },
  "F'": { d: 2, s: ['F⁺ olur, gen almaz', 'F⁻ kalır', "F' olur, a⁺ genini alır"] },
}

export default function Konjugasyon() {
  const az = useReducedMotion()
  const [v, setV] = useState<Tur>('F+')
  const [adim, setAdim] = useState(0)
  const [rek, setRek] = useState(true)
  const [tahmin, setTahmin] = useState<number | null>(null)
  const sec = (k: Tur) => { setV(k); setAdim(0); setTahmin(null) }
  const t = az ? { duration: 0 } : { duration: 0.7, ease: 'easeInOut' as const }
  const son = adim === 4
  const metin = v === 'Hfr' && son
    ? rek ? 'Rekombinasyon oldu: a⁺ alıcının kromozomuna girdi. Alıcı a⁺ oldu, ama F⁻ kaldı.' : 'Rekombinasyon olmadı: parça kromozoma katılmadı. Alıcı a⁻ ve F⁻ kaldı.'
    : METIN[v][adim]
  const plazmid = v !== 'Hfr'
  const aliciAd = son ? (v === 'F+' ? 'F⁺' : v === 'Hfr' ? 'F⁻' : "F'") : 'F⁻'
  const aliciGen = v === 'F+' ? '' : !son ? 'a⁻' : v === 'Hfr' ? (rek ? 'a⁺' : 'a⁻') : 'a⁺/a⁻'
  const geldi = adim >= 2

  return (
    <div className="space-y-4 text-[var(--ink)]">
      <div>
        <h4 className="text-lg font-semibold">Konjugasyon simülasyonu</h4>
        <p className="mt-1 text-sm text-[var(--ink-2)]">Vericiyi seç, sonucu tahmin et, sonra adımları izle. Şematiktir, ölçekli değildir.</p>
      </div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Verici hücre">
        {VERICI.map((x) => (
          <button key={x.k} type="button" aria-pressed={v === x.k} onClick={() => sec(x.k)}
            className={`min-h-[44px] rounded-lg border px-2 py-2 text-center ${v === x.k ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>
            <span className="block text-base font-bold">{x.ad}</span><span className="hidden text-xs text-[var(--ink-2)] sm:block">{x.acik}</span>
          </button>
        ))}
      </div>

      <svg viewBox="0 0 400 236" className="mx-auto block h-auto w-full max-w-[520px]" role="img" aria-label={`${v} verici, alıcı ${aliciAd}. ${metin}`}>
        <rect x="8" y="34" width="150" height="166" rx="46" fill="var(--c2-soft)" stroke="var(--c2)" strokeWidth="2.5" />
        <rect x="242" y="34" width="150" height="166" rx="46" fill="var(--c5-soft)" stroke="var(--c5)" strokeWidth="2.5" />
        <motion.g initial={false} animate={{ opacity: adim >= 1 && adim < 4 ? 1 : 0.0 }} transition={t}>
          <path d="M156 66H244M156 86H244" stroke="var(--c2)" strokeWidth="2.5" />
        </motion.g>
        <motion.path initial={false} animate={{ opacity: adim === 0 || adim === 4 ? 1 : 0 }} transition={t} d="M156 66H190V86H156" fill="none" stroke="var(--c2)" strokeWidth="2.5" />
        {v !== 'Hfr' && <motion.path initial={false} animate={{ opacity: adim === 4 ? 1 : 0 }} transition={t} d="M244 66H214V86H244" fill="none" stroke="var(--c5)" strokeWidth="2.5" />}
        {/* kromozomlar */}
        <circle cx="83" cy="146" r="36" fill="none" stroke="var(--ink-2)" strokeWidth="4" />
        <circle cx="317" cy="146" r="36" fill="none" stroke="var(--ink-2)" strokeWidth="4" />
        {v === 'Hfr' && <path d="M57 121A36 36 0 0 1 109 121" fill="none" stroke="var(--c4)" strokeWidth="6" />}
        {v === 'Hfr' && <circle cx="119" cy="146" r="7" fill="var(--c3)" />}
        {v === 'Hfr' && <text x="98" y="151" fontSize="15" fontWeight="700" fill="var(--ink)" textAnchor="middle">a⁺</text>}
        {v !== 'F+' && <circle cx="281" cy="146" r="7" fill={v === 'Hfr' && son && rek ? 'var(--c3)' : 'var(--surface)'} stroke="var(--c3)" strokeWidth="2.5" />}
        {v !== 'F+' && <text x="304" y="151" fontSize="15" fontWeight="700" fill="var(--ink)" textAnchor="middle">{v === 'Hfr' && son && rek ? 'a⁺' : 'a⁻'}</text>}
        {/* verici plazmidi */}
        {plazmid && <><circle cx="110" cy="76" r="18" fill="none" stroke="var(--c4)" strokeWidth="5" />{v === "F'" && <circle cx="92" cy="76" r="6" fill="var(--c3)" />}</>}
        {/* aktarılan */}
        {plazmid ? (
          <>
            <motion.path d="M128 76H290" fill="none" stroke="var(--c4)" strokeWidth="4" strokeDasharray="8 5" initial={false} animate={{ pathLength: adim === 2 ? 1 : 0, opacity: adim === 2 ? 1 : 0 }} transition={t} />
            <motion.g initial={false} animate={{ opacity: adim >= 3 ? 1 : 0, scale: adim >= 3 ? 1 : 0.6 }} style={{ transformOrigin: '300px 76px' }} transition={t}>
              <circle cx="300" cy="76" r="18" fill="none" stroke="var(--c4)" strokeWidth="5" />{v === "F'" && <circle cx="318" cy="76" r="6" fill="var(--c3)" />}
            </motion.g>
          </>
        ) : (
          <motion.g initial={false} animate={{ x: geldi ? 0 : -180, opacity: geldi && !(son && rek) ? 1 : 0 }} transition={t}>
            <path d="M270 76H336" stroke="var(--ink-2)" strokeWidth="5" /><path d="M322 76H344" stroke="var(--c4)" strokeWidth="6" /><circle cx="290" cy="76" r="7" fill="var(--c3)" /><text x="290" y="102" fontSize="15" fontWeight="700" fill="var(--ink)" textAnchor="middle">a⁺</text>
          </motion.g>
        )}
        <text x="83" y="24" fontSize="16" fontWeight="700" fill="var(--ink)" textAnchor="middle">Verici: {VERICI.find((x) => x.k === v)!.ad}</text>
        <text x="317" y="24" fontSize="16" fontWeight="700" fill="var(--ink)" textAnchor="middle">Alıcı: {aliciAd} {aliciGen}</text>
        <g fontSize="14" fill="var(--ink-2)"><rect x="60" y="214" width="16" height="6" fill="var(--c4)" /><text x="82" y="222">F faktörü</text><rect x="170" y="214" width="16" height="6" fill="var(--ink-2)" /><text x="192" y="222">kromozom</text><circle cx="286" cy="217" r="6" fill="var(--c3)" /><text x="298" y="222">a geni</text></g>
      </svg>

      <p aria-live="polite" className="min-h-[4.6em] rounded-lg bg-[var(--surface-2)] p-3 text-[0.95rem]"><strong>{adim + 1} / 5.</strong> {metin}</p>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={!adim} onClick={() => setAdim(adim - 1)} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 disabled:opacity-50"><ChevronLeft size={18} aria-hidden /> Geri</button>
        <button type="button" disabled={son} onClick={() => setAdim(adim + 1)} className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[var(--accent)] px-4 font-medium text-[var(--accent-ust)] disabled:opacity-50">İleri <ChevronRight size={18} aria-hidden /></button>
        <button type="button" onClick={() => sec(v)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3"><RotateCcw size={16} aria-hidden /> Baştan</button>
      </div>
      {v === 'Hfr' && (
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[0.95rem]">
          <input type="checkbox" checked={rek} onChange={(e) => setRek(e.target.checked)} className="h-5 w-5 accent-[var(--accent)]" /> Homolog rekombinasyon gerçekleşsin
        </label>
      )}

      <fieldset className="rounded-lg border border-[var(--line)] p-3">
        <legend className="px-1 text-sm font-medium">Tahminin: alıcı sonunda ne olur?</legend>
        <div className="flex flex-wrap gap-2">
          {SORU[v].s.map((s, i) => {
            const goster = tahmin !== null && (i === tahmin || i === SORU[v].d)
            return (
              <button key={s} type="button" onClick={() => setTahmin(i)} disabled={tahmin !== null}
                className="min-h-[44px] rounded-lg border px-3 text-sm" style={{ borderColor: goster ? (i === SORU[v].d ? 'var(--iyi)' : 'var(--kotu)') : 'var(--line)', background: goster ? (i === SORU[v].d ? 'var(--iyi-soft)' : 'var(--kotu-soft)') : 'var(--surface)' }}>{s}</button>
            )
          })}
        </div>
        {tahmin !== null && <p aria-live="polite" className="mt-2 text-sm">{tahmin === SORU[v].d ? 'Doğru. Adımları izleyerek nedenini gör.' : 'Yanlış. Doğru yanıt yeşil. Adımları izleyerek nedenini gör.'}</p>}
      </fieldset>
    </div>
  )
}
