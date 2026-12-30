---
baslik: Ön kol ve el kemikleri
ozet: Radius ve ulna, el bileği, el tarağı, parmak ve susam kemikleri; türlere göre sayılar ve ön kolda sağ-sol tayini.
grup: "Osteologia: gövde ve bacak"
sure: 32
slaytlar: "25-50"
hedefler:
  - Radius ve ulna üzerindeki yapıları gösterebilmek
  - Ön kolun Equidae, ruminant ve karnivordaki farklarını açıklayabilmek
  - Ön kol kemiğinin sağ mı sol mu olduğunu belirleyebilmek
  - Carpus, metacarpus ve parmak kemiklerini türlere göre sayabilmek
  - Phalanx distalis'in yüzlerini, kenarlarını ve kirişlerin tutunduğu yerleri söyleyebilmek
  - Susam kemiklerinin yerini ve görevini açıklayabilmek
---

## Ön kolun iki kemiği: radius ve ulna

Ön kol iskeletine **skeleton antebrachii** denir. İki kemikten oluşur: önde kalın **radius**, arkada daha ince **ulna**. Ulna yukarıda radius'u aşar ve dirseğin arkasındaki çıkıntıyı, olecranon'u oluşturur.

### Radius

| Bölüm | Yapılar |
|---|---|
| Üst uç | **Caput radii** (baş) ve onun üstündeki eklem çukuru **fovea capitis radii** |
| Başın altı | **Collum radii** (boyun) ve boyna yakın pürtüklü kabartı **tuberositas radii** |
| Gövde | **Corpus radii** |
| Alt uç | **Trochlea radii** ve el bileğiyle eklemleşen **facies articularis carpea** |

### Ulna

Üst ucu **olecranon**'dur. Olecranon'un tepesindeki kabartı **tuber olecrani**, öne bakan sivri çıkıntısı **processus anconeus** adını alır. Bunun altında humerus'un makarasını saran çentik, **incisura trochlearis** bulunur. Çentiğin iki yanında **processus coronoideus medialis** ve **lateralis** durur. Gövdeye **corpus ulnae**, alt uçtaki çıkıntıya **processus styloideus** denir.

Radius ile ulna arasında kalan açıklığın adı **spatium interosseum antebrachii**'dir.

```etiketli
baslik: At ön kolu, cranial yüz
gorsel: anatomi/on-kol-eq-cranial.webp
noktalar:
  - { x: 48, y: 20, ad: Caput radii }
  - { x: 39.2, y: 24.7, ad: Tuberositas radii, not: "Başın iç yanındaki pürtüklü kabartı" }
  - { x: 48, y: 31, ad: Collum radii }
  - { x: 47.5, y: 52, ad: Corpus radii }
  - { x: 50, y: 91, ad: Trochlea radii }
```

```etiketli
baslik: Radius, üstten
gorsel: anatomi/radius-eq-proximal.webp
noktalar:
  - { x: 66, y: 72, ad: Fovea capitis radii, not: "Humerus'la eklemleşen çukur" }
```

```etiketli
baslik: At radius'u, alttan
gorsel: anatomi/radius-eq-distal.webp
noktalar:
  - { x: 40.5, y: 51.4, ad: Facies articularis carpea, not: "Ossa carpi ile eklemleşir" }
```

```etiketli
baslik: Büyük ruminant ön kolu, yandan
gorsel: anatomi/on-kol-brum-lateral.webp
noktalar:
  - { x: 33, y: 13, ad: Tuber olecrani }
  - { x: 60.5, y: 16.2, ad: Processus anconeus }
  - { x: 58.8, y: 20, ad: Incisura trochlearis }
  - { x: 57, y: 52, ad: Corpus ulnae }
  - { x: 58.2, y: 39.5, ad: Spatium interosseum antebrachii, not: "Üstteki açıklık (proximale)" }
  - { x: 57.6, y: 74, ad: Spatium interosseum antebrachii, not: "Alttaki açıklık (distale)" }
  - { x: 50.5, y: 89.5, ad: Processus styloideus, not: "Ruminantta ulna'ya aittir" }
```

```etiketli
baslik: Ruminant ön kolu, arkadan
gorsel: anatomi/on-kol-rum-caudal.webp
noktalar:
  - { x: 40, y: 33.5, ad: Processus coronoideus medialis }
  - { x: 51.8, y: 34.5, ad: Processus coronoideus lateralis }
```

```etiketli
baslik: At olecranon'u, yandan
gorsel: anatomi/olecranon-eq-lateral.webp
noktalar:
  - { x: 50, y: 32, ad: Tuber olecrani, not: "Equidae'de tek çıkıntılı" }
  - { x: 69.5, y: 60.5, ad: Processus anconeus }
  - { x: 57, y: 68.5, ad: Incisura trochlearis }
```

## Ön kolda tür farkları

Farkların çoğu tek bir soruya bağlıdır: **ulna nereye kadar iner?** Equidae'de ulna kısadır, radius'un üst üçte birinde biter. Ruminantta alt uca kadar iner. Karnivorda iki kemik baştan sona ayrıdır.

