import { DERSLER, bolumDosyalari, sinavDosyalari, bolumCoz, sorularCoz, sinavlarCoz, oku } from './icerik.mjs'
const sec = process.argv[2]; let T = 0
for (const d of sec ? [sec] : DERSLER) {
  console.log(`\n== ${d}`)
  for (const f of bolumDosyalari(d)) {
    const H = []; const b = await bolumCoz(oku(d, f), (e) => H.push(e)); const q = f.replace('.md', '.sorular.yaml'); const y = oku(d, q)
    let n = '-'; if (!y) H.push('sorular.yaml yok'); else { const s = sorularCoz(y, (e) => H.push('sorular: ' + e)); n = `dy ${s.dy.length} boşluk ${s.bosluk.length} test ${s.test.length} uzun ${s.uzun.length}` }
    const L = b.kesitler.flatMap((k) => k.bloklar); const say = {}; L.forEach((x) => (say[x.t] = (say[x.t] ?? 0) + 1))
    const kel = L.map((x) => x.html ?? '').join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length
    if (/—/.test(oku(d, f) + y)) H.push('uzun çizgi (—) var')
    console.log(`${H.length ? '✗' : '✓'} ${f}  ${b.kesitler.length} kesit, ${kel} kelime | ${Object.entries(say).map(([k, v]) => k + ':' + v).join(' ')} | ${n}`); H.forEach((h) => console.log('    ! ' + h)); T += H.length
  }
  const H = []; for (const s of sinavlarCoz(sinavDosyalari(d), (e) => H.push(e))) { const c = {}; s.sorular.forEach((q) => (c[q.t] = (c[q.t] ?? 0) + 1)); console.log(`  sınav ${s.no} ${s.ad ?? '(ad yok)'}: ${s.sorular.length} soru ${JSON.stringify(c)} ${s.sure ?? '?'} dk`) }
  H.forEach((h) => console.log('    ! ' + h)); T += H.length
}
console.log(`\nToplam hata: ${T}`); process.exitCode = T ? 1 : 0
