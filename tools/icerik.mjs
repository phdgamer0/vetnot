import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { Marked } from 'marked'
import { imageSizeFromFile } from 'image-size/fromFile'
import { imageSize } from 'image-size'

export const KOK = path.resolve(import.meta.dirname, '..')
export const DERSLER = ['anatomi', 'biyokimya', 'fizyoloji', 'viroloji', 'mikrobiyoloji']
const KUTU = ['onemli', 'bilgi', 'klinik', 'dikkat', 'ozet']
const BLOK = ['akis', 'dongu', 'agac', 'adimlar', 'kartlar', 'karsilastir', 'grafik', 'esles', 'sirala', 'gruplandir', 'zaman', 'svg', 'etiketli', 'widget', 'farklar', 'kaslar']

export const slug = (s) =>
  s.replace(/<[^>]+>/g, '').toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth, text }) {
      const id = slug(text)
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>`
    },
    table(t) {
      const hiza = (a) => (a ? ` style="text-align:${a}"` : '')
      const bas = t.header.map((h) => `<th${hiza(h.align)}>${this.parser.parseInline(h.tokens)}</th>`).join('')
      const gov = t.rows.map((r) => '<tr>' + r.map((h) => `<td${hiza(h.align)}>${this.parser.parseInline(h.tokens)}</td>`).join('') + '</tr>').join('')
      const kisa = t.header.length > 4 && t.rows.every((r) => r.every((h, i) => !i || h.text.length <= 14)) // sayı tabloları telefonda sıkışabilir
      return `<div class="tablo${kisa ? ' kisa' : ''}" tabindex="0" role="region" aria-label="Tablo"><table><thead><tr>${bas}</tr></thead><tbody>${gov}</tbody></table></div>`
    },
    link({ href, tokens }) {
      const ic = this.parser.parseInline(tokens)
      return href.startsWith('/') ? `<a href="#${href}">${ic}</a>` : `<a href="${href}" target="_blank" rel="noreferrer">${ic}</a>`
    },
  },
})
export const md = (s) => marked.parse(String(s ?? '')).trim()

async function resim(yol, hata) {
  const f = path.join(KOK, 'public/img', yol)
  if (!fs.existsSync(f)) { hata(`görsel yok: ${yol}`); return { src: yol, w: 600, h: 400 } }
  try {
    const { width, height } = await imageSizeFromFile(f)
    return { src: yol, w: Math.round(width), h: Math.round(height) }
  } catch { return { src: yol, w: 600, h: 400 } }
}

const boyut = new Map()
/** Soru görselleri için eşzamanlı sürüm. */
function resimHemen(yol, hata) {
  if (boyut.has(yol)) return boyut.get(yol)
  const f = path.join(KOK, 'public/img', String(yol))
  if (!fs.existsSync(f)) { hata(`görsel yok: ${yol}`); return { src: yol, w: 600, h: 400 } }
  try { const { width, height } = imageSize(fs.readFileSync(f)); const r = { src: yol, w: Math.round(width), h: Math.round(height) }; boyut.set(yol, r); return r } catch { return { src: yol, w: 600, h: 400 } }
}
const yuzde = (v) => typeof v === 'number' && v >= 0 && v <= 100
const kutu4 = (c) => Array.isArray(c) && c.length === 4 && c.every((v) => typeof v === 'number')

function svgDenetle(kod, hata) {
  const m = /viewBox="([\d.\s-]+)"/.exec(kod)
  if (!m) return hata('svg: viewBox yok')
  const w = +m[1].trim().split(/\s+/)[2]
  if (w > 540) hata(`svg: viewBox genişliği ${w} > 520`)
  for (const f of kod.matchAll(/font-size[=:]\s*"?\s*([\d.]+)/g)) if (+f[1] < 14) hata(`svg: yazı ${f[1]}px < 15`)
  if (/<script/i.test(kod)) hata('svg: script yasak')
  if (/(fill|stroke)="#/i.test(kod)) hata('svg: sabit renk kullanılmış, CSS değişkeni kullan')
  if (/<text(?![^>]*fill)/.test(kod.replace(/<g[^>]*fill="var\(--ink[^>]*>[\s\S]*?<\/g>/g, ''))) { /* css varsayılanı ink */ }
}

const zorunlu = {
  akis: ['dugumler'], dongu: ['dugumler'], agac: ['kok'], adimlar: ['adimlar'], kartlar: ['kartlar'], karsilastir: ['sutunlar', 'satirlar'],
  grafik: ['tur', 'x', 'seriler'], esles: ['ciftler'], sirala: ['ogeler'], gruplandir: ['gruplar'], zaman: ['olaylar'], svg: ['kod'], etiketli: ['noktalar'], widget: ['ad'], farklar: ['turler', 'farklar'], kaslar: ['kaslar'],
}

/** Tırnaksız virgül yüzünden bölünen metinleri yakalar: { not: a, b } -> b: null */
function bosAnahtar(d, hata, yol = '') {
  if (/\.(cerceve|gorseller)$/.test(yol)) return
  if (Array.isArray(d)) d.forEach((x, i) => bosAnahtar(x, hata, `${yol}[${i}]`))
  else if (d && typeof d === 'object') for (const [k, v] of Object.entries(d)) { if (v === null) hata(`${yol}.${k}: boş değer (tırnaksız virgül olabilir)`); else bosAnahtar(v, hata, `${yol}.${k}`) }
}
async function blokCoz(tur, ham, hata) {
  if (!BLOK.includes(tur)) { hata(`bilinmeyen blok: ${tur}`); return null }
  let d
  try { d = YAML.parse(ham) } catch (e) { hata(`${tur} YAML: ${e.message.split('\n')[0]}`); return null }
  if (!d || typeof d !== 'object') { hata(`${tur}: boş`); return null }
  bosAnahtar(tur === 'grafik' ? { ...d, seriler: d.seriler?.map(({ veri, ...r }) => r) } : d, (e) => hata(`${tur}${e}`))
  if (tur === 'esles') for (const c of d.ciftler ?? []) if (!Array.isArray(c) || c.length !== 2) hata(`esles: çift 2 ögeli değil: ${JSON.stringify(c)}`)
  for (const z of zorunlu[tur]) if (d[z] == null) { hata(`${tur}: "${z}" eksik`); return null }
  if (tur === 'adimlar') for (const a of d.adimlar) { a.html = md(a.metin); if (a.gorsel) a.gorsel = await resim(a.gorsel, hata) }
  if (tur === 'svg') svgDenetle(d.kod, hata)
  if (tur === 'etiketli') { if (d.svg) svgDenetle(d.svg, hata); else if (d.gorsel) d.gorsel = await resim(d.gorsel, hata); else hata('etiketli: gorsel veya svg gerekli') }
  if (tur === 'etiketli') d.noktalar.forEach((n, i) => { if (!yuzde(n?.x) || !yuzde(n?.y)) hata(`etiketli: ${i + 1}. noktanın x/y değeri 0-100 olmalı`); if (!n?.ad) hata(`etiketli: ${i + 1}. noktanın adı yok`) })
  if (tur === 'farklar') {
    if (!Array.isArray(d.turler) || d.turler.length < 2 || d.turler.length > 4) { hata('farklar: 2-4 tür olmalı'); return null }
    for (const f of d.farklar) {
      const k = `farklar "${f.ad}"`
      if (!Array.isArray(f.degerler) || f.degerler.length !== d.turler.length) { hata(`${k}: ${f.degerler?.length ?? 0} değer, ${d.turler.length} tür`); return null }
      if (f.gorseller) { if (f.gorseller.length !== d.turler.length) hata(`${k}: görsel sayısı tür sayısıyla uyuşmuyor`); f.gorseller = await Promise.all(f.gorseller.map((g) => (g ? resim(g, (e) => hata(`${k}: ${e}`)) : null))) }
      if (f.cerceve) { if (f.cerceve.length !== d.turler.length) hata(`${k}: çerçeve sayısı tür sayısıyla uyuşmuyor`); f.cerceve = f.cerceve.map((c) => { const L = c == null ? [] : kutu4(c) ? [c] : c; if (!Array.isArray(L) || !L.every(kutu4)) { hata(`${k}: çerçeve [x, y, en, boy] olmalı`); return [] } return L }) }
    }
  }
  if (tur === 'kaslar') for (const m of d.kaslar) { if (!m?.ad) hata('kaslar: adı olmayan kas'); for (const a of Object.keys(m ?? {})) if (!['ad', 'origo', 'insertio', 'fonksiyon', 'innervasyon', 'not'].includes(a)) hata(`kaslar "${m.ad}": beklenmeyen alan "${a}"`) }
  if (tur === 'karsilastir') for (const s of d.satirlar) if (!Array.isArray(s.degerler) || s.degerler.length !== d.sutunlar.length) { hata(`karsilastir: "${s.ozellik}" satırında ${s.degerler?.length} değer, ${d.sutunlar.length} sütun`); return null }
  if (tur === 'grafik') {
    if (!['cubuk', 'cizgi', 'alan', 'pasta'].includes(d.tur)) hata(`grafik: tur "${d.tur}"`)
    for (const s of d.seriler) if (s.veri?.length !== d.x.length) { hata(`grafik: "${s.ad}" veri sayısı x ile uyuşmuyor`); return null }
    if (d.seriler.length > 6) hata('grafik: en çok 6 seri')
  }
  if (tur === 'esles') { const s = d.ciftler.map((c) => c[1]); if (new Set(s).size !== s.length) hata('esles: sağ taraflar tekrar ediyor') }
  if (tur === 'dongu' && (d.dugumler.length < 3 || d.dugumler.length > 10)) hata('dongu: 3-10 düğüm olmalı')
  if (tur === 'widget' && !fs.existsSync(path.join(KOK, 'src/widgets', d.ad + '.tsx'))) hata(`widget yok: ${d.ad}`)
  return { t: tur, ...(tur === 'grafik' ? { ...d, t: 'grafik', tur: d.tur } : d) }
}

export function onBilgi(ham) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(ham)
  if (!m) return { meta: {}, govde: ham }
  return { meta: YAML.parse(m[1]) ?? {}, govde: m[2] }
}

/** Bir bölüm dosyasını JSON'a çevirir. */
export async function bolumCoz(ham, hata = () => {}) {
  let meta = {}, govde = ham
  try { ({ meta, govde } = onBilgi(ham)) } catch (e) { hata('ön bilgi YAML: ' + e.message.split('\n')[0]) }
  for (const z of ['baslik', 'ozet', 'grup', 'sure', 'hedefler']) if (meta[z] == null) hata(`ön bilgi: "${z}" eksik`)
  const kesitler = []; let kesit = { id: 'giris', baslik: '', bloklar: [] }; let tampon = []
  const satirlar = govde.split(/\r?\n/)
  const bosalt = () => { const s = tampon.join('\n').trim(); tampon = []; if (s) kesit.bloklar.push({ t: 'md', html: md(s) }) }
  const resimRe = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/
  for (let i = 0; i < satirlar.length; i++) {
    const s = satirlar[i]; let m
    if ((m = /^##\s+(.+)$/.exec(s))) {
      bosalt(); if (kesit.bloklar.length || kesit.baslik) kesitler.push(kesit)
      kesit = { id: slug(m[1]), baslik: m[1].replace(/[*_`]/g, ''), bloklar: [] }
    } else if ((m = /^```\s*([a-z]+)\s*$/.exec(s))) {
      bosalt(); const ic = []; let j = i + 1
      while (j < satirlar.length && !/^```\s*$/.test(satirlar[j])) ic.push(satirlar[j++])
      if (j >= satirlar.length) hata(`satır ${i + 1}: kapanmamış ${m[1]} bloğu`)
      const b = await blokCoz(m[1], ic.join('\n'), (e) => hata(`gövde satır ${i + 1}: ${e}`)); if (b) kesit.bloklar.push(b); i = j
    } else if ((m = /^:::\s*([a-z]+)\s*(.*)$/.exec(s))) {
      bosalt(); const ic = []; let j = i + 1
      while (j < satirlar.length && !/^:::\s*$/.test(satirlar[j])) ic.push(satirlar[j++])
      if (j >= satirlar.length) hata(`gövde satır ${i + 1}: kapanmamış kutu`)
      if (!KUTU.includes(m[1])) hata(`gövde satır ${i + 1}: bilinmeyen kutu "${m[1]}"`)
      kesit.bloklar.push({ t: 'kutu', tur: m[1], baslik: m[2].trim(), html: md(ic.join('\n')) }); i = j
    } else if (resimRe.test(s)) {
      bosalt(); const g = []
      while (i < satirlar.length && (m = resimRe.exec(satirlar[i]))) { g.push({ alt: m[1], ...(await resim(m[2], (e) => hata(`gövde satır ${i + 1}: ${e}`))) }); i++ }
      i--; kesit.bloklar.push({ t: 'resim', gorseller: g })
    } else {
      if (/^#\s/.test(s)) hata(`gövde satır ${i + 1}: # başlık kullanma`)
      if (/!\[[^\]]*\]\([^)]+\)/.test(s)) hata(`gövde satır ${i + 1}: resim tek başına satırda olmalı`)
      tampon.push(s)
    }
  }
  bosalt(); if (kesit.bloklar.length || kesit.baslik) kesitler.push(kesit)
  const g = new Map(); for (const k of kesitler) { const n = (g.get(k.id) ?? 0) + 1; g.set(k.id, n); if (n > 1) k.id += '-' + n }
  return { ...meta, hedefler: meta.hedefler ?? [], kesitler }
}