```svg
baslik: Ulna nereye kadar iner?
aciklama: Yandan şema. Equidae'de ulna üst üçte birde biter ve bir açıklık vardır. Ruminantta ulna distale iner, iki açıklık kalır. Karnivorda iki kemik ayrıdır.
kod: |
  <svg viewBox="0 0 520 440">
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M46 126 C44 116 60 112 78 112 C92 112 100 116 98 128 C94 150 92 170 92 220 C92 280 94 320 100 352 C102 368 92 374 74 374 C54 374 44 368 46 352 C52 320 54 280 54 220 C54 170 50 150 46 126 Z" fill="var(--c5-soft)"/>
      <path d="M96 60 C96 46 122 42 132 54 C138 64 132 76 126 86 C116 104 110 130 104 160 C100 184 96 206 92 218 C90 206 90 186 92 166 C92 146 92 130 90 112 C82 108 74 104 70 96 C78 98 86 96 90 90 C94 80 96 70 96 60 Z" fill="var(--c2-soft)"/>
      <path d="M219 126 C217 116 233 112 251 112 C265 112 273 116 271 128 C267 150 265 170 265 220 C265 280 267 320 270 344 L226 372 C214 370 217 362 219 352 C225 320 227 280 227 220 C227 170 223 150 219 126 Z" fill="var(--c5-soft)"/>
      <path d="M269 56 C269 42 284 48 288 52 C296 40 312 52 308 66 C304 78 296 88 290 100 C282 126 278 160 276 200 C276 260 282 310 292 352 C296 374 284 386 272 382 C262 376 268 360 270 344 C266 312 264 270 265 200 C266 160 266 130 263 112 C255 108 247 104 243 96 C251 98 259 96 263 90 C267 80 269 70 269 56 Z" fill="var(--c2-soft)"/>
      <path d="M392 130 C390 118 402 114 416 114 C430 114 438 120 436 132 C430 160 428 190 426 230 C424 290 428 330 436 356 C438 374 424 380 408 378 C392 376 386 366 390 352 C400 320 404 280 404 230 C404 190 398 160 392 130 Z" fill="var(--c5-soft)"/>
      <path d="M444 58 C442 46 452 44 456 50 C460 42 470 44 472 50 C478 42 490 48 488 60 C484 80 474 92 468 108 C460 134 456 170 456 210 C456 270 462 320 472 356 C476 372 466 382 456 376 C448 366 446 340 444 310 C440 260 440 210 442 170 C443 146 444 128 440 114 C430 110 420 104 416 98 C426 98 436 96 440 88 C444 78 446 68 444 58 Z" fill="var(--c2-soft)"/>
      <g fill="var(--surface)"><path d="M94 134 C90 150 88 166 90 182 C96 170 98 150 98 134 Z"/><path d="M268 136 C264 152 262 172 265 190 C271 176 273 154 272 136 Z"/><path d="M268 262 C264 284 266 310 272 332 C275 312 273 284 272 262 Z"/></g>
    </g>
    <path d="M174 20 V430 M347 20 V430" stroke="var(--line)" stroke-width="2"/>
    <g font-size="17" fill="var(--ink)" text-anchor="middle"><text x="87" y="24" font-weight="600">Equidae</text><text x="260" y="24" font-weight="600">Ruminant</text><text x="433" y="24" font-weight="600">Karnivor</text>
      <text x="87" y="404">ulna üst</text><text x="87" y="424">üçte birde biter</text><text x="260" y="404">ulna distale</text><text x="260" y="424">kadar iner</text><text x="433" y="404">iki kemik</text><text x="433" y="424">ayrıdır</text></g>
    <g font-size="15" fill="var(--ink-2)"><path d="M112 176 L98 164 M291 164 L274 164 M291 296 L275 296" stroke="var(--ink-2)" stroke-width="1.6" fill="none"/><text x="114" y="190">aralık</text><text x="293" y="168">aralık 1</text><text x="293" y="300">aralık 2</text></g>
    <g font-size="15" fill="var(--ink)" font-weight="600"><text transform="translate(78 262) rotate(-90)" text-anchor="middle">radius</text><text x="138" y="84" text-anchor="start">ulna</text><text transform="translate(250 262) rotate(-90)" text-anchor="middle">radius</text><text x="312" y="92">ulna</text><text transform="translate(420 262) rotate(-90)" text-anchor="middle">radius</text><text x="466" y="240">ulna</text></g>
  </svg>
```

