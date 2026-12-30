import { useMemo, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'

type Bolum = 'N' | 'V'
type Kemik = { ad: string; b: Bolum; bilgi: string; yol?: string; ek?: string; icte?: boolean; cizgi?: boolean }

/* Şematik yan kafatası: burun solda, ense sağda. Alt çene ve os hyoideum görünsün diye aşağı çekildi. */
const KEMIKLER: Kemik[] = [
  { ad: 'Maxilla', b: 'V', bilgi: 'Üst çene kemiği (os maxillare). Yüz kemiklerinin en büyüklerinden biri, üst dişleri taşır.', yol: 'M146 131C153.3 129.5 174.7 125.3 190 122C205.3 118.7 230 112.8 238 111C238 114.8 236.8 126.8 238 134C239.2 141.2 241.7 148 245 154C248.3 160 255.8 167.3 258 170C259.7 172 263.7 178.8 268 182C272.3 185.2 278.3 187.3 284 189C289.7 190.7 299 191.5 302 192C303.5 194 310.2 199.3 311 204C311.8 208.7 310.2 215.3 307 220C303.8 224.7 294.5 230 292 232C285 232.5 265.3 234 250 235C234.7 236 215.3 237.2 200 238C184.7 238.8 167.8 241.3 158 240C148.2 238.7 145 235.2 141 230C137 224.8 135.2 212.5 134 209C135.5 205.2 140 194.5 143 186C146 177.5 151.5 167.2 152 158C152.5 148.8 147 135.5 146 131Z' },
  { ad: 'Os incisivum', b: 'V', bilgi: 'En önde. Kesici dişler buraya oturur. Ruminantta bu dişler yoktur.', yol: 'M146 131C141.7 134.2 130.3 144 120 150C109.7 156 96 162 84 167C72 172 57.7 176.2 48 180C38.3 183.8 31.7 186 26 190C20.3 194 14.3 199.2 14 204C13.7 208.8 16.3 216.7 24 219C31.7 221.3 47.7 219.2 60 218C72.3 216.8 85.7 213.5 98 212C110.3 210.5 128 209.5 134 209C135.5 205.2 140 194.5 143 186C146 177.5 151.5 167.2 152 158C152.5 148.8 147 135.5 146 131Z' },
  { ad: 'Os nasale', b: 'V', bilgi: 'Sağda ve solda birer tane. Burun boşluğunun üstünü örter, os frontale ile eklemleşir.', yol: 'M96 119C101.3 117.3 113.7 112.7 128 109C142.3 105.3 162.3 101.3 182 97C201.7 92.7 235.3 85.3 246 83C245.5 85.3 244.3 92.3 243 97C241.7 101.7 238.8 108.7 238 111C230 112.8 205.3 118.7 190 122C174.7 125.3 153.3 129.5 146 131C141.7 130.2 128.3 128 120 126C111.7 124 100 120.2 96 119Z' },
  { ad: 'Os frontale', b: 'N', bilgi: 'Önde, geniş ve düz. Göz çukurunun üstünü örter. Boynuzlu hayvanda processus cornualis buradan çıkar.', yol: 'M246 83C252 81.3 270.3 75.7 282 73C293.7 70.3 304.7 68.3 316 67C327.3 65.7 344.3 65.3 350 65C353 67.5 364 74.5 368 80C372 85.5 373.7 91.7 374 98C374.3 104.3 370.7 114.7 370 118C370.2 121 369.8 130 371 136C372.2 142 374.5 148.2 377 154C379.5 159.8 384.5 168.2 386 171C384 171.7 378.3 174.5 374 175C369.7 175.5 365 176.1 360 174C355 171.9 346.8 164.3 344.2 162.4C345.4 160.5 349.9 155.1 351.5 151C353.1 146.9 354.2 142.8 354 138C353.8 133.2 352.6 126.8 350.1 121.9C347.6 117.1 343.5 112.3 339 108.9C334.5 105.5 328.6 102.7 322.9 101.3C317.2 99.9 310 100 304.7 100.6C299.4 101.2 295 103.1 291 105.1C287 107.1 282.5 111.3 280.8 112.6C276.7 111.7 263.1 107.3 256 107C248.9 106.7 241 110.3 238 111C238.8 108.7 241.7 101.7 243 97C244.3 92.3 245.5 85.3 246 83Z' },
  { ad: 'Os parietale', b: 'N', bilgi: 'Kafatasının üstünde, iki yanda. Geniş ve düzdür, beyin hemisferlerinin üstünü korur.', yol: 'M350 65C355 64.3 370.3 61.5 380 61C389.7 60.5 399.3 60.7 408 62C416.7 63.3 428 67.8 432 69C433.5 72.8 438.7 84.5 441 92C443.3 99.5 445.2 110.3 446 114C444.8 115.8 441.3 121.3 439 125C436.7 128.7 433.2 134.2 432 136C429 133.7 420.7 125.5 414 122C407.3 118.5 399.3 115.7 392 115C384.7 114.3 373.7 117.5 370 118C370.7 114.7 374.3 104.3 374 98C373.7 91.7 372 85.5 368 80C364 74.5 353 67.5 350 65Z' },
  { ad: 'Os temporale', b: 'N', bilgi: 'Yan tarafta, üç parçalı. Orta ve iç kulağı barındırır, mandibula ile çene eklemini yapar.', yol: 'M370 118C373.7 117.5 384.7 114.3 392 115C399.3 115.7 407.3 118.5 414 122C420.7 125.5 429 133.7 432 136C434.5 139.7 443.8 150.3 447 158C450.2 165.7 451.8 175 451 182C450.2 189 443.5 197 442 200C440.2 201.2 434.7 206.3 431 207C427.3 207.7 421.8 204.5 420 204C418.7 204.3 414.8 207 412 206C409.2 205 406.8 200.5 403 198C399.2 195.5 393.8 191.8 389 191C384.2 190.2 376.5 192.7 374 193C375.2 191.3 379 186.7 381 183C383 179.3 385.2 173 386 171C384.5 168.2 379.5 159.8 377 154C374.5 148.2 372.2 142 371 136C369.8 130 370.2 121 370 118Z' },
  { ad: 'Os occipitale', b: 'N', bilgi: 'Arkada ve altta. Foramen magnum buradadır, atlas ile eklem yapar.', yol: 'M477 96C478.7 98.2 485.3 103.8 487 109C488.7 114.2 488 120.8 487 127C486 133.2 480.7 140.2 481 146C481.3 151.8 487.3 156.2 489 162C490.7 167.8 492.2 175.2 491 181C489.8 186.8 486.2 193.2 482 197C477.8 200.8 468.7 202.8 466 204C465.5 207.3 464.8 216.8 463 224C461.2 231.2 457.8 243.3 455 247C452.2 250.7 448 249.2 446 246C444 242.8 443.8 232.7 443 228C442.2 223.3 445.2 219.5 441 218C436.8 216.5 421.8 218.8 418 219C418.3 217.7 419.7 213.5 420 211C420.3 208.5 420 205.2 420 204C421.8 204.5 427.3 207.7 431 207C434.7 206.3 440.2 201.2 442 200C443.5 197 450.2 189 451 182C451.8 175 450.2 165.7 447 158C443.8 150.3 434.5 139.7 432 136C433.2 134.2 436.7 128.7 439 125C441.3 121.3 444.8 115.8 446 114C449.5 113.3 461.8 113 467 110C472.2 107 475.3 98.3 477 96Z' },
  { ad: 'Os sphenoidale', b: 'N', bilgi: 'Kafa tabanının ortasında, iki parçalı (presphenoidale, basisphenoidale). Hipofiz bezini taşır.', yol: 'M326 198C330 198 342 198.8 350 198C358 197.2 370 193.8 374 193C376.5 192.7 384.2 190.2 389 191C393.8 191.8 399.2 195.5 403 198C406.8 200.5 409.2 205 412 206C414.8 207 418.7 204.3 420 204C420 205.2 420.3 208.5 420 211C419.7 213.5 418.3 217.7 418 219C413.7 219.3 400.7 220.8 392 221C383.3 221.2 370.3 220.2 366 220C363.7 220 356.7 220.5 352 220C347.3 219.5 340.3 217.5 338 217C337.2 215.2 335 209.2 333 206C331 202.8 327.2 199.3 326 198Z' },
  { ad: 'Os zygomaticum', b: 'V', bilgi: 'Yüzün yanında, göz çukurunun dış kenarını yapar. Os temporale ile birleşip arcus zygomaticus’u kurar.', yol: 'M275.6 157C278.2 159.3 284.9 167.7 291 170.9C297.1 174.1 305.4 175.8 312 176C318.6 176.2 325 174.5 330.4 172.2C335.8 169.9 341.9 164 344.2 162.4C346.8 164.3 355 171.9 360 174C365 176.1 369.7 175.5 374 175C378.3 174.5 384 171.7 386 171C385.2 173 383 179.3 381 183C379 186.7 375.2 191.3 374 193C370 193.8 358 197.2 350 198C342 198.8 330 198 326 198C324 197.7 318 197 314 196C310 195 304 192.7 302 192C299 191.5 289.7 190.7 284 189C278.3 187.3 272.3 185.2 268 182C263.7 178.8 259.7 172 258 170C259.7 169.2 265.1 167.2 268 165C270.9 162.8 274.3 158.3 275.6 157Z' },
  { ad: 'Os lacrimale', b: 'V', bilgi: 'Göz çukurunun iç kısmında küçük, ince kemik. Gözyaşı kanallarını barındırır.', yol: 'M238 111C241 110.3 248.9 106.7 256 107C263.1 107.3 276.7 111.7 280.8 112.6C279.4 114.7 274.3 120.8 272.5 125C270.7 129.2 270.1 134.1 270 138C269.9 141.9 270.7 145.3 271.6 148.5C272.5 151.7 274.9 155.6 275.6 157C274.3 158.3 270.9 162.8 268 165C265.1 167.2 259.7 169.2 258 170C255.8 167.3 248.3 160 245 154C241.7 148 239.2 141.2 238 134C236.8 126.8 238 114.8 238 111Z' },
  { ad: 'Os ethmoidale', b: 'N', bilgi: 'Burun boşluğu ile beyin boşluğu arasında, içeride. Göz çukurunun medial duvarına katılır. Koku sinirleri buradan geçer.', yol: 'M286 138C286.2 131.7 291.5 123.2 296 119C300.5 114.8 307.3 112.7 313 113C318.7 113.3 326 116.7 330 121C334 125.3 337.3 132.8 337 139C336.7 145.2 332.3 153.8 328 158C323.7 162.2 316.5 164.2 311 164C305.5 163.8 299.2 161.3 295 157C290.8 152.7 285.8 144.3 286 138Z', icte: true },
  { ad: 'Vomer', b: 'N', bilgi: 'Burun boşluğunun alt kısmında, içeride. Burun bölmesinin bir parçasıdır.', yol: 'M158 206C163.5 202.5 182.3 201.8 196 199C209.7 196.2 225.3 191.2 240 189C254.7 186.8 274.5 185 284 186C293.5 187 297 191.5 297 195C297 198.5 294.2 204 284 207C273.8 210 251.7 210.8 236 213C220.3 215.2 202.2 218.8 190 220C177.8 221.2 168.3 222.3 163 220C157.7 217.7 152.5 209.5 158 206Z', icte: true },
  { ad: 'Os palatinum', b: 'V', bilgi: 'Damak kemiği. Ağız ve burun boşluklarının arkasında, ikisini birbirinden ayırır.', yol: 'M302 192C304 192.7 310 195 314 196C318 197 324 197.7 326 198C327.2 199.3 331 202.8 333 206C335 209.2 337.2 215.2 338 217C336.8 218.7 333.7 223.8 331 227C328.3 230.2 323.5 234.5 322 236C319.3 236.7 311 240.7 306 240C301 239.3 294.3 233.3 292 232C294.5 230 303.8 224.7 307 220C310.2 215.3 311.8 208.7 311 204C310.2 199.3 303.5 194 302 192Z' },
  { ad: 'Os pterygoideum', b: 'N', bilgi: 'Alt kısımda ince, uzun bir kemik. Ağız, burun ve farinks bölgesini destekler.', yol: 'M338 217C340.3 217.5 347.3 219.5 352 220C356.7 220.5 363.7 220 366 220C365.3 222.3 364 229.3 362 234C360 238.7 357.2 245.3 354 248C350.8 250.7 346.5 250.8 343 250C339.5 249.2 336.5 245.3 333 243C329.5 240.7 323.8 237.2 322 236C323.5 234.5 328.3 230.2 331 227C333.7 223.8 336.8 218.7 338 217Z' },
  { ad: 'Os interparietale', b: 'N', bilgi: 'Os parietale ile os occipitale arasında küçük bir kemik. Genç hayvanda daha belirgindir.', yol: 'M432 69C436.2 70.7 449.5 74.5 457 79C464.5 83.5 473.7 93.2 477 96C475.3 98.3 472.2 107 467 110C461.8 113 449.5 113.3 446 114C445.2 110.3 443.3 99.5 441 92C438.7 84.5 433.5 72.8 432 69Z' },
  { ad: 'Mandibula', b: 'V', bilgi: 'Alt çene. Alt dişleri taşır, os temporale ile çene eklemini yapar.', yol: 'M28 302C32.8 301.2 40.3 304 52 306C63.7 308 81.7 312.8 98 314C114.3 315.2 129.7 312.3 150 313C170.3 313.7 197 316.7 220 318C243 319.3 271.8 321.3 288 321C304.2 320.7 309.5 319.5 317 316C324.5 312.5 328.5 306.8 333 300C337.5 293.2 340.7 281.7 344 275C347.3 268.3 350 263 353 260C356 257 359.3 255.8 362 257C364.7 258.2 367 262.7 369 267C371 271.3 371.5 279.2 374 283C376.5 286.8 381.2 291 384 290C386.8 289 388.2 280.3 391 277C393.8 273.7 397.3 270.3 401 270C404.7 269.7 411 270.8 413 275C415 279.2 413.5 285.3 413 295C412.5 304.7 412.5 320.7 410 333C407.5 345.3 404.3 359.2 398 369C391.7 378.8 382 386.8 372 392C362 397.2 349.3 399 338 400C326.7 401 314.2 400 304 398C293.8 396 287.7 390.5 277 388C266.3 385.5 254.8 385.2 240 383C225.2 380.8 208 379.7 188 375C168 370.3 140.7 361.2 120 355C99.3 348.8 78.7 343.2 64 338C49.3 332.8 38.8 328.5 32 324C25.2 319.5 23.7 314.7 23 311C22.3 307.3 23.2 302.8 28 302Z' },
  { ad: 'Os hyoideum', b: 'V', bilgi: 'Dil, yutak ve gırtlak kaslarının destek noktası. Os temporale’ye asılıdır.', yol: 'M489 272C483 308 471 334 457 356C453 364 451 370 449 378M421 389C433 387 443 382 449 378C467 382 483 384 499 382', cizgi: true },
  { ad: 'Os rostrale', b: 'V', bilgi: 'Slaytlarda viscerocranium listesinde yalnız adı geçer, ayrıca anlatılmaz. Bu yüzden haritada yeri gösterilmedi.' },
]
const BOLUM = { N: 'Neurocranium', V: 'Viscerocranium' } as const
const RENK = { N: 'var(--c1)', V: 'var(--c3)' } as const
const HARITADA = KEMIKLER.map((k, i) => [k, i] as const).filter(([k]) => k.yol).map(([, i]) => i)

const karistir = (L: number[]) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

type Mod = 'kesfet' | 'bul' | 'bolum'
type Oyun = { sira: number[]; k: number; deneme: number; ilk: number; son: { iyi: boolean; m: string } | null; bulunan: number[]; kotu: number | null }
const yeni = (): Oyun => ({ sira: karistir(HARITADA), k: 0, deneme: 0, ilk: 0, son: null, bulunan: [], kotu: null })

export default function KafatasiHaritasi() {
  const [mod, setMod] = useState<Mod>('kesfet')
  const [sec, setSec] = useState(0)
  const [o, setO] = useState<Oyun>(yeni)
  const [odak, setOdak] = useState<number | null>(null)
  const hedef = mod !== 'kesfet' && o.k < o.sira.length ? o.sira[o.k] : null
  const gruplu = useMemo(() => (['N', 'V'] as Bolum[]).map((b) => [b, KEMIKLER.map((k, i) => [k, i] as const).filter(([k]) => k.b === b)] as const), [])

  const degistir = (m: Mod) => { setMod(m); setO(yeni()) }
  const dokun = (i: number) => {
    if (mod === 'kesfet') return setSec(i)
    if (mod !== 'bul' || hedef == null || o.bulunan.includes(i)) return
    if (i === hedef) setO({ ...o, k: o.k + 1, deneme: 0, ilk: o.ilk + (o.deneme ? 0 : 1), kotu: null, bulunan: [...o.bulunan, i], son: { iyi: true, m: `Doğru, ${KEMIKLER[i].ad} burada.` } })
    else setO({ ...o, deneme: o.deneme + 1, kotu: i, son: { iyi: false, m: `Orası ${KEMIKLER[i].ad}.${o.deneme >= 1 ? ' Doğru yer yanıp sönüyor.' : ''}` } })
  }
  const bolumSec = (b: Bolum) => {
    if (hedef == null) return
    const k = KEMIKLER[hedef]; const iyi = k.b === b
    setO({ ...o, k: o.k + 1, ilk: o.ilk + (iyi ? 1 : 0), bulunan: [...o.bulunan, hedef], son: { iyi, m: `${iyi ? 'Doğru' : 'Olmadı'}: ${k.ad}, ${BOLUM[k.b].toLowerCase()}.` } })
  }
  const tus = (e: KeyboardEvent, i: number) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dokun(i) } }

  const boya = (i: number) => {
    const k = KEMIKLER[i]; const c = RENK[k.b]; const yumusak = k.b === 'N' ? 'var(--c1-soft)' : 'var(--c3-soft)'
    if (mod === 'kesfet') return i === sec ? { fill: c, op: 0.62, stroke: 'var(--ink)', sw: 3 } : { fill: yumusak, op: 1, stroke: c, sw: 1.6 }
    if (mod === 'bolum') return i === hedef ? { fill: 'var(--accent)', op: 0.55, stroke: 'var(--ink)', sw: 3 } : o.bulunan.includes(i) ? { fill: yumusak, op: 1, stroke: c, sw: 1.6 } : { fill: 'var(--surface-2)', op: 1, stroke: 'var(--ink-2)', sw: 1.2 }
    if (o.bulunan.includes(i)) return { fill: 'var(--iyi-soft)', op: 1, stroke: 'var(--iyi)', sw: 2 }
    if (i === hedef && o.deneme >= 2) return { fill: 'var(--accent)', op: 0.5, stroke: 'var(--ink)', sw: 3 }
    if (i === o.kotu) return { fill: 'var(--kotu-soft)', op: 1, stroke: 'var(--kotu)', sw: 2.4 }
    return { fill: 'var(--surface-2)', op: 1, stroke: 'var(--ink-2)', sw: 1.2 }
  }
  const s = KEMIKLER[sec]
  const ust = mod === 'kesfet' ? (s.yol ? sec : null) : mod === 'bolum' ? hedef : hedef != null && o.deneme >= 2 ? hedef : null
  const sekme = (m: Mod, ad: string) => <button key={m} type="button" role="tab" aria-selected={mod === m} onClick={() => degistir(m)} className={`min-h-11 cursor-pointer rounded-full border px-4 text-[.95rem] font-medium ${mod === m ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ust)]' : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink-2)]'}`}>{ad}</button>

  return (
    <div className="text-[var(--ink)]">
      <h4 className="text-lg font-semibold">Kafatası haritası</h4>
      <p className="text-[.95rem] text-[var(--ink-2)]">Yandan, şematik. Burun solda. Alt çene ile os hyoideum görünsün diye aşağı çekildi, kesik çizgili kemikler içeridedir.</p>
      <div role="tablist" aria-label="Çalışma biçimi" className="mt-3 flex flex-wrap gap-2">{sekme('kesfet', 'Keşfet')}{sekme('bul', 'Bul')}{sekme('bolum', 'Hangi bölüm?')}</div>

      <div className="mt-3 min-h-16 rounded-lg bg-[var(--surface-2)] px-3.5 py-2.5 leading-snug" aria-live="polite">
        {mod === 'kesfet' && <><span className="font-semibold">{s.ad}</span> <span className="ml-1 inline-block rounded-md px-2 py-0.5 text-[.88rem] font-medium" style={{ background: s.b === 'N' ? 'var(--c1-soft)' : 'var(--c3-soft)' }}>{BOLUM[s.b]}</span><span className="mt-1 block text-[.97rem]">{s.bilgi}</span></>}
        {mod !== 'kesfet' && hedef != null && (mod === 'bul' ? <><span className="text-[var(--ink-2)]">Haritada bul ({o.k + 1} / {o.sira.length}): </span><strong>{KEMIKLER[hedef].ad}</strong></> : <><span className="text-[var(--ink-2)]">Hangi bölümde ({o.k + 1} / {o.sira.length}): </span><strong>{KEMIKLER[hedef].ad}</strong></>)}
        {mod !== 'kesfet' && hedef == null && <><strong>Bitti.</strong> {o.sira.length} kemikten {o.ilk} tanesini ilk denemede bildin.</>}
        {mod !== 'kesfet' && o.son && <span className={`mt-1 flex items-center gap-1.5 text-[.95rem] ${o.son.iyi ? 'text-[var(--iyi)]' : 'text-[var(--kotu)]'}`}>{o.son.iyi ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}{o.son.m}</span>}
      </div>

      <svg viewBox="0 50 520 354" className="mt-3 w-full" role="group" aria-label="Şematik kafatası, yandan">
        <text x="8" y="160" fontSize="15" fill="var(--ink-2)">Burun</text><text x="514" y="76" fontSize="15" fill="var(--ink-2)" textAnchor="end">Ense</text>
        {HARITADA.map((i) => {
          const k = KEMIKLER[i]; const b = boya(i); const ortak = { role: 'button', tabIndex: 0, 'aria-label': mod === 'kesfet' ? k.ad : `Bölge ${HARITADA.indexOf(i) + 1}`, 'aria-pressed': mod === 'kesfet' ? i === sec : undefined, onClick: () => dokun(i), onKeyDown: (e: KeyboardEvent) => tus(e, i), onFocus: (e: FocusEvent<SVGGElement>) => e.currentTarget.matches(':focus-visible') && setOdak(i), onBlur: () => setOdak(null), style: { cursor: 'pointer', outline: 'none' } }
          return k.cizgi ? (
            <g key={k.ad} {...ortak}>
              <path d={k.yol} fill="none" stroke="transparent" strokeWidth="38" strokeLinecap="round" />
              <path d={k.yol} fill="none" stroke={b.stroke} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
              <path d={k.yol} fill="none" stroke="var(--surface)" strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={k.yol} fill="none" stroke={b.fill} strokeOpacity={b.op} strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" />
              {odak === i && <path d={k.yol} fill="none" stroke="var(--accent)" strokeWidth="3" />}
            </g>
          ) : (
            <g key={k.ad} {...ortak}>
              <path d={k.yol} fill="var(--surface)" />
              <path d={k.yol} fill={b.fill} fillOpacity={k.icte && mod === 'kesfet' && i !== sec ? 0.75 : b.op} stroke={b.stroke} strokeWidth={b.sw} strokeLinejoin="round" strokeDasharray={k.icte ? '6 4' : undefined} />
              <path d={k.yol} fill="transparent" stroke="transparent" strokeWidth="10" />
              {odak === i && <path d={k.yol} fill="none" stroke="var(--accent)" strokeWidth="5" />}
            </g>
          )
        })}
        {/* Seçili kemiğin çerçevesi komşularının altında kalmasın. */}
        {ust != null && !KEMIKLER[ust].cizgi && <path d={KEMIKLER[ust].yol} fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" pointerEvents="none" />}
        <g pointerEvents="none" stroke="var(--ink-2)" fill="none" strokeLinecap="round">
          <circle cx="430" cy="178" r="6.5" strokeWidth="2.5" />
          <path d="M160 242V251M181 241V250M202 240V249M223 239V248M244 238V247M265 237V246M286 235V244M18 221L15 230M27 222L25 231M36 221L35 230" strokeWidth="4" />
          <path d="M160 309V300M181 310V301M202 312V303M223 314V305M244 315V306M265 316V307M284 317V308M30 298L27 289M39 299L37 290M48 301L47 292" strokeWidth="4" />
        </g>
      </svg>

      {mod === 'kesfet' && <div className="mt-3 grid gap-3 @lg:grid-cols-2">
        {gruplu.map(([b, L]) => (
          <div key={b}>
            <p className="mb-1.5 font-semibold">{BOLUM[b]} <span className="font-normal text-[var(--ink-2)]">({L.length} kemik)</span></p>
            <div className="flex flex-wrap gap-1.5">{L.map(([k, i]) => <button key={k.ad} type="button" aria-pressed={sec === i} onClick={() => setSec(i)} className="min-h-10 cursor-pointer rounded-lg border px-3 text-[.93rem]" style={{ borderColor: sec === i ? RENK[b] : 'var(--line)', background: sec === i ? (b === 'N' ? 'var(--c1-soft)' : 'var(--c3-soft)') : 'var(--bg)' }}>{k.ad}</button>)}</div>
          </div>
        ))}
      </div>}
      {mod === 'bolum' && hedef != null && <div className="mt-3 grid grid-cols-2 gap-2.5">{(['N', 'V'] as Bolum[]).map((b) => <button key={b} type="button" onClick={() => bolumSec(b)} className="min-h-12 cursor-pointer rounded-lg border-2 px-3 font-medium hover:brightness-105" style={{ borderColor: RENK[b], background: b === 'N' ? 'var(--c1-soft)' : 'var(--c3-soft)' }}>{BOLUM[b]}</button>)}</div>}
      {mod !== 'kesfet' && <button type="button" onClick={() => setO(yeni())} className="dugme mt-3"><RotateCcw size={16} aria-hidden="true" />Baştan başla</button>}
    </div>
  )
}
