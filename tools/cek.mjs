// node tools/cek.mjs "/ders/fizyoloji/01-x" /tmp/a.png [mobil|tablet|pc] [koyu] [#kesit-id]
import { createRequire } from 'node:module'
const { chromium } = createRequire('/opt/npm-tools/')('playwright')
const [, , yol, cikti, ...o] = process.argv
const E = { mobil: [375, 800], tablet: [820, 1100], pc: [1280, 900] }; const [w, h] = E[o.find((x) => E[x])] ?? E.pc
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: o.includes('koyu') ? 'dark' : 'light', reducedMotion: 'reduce', deviceScaleFactor: 1 })
p.on('pageerror', (e) => console.log('SAYFA HATASI:', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('KONSOL:', m.text().slice(0, 300)))
await p.goto(`${process.env.ADRES ?? 'http://localhost:5173'}/#${yol}`); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(500)
await p.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000) }))) })
const T = await p.evaluate(() => { const W = document.documentElement.clientWidth; const L = []; if (document.documentElement.scrollWidth > W + 1) L.push('sayfa yatay taşıyor: ' + document.documentElement.scrollWidth + '>' + W)
  for (const s of document.querySelectorAll('.cizim svg')) { const v = s.viewBox.baseVal; if (!v?.width) continue; const K = [...s.querySelectorAll('text')].map((t) => { try { const b = t.getBBox(); const m = t.getCTM(), r = s.getCTM().inverse().multiply(m); const P = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => [r.a * x + r.c * y + r.e, r.b * x + r.d * y + r.f]); return { t: t.textContent.trim().slice(0, 30), x: Math.min(P[0][0], P[1][0]), y: Math.min(P[0][1], P[1][1]), X: Math.max(P[0][0], P[1][0]), Y: Math.max(P[0][1], P[1][1]) } } catch { return null } }).filter(Boolean)
    const ad = s.closest('figure')?.querySelector('figcaption')?.textContent ?? '?'
    for (const k of K) if (k.x < v.x - 1 || k.X > v.x + v.width + 1 || k.y < v.y - 1 || k.Y > v.y + v.height + 1) L.push(`SVG "${ad}": yazı dışarı taşıyor: ${k.t}`)
    for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) { const a = K[i], c = K[j]; if (Math.min(a.X, c.X) - Math.max(a.x, c.x) > 4 && Math.min(a.Y, c.Y) - Math.max(a.y, c.y) > 6) L.push(`SVG "${ad}": yazılar çakışıyor: ${a.t} / ${c.t}`) } }
  if (/^Bu sayfa yok/.test(document.querySelector('main')?.textContent ?? '')) L.push('adres yok: ' + location.hash)
  for (const t of document.querySelectorAll('.tablo')) if (t.scrollWidth > t.clientWidth + 2) L.push(`tablo yana kayıyor (${t.scrollWidth - t.clientWidth} px): ${t.textContent.trim().slice(0, 40)}`)
  for (const e of document.querySelectorAll('main *')) { if (e.closest('svg, .tablo') || e.children.length || !e.textContent.trim()) continue; const c = getComputedStyle(e); if (c.overflowX !== 'visible' || c.display === 'inline') continue; if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth) L.push(`metin kutusundan taşıyor (${e.scrollWidth - e.clientWidth} px): ${e.textContent.trim().slice(0, 40)}`) }
  for (const i of document.images) if (i.complete && !i.naturalWidth) L.push('görsel açılmadı: ' + i.src); return L })
T.forEach((x) => console.log('UYARI', x)); if (!T.length) console.log('taşma/çakışma yok')
const k = o.find((x) => x.startsWith('#'))
if (k) await p.locator('[id="' + k.slice(1) + '"]').screenshot({ path: cikti }); else await p.screenshot({ path: cikti, fullPage: true })
console.log(cikti, await p.evaluate(() => document.documentElement.scrollHeight)); await b.close()
