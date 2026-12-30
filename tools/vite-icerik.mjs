import path from 'node:path'
import fs from 'node:fs'
import { KOK, DERSLER, bolumDosyalari, sinavDosyalari, bolumCoz, sorularCoz, sinavlarCoz, oku, fotoVar, fotosuzBolum, fotosuzSorular, fotosuzSinavlar } from './icerik.mjs'

const bol = async (d, ad) => { const b = await bolumCoz(oku(d, ad + '.md')); return fotoVar() ? b : fotosuzBolum(b) }
const sor = (d, ad) => { const s = sorularCoz(oku(d, ad + '.sorular.yaml')); return fotoVar() ? s : fotosuzSorular(s) }
const sin = (d) => { const s = sinavlarCoz(sinavDosyalari(d)); return fotoVar() ? s : fotosuzSinavlar(s) }

const DIZIN = 'virtual:dizin'
export default function icerik() {
  return {
    name: 'icerik',
    closeBundle() { if (!fotoVar()) fs.rmSync(path.join(KOK, 'dist/img/anatomi'), { recursive: true, force: true }) },
    resolveId(id) { if (id === DIZIN || id.startsWith('virtual:bolum/') || id.startsWith('virtual:sinav/')) return '\0' + id },
    async load(id) {
      if (id === '\0' + DIZIN) {
        const D = {}, yukB = [], yukS = []
        for (const d of DERSLER) {
          if (process.env.SADECE && d !== process.env.SADECE) { D[d] = { bolumler: [], sinavlar: [] }; continue }
          const B = []
          for (const f of bolumDosyalari(d)) {
            const ad = f.replace('.md', ''); const b = await bol(d, ad); const s = sor(d, ad)
            B.push({ ad, baslik: b.baslik ?? ad, ozet: b.ozet ?? '', grup: b.grup ?? '', sure: b.sure ?? 10, kesitler: b.kesitler.filter((k) => k.baslik).map(({ id, baslik }) => ({ id, baslik })), soru: s.dy.length + s.bosluk.length + s.test.length + s.uzun.length })
            yukB.push(`${JSON.stringify(d + '/' + ad)}: () => import(${JSON.stringify(`virtual:bolum/${d}/${ad}`)})`)
          }
          const S = sin(d).map(({ sorular, ...m }) => ({ ...m, ad: m.ad ?? `Sınav ${m.no}`, seviye: m.seviye ?? 1, sure: m.sure ?? 20, aciklama: m.aciklama ?? '', soru: sorular.length }))
          yukS.push(`${JSON.stringify(d)}: () => import(${JSON.stringify(`virtual:sinav/${d}`)})`)
          D[d] = { bolumler: B, sinavlar: S }
        }
        const k = path.join(KOK, 'credits'); const C = fs.existsSync(k) ? fs.readdirSync(k).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(k, f), 'utf8'))).filter((c) => !process.env.SADECE || bolumDosyalari(process.env.SADECE).some((f) => oku(process.env.SADECE, f).includes(`ikon/${c.ad}.svg`))) : []
        return `export const foto = ${fotoVar()};\nexport const dizin = ${JSON.stringify(D)};\nexport const kunye = ${JSON.stringify(C)};\nexport const bolumYukle = {${yukB.join(',\n')}};\nexport const sinavYukle = {${yukS.join(',\n')}};`
      }
      let m
      if ((m = /^\0virtual:bolum\/([^/]+)\/(.+)$/.exec(id))) {
        const b = await bol(m[1], m[2]); const s = sor(m[1], m[2])
        return `export default ${JSON.stringify({ ...b, sorular: s })}`
      }
      if ((m = /^\0virtual:sinav\/(.+)$/.exec(id))) return `export default ${JSON.stringify(sin(m[1]))}`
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
