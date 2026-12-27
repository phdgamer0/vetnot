import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { RotateCcw } from 'lucide-react'

type D = 'giris' | 'eklips' | 'montaj' | 'lizis' | 'profaj' | 'bolunme' | 'super' | 'uyari' | 'kayip'
type Secim = { ad: string; git: D }
const DURUM: Record<D, { ad: string; yol: 'ortak' | 'litik' | 'lizojenik'; metin: string; sec: Secim[] }> = {
  giris: { ad: 'Faj DNA’sı hücrede', yol: 'ortak', metin: 'Faj reseptörüne tutundu ve DNA’sını hücreye şırınga etti. Şimdi hangi yol?', sec: [{ ad: 'Litik yol', git: 'eklips' }, { ad: 'Lizojenik yol', git: 'profaj' }] },
  eklips: { ad: 'Eklips dönemi', yol: 'litik', metin: 'Faj DNA’sı çoğalıyor. Baş, kuyruk, levha ve fibriller ayrı ayrı sentezleniyor. Hücrede henüz olgun faj yok.', sec: [{ ad: 'Parçaları birleştir', git: 'montaj' }] },
  montaj: { ad: 'Olgunlaşma (montaj)', yol: 'litik', metin: 'Parçalar birleşti, olgun ve enfektif fajlar oluştu.', sec: [{ ad: 'Hücreyi parçala', git: 'lizis' }] },
  lizis: { ad: 'Lizis', yol: 'litik', metin: 'Bakteri parçalandı, fajlar dışarı çıktı. Katı besiyerinde plak, sıvı kültürde berraklaşma görülür.', sec: [] },
  profaj: { ad: 'Profaj', yol: 'lizojenik', metin: 'Faj DNA’sı bakteri genomuyla birleşti. Represör proteinler fajın çoğalmasını baskılıyor, hücre yaşıyor.', sec: [{ ad: 'Hücre bölünsün', git: 'bolunme' }, { ad: 'Aynı faj tekrar girsin', git: 'super' }, { ad: 'UV ışını ver', git: 'uyari' }, { ad: 'Profaj kaybolsun', git: 'kayip' }] },
  bolunme: { ad: 'Bölünme', yol: 'lizojenik', metin: 'Genom kopyalanırken profaj da kopyalandı. İki kardeş hücre de lizojenik.', sec: [{ ad: 'Bir hücreyle sürdür', git: 'profaj' }, { ad: 'UV ışını ver', git: 'uyari' }] },
  super: { ad: 'Süperenfeksiyon immünitesi', yol: 'lizojenik', metin: 'Hücredeki represör, yeni giren aynı fajı da baskıladı. İkinci faj çoğalamadı.', sec: [{ ad: 'Profaja dön', git: 'profaj' }, { ad: 'UV ışını ver', git: 'uyari' }] },
  uyari: { ad: 'Uyarım ve eksizyon', yol: 'litik', metin: 'recA proteini aracılığıyla represörler yıkıldı. Faj DNA’sı kromozomdan çıktı ve litik üreme başlıyor.', sec: [{ ad: 'Litik yolu izle', git: 'eklips' }] },
  kayip: { ad: 'İyileşme', yol: 'lizojenik', metin: 'Hücre profajını kaybetti. Artık fajlara karşı yeniden duyarlı ve tekrar lizojenik olabilir.', sec: [{ ad: 'Yeniden enfekte et', git: 'giris' }] },
}

function Faj({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${o})`}>
      <path d="M0 -20L11 -14V-2L0 4L-11 -2V-14Z" fill="var(--c4-soft)" stroke="var(--c4)" strokeWidth="2.5" />
      <path d="M0 4V20M-9 27L-5 18H5L9 27" fill="none" stroke="var(--c4)" strokeWidth="2.5" />
    </g>
  )
}
const Halka = ({ x, y, r, p }: { x: number; y: number; r: number; p?: boolean }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="none" stroke="var(--c5)" strokeWidth="5" />
    {p && <path d={`M${x - r * 0.7} ${y - r * 0.71}A${r} ${r} 0 0 1 ${x + r * 0.7} ${y - r * 0.71}`} fill="none" stroke="var(--c4)" strokeWidth="8" />}
  </>
)
const DNA = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}q5 -8 10 0t10 0t10 0`} fill="none" stroke="var(--c4)" strokeWidth="4" strokeLinecap="round" />