```farklar
baslik: "Ön kol: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: "Ulna'nın uzunluğu"
    degerler: ["Radius'un üst üçte birine kadar uzanır", "Distale kadar uzanır"]
    gorseller: [anatomi/on-kol-eq-lateral.webp, anatomi/on-kol-brum-lateral.webp]
    cerceve: [[38.2, 35.4, 9.6, 12], [45.7, 78, 14, 17]]
  - ad: Processus styloideus lateralis
    metin: Ulna'nın uzunluğunun doğal sonucudur.
    degerler: ["Radius tarafından oluşturulur", "Ulna tarafından oluşturulur"]
    gorseller: [anatomi/on-kol-eq-lateral.webp, anatomi/on-kol-brum-lateral.webp]
    cerceve: [[40, 83, 12, 15], [45.7, 80.6, 12.4, 14.1]]
  - ad: Spatium interosseum
    degerler: ["Bir açıklık: spatium interosseum antebrachii proximale", "İki açıklık: proximale ve distale"]
    gorseller: [anatomi/on-kol-eq-lateral.webp, anatomi/on-kol-brum-lateral.webp]
    cerceve: [[41.5, 21, 6.5, 13.5], [[54.5, 27, 7, 22], [52.5, 66, 8, 18]]]
  - ad: Tuber olecrani
    degerler: ["Tek çıkıntılıdır", "İki çıkıntılıdır"]
    gorseller: [anatomi/olecranon-eq-lateral.webp, anatomi/olecranon-brum-lateral.webp]
    cerceve: [[29, 25, 36, 17], [[40, 28, 16, 13], [56.5, 37, 13, 13]]]
```

```farklar
baslik: "Ön kol: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Tuber olecrani
    degerler: ["Üç çıkıntılıdır", "İki çıkıntı gibi görünür ama tek çıkıntılı kabul edilir"]
    gorseller: [anatomi/olecranon-car.webp, anatomi/olecranon-krum.webp]
    cerceve: [[[46.5, 29.5, 10, 9], [40.5, 36, 8, 8], [65, 30.5, 17.5, 13]], [49.5, 24, 21.5, 14]]
  - ad: Radius ve ulna
    degerler: ["Birbirinden ayrı iki kemiktir", "Birleşip tek kemik oluşturur"]
    gorseller: [anatomi/on-kol-car.webp, anatomi/on-kol-krum.webp]
    cerceve: [[31.6, 77, 10.3, 12.2], [40.5, 82, 10.6, 13]]
```

:::onemli Tuber olecrani'yi say
Tek çıkıntı **Equidae**, iki çıkıntı **büyük ruminant**, üç çıkıntı **karnivor**. Küçük ruminantta iki çıkıntı görürsün ama tek sayılır.
:::

## Ön kolda sağ-sol tayini

Ön kol iskeletinde yönü iki kolay yoldan bulabilirsin.

```adimlar
baslik: İki yöntem
adimlar:
  - ad: "Üstten bak: geniş yüz medialdedir"
    metin: "**Fovea capitis radii** üzerinde iki eklem yüzü vardır. **Geniş olanı** medialdedir. **Tuber olecrani** ise caudalde kalır. Medial ve caudal belli olunca kemiğin tarafı da belli olur."
  - ad: "Arkadan bak: olecranon nereye eğik?"
    metin: "Kemiğe **caudalden** bak. **Tuber olecrani** hangi yöne eğimliyse kemik o yöne aittir."
```

![Sol ön kol, üstten: geniş yüz solda](anatomi/on-kol-sol-proximal.webp)
![Sağ ön kol, üstten: geniş yüz sağda](anatomi/on-kol-sag-proximal.webp)
![Sol ön kol, arkadan](anatomi/on-kol-sol-caudal.webp)
![Sağ ön kol, arkadan](anatomi/on-kol-sag-caudal.webp)

```widget
ad: anatomi/YonTayini
```

## Ossa carpi: el bileği kemikleri

El iskeletinin (**skeleton manus**) ilk bölümü el bileğidir. Temel düzende sekiz kemik iki sıraya dizilir. Kemikler her sırada **medialden laterale** sayılır.

- **Üst sıra** (slaytta "dorsal sıra"): **os carpi radiale**, **os carpi intermedium**, **os carpi ulnare**, **os carpi accessorium**.
- **Alt sıra** (slaytta "ventral sıra"): **os carpale primum**, **secundum**, **tertium**, **quartum**.

:::dikkat Dorsal ve ventral sıra
Slaytta el bileği sıralarına dorsal ve ventral denmiş. Bacakta gövdeye yakın sıraya **proximal**, uzak sıraya **distal** denmesi beklenir; hocana sor. Kemik adları ve sayıları iki adlandırmada da aynıdır.
:::

Türler arasındaki fark, bazı kemiklerin birleşmesinden ya da hiç bulunmamasından doğar.

