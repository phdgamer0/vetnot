import { useEffect, useId, useRef, useState } from 'react'
import type { GrafikVeri } from '../tipler'
import { M } from '../ortak'
import { Cerceve } from './Cerceve'

const R = (i: number) => `var(--c${(i % 6) + 1})`
const bic = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 3 })
function adim(max: number) { const h = max / 4 || 1; const p = 10 ** Math.floor(Math.log10(h)); const k = h / p; return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 2.5 ? 2.5 : k <= 5 ? 5 : 10) * p }

export function Grafik({ b }: { b: GrafikVeri }) {
  const [tablo, setTablo] = useState(false); const [w, setW] = useState(600); const [i, setI] = useState<number | null>(null); const r = useRef<HTMLDivElement>(null); const id = useId()
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(Math.max(260, e.contentRect.width))); if (r.current) o.observe(r.current); return () => o.disconnect() }, [tablo])
  const coklu = b.seriler.length > 1; const yuzde = b.birim?.trim() === '%'; const deg = (n: number) => (yuzde ? `%${bic(n)}` : `${bic(n)}${b.birim ? ' ' + b.birim : ''}`)
  const lejant = coklu && b.tur !== 'pasta' && <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">{b.seriler.map((s, k) => <li key={k} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: R(k) }} />{s.ad}</li>)}</ul>

  let cizim
  if (b.tur === 'pasta') {
    const v = b.seriler[0].veri.map((x) => x ?? 0); const T = v.reduce((a, c) => a + c, 0) || 1; let a = -Math.PI / 2
    cizim = (
      <div className="grid items-center gap-5 @lg:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[220px]" role="img" aria-label={b.baslik}>
          {v.map((x, k) => { const d = (x / T) * 2 * Math.PI; const p = (o: number, q: number) => `${110 + q * Math.cos(o)} ${110 + q * Math.sin(o)}`; const y = d >= 6.28 ? 6.2799 : d; const yol = `M${p(a, 104)} A104 104 0 ${y > Math.PI ? 1 : 0} 1 ${p(a + y, 104)} L${p(a + y, 58)} A58 58 0 ${y > Math.PI ? 1 : 0} 0 ${p(a, 58)} Z`; a += d; return <path key={k} d={yol} fill={R(k)} stroke="var(--surface)" strokeWidth="2" opacity={i == null || i === k ? 1 : .35} onPointerEnter={() => setI(k)} onPointerLeave={() => setI(null)} onClick={() => setI(k)} style={{ transition: 'opacity .15s' }} /> })}
          {i != null && <text x="110" y="118" textAnchor="middle" fontSize="24" fontWeight="650" fill="var(--ink)">%{bic(Math.round((v[i] / T) * 1000) / 10)}</text>}
        </svg>
        <ul className="grid gap-0.5">{b.x.map((x, k) => <li key={k} onPointerEnter={() => setI(k)} onPointerLeave={() => setI(null)} className={`flex min-h-9 items-center gap-2.5 rounded-md px-2 ${i === k ? 'bg-[var(--surface-2)]' : ''}`}><span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: R(k) }} /><span className="flex-1 leading-snug"><M t={x} /></span>{!b.sematik && <span className="font-medium tabular-nums">{deg(v[k])}</span>}</li>)}</ul>
      </div>
    )
  } else {
    const max = Math.max(...b.seriler.flatMap((s) => s.veri.map((x) => x ?? 0)), 0); const min = Math.min(...b.seriler.flatMap((s) => s.veri.map((x) => x ?? 0)), 0)
    const a = adim(max - min); const ust = Math.ceil((max * 1.02) / a) * a || 1; const alt = Math.floor(min / a) * a; const T: number[] = []; for (let t = alt; t <= ust + a / 1e6; t += a) T.push(t)
    const uzun = Math.max(...b.x.map((x) => String(x).length)); const n = b.x.length
    const yatikCubuk = b.tur === 'cubuk' && (uzun * 7.6 > (w - 60) / n || n > 9)
    if (yatikCubuk) {
      cizim = <div className="grid gap-3">{b.x.map((x, k) => <div key={k}><div className="mb-1 text-[.95rem] leading-snug font-medium"><M t={x} /></div>{b.seriler.map((s, j) => { const v = s.veri[k]; return v == null ? null : <div key={j} className="mb-0.5 flex items-center gap-2"><div className="h-3.5 flex-1"><div className="h-full min-w-[3px] rounded-r transition-[width] duration-500" style={{ width: `${(Math.max(0, v) / ust) * 100}%`, background: R(j) }} title={`${s.ad}: ${deg(v)}`} /></div>{!b.sematik && <span className="w-24 shrink-0 text-sm tabular-nums">{deg(v)}</span>}</div> })}</div>)}</div>
    } else {
      const H = 280, sol = b.sematik ? 14 : Math.max(...T.map((t) => bic(t).length)) * 7.4 + 14, altB = 34, W = w - sol - 10, Y = (v: number) => 12 + (H - 12 - altB) * (1 - (v - alt) / (ust - alt)); const g = W / n
      const X = (k: number) => (b.tur === 'cubuk' ? sol + g * (k + .5) : sol + (n === 1 ? W / 2 : 8 + ((W - 16) * k) / (n - 1)))
      const atla = Math.ceil((uzun * 7.4 + 12) / (b.tur === 'cubuk' ? g : (W - 16) / Math.max(1, n - 1)))
      const bul = (e: React.PointerEvent<SVGSVGElement>) => { const x = e.clientX - e.currentTarget.getBoundingClientRect().left; let m = 0; for (let k = 1; k < n; k++) if (Math.abs(X(k) - x) < Math.abs(X(m) - x)) m = k; setI(m) }
      const bw = Math.min(46, (g * .72) / b.seriler.length)
      cizim = (
        <div className="relative">
          <svg width={w} height={H} role="img" aria-label={b.baslik} onPointerMove={bul} onPointerDown={bul} onPointerLeave={() => setI(null)} style={{ touchAction: 'pan-y', maxWidth: '100%' }}>
            {T.map((t) => <g key={t}><line x1={sol} x2={sol + W} y1={Y(t)} y2={Y(t)} stroke="var(--line)" strokeWidth={t === 0 ? 1.5 : 1} />{!b.sematik && <text x={sol - 8} y={Y(t) + 4.5} textAnchor="end" fontSize="13" fill="var(--ink-2)">{bic(t)}</text>}</g>)}
            {b.x.map((x, k) => (k % atla === 0) && <text key={k} x={X(k)} y={H - 12} textAnchor={b.tur !== 'cubuk' && n > 1 && k === 0 ? 'start' : b.tur !== 'cubuk' && n > 1 && k === n - 1 ? 'end' : 'middle'} fontSize="13.5" fill="var(--ink-2)">{x}</text>)}
            {i != null && b.tur !== 'cubuk' && <line x1={X(i)} x2={X(i)} y1={12} y2={H - altB} stroke="var(--ink-2)" strokeDasharray="3 3" />}
            {b.seriler.map((s, j) => {
              if (b.tur === 'cubuk') return s.veri.map((v, k) => { if (v == null) return null; const x = X(k) - (bw * b.seriler.length) / 2 + j * bw + 1; const y0 = Y(0), y1 = Y(v), h = Math.abs(y0 - y1), q = Math.min(4, h), bb = bw - 2; return <path key={k + '-' + j} d={v >= 0 ? `M${x} ${y0}V${y1 + q}q0 ${-q} ${q} ${-q}h${bb - 2 * q}q${q} 0 ${q} ${q}V${y0}z` : `M${x} ${y0}V${y1 - q}q0 ${q} ${q} ${q}h${bb - 2 * q}q${q} 0 ${q} ${-q}V${y0}z`} fill={R(j)} opacity={i == null || i === k ? 1 : .45} style={{ transition: 'opacity .15s' }} /> })
              const P = s.veri.map((v, k) => (v == null ? null : [X(k), Y(v)] as const)).filter(Boolean) as (readonly [number, number])[]
              const yol = P.map((p, k) => { if (!k) return `M${p[0]} ${p[1]}`; const q = P[k - 1], m = (q[0] + p[0]) / 2; return b.sematik ? `C${m} ${q[1]} ${m} ${p[1]} ${p[0]} ${p[1]}` : `L${p[0]} ${p[1]}` }).join('')
              return <g key={j}>{b.tur === 'alan' && P.length > 1 && <><defs><linearGradient id={id + j} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={R(j)} stopOpacity=".32" /><stop offset="1" stopColor={R(j)} stopOpacity=".03" /></linearGradient></defs><path d={`${yol}L${P.at(-1)![0]} ${Y(0)}L${P[0][0]} ${Y(0)}Z`} fill={`url(#${id + j})`} /></>}<path d={yol} fill="none" stroke={R(j)} strokeWidth="2.25" strokeLinejoin="round" />{!b.sematik && P.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={4} fill={R(j)} stroke="var(--surface)" strokeWidth="2" />)}</g>
            })}
          </svg>
          {i != null && !b.sematik && <div className="pointer-events-none absolute top-0 z-10 rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-sm shadow-lg" style={X(i) > w / 2 ? { right: w - X(i) + 12 } : { left: X(i) + 12 }}><div className="font-medium">{b.x[i]}</div>{b.seriler.map((s, k) => s.veri[i] != null && <div key={k} className="flex items-center gap-1.5 whitespace-nowrap"><span className="h-2 w-2 rounded-sm" style={{ background: R(k) }} />{coklu && s.ad + ': '}<span className="tabular-nums">{deg(s.veri[i]!)}</span></div>)}</div>}
        </div>
      )
    }
  }
  return (
    <Cerceve baslik={b.baslik} etkin={!b.sematik && <button className="dugme dugme-sade -mr-2 px-3 text-sm" onClick={() => setTablo((x) => !x)}>{tablo ? 'Grafiği göster' : 'Tabloyu göster'}</button>} alt={b.not || b.sematik ? <>{b.sematik && 'Şematik gösterim, ölçekli değildir. '}<M t={b.not} /></> : undefined}>
      {tablo ? <div className="tablo"><table><thead><tr><th></th>{b.seriler.map((s, k) => <th key={k}>{s.ad}{b.birim ? ` (${b.birim})` : ''}</th>)}</tr></thead><tbody>{b.x.map((x, k) => <tr key={k}><td>{x}</td>{b.seriler.map((s, j) => <td key={j}>{s.veri[k] == null ? '' : bic(s.veri[k]!)}</td>)}</tr>)}</tbody></table></div>
        : <div ref={r}>{b.birim && !b.sematik && b.tur !== 'pasta' && <div className="mb-1 text-sm text-[var(--ink-2)]">{b.birim}</div>}{lejant}{cizim}</div>}
    </Cerceve>
  )
}