export default function LitikLizojenik() {
  const az = useReducedMotion()
  const [d, setD] = useState<D>('giris')
  const [iz, setIz] = useState<D[]>(['giris'])
  const s = DURUM[d]
  const git = (x: D) => { setD(x); setIz((l) => [...l, x].slice(-7)) }
  const bas = () => { setD('giris'); setIz(['giris']) }
  const renk = s.yol === 'litik' ? 'var(--c4)' : s.yol === 'lizojenik' ? 'var(--c2)' : 'var(--ink-2)'
  const zemin = s.yol === 'litik' ? 'var(--c4-soft)' : s.yol === 'lizojenik' ? 'var(--c2-soft)' : 'var(--surface-2)'
  return (
    <div className="space-y-4 text-[var(--ink)]">
      <div>
        <h4 className="text-lg font-semibold">Litik mi, lizojenik mi?</h4>
        <p className="mt-1 text-sm text-[var(--ink-2)]">Fajın yolunu sen seç. Her seçim hücrenin kaderini değiştirir. Şematiktir.</p>
      </div>
      <svg viewBox="0 0 400 220" className="mx-auto block h-auto w-full max-w-[440px]" role="img" aria-label={`${s.ad}. ${s.metin}`}>
        <motion.g key={d} initial={az ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} style={{ transformOrigin: '200px 110px' }}>
          {d === 'bolunme' ? (
            <>
              {[104, 296].map((x) => <g key={x}><rect x={x - 88} y="56" width="176" height="112" rx="54" fill="var(--c2-soft)" stroke="var(--c2)" strokeWidth="3" /><Halka x={x} y={114} r={32} p /></g>)}
            </>
          ) : d === 'lizis' ? (
            <>
              <path d="M96 72Q70 112 96 152M304 72Q330 112 304 152M126 54H170M230 54H276M126 170H176M236 170H274" fill="none" stroke="var(--c2)" strokeWidth="4" strokeLinecap="round" />
              {[[60, 50], [120, 112], [180, 100], [240, 120], [300, 108], [350, 60], [40, 168], [356, 172], [200, 30], [200, 190]].map(([x, y]) => <Faj key={`${x}-${y}`} x={x} y={y} o={0.85} />)}
            </>
          ) : (
            <>
              <rect x="70" y="48" width="260" height="140" rx="68" fill="var(--c2-soft)" stroke="var(--c2)" strokeWidth="3.5" />
              {(d === 'giris' || d === 'super') && <Faj x={200} y={22} o={0.95} />}
              {d === 'giris' && <><path d="M200 48V84" stroke="var(--c4)" strokeWidth="3" strokeDasharray="5 4" /><DNA x={186} y={100} /><Halka x={262} y={122} r={30} /></>}
              {d === 'eklips' && <>{[[110, 96], [150, 80], [210, 78], [118, 146], [168, 160]].map(([x, y]) => <DNA key={`${x}${y}`} x={x} y={y} />)}{[[250, 92], [282, 116], [252, 146]].map(([x, y]) => <path key={`${x}`} d={`M${x} ${y - 12}l10 6v12l-10 6l-10 -6v-12z`} fill="var(--c4-soft)" stroke="var(--c4)" strokeWidth="2.5" />)}{[[180, 110], [210, 126], [196, 146]].map(([x, y]) => <path key={x} d={`M${x} ${y}v18`} stroke="var(--c3)" strokeWidth="4" />)}</>}
              {d === 'montaj' && [[112, 108], [150, 84], [150, 144], [194, 112], [236, 84], [238, 146], [282, 112]].map(([x, y]) => <Faj key={`${x}-${y}`} x={x} y={y} o={0.85} />)}
              {(d === 'profaj' || d === 'super') && <><Halka x={236} y={120} r={42} p />{[[130, 96], [118, 128], [152, 142]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="var(--c3)" />)}<text x="136" y="172" fontSize="15" fill="var(--ink)" textAnchor="middle">represör</text></>}
              {d === 'super' && <DNA x={186} y={72} />}
              {d === 'uyari' && <><Halka x={236} y={120} r={42} /><circle cx="140" cy="112" r="24" fill="none" stroke="var(--c4)" strokeWidth="6" /><text x="140" y="160" fontSize="15" fill="var(--ink)" textAnchor="middle">faj DNA’sı</text><path d="M30 10L74 40M56 6L100 36M82 2L126 32" stroke="var(--c1)" strokeWidth="3.5" strokeDasharray="7 5" /><text x="26" y="40" fontSize="15" fontWeight="700" fill="var(--ink)" textAnchor="middle">UV</text></>}
              {d === 'kayip' && <Halka x={200} y={118} r={42} />}
            </>
          )}
        </motion.g>
      </svg>
      <div aria-live="polite" className="min-h-[7em] rounded-lg p-3" style={{ background: zemin, borderLeft: `4px solid ${renk}` }}>
        <p className="font-semibold">{s.ad}</p>
        <p className="mt-1 text-[0.95rem]">{s.metin}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {s.sec.map((x) => <button key={x.ad} type="button" onClick={() => git(x.git)} className="min-h-[44px] rounded-lg bg-[var(--accent)] px-4 text-[0.95rem] font-medium text-[var(--accent-ust)]">{x.ad}</button>)}
        <button type="button" onClick={bas} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3"><RotateCcw size={16} aria-hidden /> Baştan</button>
      </div>
      <p className="text-sm text-[var(--ink-2)]">İzlenen yol: {iz.map((x) => DURUM[x].ad).join(' → ')}</p>
    </div>
  )
}