```svg
baslik: Türlere göre el bileği düzeni
aciklama: Mor sıra üstte, pembe sıra alttadır. Karnivorda radiale ile intermedium, ruminantta carpale secundum ile tertium birleşir. Equidae ve ruminantta carpale primum yoktur.
kod: |
  <svg viewBox="0 0 520 442">
    <g font-size="16" fill="var(--ink-2)"><text x="118" y="24">medial</text><text x="510" y="24" text-anchor="end">lateral</text></g>
    <path d="M176 19 H452" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="3 5"/>
    <text x="6" y="66" font-size="17" font-weight="600" fill="var(--ink)">Temel düzen</text><text x="6" y="90" font-size="16" fill="var(--ink-2)">4 + 4 = 8</text>
    <rect x="116" y="44" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="164.0" y="66" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">radiale</text>
    <rect x="216" y="44" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="264.0" y="66" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">intermedium</text>
    <rect x="316" y="44" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="364.0" y="66" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">ulnare</text>
    <rect x="416" y="44" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="464.0" y="66" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">accessorium</text>
    <rect x="116" y="83" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="164.0" y="105" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">I</text>
    <rect x="216" y="83" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="264.0" y="105" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="316" y="83" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="364.0" y="105" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">III</text>
    <rect x="416" y="83" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="464.0" y="105" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">IV</text>
    <text x="6" y="169" font-size="17" font-weight="600" fill="var(--ink)">Karnivor</text><text x="6" y="193" font-size="16" fill="var(--ink-2)">3 + 4 = 7</text>
    <rect x="116" y="147" width="196" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="3.5"/><text x="214.0" y="169" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="600">radiale + intermedium</text>
    <rect x="316" y="147" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="364.0" y="169" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">ulnare</text>
    <rect x="416" y="147" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="464.0" y="169" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">accessorium</text>
    <rect x="116" y="186" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="164.0" y="208" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">I</text>
    <rect x="216" y="186" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="264.0" y="208" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="316" y="186" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="364.0" y="208" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">III</text>
    <rect x="416" y="186" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="464.0" y="208" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">IV</text>
    <text x="6" y="272" font-size="17" font-weight="600" fill="var(--ink)">Equidae</text><text x="6" y="296" font-size="16" fill="var(--ink-2)">4 + 3 = 7</text>
    <rect x="116" y="250" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="164.0" y="272" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">radiale</text>
    <rect x="216" y="250" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="264.0" y="272" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">intermedium</text>
    <rect x="316" y="250" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="364.0" y="272" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">ulnare</text>
    <rect x="416" y="250" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="464.0" y="272" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">accessorium</text>
    <rect x="116" y="289" width="96" height="34" rx="7" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5"/><text x="164.0" y="311" font-size="15" text-anchor="middle" fill="var(--ink-2)">I yok</text>
    <rect x="216" y="289" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="264.0" y="311" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="316" y="289" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="364.0" y="311" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">III</text>
    <rect x="416" y="289" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="464.0" y="311" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">IV</text>
    <text x="6" y="375" font-size="17" font-weight="600" fill="var(--ink)">Ruminant</text><text x="6" y="399" font-size="16" fill="var(--ink-2)">4 + 2 = 6</text>
    <rect x="116" y="353" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="164.0" y="375" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">radiale</text>
    <rect x="216" y="353" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="264.0" y="375" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">intermedium</text>
    <rect x="316" y="353" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="364.0" y="375" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">ulnare</text>
    <rect x="416" y="353" width="96" height="34" rx="7" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/><text x="464.0" y="375" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="400">accessorium</text>
    <rect x="116" y="392" width="96" height="34" rx="7" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5"/><text x="164.0" y="414" font-size="15" text-anchor="middle" fill="var(--ink-2)">I yok</text>
    <rect x="216" y="392" width="196" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3.5"/><text x="314.0" y="414" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="600">II + III</text>
    <rect x="416" y="392" width="96" height="34" rx="7" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="464.0" y="414" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="400">IV</text>
  </svg>
```

| Tür | Üst + alt sıra | Ne olmuş? |
|---|---|---|
| Karnivor | 3 + 4 = **7** | Os carpi radiale ile intermedium birleşmiş |
| Equidae | 4 + 3 = **7** | Os carpale primum yok |
| Ruminant | 4 + 2 = **6** | Os carpale primum yok, secundum ile tertium birleşmiş |

```sirala
baslik: Üst sırayı medialden laterale diz
ogeler: [Os carpi radiale, Os carpi intermedium, Os carpi ulnare, Os carpi accessorium]
```

## Ossa metacarpalia: el tarağı kemikleri

Temel düzende medialden laterale beş kemik vardır: **os metacarpale primum**, **secundum**, **tertium**, **quartum** ve **quintum**. Türe göre bazıları tam gelişir, bazıları **tali** (ikincil) kalır, bazıları hiç bulunmaz.

