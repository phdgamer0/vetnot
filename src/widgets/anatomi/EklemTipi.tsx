import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { Eye, Play, Shuffle } from 'lucide-react'

type Tip = { id: string; ad: string; tr: string; yuzey: string; hareket: string; ornek: string[]; ciz: (s: number) => ReactNode }
const K = { stroke: 'var(--ink-2)', strokeWidth: 2.4, strokeLinejoin: 'round' } as const
const ust = { ...K, fill: 'var(--c3-soft)' }; const alt = { ...K, fill: 'var(--c5-soft)' }
const kikirdak = { fill: 'none', stroke: 'var(--accent)', strokeWidth: 5, strokeLinecap: 'round' } as const
const Yazi = ({ x, y, t }: { x: number; y: number; t: string }) => <text x={x} y={y} fontSize="15" textAnchor="middle" fill="var(--ink-2)">{t}</text>

/* s: -1 ile 1 arasında salınan konum. Üstteki kemik sarı, alttaki mavi; koyu mavi çizgi eklem yüzüdür. */
const TIPLER: Tip[] = [
  { id: 'plana', ad: 'Articulatio plana', tr: 'düz eklem', yuzey: 'Düz ya da çok hafif eğimlidir.', hareket: 'Sınırlı kayma.', ornek: ['Articulatio sacroiliaca'], ciz: (s) => (
    <><path d="M84 122 H276 V196 C250 212 110 212 84 196 Z" {...alt} /><path d="M86 122 H274" {...kikirdak} />
      <g transform={`translate(${s * 20} 0)`}><path d="M100 44 C130 30 230 30 260 44 V112 H100 Z" {...ust} /><path d="M102 112 H258" {...kikirdak} /></g>
      <path d="M150 78 H210 M158 70 L150 78 L158 86 M202 70 L210 78 L202 86" fill="none" stroke="var(--ink-2)" strokeWidth="2.6" strokeLinecap="round" /></>) },
  { id: 'spheroidea', ad: 'Articulatio spheroidea', tr: 'küre eklem', yuzey: 'Biri küre, öteki çukur biçimindedir.', hareket: 'Geniştir, her yöne olabilir.', ornek: ['Articulatio humeri', 'Articulatio coxae'], ciz: (s) => (
    <><path d="M104 22 H256 C268 50 262 84 240 100 L226 92 A50 50 0 1 0 134 92 L120 100 C98 84 92 50 104 22 Z" {...ust} /><path d="M134 92 A50 50 0 1 1 226 92" {...kikirdak} />
      <g transform={`rotate(${s * 34} 180 78)`}><path d="M164 112 L166 206 C166 220 194 220 194 206 L196 112 Z" {...alt} /><circle cx="180" cy="78" r="42" {...alt} /></g></>) },
  { id: 'ellipsoidea', ad: 'Articulatio ellipsoidea', tr: 'elips eklem, condylaris', yuzey: 'Elips biçimindedir.', hareket: 'Çeşitli yönlere, ama sınırlıdır.', ornek: ['Articulatio atlantooccipitalis'], ciz: (s) => (
    <><path d="M76 132 C100 170 260 170 284 132 L292 150 C286 194 250 212 180 212 C110 212 74 194 68 150 Z" {...alt} /><path d="M76 132 C100 170 260 170 284 132" {...kikirdak} />
      <g transform={`rotate(${s * 13} 180 40)`}><path d="M150 82 L156 26 C160 16 200 16 204 26 L210 82 Z" {...ust} /><ellipse cx="180" cy="110" rx="86" ry="42" {...ust} /></g></>) },
  { id: 'congruent', ad: 'Ginglymus, congruent', tr: 'menteşe eklem, uyumlu', yuzey: 'Silindirik çıkıntı çukura tam uyar.', hareket: 'İleri-geri.', ornek: ['Articulatio cubiti'], ciz: (s) => (
    <><path d="M160 14 H200 L206 58 A40 40 0 1 1 154 58 Z" {...ust} />
      <g transform={`rotate(${s * 30 - 6} 180 88)`}><path d="M134 72 C120 78 116 110 128 130 C138 146 150 150 158 160 L162 214 C164 224 198 224 200 214 L204 158 C214 150 226 140 232 124 L224 108 A46 46 0 0 1 134 88 Z" {...alt} /><path d="M135 80 A46 46 0 0 0 224 108" {...kikirdak} /></g></>) },
  { id: 'incongruent', ad: 'Ginglymus, incongruent', tr: 'menteşe eklem, uyumsuz', yuzey: 'Yüzler tam uyum sağlamaz.', hareket: 'İleri-geri.', ornek: ['Articulatio femorotibialis'], ciz: (s) => (
    <><path d="M96 142 H264 L252 176 L216 190 V220 H144 V190 L108 176 Z" {...alt} /><path d="M98 142 H262" {...kikirdak} />
      <path d="M112 136 C109 126 114 112 124 104 C128 118 140 131 156 136 Z M248 136 C251 126 246 112 236 104 C232 118 220 131 204 136 Z" {...K} fill="var(--c4-soft)" />
      <g transform={`rotate(${s * 26} 180 92)`}><path d="M162 10 H198 L204 56 A46 46 0 1 1 156 56 Z" {...ust} /></g><Yazi x={52} y={132} t="meniscus" /><path d="M88 128 L111 125" stroke="var(--ink-2)" strokeWidth="1.8" /></>) },
  { id: 'trochoidea', ad: 'Articulatio trochoidea', tr: 'döner eklem', yuzey: 'Bir çıkıntı halkanın içindedir.', hareket: 'Eksen çevresinde dönme.', ornek: ['Articulatio atlantoaxialis'], ciz: (s) => (
    <><g transform={`rotate(${s * 32} 180 116)`}><path d="M180 48 C214 48 232 62 244 82 C268 70 306 74 312 96 C314 124 290 144 254 146 C240 174 212 186 180 186 C148 186 120 174 106 146 C70 144 46 124 48 96 C54 74 92 70 116 82 C128 62 146 48 180 48 Z" {...ust} /><circle cx="180" cy="116" r="38" fill="var(--surface)" {...K} /></g>
      <circle cx="180" cy="116" r="31" {...alt} /><circle cx="180" cy="116" r="31" {...kikirdak} strokeWidth={4} /><Yazi x={180} y={121} t="dens" /><Yazi x={180} y={222} t="üstten bakış" /></>) },
  { id: 'sellaris', ad: 'Articulatio sellaris', tr: 'eyer eklem', yuzey: 'Karşılıklı yüzler eyer biçimindedir.', hareket: 'Çeşitli yönlere.', ornek: ['Articulatio interphalangea proximalis', 'Articulatio interphalangea distalis'], ciz: (s) => (
    <><path d="M26 124 C50 156 118 156 142 124 L146 198 C120 208 48 208 22 198 Z" {...alt} /><path d="M26 124 C50 156 118 156 142 124" {...kikirdak} />
      <g transform={`rotate(${s * 12} 84 60)`}><path d="M46 22 C60 14 108 14 122 22 L138 112 C112 142 56 142 30 112 Z" {...ust} /></g>
      <path d="M218 150 C242 118 310 118 334 150 L338 198 C312 208 240 208 214 198 Z" {...alt} /><path d="M218 150 C242 118 310 118 334 150" {...kikirdak} />
      <g transform={`rotate(${s * 9} 276 170)`}><path d="M238 22 C252 14 300 14 314 22 L332 138 C308 106 244 106 220 138 Z" {...ust} /></g><Yazi x={84} y={230} t="yandan" /><Yazi x={276} y={230} t="önden" /></>) },
]
const SORULAR = TIPLER.flatMap((t) => t.ornek.map((o) => ({ o, id: t.id })))