/** [x, y] ya da [[x, y, "A"], ...] -> hep liste */
function isaretler(n) {
  const L = Array.isArray(n) && typeof n[0] === 'number' ? [n] : n
  return Array.isArray(L) && L.length && L.every((p) => Array.isArray(p) && yuzde(p[0]) && yuzde(p[1])) ? L.map((p) => (p[2] == null ? [p[0], p[1]] : [p[0], p[1], String(p[2])])) : null
}
export function soruDenetle(q, t, hata) {
  if (!q || typeof q.s !== 'string') return hata(`${t}: soru metni (s) yok`)
  const k = `${t} "${q.s.slice(0, 40)}…"`
  bosAnahtar(q, (e) => hata(`${k}${e}`))
  const izin = ['s', 'c', 'a', 'o', 'olcut', 't', 'puan', 'g', 'n']; for (const x of Object.keys(q)) if (!izin.includes(x)) hata(`${k}: beklenmeyen alan "${x}"`)
  if (q.g) resimHemen(q.g, (e) => hata(`${k}: ${e}`))
  if (q.n != null && !isaretler(q.n)) hata(`${k}: n, [x, y] ya da [[x, y, "A"], ...] olmalı (0-100)`)
  if (q.n != null && !q.g) hata(`${k}: n var ama g (görsel) yok`)
  if (t === 'dy') { if (typeof q.c !== 'boolean') hata(`${k}: c true/false olmalı`) }
  else if (t === 'test') { if (!Array.isArray(q.o) || q.o.length !== 5) hata(`${k}: 5 şık olmalı`); else { if (!Number.isInteger(q.c) || q.c < 0 || q.c >= q.o.length) hata(`${k}: c geçersiz`); if (new Set(q.o.map(String)).size !== q.o.length) hata(`${k}: şık tekrarı`) } }
  else if (t === 'bosluk') { const n = (q.s.match(/_{3,}/g) ?? []).length; if (!Array.isArray(q.c) || q.c.length !== n || !n) hata(`${k}: ${n} boşluk, ${q.c?.length ?? 0} cevap`) }
  else if (t === 'uzun') { if (typeof q.c !== 'string') hata(`${k}: örnek cevap yok`); if (!Array.isArray(q.olcut) || !q.olcut.length) hata(`${k}: olcut yok`) }
  else hata(`${k}: bilinmeyen tür`)
  if (t !== 'uzun' && !q.a) hata(`${k}: açıklama (a) yok`)
}
/** Doğru cevap aynı harfte yığılmasın: şıkları soru metnine göre sabit biçimde karıştırır. Sıralı şıklara dokunmaz. */
function siklariDagit(q) {
  const o = (q.o ?? []).map(String); if (o.length < 3 || !Number.isInteger(q.c) || o.some((x) => /^\s*[-+%<>~]?\d|^(Yalnız|I|II|III|IV|V)\b|hepsi|hiçbiri|yukarıdaki/i.test(x))) return { o, c: q.c }
  let h = 2166136261; for (const k of String(q.s)) h = Math.imul(h ^ k.codePointAt(0), 16777619)
  const d = o.map((x, i) => [x, i]); for (let i = d.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) + i; const j = (h >>> 0) % (i + 1); [d[i], d[j]] = [d[j], d[i]] }
  return { o: d.map((x) => x[0]), c: d.findIndex((x) => x[1] === q.c) }
}
const soruDuzelt = (q, t) => ({ ...q, t, s: String(q.s), ...(q.g && { g: resimHemen(q.g, () => {}), ...(q.n != null && { n: isaretler(q.n) ?? undefined }) }), ...(q.a != null && { a: String(q.a) }), ...(t === 'test' && siklariDagit(q)), ...(t === 'bosluk' && { c: (q.c ?? []).map(String) }), ...(t === 'uzun' && { c: md(q.c), olcut: (q.olcut ?? []).map(String) }) })

