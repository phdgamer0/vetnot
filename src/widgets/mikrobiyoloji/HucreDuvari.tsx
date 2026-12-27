import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Tip = 'pozitif' | 'negatif'
type Senaryo = 'yok' | 'lizozim' | 'dusuk' | 'yuksek'
type Katman = { id: string; ad: string; yapi: string; gorev: string }

const KATMAN: Record<Tip, Katman[]> = {
  pozitif: [
    { id: 'teikoik', ad: 'Teikoik ve lipoteikoik asit', yapi: 'Ribitol ve gliserol', gorev: 'Tutunmayı sağlar, başlıca yüzey antijenidir, faj reseptörü taşır, bakteriyi lizozimden korur.' },
    { id: 'pg', ad: 'Peptidoglikan (kalın)', yapi: 'Duvar kuru ağırlığının yaklaşık %50\'si (%40-80)', gorev: 'Sertlik ve şekil verir, ozmotik hasardan korur.' },
    { id: 'zar', ad: 'Sitoplazmik membran', yapi: 'Fosfolipid tabaka ve proteinler', gorev: 'Solunum enzimlerini ve duvar sentezi yapan PBP\'leri taşır.' },
  ],
  negatif: [
    { id: 'lps', ad: 'Lipopolisakkarit (LPS)', yapi: 'Lipid A, kor polisakkariti, O polisakkariti', gorev: 'Lipid A endotoksindir, O polisakkariti antijenik özelliği verir.' },
    { id: 'dis', ad: 'Dış membran ve porinler', yapi: 'Fosfolipid, LPS, porin, OmpA', gorev: 'Safra tuzu ve hidrolitik enzimlerden korur; porinler şeker, amino asit, vitamin ve antibiyotik geçirir.' },
    { id: 'pg', ad: 'Peptidoglikan (ince)', yapi: 'Duvar kuru ağırlığının %5-10\'u', gorev: 'Hücrenin sert yapısını sağlar. Dış membrana lipoprotein ile bağlanır.' },
    { id: 'peri', ad: 'Periplazmik aralık', yapi: 'Dış membran ile sitoplazmik membran arası', gorev: 'Bağlayıcı moleküller, alkalin fosfataz, beta-laktamaz gibi enzimler burada bulunur.' },
    { id: 'zar', ad: 'Sitoplazmik (iç) membran', yapi: 'Fosfolipid tabaka ve proteinler', gorev: 'Solunum ve duvar sentezi enzimlerini taşır.' },
  ],
}
const SENARYO: { id: Senaryo; ad: string }[] = [
  { id: 'yok', ad: 'Etki yok' }, { id: 'lizozim', ad: 'Lizozim' }, { id: 'dusuk', ad: 'Beta-laktam' }, { id: 'yuksek', ad: 'Beta-laktam, yüksek doz' },
]
const SONUC: Record<Exclude<Senaryo, 'yok'>, Record<Tip, { et: boolean; m: string }>> = {
  lizozim: {
    pozitif: { et: true, m: 'Lizozim NAMA ile NAGA arasındaki beta 1-4 bağına saldırır. Gram pozitif bakteriler lizozime daha duyarlıdır. Duvarını yitiren hücreye protoplast denir.' },
    negatif: { et: false, m: 'Gram negatif bakteri lizozime daha az duyarlıdır; peptidoglikanı dış membranın altındadır. Duvar yitirilirse geriye dış membran kalıntısı taşıyan sferoplast kalır.' },
  },
  dusuk: {
    pozitif: { et: false, m: 'Bakterinin beta-laktamazı hücre dışına salınır ve ilacı parçalar. Ama enzim ortama dağıldığı için tüketilebilir: yüksek dozu dene.' },
    negatif: { et: false, m: 'Beta-laktamaz periplazmik aralıkta yoğun hâlde bekler. İlaç, aynı bölgedeki PBP\'ye bağlanamadan parçalanır.' },
  },
  yuksek: {
    pozitif: { et: true, m: 'Yüksek doz, dışarı salınmış enzimi tüketir. Kalan ilaç PBP\'ye bağlanır, duvar sentezi durur.' },
    negatif: { et: false, m: 'Enzim duvarın içinde korunur ve yoğundur. Doz artırılsa da tükenmez, duvar sentezi bozulmaz.' },
  },
}