export default function EklemTipi() {
  const sade = useReducedMotion(); const [id, setId] = useState('plana'); const [f, setF] = useState(0); const [soru, setSoru] = useState<number | null>(null); const [cevap, setCevap] = useState<string | null>(null); const [puan, setPuan] = useState<[number, number]>([0, 0])
  const dur = useRef<{ stop: () => void } | null>(null)
  const oynat = () => { dur.current?.stop(); if (sade) { setF((x) => (x > 1 ? 0 : x + Math.PI / 4)); return } dur.current = animate(0, Math.PI * 4, { duration: 5, ease: 'linear', onUpdate: setF }) }
  useEffect(() => () => dur.current?.stop(), [])
  const sinav = soru != null; const gizli = sinav && !cevap; const T = TIPLER.find((x) => x.id === (sinav ? SORULAR[soru].id : id))!
  const yeni = () => { setCevap(null); setF(0); setSoru((e) => { let k = Math.floor(Math.random() * SORULAR.length); if (k === e) k = (k + 1) % SORULAR.length; return k }) }
  const bas = (x: string) => { if (!sinav) { setId(x); oynat(); return } if (cevap) return; setCevap(x); setPuan(([d, n]) => [d + (x === T.id ? 1 : 0), n + 1]); oynat() }
  const sekme = (a: boolean) => `flex min-h-11 items-center gap-2 rounded-lg border px-3.5 font-medium ${a ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--line)]'}`
  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-semibold">Eklem tipini biçiminden tanı</h4>
      <p className="text-[var(--ink-2)]">{sinav ? 'Adı verilen eklem hangi tiptedir?' : 'Bir tip seç, yüzlerin biçimine ve izin verdiği harekete bak.'} Çizimler şematiktir.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!sinav} className={sekme(!sinav)} onClick={() => { setSoru(null); setCevap(null) }}><Eye size={17} aria-hidden="true" />İncele</button>
        <button type="button" aria-pressed={sinav} className={sekme(sinav)} onClick={() => { setPuan([0, 0]); yeni() }}><Shuffle size={17} aria-hidden="true" />Örnekten bul</button>
        {sinav && puan[1] > 0 && <span className="flex min-h-11 items-center text-[var(--ink-2)] tabular-nums">{puan[1]} sorudan {puan[0]} doğru</span>}
      </div>
      <div className="mt-4 grid gap-5 @2xl:grid-cols-2">
        <div>
          {gizli ? <div className="grid place-items-center rounded-lg bg-[var(--surface-2)] p-4 text-center" style={{ minHeight: 240 }}><p className="font-baslik text-xl font-semibold">{SORULAR[soru].o}</p></div>
            : <><svg viewBox="0 0 360 240" className="mx-auto w-full" style={{ maxHeight: 300 }} role="img" aria-label={`${T.ad}: ${T.yuzey}`}>{T.ciz(Math.sin(f))}</svg><button type="button" onClick={oynat} className="mt-1 flex min-h-11 items-center gap-2 rounded-lg border border-[var(--accent)] px-3.5 font-medium"><Play size={16} aria-hidden="true" />Hareketi göster</button></>}
        </div>
        <div className="flex flex-col gap-2" role="group" aria-label="Eklem tipleri">
          {TIPLER.map((x) => { const s = sinav ? !!cevap && x.id === T.id : x.id === id; const y = sinav && cevap === x.id && x.id !== T.id; return (
            <button key={x.id} type="button" aria-pressed={s} onClick={() => bas(x.id)} className={`min-h-11 rounded-lg border px-3 py-2 text-left leading-snug font-medium transition-colors ${s ? (sinav ? 'border-[var(--iyi)] bg-[var(--iyi-soft)]' : 'border-[var(--accent)] bg-[var(--accent-soft)]') : y ? 'border-[var(--kotu)] bg-[var(--kotu-soft)]' : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink-2)]'}`}>{x.ad} <span className="font-normal text-[var(--ink-2)]">({x.tr})</span></button>) })}
        </div>
      </div>
      <div className="mt-4 min-h-36 rounded-lg bg-[var(--surface-2)] p-4 @md:min-h-28" aria-live="polite">
        {gizli ? <p className="text-[var(--ink-2)]">Bu eklemde yüzlerin biçimini ve hareketin yönünü düşün, sonra tipini seç.</p> : (
          <>
            {sinav && <p className={`mb-1 font-medium ${cevap === T.id ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{SORULAR[soru].o}: {cevap === T.id ? 'doğru.' : 'olmadı, doğrusu aşağıda.'}</p>}
            <p className="font-semibold">{T.ad} <span className="font-normal text-[var(--ink-2)]">({T.tr})</span></p>
            <p className="mt-1"><span className="text-[var(--ink-2)]">Eklem yüzleri: </span>{T.yuzey}</p>
            <p className="mt-1"><span className="text-[var(--ink-2)]">Hareket: </span>{T.hareket}</p>
            <p className="mt-1"><span className="text-[var(--ink-2)]">Örnek: </span>{T.ornek.join(', ')}</p>
            {sinav && <button type="button" onClick={yeni} className="mt-3 min-h-11 rounded-lg border border-[var(--accent)] px-4 font-medium">Yeni eklem</button>}
          </>
        )}
      </div>
    </div>
  )
}