export function sorularCoz(ham, hata = () => {}) {
  let d; try { d = YAML.parse(ham) ?? {} } catch (e) { hata('YAML: ' + e.message.split('\n')[0]); return { dy: [], bosluk: [], test: [], uzun: [] } }
  const r = {}
  for (const t of ['dy', 'bosluk', 'test', 'uzun']) { const L = Array.isArray(d[t]) ? d[t] : []; if (!L.length) hata(`"${t}" soruları yok`); L.forEach((q) => soruDenetle(q, t, hata)); r[t] = L.filter((q) => q?.s).map((q) => soruDuzelt(q, t)) }
  return r
}

export function sinavlarCoz(dosyalar, hata = () => {}) {
  const M = new Map()
  for (const [ad, ham] of dosyalar) {
    let d; try { d = YAML.parse(ham) } catch (e) { hata(`${ad} YAML: ${e.message.split('\n')[0]}`); continue }
    for (const x of Array.isArray(d) ? d : []) {
      if (!Number.isInteger(x.no)) { hata(`${ad}: no yok`); continue }
      const v = M.get(x.no) ?? { no: x.no, sorular: [], parca: [] }
      const L = x.sorular ?? []; L.forEach((q, i) => soruDenetle(q, q?.t, (e) => hata(`${ad} sınav ${x.no} soru ${i + 1}: ${e}`)))
      const S = L.filter((q) => q?.s && q?.t).map((q) => soruDuzelt(q, q.t))
      M.set(x.no, { ...v, ...x, sorular: [...v.sorular, ...S], parca: S.length ? [...v.parca, S] : v.parca })
    }
  }
  const R = [...M.values()].sort((a, b) => a.no - b.no)
  // karisik: true ise konular iç içe geçer: her dosyadan sırayla bir soru alınır.
  for (const s of R) { if (s.karisik) { const n = Math.max(0, ...s.parca.map((p) => p.length)); s.sorular = Array.from({ length: n }, (_, i) => s.parca.flatMap((p) => (i < p.length ? [p[i]] : []))).flat() } delete s.parca; delete s.karisik }
  // Yazılı sorular sınavın sonunda durur.
  for (const s of R) s.sorular = [...s.sorular.filter((q) => q.t !== 'uzun'), ...s.sorular.filter((q) => q.t === 'uzun')]
  return R
}