```svg
baslik: Hangi metacarpal hangi türde var?
aciklama: Equidae'de yalnız üçüncü, ruminant ve karnivorda üçüncü ve dördüncü kemik tam gelişmiştir. Ötekiler tali, küçülmüş ya da yoktur. Şematik.
kod: |
  <svg viewBox="0 0 520 326">
    <text x="87" y="24" font-size="17" font-weight="600" text-anchor="middle" fill="var(--ink)">Equidae</text>
    <rect x="12" y="46" width="22" height="166" rx="8" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="5 6"/><text x="23" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">I</text>
    <path d="M47 52 C47 44 63 44 63 52 L58 146 C57 154 53 154 52 146 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3" stroke-linejoin="round"/><text x="55" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="74" y="44" width="26" height="170" rx="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/><text x="87" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">III</text>
    <path d="M111 52 C111 44 127 44 127 52 L122 146 C121 154 117 154 116 146 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3" stroke-linejoin="round"/><text x="119" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">IV</text>
    <rect x="140" y="46" width="22" height="166" rx="8" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="5 6"/><text x="151" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">V</text>
    <text x="260" y="24" font-size="17" font-weight="600" text-anchor="middle" fill="var(--ink)">Ruminant</text>
    <rect x="185" y="46" width="22" height="166" rx="8" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="5 6"/><text x="196" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">I</text>
    <rect x="217" y="46" width="22" height="166" rx="8" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="5 6"/><text x="228" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="247" y="44" width="26" height="170" rx="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/><text x="260" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">III</text>
    <rect x="279" y="44" width="26" height="170" rx="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/><text x="292" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">IV</text>
    <path d="M316 52 C316 44 332 44 332 52 L327 146 C326 154 322 154 321 146 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3" stroke-linejoin="round"/><text x="324" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">V</text>
    <text x="433" y="24" font-size="17" font-weight="600" text-anchor="middle" fill="var(--ink)">Karnivor</text>
    <rect x="360" y="48" width="18" height="70" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/><text x="369" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">I</text>
    <path d="M393 52 C393 44 409 44 409 52 L404 146 C403 154 399 154 398 146 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3" stroke-linejoin="round"/><text x="401" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">II</text>
    <rect x="420" y="44" width="26" height="170" rx="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/><text x="433" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">III</text>
    <rect x="452" y="44" width="26" height="170" rx="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/><text x="465" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="700">IV</text>
    <path d="M489 52 C489 44 505 44 505 52 L500 146 C499 154 495 154 494 146 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3" stroke-linejoin="round"/><text x="497" y="242" font-size="16" text-anchor="middle" fill="var(--ink)" font-weight="400">V</text>
    <path d="M173 14 V252 M346 14 V252" stroke="var(--line)" stroke-width="2"/>
    <path d="M284 224 H252 M284 224 V218 M252 224 V218" stroke="none" fill="none"/>
    <rect x="20" y="266" width="18" height="18" rx="4" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2.5"/><text x="46" y="281" font-size="16" fill="var(--ink)">tam gelişmiş</text>
    <rect x="190" y="266" width="18" height="18" rx="4" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/><text x="216" y="281" font-size="16" fill="var(--ink)">tali (ikincil)</text>
    <rect x="372" y="266" width="18" height="18" rx="4" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/><text x="398" y="281" font-size="16" fill="var(--ink)">küçülmüş</text>
    <rect x="20" y="296" width="18" height="18" rx="4" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="4 4"/><text x="46" y="311" font-size="16" fill="var(--ink)">bulunmaz</text><text x="190" y="311" font-size="15" fill="var(--ink-2)">sol: medial, sağ: lateral</text>
  </svg>
```

| Tür | Tam gelişmiş | Tali | Yok |
|---|---|---|---|
| Equidae | III | II, IV | I, V |
| Ruminant | III, IV | V | I, II |
| Karnivor | III, IV | II, V | I küçük |

:::dikkat Karnivorda II ve V tali mi?
Slaytta karnivorun ikinci ve beşinci metacarpal kemikleri için "tali olarak bulunur" yazıyor. Köpek ve kedide II, III, IV ve V'in hepsinin gelişmiş olması beklenir; hocana sor.
:::

### Bir metacarpal kemiğin yapıları

Üst uca **basis** denir ve üzerinde **facies articularis** bulunur. Önde, üst uca yakın kabartı **tuberositas ossis metacarpalis III**'tür. Alt uç **trochlea**'dır, makaranın ortasındaki çıkıntıya **verticillus** denir.

Ruminantta III ve IV. kemik birleşik durur. Bunun izi ön yüzde boydan boya uzanan **sulcus longitudinalis dorsalis** ile iki makarayı ayıran **incisura intertrochlearis**'tir.

Elde ön yüze dorsal, arka yüze palmar denir. (Slaytta el tarağı ve parmak fotoğraflarında "anterior" ve "posterior" yazıyor. Bu iki terimin hayvanda yalnız göz için kullanılması beklenir, hocana sor.)

```etiketli
baslik: Ruminant metacarpus'u, dorsal yüz
gorsel: anatomi/metacarpus-rum-dorsal.webp
noktalar:
  - { x: 40, y: 6.5, ad: Basis, not: "Üst uç, üzerinde facies articularis bulunur" }
  - { x: 55, y: 9.5, ad: Tuberositas ossis metacarpalis III }
  - { x: 41.5, y: 65.5, ad: Sulcus longitudinalis dorsalis, not: "Ruminanta özgü" }
  - { x: 42.2, y: 90, ad: Incisura intertrochlearis, not: "Ruminanta özgü" }
  - { x: 32.5, y: 90.5, ad: Verticillus }
  - { x: 50, y: 90, ad: Verticillus }
  - { x: 23.5, y: 88.5, ad: Trochlea }
  - { x: 60, y: 87.5, ad: Trochlea }
```

```etiketli
baslik: Ruminant metacarpus'u, üstten
gorsel: anatomi/metacarpus-rum-proximal.webp
noktalar:
  - { x: 24, y: 47, ad: Facies articularis }
  - { x: 78, y: 62, ad: Facies articularis }
```