export default function HucreDuvari() {
  const [tip, setTip] = useState<Tip>('pozitif')
  const [sec, setSec] = useState('pg')
  const [sen, setSen] = useState<Senaryo>('yok')
  const az = useReducedMotion()
  const L = KATMAN[tip]; const k = L.find((x) => x.id === sec) ?? L[0]
  const poz = tip === 'pozitif'
  const op = (id: string) => (sec === id ? 1 : 0.62)
  const vur = (id: string) => (sec === id ? 4 : 2)
  const sonuc = sen === 'yok' ? null : SONUC[sen][tip]
  const kirik = !!sonuc?.et
  const bas = (y: number) => Array.from({ length: 16 }, (_, i) => <circle key={i} cx={18 + i * 32.3} cy={y} r="6.5" />)
  const zar = (y: number, id: string, renk: string) => (
    <g onClick={() => setSec(id)} style={{ cursor: 'pointer' }} opacity={op(id)}>
      <rect x="6" y={y} width="508" height="52" rx="6" fill={`var(--${renk}-soft)`} stroke={`var(--${renk})`} strokeWidth={vur(id)} />
      <g fill={`var(--${renk})`}>{bas(y + 10)}{bas(y + 42)}</g>
    </g>
  )
  const pg = (y: number, n: number) => (
    <g onClick={() => setSec('pg')} style={{ cursor: 'pointer' }} opacity={op('pg')}>
      <rect x="6" y={y} width="508" height={n * 20 + 4} rx="6" fill="var(--c1-soft)" stroke="var(--c1)" strokeWidth={vur('pg')} />
      {Array.from({ length: n }, (_, r) => (
        <motion.path key={r} d={`M14 ${y + 12 + r * 20}H506`} stroke="var(--c1)" strokeWidth="6" strokeDasharray={kirik ? '16 20' : '26 5'}
          initial={false} animate={{ opacity: kirik ? 0.4 : 1 }} transition={{ duration: az ? 0 : 0.5, delay: az ? 0 : r * 0.06 }} />
      ))}
    </g>
  )
  const uzanti = (x: number, y1: number, y2: number) => <path key={x} d={`M${x} ${y2}V${y1 + 18}q-7 -5 0 -9q7 -4 0 -9`} stroke="var(--c3)" strokeWidth="4" fill="none" strokeLinecap="round" />
  const pbp = (y: number) => <g pointerEvents="none"><rect x="216" y={y} width="88" height="60" rx="26" fill="var(--c4-soft)" stroke="var(--c4)" strokeWidth="3" /><text x="260" y={y + 36} fontSize="21" fontWeight="700" textAnchor="middle" fill="var(--ink)">PBP</text></g>

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-[650]">Hücre duvarını karşılaştır ve sına</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">Bakteri tipini seç, katmanlara dokun, sonra bir etken uygula. Çizim şematiktir.</p>

      <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Bakteri tipi">
        {(['pozitif', 'negatif'] as Tip[]).map((t) => (
          <button key={t} type="button" aria-pressed={tip === t} onClick={() => { setTip(t); setSec('pg') }} className={`dugme ${tip === t ? 'dugme-ana' : ''}`}>Gram {t}</button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)]">
        <svg viewBox="0 0 520 330" className="mx-auto block h-auto w-full max-w-[560px]" role="img" aria-label={`Gram ${tip} hücre duvarının katmanları`}>
          <text x="10" y="26" fontSize="21" fill="var(--ink-2)">Dış ortam</text>
          <text x="10" y="318" fontSize="21" fill="var(--ink-2)">Sitoplazma</text>
          {poz ? (
            <>
              {pg(78, 7)}
              {zar(236, 'zar', 'c2')}
              <g onClick={() => setSec('teikoik')} style={{ cursor: 'pointer' }} opacity={op('teikoik')}>{[60, 150, 330, 420, 480].map((x) => uzanti(x, 34, x === 150 || x === 420 ? 246 : 140))}</g>
              {pbp(232)}
            </>
          ) : (
            <>
              <g onClick={() => setSec('peri')} style={{ cursor: 'pointer' }} opacity={op('peri')}>
                <rect x="6" y="134" width="508" height="100" fill="var(--c6-soft)" stroke="var(--c6)" strokeWidth={vur('peri')} rx="6" />
                {[70, 130, 330, 400, 460].map((x) => <circle key={x} cx={x} cy="210" r="7" fill="var(--c6)" />)}
              </g>
              <g onClick={() => setSec('lps')} style={{ cursor: 'pointer' }} opacity={op('lps')}>{[34, 82, 130, 178, 342, 390, 438, 486].map((x) => uzanti(x, 34, 86))}</g>
              {zar(80, 'dis', 'c5')}
              <g onClick={() => setSec('dis')} style={{ cursor: 'pointer' }}><rect x="226" y="72" width="24" height="68" rx="10" fill="var(--c5)" /><rect x="270" y="72" width="24" height="68" rx="10" fill="var(--c5)" /><text x="260" y="62" fontSize="20" textAnchor="middle" fill="var(--ink)">Porin</text></g>
              {pg(152, 1)}
              {zar(236, 'zar', 'c2')}
              {pbp(218)}
            </>
          )}
          {sen !== 'yok' && (
            <motion.g key={tip + sen} initial={{ y: az ? 0 : -24, opacity: az ? 1 : 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: az ? 0 : 0.6 }} fill="var(--kotu)">
              {(sen === 'yuksek' ? [106, 200, 306, 366, 454] : [106, 306, 454]).map((x) => <path key={x} d={`M${x - 8} 42h16l-8 15z`} />)}
            </motion.g>
          )}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Katmanlar">
        {L.map((x) => (
          <button key={x.id} type="button" aria-pressed={k.id === x.id} onClick={() => setSec(x.id)}
            className={`dugme px-3 text-sm ${k.id === x.id ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : ''}`}>{x.ad}</button>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-[var(--surface-2)] p-3 text-[.95rem]" aria-live="polite">
        <p className="font-[650]">{k.ad}</p>
        <p className="mt-1"><span className="text-[var(--ink-2)]">Yapısı:</span> {k.yapi}</p>
        <p className="mt-1"><span className="text-[var(--ink-2)]">Görevi:</span> {k.gorev}</p>
      </div>

      <p className="mt-5 text-sm font-[600]">Etken uygula <span className="font-normal text-[var(--ink-2)]">(beta-laktam örneklerinde bakteri beta-laktamaz üretiyor)</span></p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Etken">
        {SENARYO.map((s) => (
          <button key={s.id} type="button" aria-pressed={sen === s.id} onClick={() => setSen(s.id)}
            className={`dugme px-3 text-sm ${sen === s.id ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : ''}`}>{s.ad}</button>
        ))}
      </div>
      <div className="mt-3" aria-live="polite">
        {sonuc && (
          <div className="rounded-lg p-3 text-[.95rem]" style={{ background: sonuc.et ? 'var(--kotu-soft)' : 'var(--iyi-soft)' }}>
            <p className="font-[650]" style={{ color: sonuc.et ? 'var(--kotu)' : 'var(--iyi)' }}>{sonuc.et ? 'Duvar zarar görür' : 'Duvar büyük ölçüde korunur'}</p>
            <p className="mt-1">{sonuc.m}</p>
          </div>
        )}
      </div>
    </div>
  )
}
