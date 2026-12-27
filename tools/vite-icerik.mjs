import path from 'node:path'
import fs from 'node:fs'
import { KOK, DERSLER, bolumDosyalari, sinavDosyalari, bolumCoz, sorularCoz, sinavlarCoz, oku } from './icerik.mjs'

const DIZIN = 'virtual:dizin'
export default function icerik() {
  return {
    name: 'icerik',
    resolveId(id) { if (id === DIZIN || id.startsWith('virtual:bolum/') || id.startsWith('virtual:sinav/')) return '\0' + id },
    async load(id) {
      if (id === '\0' + DIZIN) {
        const D = {}, yukB = [], yukS = []
        for (const d of DERSLER) {
          const B = []
          for (const f of bolumDosyalari(d)) {
            const ad = f.replace('.md', ''); const b = await bolumCoz(oku(d, f)); const s = sorularCoz(oku(d, ad + '.sorular.yaml'))
            B.push({ ad, baslik: b.baslik ?? ad, ozet: b.ozet ?? '', grup: b.grup ?? '', sure: b.sure ?? 10, kesitler: b.kesitler.filter((k) => k.baslik).map(({ id, baslik }) => ({ id, baslik })), soru: s.dy.length + s.bosluk.length + s.test.length + s.uzun.length })
            yukB.push(`${JSON.stringify(d + '/' + ad)}: () => import(${JSON.stringify(`virtual:bolum/${d}/${ad}`)})`)
          }
          const S = sinavlarCoz(sinavDosyalari(d)).map(({ sorular, ...m }) => ({ ...m, ad: m.ad ?? `Sınav ${m.no}`, seviye: m.seviye ?? 1, sure: m.sure ?? 20, aciklama: m.aciklama ?? '', soru: sorular.length }))
          yukS.push(`${JSON.stringify(d)}: () => import(${JSON.stringify(`virtual:sinav/${d}`)})`)
          D[d] = { bolumler: B, sinavlar: S }
        }
        const k = path.join(KOK, 'credits'); const C = fs.existsSync(k) ? fs.readdirSync(k).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(k, f), 'utf8'))) : []
        return `export const dizin = ${JSON.stringify(D)};\nexport const kunye = ${JSON.stringify(C)};\nexport const bolumYukle = {${yukB.join(',\n')}};\nexport const sinavYukle = {${yukS.join(',\n')}};`
      }
      let m
      if ((m = /^\0virtual:bolum\/([^/]+)\/(.+)$/.exec(id))) {
        const b = await bolumCoz(oku(m[1], m[2] + '.md')); const s = sorularCoz(oku(m[1], m[2] + '.sorular.yaml'))
        return `export default ${JSON.stringify({ ...b, sorular: s })}`
      }
      if ((m = /^\0virtual:sinav\/(.+)$/.exec(id))) return `export default ${JSON.stringify(sinavlarCoz(sinavDosyalari(m[1])))}`
    },
    configureServer(s) {
      s.watcher.add(path.join(KOK, 'content'))
      const yenile = (f) => {
        if (f.includes('/src/widgets/')) { for (const m of s.moduleGraph.idToModuleMap.values()) if (m.id?.endsWith('/blok/Bloklar.tsx')) s.moduleGraph.invalidateModule(m); return }
        if (!f.startsWith(path.join(KOK, 'content'))) return
        for (const m of s.moduleGraph.idToModuleMap.values()) if (m.id?.startsWith('\0virtual:')) s.moduleGraph.invalidateModule(m)
      }
      s.watcher.on('add', yenile).on('change', yenile).on('unlink', yenile)
    },
  }
}