/* Anatomi fotoğrafları izne bağlı: klasör yoksa ya da FOTO=0 ise site onlarsız derlenir. */
const FOTO_KLASORU = path.join(KOK, 'public/img/anatomi')
export const fotoVar = () => process.env.FOTO !== '0' && fs.existsSync(FOTO_KLASORU) && fs.readdirSync(FOTO_KLASORU).length > 0
const izinli = (g) => !!g && !g.src.startsWith('anatomi/')
const kac = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')
export function fotosuzBolum(b) {
  for (const k of b.kesitler) k.bloklar = k.bloklar.flatMap((x) => {
    if (x.t === 'resim') { const g = x.gorseller.filter(izinli); return g.length ? [{ ...x, gorseller: g }] : [] }
    if (x.t === 'etiketli' && x.gorsel && !izinli(x.gorsel)) {
      const N = x.noktalar.filter((n, i) => x.noktalar.findIndex((m) => m.ad === n.ad) === i)
      const html = N.filter((n) => n.not).length * 2 >= N.length ? `<ul>${N.map((n) => `<li><strong>${kac(n.ad)}</strong>${n.not ? ': ' + kac(n.not) : ''}</li>`).join('')}</ul>` : `<p>${N.map((n) => kac(n.ad)).join(', ')}.</p>`
      return [{ t: 'kutu', tur: 'ozet', baslik: x.baslik ?? 'Yapılar', html }]
    }
    if (x.t === 'farklar') return [{ ...x, farklar: x.farklar.map(({ gorseller, cerceve, ...f }) => (gorseller?.every((g) => !g || izinli(g)) ? { ...f, gorseller, cerceve } : f)) }]
    if (x.t === 'adimlar') return [{ ...x, adimlar: x.adimlar.map((a) => (a.gorsel && !izinli(a.gorsel) ? { ...a, gorsel: undefined } : a)) }]
    return [x]
  })
  return b
}
export const fotosuzSorular = (s) => Object.fromEntries(Object.entries(s).map(([t, L]) => [t, L.filter((q) => !q.g || izinli(q.g))]))
export const fotosuzSinavlar = (R) => R.map((x) => ({ ...x, sorular: x.sorular.filter((q) => !q.g || izinli(q.g)) })).filter((x) => x.sorular.length)

export function bolumDosyalari(ders) {
  const k = path.join(KOK, 'content', ders)
  return fs.existsSync(k) ? fs.readdirSync(k).filter((f) => /^\d\d-.*\.md$/.test(f)).sort() : []
}
export function sinavDosyalari(ders) {
  const k = path.join(KOK, 'content', ders, 'sinavlar')
  return fs.existsSync(k) ? fs.readdirSync(k).filter((f) => f.endsWith('.yaml')).sort().map((f) => [f, fs.readFileSync(path.join(k, f), 'utf8')]) : []
}
export const oku = (...p) => { const f = path.join(KOK, 'content', ...p); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '' }
