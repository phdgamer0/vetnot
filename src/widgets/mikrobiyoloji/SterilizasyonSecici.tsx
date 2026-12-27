import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'

type Y = 'firin' | 'yakma' | 'otoklav' | 'koch' | 'uht' | 'suzme' | 'kimyasal' | 'eo' | 'uv' | 'gama'
const YONTEM: Record<Y, { ad: string; kosul: string }> = {
  firin: { ad: 'Pastör fırını', kosul: '180 °C, 30 dakika (170 °C, 1 saat ya da 160 °C, 2-2,5 saat)' },
  yakma: { ad: 'Kızıl dereceye kadar yakma', kosul: 'Önce aleve uzaktan, sonra kızarana kadar alevin içinde' },
  otoklav: { ad: 'Otoklav', kosul: '120 °C, 1 atmosfer basınç, 15-45 dakika' },
  koch: { ad: 'Koch kazanı', kosul: '100 °C, basınçsız doymuş buhar, 30 dakika' },
  uht: { ad: 'UHT (akım hâlinde buhar)', kosul: '135-150 °C, 1-4 saniye, ardından hızla 22 °C' },
  suzme: { ad: 'Süzme', kosul: 'Sıvı filtreden geçirilir, bakteri filtrede kalır' },
  kimyasal: { ad: 'Timol ekleme', kosul: '%1 timol, bir gece oda ısısında' },
  eo: { ad: 'Etilen oksit', kosul: 'Hava boşaltılır; nemli ısı ve gaz verilir, sonunda steril hava geçirilir' },
  uv: { ad: 'Ultraviyole', kosul: 'Yalnız hava ve dış yüzeyler; odada kimse bulunmaz' },
  gama: { ad: 'X ve gama ışınları', kosul: 'Derinlere ulaşan ışın, özel jeneratörle' },
}
const NESNE: { ad: string; ipucu: string; d: Y[]; n: string }[] = [
  { ad: 'Boş cam balon ve metal pens', ipucu: 'Yüksek kuru ısıda bozulmaz', d: ['firin'], n: 'Cam ve metal kuru sıcak havaya dayanır.' },
  { ad: 'Az önce ekim yaptığın öze', ipucu: 'Üzerinde kontamine materyal var', d: ['yakma'], n: 'Öze kızarana kadar yakılır. Doğrudan aleve daldırılırsa materyal sıçrar ve çevreyi kirletir.' },
  { ad: 'Sıvı besiyeri', ipucu: 'Kuru ısıyla steril edilemez, buhara dayanır', d: ['otoklav'], n: 'Besiyerleri ve sıvı maddeler basınçlı buharla steril edilir.' },
  { ad: 'Çöpe gidecek eski kültürler', ipucu: 'Atılmadan önce zararsız hâle gelmeli', d: ['otoklav'], n: 'Atılacak kültürler ve kontamine materyal otoklavdan geçirilir.' },
  { ad: '100 °C üstünde ve basınçta bozulan malzeme', ipucu: '100 °C buhara dayanır', d: ['koch'], n: 'Basınçsız buhar tam bu durum içindir.' },
  { ad: 'Uzun ömürlü olması istenen süt', ipucu: 'Çok kısa süre, çok yüksek ısı', d: ['uht'], n: 'Isı saniyeler içinde yükseltilip aniden düşürülür; şok etkisiyle bakteri ve spor ölür.' },
  { ad: 'Yüksek ısıda bozulan bir çözelti', ipucu: 'Sıvı, ısıya dayanıksız', d: ['suzme', 'kimyasal'], n: 'Isı kullanılamaz. Süzme bakteriyi ayırır; timol ise bakteriyi öldürüp gece boyunca buharlaşır.' },
  { ad: 'Kâğıt ve polietilenle paketlenmiş malzeme', ipucu: 'Gaz ambalajdan geçebilmeli', d: ['eo'], n: 'Etilen oksit çok iyi nüfuz eder, ambalajı geçip içerideki malzemeye ulaşır.' },
  { ad: 'Boş operasyon odasının havası', ipucu: 'Derine ulaşmak gerekmiyor', d: ['uv'], n: 'UV derine işlemez ama hava ve dış yüzey için uygundur. Göze zarar verir, odada kimse bulunmamalıdır.' },
  { ad: 'Paketlenmiş hazır gıda', ipucu: 'Işın paketin içine ulaşmalı', d: ['gama'], n: 'X ve gama ışınları derinlere ulaşır.' },
]

