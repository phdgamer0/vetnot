import type { DersKodu } from '../tipler'

/* Lam üzerindeki boyalı örnekler. Yerleşim sabit tohumla üretilir, her açılışta aynıdır. */
function rast(t: number) { return () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296 } }
function sac(n: number, r: number, tohum: number) {
  const R = rast(tohum); const L: { x: number; y: number; a: number; k: number }[] = []
  for (let d = 0; d < 1500 && L.length < n; d++) { const p = { x: R() * 340 + 10, y: R() * 180 + 10, a: R() * 360, k: R() }; if (L.every((q) => Math.hypot(q.x - p.x, q.y - p.y) > r)) L.push(p) }
  return L
}
const V = { viewBox: '0 0 360 200', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true } as const

function Lipid() {
  return <svg {...V}>{sac(26, 44, 7).map((p, i) => { const r = 7 + p.k * 15; return <g key={i}><circle cx={p.x} cy={p.y} r={r} fill="var(--c3)" opacity={.35 + p.k * .45} /><circle cx={p.x - r * .3} cy={p.y - r * .32} r={r * .26} fill="var(--surface)" opacity=".75" /></g> })}
    <g transform="translate(262 104)">{Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 6.283; return <g key={i} stroke="var(--c4)" strokeWidth="2.2" fill="none"><path d={`M${22 * Math.cos(a)} ${22 * Math.sin(a)} Q${32 * Math.cos(a + .12)} ${32 * Math.sin(a + .12)} ${42 * Math.cos(a)} ${42 * Math.sin(a)}`} /><circle cx={47 * Math.cos(a)} cy={47 * Math.sin(a)} r="5" fill="var(--c4)" stroke="none" /></g> })}</g></svg>
}
function Villus() {
  return <svg {...V}>{[0, 1, 2, 3, 4].map((i) => { const x = 14 + i * 76, h = 128 + ((i * 37) % 34); return <g key={i}><path d={`M${x} 210 V${200 - h + 26} a26 26 0 0 1 52 0 V210`} fill="var(--c4-soft)" stroke="var(--c4)" strokeWidth="2.5" />{Array.from({ length: Math.floor(h / 13) }, (_, k) => <g key={k} fill="var(--c1)" opacity=".75"><ellipse cx={x + 8} cy={190 - k * 13} rx="4.6" ry="2.7" /><ellipse cx={x + 44} cy={190 - k * 13} rx="4.6" ry="2.7" /></g>)}<path d={`M${x + 26} 210 V${200 - h + 32}`} stroke="var(--c4)" strokeWidth="7" strokeLinecap="round" opacity=".5" /></g> })}</svg>
}
function Kapsid() {
  return <svg {...V}>{sac(13, 66, 21).map((p, i) => { const r = 13 + p.k * 14; const P = (k: number, q = r) => { const a = (k / 6) * 6.283 + p.a / 57; return [p.x + q * Math.cos(a), p.y + q * Math.sin(a)] }; return <g key={i} stroke="var(--c2)" strokeWidth="1.8">{Array.from({ length: 12 }, (_, k) => { const [a, b] = P(k / 2, r * .95), [c, d] = P(k / 2, r + 9); return <g key={k}><line x1={a} y1={b} x2={c} y2={d} /><circle cx={c} cy={d} r="2.5" fill="var(--c2)" stroke="none" /></g> })}<polygon points={[0, 1, 2, 3, 4, 5].map((k) => P(k).join()).join(' ')} fill="var(--c2-soft)" /><polygon points={[0, 2, 4].map((k) => P(k).join()).join(' ')} fill="var(--c2)" fillOpacity=".35" />{[1, 3, 5].map((k) => <line key={k} x1={p.x} y1={p.y} x2={P(k)[0]} y2={P(k)[1]} opacity=".5" />)}</g> })}</svg>
}
function Gram() {
  return <svg {...V}>{sac(17, 50, 4).map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}>{i % 3 === 0 ? <rect x="-15" y="-5.5" width="30" height="11" rx="5.5" fill="var(--c4)" opacity=".8" /> : i % 3 === 1 ? [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={k * 11 - 22} cy={Math.sin(k * 1.3) * 5} r="5.6" fill="var(--c1)" opacity=".9" />) : [[0, 0], [10, 3], [4, 10], [-7, 7], [-4, -9], [8, -8]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5.6" fill="var(--c1)" opacity=".9" />)}</g>)}</svg>
}
/* Kompakt kemik kesiti: osteonlar, Havers kanalları ve lakünalar */
function Osteon() {
  return <svg {...V}><rect width="360" height="200" fill="var(--c5-soft)" />{sac(24, 57, 12).map((p, i) => { const r = 24 + p.k * 9; const h = [1, .76, .53]; return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(1 ${.86 + p.k * .14})`}><circle r={r + 3.5} fill="var(--surface)" opacity=".55" />{h.map((q, k) => <circle key={k} r={r * q} fill="var(--c5)" fillOpacity={.13} stroke="var(--c5)" strokeOpacity=".55" strokeWidth="1.3" />)}{h.flatMap((q, k) => Array.from({ length: 9 - k * 2 }, (_, m) => { const a = (m / (9 - k * 2)) * 6.283 + k * .5, d = r * (q - .115); return <ellipse key={`${k}-${m}`} cx={d * Math.cos(a)} cy={d * Math.sin(a)} rx="2.7" ry="1.15" transform={`rotate(${(a * 180) / Math.PI + 90} ${d * Math.cos(a)} ${d * Math.sin(a)})`} fill="var(--c5)" /> }))}<circle r={r * .2} fill="var(--surface)" stroke="var(--c5)" strokeWidth="1.4" /></g> })}</svg>
}
export const Ornek = ({ d }: { d: DersKodu }) => d === 'anatomi' ? <Osteon /> : d === 'biyokimya' ? <Lipid /> : d === 'fizyoloji' ? <Villus /> : d === 'viroloji' ? <Kapsid /> : <Gram />