```etiketli
baslik: At metacarpus'u, palmar yüz
gorsel: anatomi/metacarpus-eq-palmar.webp
noktalar:
  - { x: 45, y: 50, ad: Os metacarpale tertium, not: "Tam gelişmiş tek kemik" }
  - { x: 34.3, y: 15, ad: "Os metacarpale secundum ve quartum", not: "İki yandaki ince, tali kemikler" }
  - { x: 54.8, y: 17, ad: "Os metacarpale secundum ve quartum", not: "İki yandaki ince, tali kemikler" }
```

![At metacarpus'u, dorsal yüz](anatomi/metacarpus-eq-dorsal.webp)
![Ruminant metacarpus'u, palmar yüz](anatomi/metacarpus-rum-palmar.webp)

### Metacarpus mu, metatarsus mu?

Ön ayağın metacarpal kemiği ile arka ayağın metatarsal kemiği birbirine çok benzer. Üst eklem yüzünün çevresine bak: metacarpal **yarım ay** biçimlidir, metatarsal daha **yuvarlaktır**. (Slaytta "dorsalden bakıldığında" yazıyor ama tarif edilen yüz kemiğin üst, yani proximal ucudur.)

```farklar
baslik: Üst eklem yüzünün biçimi
turler: [Ossa metacarpalia, Ossa metatarsalia]
farklar:
  - ad: Çevre
    degerler: ["Yarım ay biçimlidir", "Daha yuvarlaktır"]
    gorseller: [anatomi/metacarpus-rum-proximal.webp, anatomi/metatarsus-rum-proximal.webp]
```

## Ossa digitorum manus: parmak kemikleri

Parmak sayısı türe göre değişir:

| Karnivor | Domuz | Ruminant | Equidae |
|---|---|---|---|
| **5** | **4** | **2** | **1** |

Bir parmakta üstten alta üç kemik sıralanır: **phalanx proximalis**, **phalanx media** ve **phalanx distalis**.

- **Phalanx proximalis**'in arka yüzünde üçgen biçimli **trigonum phalangis proximalis** bulunur.
- **Phalanx media**'nın arka yüzünde, üst kenarda **tuberositas flexoria** (torus palmaris) vardır. **M. flexor digitorum superficialis** buraya tutunur.

```etiketli
baslik: At parmağı, dorsal yüz
gorsel: anatomi/parmak-eq-dorsal.webp
noktalar:
  - { x: 48.8, y: 23.4, ad: Phalanx proximalis }
  - { x: 48.8, y: 57.4, ad: Phalanx media }
  - { x: 50, y: 89.9, ad: Phalanx distalis }
```

```etiketli
baslik: At phalanx proximalis'i, palmar yüz
gorsel: anatomi/phalanx-proximalis-eq-caudal.webp
noktalar:
  - { x: 51.1, y: 32.6, ad: Trigonum phalangis proximalis, not: "Tabanı yukarıda, tepesi aşağıda" }
```

```etiketli
baslik: At phalanx media'sı, palmar yüz
gorsel: anatomi/phalanx-media-eq-caudal.webp
noktalar:
  - { x: 48.8, y: 22.7, ad: Tuberositas flexoria, not: "Torus palmaris de denir, m. flexor digitorum superficialis tutunur" }
```

## Phalanx distalis: son parmak kemiği

Parmağın son kemiği üç yüzüyle öğrenilir.

**Facies parietalis** öne ve yana bakan yüzdür. Üst sınırı **margo coronalis**'tir. Önde, bu kenarın ortasında yükselen sivri çıkıntıya **processus extensorius** denir ve **m. extensor digitorum communis** buraya tutunur. Yan yüzlerde **sulcus parietalis lateralis** ve **medialis** uzanır. Equidae'de kemik arkaya doğru iki uzantı verir: **processus palmaris lateralis** ve **medialis**.

**Facies solearis** yere bakan yüzdür, dış sınırı **margo solearis**'tir. Bu yüzün linea semilunaris'in önünde kalan geniş bölümüne **planum cutaneum** denir.

**Facies flexoria** arkadadır ve **m. flexor digitorum profundus**'un tutunduğu yerdir. Onu planum cutaneum'dan **linea semilunaris** ayırır. Aynı bölgede **sulcus solearis lateralis** ve **medialis**, **foramen soleare laterale** ve **mediale**, bir de **canalis solearis** bulunur. (Slaytta bu üç yapıya aynı numara verilmiştir, hangisinin gösterildiğini hocana sor.)

```svg
baslik: Phalanx distalis, yandan
aciklama: Equidae'ye göre şematik. Üstte processus extensorius, önde facies parietalis, altta facies solearis, arkada facies flexoria bulunur.
kod: |
  <svg viewBox="0 0 520 392">
    <g stroke="var(--ink-2)" stroke-width="2.6" stroke-linejoin="round">
      <path d="M206 74 C214 62 230 66 234 80 C246 128 288 176 348 220 C376 242 416 258 436 266 C452 272 452 292 434 294 L132 294 C110 294 98 284 102 268 C114 226 160 134 206 74 Z" fill="var(--c4-soft)"/>
      <path d="M234 80 C246 128 288 176 348 220 C318 224 280 210 250 180 C230 158 220 126 218 96 C222 88 228 84 234 80 Z" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <path d="M348 220 C318 224 280 210 250 180 C230 158 220 126 218 96" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round"/>
      <path d="M256 250 C300 246 350 252 388 268" fill="none" stroke="var(--c1)" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M290 286 V302" stroke="var(--ink)" stroke-width="3"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M256 48 L226 70 M330 100 L262 150 M104 88 L222 140 M100 176 L158 200 M100 262 L116 272 M416 176 L340 250 M456 226 L432 262 M176 320 L190 298 M414 320 L384 298 M290 354 V306"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="262" y="44">Processus extensorius</text><text x="336" y="96">Facies articularis</text>
      <text x="98" y="72" text-anchor="end">Margo</text><text x="98" y="92" text-anchor="end">coronalis</text>
      <text x="94" y="164" text-anchor="end">Facies</text><text x="94" y="184" text-anchor="end">parietalis</text>
      <text x="94" y="252" text-anchor="end">Margo</text><text x="94" y="272" text-anchor="end">solearis</text>
      <text x="420" y="152">Sulcus</text><text x="420" y="172">parietalis</text>
      <text x="514" y="202" text-anchor="end">Processus</text><text x="514" y="222" text-anchor="end">palmaris</text>
      <text x="160" y="336" text-anchor="middle">Facies solearis</text><text x="424" y="336" text-anchor="middle">Facies flexoria</text>
      <text x="290" y="374" text-anchor="middle">Linea semilunaris</text>
    </g>
    <g font-size="15" fill="var(--ink-2)"><text x="14" y="312">ön</text><text x="506" y="312" text-anchor="end">arka</text></g>
  </svg>
```

```etiketli
baslik: At phalanx distalis'i, dorsal yüz
gorsel: anatomi/phalanx-distalis-eq-dorsal.webp
noktalar:
  - { x: 12.5, y: 20, ad: Processus palmaris lateralis }
  - { x: 84.4, y: 21.4, ad: Processus palmaris medialis }
  - { x: 50, y: 46.4, ad: Processus extensorius, not: "M. extensor digitorum communis tutunur" }
  - { x: 70.6, y: 49.3, ad: Margo coronalis }
  - { x: 49.1, y: 74.3, ad: Facies parietalis }
```

```etiketli
baslik: At phalanx distalis'i, medial yüz
gorsel: anatomi/phalanx-distalis-eq-medial.webp
noktalar:
  - { x: 56.8, y: 15.2, ad: Processus extensorius }
  - { x: 36.6, y: 63.4, ad: Sulcus parietalis medialis }
  - { x: 72.7, y: 54.9, ad: Facies parietalis }
  - { x: 13.1, y: 81.7, ad: Processus palmaris medialis }
```

```etiketli
baslik: At phalanx distalis'i, tabandan
gorsel: anatomi/phalanx-distalis-eq-taban.webp
noktalar:
  - { x: 50.6, y: 39.4, ad: Facies flexoria, not: "M. flexor digitorum profundus tutunur" }
  - { x: 40.6, y: 47.6, ad: Foramen soleare, not: "Sulcus solearis ve canalis solearis de bu bölgededir" }
  - { x: 61.6, y: 43.7, ad: Foramen soleare, not: "Sulcus solearis ve canalis solearis de bu bölgededir" }
  - { x: 59.4, y: 53, ad: Linea semilunaris, not: "Facies flexoria ile planum cutaneum'un sınırı" }
  - { x: 55.2, y: 67.8, ad: Planum cutaneum }
  - { x: 56.7, y: 82.2, ad: Facies solearis }
  - { x: 74.4, y: 82, ad: Margo solearis }
```

### Ruminantta phalanx distalis

Ruminantta iki parmak yan yana durur. Bu yüzden phalanx distalis'in yüzleri öteki parmağa göre adlandırılır: öteki parmağa bakan yüz **facies axialis**, dışa bakan yüz **facies abaxialis**'tir. Processus extensorius ve foramen soleare ruminantta da vardır.

```etiketli
baslik: Ruminant parmağı, dorsal yüz
gorsel: anatomi/parmak-rum-dorsal.webp
noktalar:
  - { x: 55, y: 21, ad: Phalanx proximalis }
  - { x: 47.5, y: 55, ad: Phalanx media }
  - { x: 61.3, y: 81.5, ad: Facies axialis, not: "Öteki parmağa bakan yüz" }
  - { x: 40, y: 82, ad: Facies abaxialis, not: "Dışa bakan yüz" }
```

```etiketli
baslik: Ruminant phalanx distalis'i, facies axialis
gorsel: anatomi/phalanx-distalis-rum-axial.webp
noktalar:
  - { x: 53, y: 16.9, ad: Processus extensorius }
  - { x: 57.1, y: 46.9, ad: Foramen soleare }
```

![Yan yana iki ruminant phalanx distalis'i](anatomi/phalanx-distalis-rum-dorsal.webp)

```esles
baslik: Hangi kiriş nereye tutunur, hangi kenar nerededir?
ciftler:
  - [M. flexor digitorum superficialis, Tuberositas flexoria]
  - [M. flexor digitorum profundus, Facies flexoria]
  - [M. extensor digitorum communis, Processus extensorius]
  - ["Facies parietalis'in üst sınırı", Margo coronalis]
  - ["Facies solearis'in dış sınırı", Margo solearis]
  - [Öteki parmağa bakan yüz, Facies axialis]
```

## Ossa sesamoidea: susam kemikleri

Susam kemikleri küçük kemiklerdir. İlgili oldukları parmak ekleminin **gerisinde** dururlar ve iki iş yaparlar: eklem yüzünü tamamlarlar ve üzerlerinden geçen kirişin kolayca kaymasını sağlarlar.

| Kemik | Sayısı ve yeri |
|---|---|
| **Ossa sesamoidea phalangis proximalis** | 2 kemik, art. metacarpophalangea'da |
| **Os sesamoideum phalangis distalis** | 1 kemik, art. interphalangea distalis'te |
| **Ossa sesamoidea dorsalia** | Karnivorda bulunur |

```svg
baslik: Susam kemikleri parmağın neresinde?
aciklama: Parmağın yandan şeması. Proximal susam kemikleri metacarpophalangeal eklemin, distal susam kemiği distal interphalangeal eklemin gerisindedir. Bükücü kiriş üzerlerinden kayar.
kod: |
  <svg viewBox="0 0 520 440">
    <g transform="translate(30 0)">
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M150 10 H206 C206 60 200 90 208 116 C216 134 206 150 188 150 C160 150 144 138 148 118 C156 90 150 60 150 10 Z" fill="var(--c6-soft)"/>
      <path d="M144 158 L200 160 C206 172 198 184 190 200 C182 218 176 236 172 250 C156 256 136 250 126 242 C128 224 136 206 140 190 C142 178 140 168 144 158 Z" fill="var(--c5-soft)"/>
      <path d="M122 256 L170 266 C174 278 164 290 158 304 C154 314 150 322 146 330 C130 332 112 326 104 318 C108 304 116 292 118 282 C120 272 118 264 122 256 Z" fill="var(--c1-soft)"/>
      <path d="M98 334 L142 344 C156 356 178 384 186 402 H40 C52 376 76 350 98 334 Z" fill="var(--c4-soft)"/>
      <circle cx="222" cy="142" r="16" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/>
      <ellipse cx="166" cy="346" rx="13" ry="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/>
    </g>
    <path d="M236 10 C240 60 246 100 246 140 C244 172 224 200 210 240 C196 282 196 322 184 348 C176 366 168 378 160 392" fill="none" stroke="var(--c2)" stroke-width="7" stroke-linecap="round"/>
    <g font-size="16" fill="var(--ink)" text-anchor="middle"><text x="178" y="66">MC</text><text x="164" y="212">1</text><text x="140" y="298">2</text><text x="104" y="384">3</text></g>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M330 124 L270 140 M330 202 L260 200 M330 300 L210 340 M106 112 L172 152 M104 316 L130 330"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="336" y="118">Ossa sesamoidea</text><text x="336" y="138">phalangis proximalis</text><text x="336" y="206">Bükücü kiriş</text>
      <text x="336" y="296">Os sesamoideum</text><text x="336" y="316">phalangis distalis</text>
      <text x="102" y="76" text-anchor="end">Art.</text><text x="102" y="96" text-anchor="end">metacarpo-</text><text x="102" y="116" text-anchor="end">phalangea</text>
      <text x="98" y="280" text-anchor="end">Art. inter-</text><text x="98" y="300" text-anchor="end">phalangea</text><text x="98" y="320" text-anchor="end">distalis</text>
    </g>
    <g font-size="15" fill="var(--ink-2)"><text x="336" y="158">2 adet</text><text x="336" y="336">1 adet</text><text x="6" y="430">MC: os metacarpale III. 1, 2, 3: phalanx proximalis, media, distalis</text></g>
  </svg>
```

```gruplandir
baslik: Hangi hayvanın eli?
gruplar:
  Equidae: [Bir parmak, Yalnız metacarpale III tam gelişmiş, Alt carpus sırasında üç kemik]
  Ruminant: [İki parmak, Toplam altı carpus kemiği, "Metacarpale V tali, II yok"]
  Karnivor: [Beş parmak, "Carpi radiale ile intermedium birleşik", Metacarpale I küçülmüş]
```

:::ozet Bölümün özü
Ulna Equidae'de radius'un üst üçte birinde biter, ruminantta distale iner, karnivorda ayrı kemiktir. Carpus kemikleri karnivor ve Equidae'de 7, ruminantta 6'dır. Metacarpus'ta Equidae'nin tek, ruminantın iki tam kemiği vardır. Parmak sayısı karnivorda 5, domuzda 4, ruminantta 2, Equidae'de 1'dir. Phalanx distalis'e ekstensor kiriş önden, derin bükücü kiriş arkadan tutunur.
:::