export default function SterilizasyonSecici() {
  const [i, setI] = useState(0); const [sec, setSec] = useState<Y | null>(null); const [puan, setPuan] = useState(0)
  const az = useReducedMotion(); const bitti = i >= NESNE.length; const o = NESNE[Math.min(i, NESNE.length - 1)]
  const dogru = sec !== null && o.d.includes(sec)
  const secim = (y: Y) => { if (sec) return; setSec(y); if (o.d.includes(y)) setPuan((p) => p + 1) }
  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-[650]">Hangi yöntemle steril edersin?</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">Malzemeye bak, en uygun yöntemi seç. Doğru: {puan} / {NESNE.length}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded bg-[var(--surface-2)]"><div className="h-full bg-[var(--accent)] transition-[width]" style={{ width: `${(Math.min(i, NESNE.length) / NESNE.length) * 100}%` }} /></div>
      {bitti ? (
        <div className="mt-5" aria-live="polite">
          <p className="text-lg font-[650]">{NESNE.length} malzemeden {puan} tanesinde doğru yöntemi seçtin.</p>
          <button type="button" className="dugme dugme-ana mt-4" onClick={() => { setI(0); setSec(null); setPuan(0) }}><RotateCcw size={18} aria-hidden />Baştan başla</button>
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ opacity: 0, x: az ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: az ? 0 : -24 }} transition={{ duration: az ? 0 : 0.2 }}
              className="mt-4 rounded-lg bg-[var(--accent-soft)] p-4">
              <p className="text-lg font-[650]">{o.ad}</p><p className="mt-1 text-sm">{o.ipucu}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Yöntemler">
            {(Object.keys(YONTEM) as Y[]).map((y) => {
              const iyi = sec && o.d.includes(y), kotu = sec === y && !iyi
              return <button key={y} type="button" disabled={!!sec && !iyi && !kotu} aria-pressed={sec === y} onClick={() => secim(y)} className="dugme px-2 text-sm"
                style={iyi ? { background: 'var(--iyi-soft)', borderColor: 'var(--iyi)' } : kotu ? { background: 'var(--kotu-soft)', borderColor: 'var(--kotu)' } : undefined}>{YONTEM[y].ad}</button>
            })}
          </div>
          <div aria-live="polite">
            {sec && (
              <div className="mt-3 rounded-lg p-3 text-[.95rem]" style={{ background: dogru ? 'var(--iyi-soft)' : 'var(--kotu-soft)' }}>
                <p className="font-[650]" style={{ color: dogru ? 'var(--iyi)' : 'var(--kotu)' }}>{dogru ? 'Doğru' : `Uygun yöntem: ${o.d.map((y) => YONTEM[y].ad).join(' ya da ')}`}</p>
                <p className="mt-1">{o.n}</p>
                {o.d.map((y) => <p key={y} className="mt-1 text-[var(--ink-2)]">{YONTEM[y].ad}: {YONTEM[y].kosul}.</p>)}
              </div>
            )}
          </div>
          {sec && <button type="button" className="dugme dugme-ana mt-3" onClick={() => { setSec(null); setI(i + 1) }}>{i === NESNE.length - 1 ? 'Sonucu gör' : 'Sonraki malzeme'}<ArrowRight size={18} aria-hidden /></button>}
        </>
      )}
    </div>
  )
}
