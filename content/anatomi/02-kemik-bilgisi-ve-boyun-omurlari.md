---
baslik: Kemik bilgisi ve boyun omurları
ozet: Kemik tipleri ve uzun kemiğin yapısı, iskeletin bölümleri, omurun parçaları, omur sayıları ve yedi boyun omuru.
grup: "Osteologia: gövde ve bacak"
sure: 32
slaytlar: "169-185"
hedefler:
  - Kemikleri biçimlerine göre sınıflandırıp her gruba örnek verebilmek
  - Uzun kemiğin bölümlerini ve katmanlarını dıştan içe sayabilmek
  - Bir omurun corpus, arcus ve processus bölümlerini gösterebilmek
  - Türlere göre omur sayılarını söyleyebilmek
  - Atlas ve axis'i tür farklarıyla tanıyabilmek
  - 3-5., 6. ve 7. boyun omurunu birbirinden ve sırt omurundan ayırabilmek
---

## Kemikler biçimlerine göre ayrılır

Kemikler dış biçimlerine göre gruplanır. Üç ana grup şunlardır: **ossa plana** (yassı kemikler), **ossa brevia** (kısa kemikler) ve **ossa longa** (uzun kemikler). Bunların dışında kalan, özel yapılı kemikler de vardır.

```agac
baslik: Kemik tipleri ve örnekleri
kok:
  ad: Ossa (kemikler)
  alt:
    - ad: Üç ana grup
      alt:
        - { ad: "Ossa plana (yassı)", not: "Scapula" }
        - { ad: "Ossa brevia (kısa)", not: "Phalanx" }
        - { ad: "Ossa longa (uzun)", not: "Femur" }
    - ad: Özel kemikler
      alt:
        - { ad: "Ossa sesamoidea (susam)", not: "Patella" }
        - { ad: "Organ kemiği", not: "Os penis" }
        - { ad: "Os pneumaticum (havalı)", not: "Kanatlı kemikleri" }
        - { ad: "Os irregulare (düzensiz)", not: "Vertebra (omur)" }
```

```esles
baslik: Kemiği tipiyle eşleştir
ciftler:
  - [Scapula, Yassı kemik]
  - [Femur, Uzun kemik]
  - [Phalanx, Kısa kemik]
  - [Patella, Susam kemiği]
  - [Vertebra, Düzensiz kemik]
  - [Kanatlı kemiği, Havalı kemik]
  - [Os penis, Organ kemiği]
```

## Uzun kemiğin yapısı

Uzun kemik taslağında üç bölüm ayırt edilir. Ortadaki gövdeye **diaphysis**, iki uçtaki şişkin bölümlere **epiphysis**, ikisinin arasındaki geçiş bölgesine **metaphysis** denir.

Kemiği kesip baktığında dıştan içe şu yapıları görürsün:

1. **Periosteum**: kemiğin dışını saran kemik zarı.
2. **Substantia compacta**: tıkız doku. Diaphysis'in kalın duvarını oluşturur.
3. **Substantia spongiosa**: sünger doku. Uçların içini doldurur.
4. **Endosteum**: ilik boşluğunun iç yüzünü döşeyen zar.
5. **Cavum medullare**: diaphysis'in içindeki ilik boşluğu.
6. **Medulla ossea**: boşluğu dolduran kemik iliği.

Eklem yapan uçlar **cartilago articularis** (eklem kıkırdağı) ile kaplıdır.

```svg
baslik: Uzun kemiğin bölümleri ve katmanları
aciklama: Uçlarda epiphysis, ortada diaphysis, arada metaphysis bulunur. Dıştan içe periosteum, compacta, spongiosa, endosteum ve ilik boşluğu sıralanır.
kod: |
  <svg viewBox="0 0 520 520">
    <defs><pattern id="a2sp" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.9" fill="var(--c3)" opacity=".75"/><circle cx="8.5" cy="8.5" r="1.5" fill="var(--c3)" opacity=".5"/></pattern></defs>
    <path d="M136 90 C136 50 176 36 216 36 C256 36 296 50 296 90 C296 130 270 148 264 190 C260 230 260 300 264 340 C270 380 292 396 292 432 C292 470 256 484 216 484 C176 484 140 470 140 432 C140 396 162 380 168 340 C172 300 172 230 168 190 C162 148 136 130 136 90 Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="4"/>
    <path d="M149 92 C149 62 182 50 216 50 C250 50 283 62 283 92 C283 126 256 146 248 192 C245 230 245 300 248 338 C254 382 279 398 279 432 C279 460 250 470 216 470 C182 470 153 460 153 432 C153 398 178 382 184 338 C187 300 187 230 184 192 C176 146 149 126 149 92 Z" fill="var(--c3-soft)"/>
    <path d="M149 92 C149 62 182 50 216 50 C250 50 283 62 283 92 C283 126 256 146 248 192 C245 230 245 300 248 338 C254 382 279 398 279 432 C279 460 250 470 216 470 C182 470 153 460 153 432 C153 398 178 382 184 338 C187 300 187 230 184 192 C176 146 149 126 149 92 Z" fill="url(#a2sp)"/>
    <path d="M216 170 C236 170 243 192 243 212 C241 240 241 290 243 318 C243 340 236 360 216 360 C196 360 189 340 189 318 C191 290 191 240 189 212 C189 192 196 170 216 170 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
    <path d="M141 74 C150 47 184 35 216 35 C248 35 282 47 291 74 M145 452 C156 476 188 485 216 485 C244 485 276 476 287 452" fill="none" stroke="var(--c2)" stroke-width="9" stroke-linecap="round"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.8">
      <path d="M122 42 H112 V126 H122 M122 134 H112 V186 H122 M122 194 H112 V338 H122 M122 346 H112 V392 H122 M122 400 H112 V480 H122"/>
      <path d="M326 52 L290 66 M326 112 L262 100 M326 208 L268 208 M326 262 L256 262 M326 316 L245 316 M326 372 L222 342"/>
    </g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="104" y="90" text-anchor="end">Epiphysis</text><text x="104" y="166" text-anchor="end">Metaphysis</text><text x="104" y="272" text-anchor="end">Diaphysis</text><text x="104" y="375" text-anchor="end">Metaphysis</text><text x="104" y="446" text-anchor="end">Epiphysis</text>
      <text x="332" y="50">Cartilago articularis</text><text x="332" y="110">Substantia spongiosa</text><text x="332" y="205">Periosteum</text><text x="332" y="260">Substantia compacta</text><text x="332" y="321">Endosteum</text><text x="332" y="371">Cavum medullare</text>
    </g>
    <g font-size="15" fill="var(--ink-2)"><text x="332" y="69">eklem kıkırdağı</text><text x="332" y="129">sünger doku</text><text x="332" y="224">kemik zarı</text><text x="332" y="279">tıkız doku</text><text x="332" y="390">içinde medulla ossea</text><text x="332" y="409">(kemik iliği)</text></g>
  </svg>
```

:::onemli Kırmızı ilik, sarı ilik
Gençte kemik iliği **medulla ossea rubra** (kırmızı), yaşlıda **medulla ossea flava** (sarı) olur.
:::

## İskeletin iki bölümü

Kemik bilimi (**osteologia**) iskeleti ikiye ayırır. Gövdenin eksenini kuran kemikler **skeleton axiale**, bacak kemikleri **skeleton appendiculare** adını alır.

```gruplandir
baslik: Eksen iskeleti mi, bacak iskeleti mi?
gruplar:
  Skeleton axiale: [Columna vertebralis, Ossa cranii, Skeleton thoracis]
  Skeleton appendiculare: [Scapula, Humerus, Ön ve arka bacak kemikleri]
```

## Bir omurda neler bulunur?

Omurlar biçimce birbirinden ayrılsa da aynı parçalardan kurulur: bir gövde (**corpus vertebrae**), onun üstünde bir kemer (**arcus vertebrae**) ve bunlardan çıkan uzantılar (**processus vertebrae**).

**Corpus vertebrae** alttaki kalın parçadır. Öndeki ucuna **extremitas cranialis** denir. Bu uç dışbükeydir ve **caput vertebrae**'yi oluşturur. Arkadaki ucu içbükeydir, buna **fossa vertebrae** denir. Böylece her omurun başı, öndeki omurun çukuruna oturur. Eklem yapan uçları cartilago articularis örter. Corpus'un üst yüzünde **crista dorsalis**, alt yüzünde **crista ventralis** adlı kabartılar uzanır.

**Arcus vertebrae** corpus'un üstünü bir kemer gibi kapatır. Arada kalan deliğe **foramen vertebrale** denir. Omurlar art arda dizilince bu delikler birleşir ve **canalis vertebralis**'i (omurga kanalını) oluşturur.

**Processus**'lar gövdeden ve kemerden çıkan uzantılardır. Eklem çıkıntıları komşu omurla eklemleşir:

| Uzantı | Yönü ve yeri |
|---|---|
| **Processus spinosus** | Yukarı, orta çizgide tek |
| **Processus transversus** | Yanlara, bir çift |
| **Processus articularis cranialis** | Öne, bir çift eklem çıkıntısı |
| **Processus articularis caudalis** | Arkaya, bir çift eklem çıkıntısı |
| **Processus mamillaris, accessorius, muscularis** | Yalnız kimi omurlarda ve kimi türlerde |

Kemerin kenarındaki çentiklere **incisura vertebralis cranialis** ve **incisura vertebralis caudalis** denir. Çentik kapanıp deliğe dönerse **foramen vertebrale laterale** oluşur. Boyun omurlarında processus transversus'un kökünü delen bir delik daha vardır: **foramen transversarium**.

```svg
baslik: Omurun önden görünüşü
aciklama: Şematik boyun omuru. Altta corpus, üstünde arcus ve foramen vertebrale, yanlarda foramen transversarium taşıyan processus transversus vardır.
kod: |
  <svg viewBox="0 0 520 400">
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M250 52 C250 42 270 42 270 52 L276 134 H244 Z" fill="var(--c4-soft)"/>
      <path d="M206 262 C174 246 138 250 104 266 C92 276 98 294 114 292 C146 282 178 288 210 302 Z M314 262 C346 246 382 250 416 266 C428 276 422 294 406 292 C374 282 342 288 310 302 Z" fill="var(--c5-soft)"/>
      <path d="M208 256 C194 196 216 130 260 126 C304 130 326 196 312 256 Z" fill="var(--c1-soft)"/>
      <path d="M226 158 C214 132 194 116 174 114 C164 124 172 152 206 176 Z M294 158 C306 132 326 116 346 114 C356 124 348 152 314 176 Z" fill="var(--c2-soft)"/>
      <ellipse cx="260" cy="194" rx="36" ry="32" fill="var(--surface)"/>
      <path d="M260 218 C300 218 322 246 322 280 C322 320 296 344 260 344 C224 344 198 320 198 280 C198 246 220 218 260 218 Z" fill="var(--c3-soft)"/>
      <circle cx="176" cy="270" r="10" fill="var(--surface)"/><circle cx="344" cy="270" r="10" fill="var(--surface)"/>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M322 70 L276 80 M392 134 L350 136 M118 154 L212 192 M118 212 L246 196 M122 330 L132 292 M412 336 L350 280"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="326" y="66">Processus spinosus</text><text x="396" y="128">Processus</text><text x="396" y="148">articularis</text><text x="396" y="168">cranialis</text>
      <text x="8" y="152">Arcus</text><text x="8" y="172">vertebrae</text><text x="8" y="212">Foramen</text><text x="8" y="232">vertebrale</text>
      <text x="8" y="346">Processus</text><text x="8" y="366">transversus</text>
      <text x="370" y="354">Foramen</text><text x="370" y="374">transversarium</text>
      <text x="260" y="286" text-anchor="middle">Caput</text><text x="260" y="306" text-anchor="middle">vertebrae</text>
      <text x="260" y="374" text-anchor="middle">Corpus vertebrae</text>
    </g>
  </svg>
```

```svg
baslik: Art arda iki omurun yandan görünüşü
aciklama: Arkadaki omurun caput vertebrae'si öndekinin fossa vertebrae'sine oturur. İki omurun çentikleri karşı karşıya gelir.
kod: |
  <svg viewBox="0 0 520 380">
    <defs><marker id="a2y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker>
      <g id="a2om" stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
        <path d="M48 126 C44 110 38 104 26 104 L6 94 C0 86 6 78 16 80 L60 70 L70 8 C78 0 104 0 110 8 L112 62 L152 50 C166 50 172 60 164 70 L144 78 C132 88 128 104 124 126 Z" fill="var(--c1-soft)"/>
        <path d="M34 124 C2 130 2 186 34 192 L58 192 C80 206 118 204 140 194 L160 196 C142 176 142 140 160 120 Z" fill="var(--c3-soft)"/>
      </g></defs>
    <use href="#a2om" x="78" y="72"/><use href="#a2om" x="236" y="72"/>
    <g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"><path d="M64 28 H22" marker-end="url(#a2y)"/><path d="M456 28 H498" marker-end="url(#a2y)"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M200 48 L176 88 M56 140 L88 158 M56 236 L90 228 M448 100 L400 126 M428 234 L388 230 M212 328 L214 168 M212 328 L276 180 M326 318 L336 274"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="72" y="34">Cranial</text><text x="448" y="34" text-anchor="end">Caudal</text>
      <text x="204" y="44">Processus spinosus</text>
      <text x="4" y="110">Proc. artic.</text><text x="4" y="130">cranialis</text><text x="4" y="240">Caput</text><text x="4" y="260">vertebrae</text>
      <text x="426" y="74">Proc. artic.</text><text x="426" y="94">caudalis</text><text x="432" y="240">Fossa</text><text x="432" y="260">vertebrae</text>
      <text x="206" y="346" text-anchor="end">Incisura vertebralis</text><text x="206" y="366" text-anchor="end">caudalis ve cranialis</text>
      <text x="300" y="338">Crista ventralis</text>
    </g>
  </svg>
```

```etiketli
baslik: At boyun omuru, cranial yüz
gorsel: anatomi/boyun-eq-cranial.webp
noktalar:
  - { x: 50, y: 67, ad: Caput vertebrae, not: "Corpus'un öne bakan dışbükey ucu" }
  - { x: 50, y: 42, ad: Foramen vertebrale, not: "Corpus ile arcus arasındaki delik" }
  - { x: 21.5, y: 26, ad: Processus articularis cranialis, not: "Öndeki omurla eklemleşir" }
  - { x: 78.5, y: 26, ad: Processus articularis cranialis, not: "Öndeki omurla eklemleşir" }
  - { x: 67, y: 57, ad: Foramen transversarium, not: "Processus transversus'un kökünde" }
```

```etiketli
baslik: At boyun omuru, caudal yüz
gorsel: anatomi/boyun-eq-caudal.webp
noktalar:
  - { x: 53, y: 36, ad: Foramen vertebrale }
  - { x: 54, y: 60, ad: Fossa vertebrae, not: "Corpus'un arkaya bakan içbükey ucu" }
  - { x: 18, y: 49, ad: Processus transversus }
  - { x: 85, y: 50, ad: Processus transversus }
```

```etiketli
baslik: At boyun omuru, yandan
gorsel: anatomi/boyun-eq-lateral.webp
noktalar:
  - { x: 24, y: 36, ad: Processus articularis caudalis, not: "Arkaya doğru uzanır" }
  - { x: 70, y: 38, ad: Processus articularis cranialis, not: "Öne doğru uzanır" }
  - { x: 32, y: 47.5, ad: Incisura vertebralis caudalis }
  - { x: 61, y: 49.5, ad: Incisura vertebralis cranialis }
  - { x: 30.4, y: 73, ad: Crista ventralis, not: "Corpus'un alt yüzündeki kabartı" }
```

```etiketli
baslik: At boyun omuru, dorsal yüz
gorsel: anatomi/boyun-eq-dorsal.webp
noktalar:
  - { x: 50, y: 48, ad: Processus spinosus }
  - { x: 29, y: 81, ad: Processus articularis cranialis }
  - { x: 68, y: 81, ad: Processus articularis cranialis }
```

## Omurganın beş bölgesi ve omur sayıları

Omurga (**columna vertebralis**) baştan kuyruğa beş bölgeye ayrılır: **pars cervicalis** (boyun), **pars thoracalis** (sırt), **pars lumbalis** (bel), **pars sacralis** (sağrı) ve **pars caudalis** (kuyruk).

| Tür | Cervical | Thoracal | Lumbal | Sacral | Caudal |
|---|---|---|---|---|---|
| Equidae | 7 | 18 | 6 | 5 | 17-21 |
| Büyük ruminant | 7 | 13 | 6 | 5 | 18-21 |
| Küçük ruminant | 7 | 13 | 6-7 | 4 | 16-22 |
| Domuz | 7 | 14 | 6 | 4 | 18-23 |
| Karnivor | 7 | 13 | 7 | 3 | 18-22 |

```widget
ad: anatomi/OmurFormulu
```

:::onemli Tabloyu akılda tut
Boyun omuru **bütün türlerde 7**'dir. Sırtta fark yaratan Equidae (**18**) ve domuzdur (**14**), ötekiler 13'tür. Karnivor, belde **7** ile sağrıda **3** omurun bir arada bulunmasıyla ayrılır.
:::

## Atlas: birinci boyun omuru

Boyun omurlarına **vertebrae cervicales** denir. İlk ikisi, **atlas** ve **axis**, ötekilere hiç benzemez.

Atlas bir halkadır. Halkanın alt yarısı **arcus ventralis**, üst yarısı **arcus dorsalis** adını alır. Yanlara doğru kanat gibi açılan processus transversus'una **ala atlantis** denir.

| Bölüm | Üzerindeki yapılar |
|---|---|
| **Arcus ventralis** | Alt yüzde **tuberculum ventrale**, iç yüzde axis'in dişi için **fovea dentis** |
| **Arcus dorsalis** | Üst yüzde **tuberculum dorsale** |
| **Eklem çukurları** | Önde **fovea articularis cranialis**, arkada **fovea articularis caudalis** |
| **Ala atlantis** | Altında **fossa atlantis**, üzerinde **foramen alare** ve **foramen transversarium** |
| **Kemerin yanı** | **Foramen vertebrale laterale** |

Karnivorda foramen alare kapalı bir delik değildir. Kanadın ön kenarında açık bir çentiktir ve **incisura alaris** adını alır.

```svg
baslik: Atlas ve axis üstten
aciklama: Axis'in dişi (dens) atlas halkasının içine girer ve fovea dentis'e oturur. Atlas'ın kanatlarında foramen alare ve foramen transversarium görülür. Şematik, kanattaki delikler Equidae düzenine göre.
kod: |
  <svg viewBox="0 0 520 430">
    <defs><marker id="a2x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M212 220 C206 196 218 180 236 176 C240 158 250 150 260 150 C270 150 280 158 284 176 C302 180 314 196 308 220 L302 246 C322 250 342 262 352 282 C354 292 344 296 334 290 C322 284 310 282 300 284 C302 306 312 322 318 342 C318 358 298 360 288 348 L278 330 C280 352 276 376 260 378 C244 376 240 352 242 330 L232 348 C222 360 202 358 202 342 C208 322 218 306 220 284 C210 282 198 284 186 290 C176 296 166 292 168 282 C178 262 198 250 218 246 Z" fill="var(--c3-soft)"/>
      <path d="M260 214 V366" stroke-width="4"/>
      <path d="M204 92 C208 70 236 72 244 92 C250 98 270 98 276 92 C284 72 312 70 316 92 C330 84 350 90 372 108 C396 134 400 176 392 214 C380 222 350 212 316 190 C300 180 282 172 260 172 C238 172 220 180 204 190 C170 212 140 222 128 214 C120 176 124 134 148 108 C170 90 190 84 204 92 Z" fill="var(--c1-soft)" fill-opacity=".88"/>
      <path d="M236 176 C238 152 248 141 260 141 C272 141 282 152 284 176" fill="none" stroke="var(--c4)" stroke-width="3" stroke-dasharray="6 5"/>
      <ellipse cx="184" cy="116" rx="9" ry="7" fill="var(--surface)"/><ellipse cx="336" cy="116" rx="9" ry="7" fill="var(--surface)"/>
      <ellipse cx="170" cy="164" rx="8" ry="11" fill="var(--surface)"/><ellipse cx="350" cy="164" rx="8" ry="11" fill="var(--surface)"/>
      <ellipse cx="260" cy="118" rx="14" ry="8" fill="var(--c1-soft)"/>
    </g>
    <path d="M40 60 V20" stroke="var(--accent)" stroke-width="3" marker-end="url(#a2x)"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M300 46 L264 112 M406 92 L346 114 M420 172 L360 166 M100 134 L146 164 M96 290 L246 160 M410 258 L264 300 M400 330 L346 288 M112 366 L206 344"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="54" y="36">Cranial</text><text x="260" y="40">Tuberculum dorsale</text>
      <text x="410" y="80">Foramen</text><text x="410" y="100">alare</text><text x="424" y="168">For. trans-</text><text x="424" y="188">versarium</text>
      <text x="6" y="88">Ala atlantis</text><text x="6" y="107" font-size="15" font-weight="400" fill="var(--ink-2)">kanat biçimli</text><text x="6" y="125" font-size="15" font-weight="400" fill="var(--ink-2)">proc. transversus</text>
      <text x="6" y="296">Dens axis</text><text x="6" y="315" font-size="15" font-weight="400" fill="var(--ink-2)">fovea dentis'e</text><text x="6" y="333" font-size="15" font-weight="400" fill="var(--ink-2)">oturur</text>
      <text x="414" y="252">Processus</text><text x="414" y="272">spinosus</text><text x="404" y="330">Processus</text><text x="404" y="350">transversus</text>
      <text x="6" y="372">Proc. artic.</text><text x="6" y="392">caudalis</text>
      <text x="260" y="424" text-anchor="middle" font-size="15" font-weight="400" fill="var(--ink-2)">Mor: atlas, sarı: axis (üstten bakış)</text>
    </g>
  </svg>
```

```etiketli
baslik: At atlası, dorsal yüz
gorsel: anatomi/atlas-eq-dorsal.webp
noktalar:
  - { x: 45, y: 52, ad: Tuberculum dorsale, not: "Arcus dorsalis'in üstünde" }
  - { x: 85, y: 49, ad: Ala atlantis, not: "Kanat biçimli processus transversus" }
  - { x: 11, y: 50, ad: Ala atlantis, not: "Kanat biçimli processus transversus" }
  - { x: 19.3, y: 29.5, ad: Foramen alare }
  - { x: 76.3, y: 32, ad: Foramen alare }
  - { x: 68.6, y: 28.5, ad: Foramen vertebrale laterale }
  - { x: 20.5, y: 61.5, ad: Foramen transversarium }
  - { x: 73.8, y: 66, ad: Foramen transversarium }
  - { x: 47, y: 76.5, ad: Fovea dentis, not: "Arcus ventralis'in iç yüzünde, axis'in dişi oturur" }
```

```etiketli
baslik: At atlası, ventral yüz
gorsel: anatomi/atlas-eq-ventral.webp
noktalar:
  - { x: 16, y: 48, ad: Fossa atlantis, not: "Kanadın altındaki çukur" }
  - { x: 81, y: 46, ad: Fossa atlantis, not: "Kanadın altındaki çukur" }
  - { x: 51.5, y: 67, ad: Tuberculum ventrale, not: "Arcus ventralis'in altında" }
```

```etiketli
baslik: Karnivor atlası, dorsal yüz
gorsel: anatomi/atlas-car-dorsal.webp
noktalar:
  - { x: 21, y: 28, ad: Incisura alaris, not: "Öteki türlerdeki foramen alare'nin yerini tutar" }
  - { x: 76.5, y: 26, ad: Incisura alaris, not: "Öteki türlerdeki foramen alare'nin yerini tutar" }
  - { x: 26, y: 62.5, ad: Foramen transversarium }
  - { x: 71.5, y: 61, ad: Foramen transversarium }
```

### Atlas'ta tür farkları

```farklar
baslik: "Atlas: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Ala atlantis
    degerler: ["Ventrale doğru uzamıştır", "Ventrale uzamaz, yana doğru açılır"]
    gorseller: [anatomi/atlas-eq-ala.webp, anatomi/atlas-brum-ala.webp]
    cerceve: [[85, 56, 14.5, 22], [0.6, 36, 15, 19]]
  - ad: Fossa atlantis
    degerler: [Derindir, Daha sığdır]
    gorseller: [anatomi/atlas-eq-ventral.webp, anatomi/atlas-brum-ventral.webp]
    cerceve: [[[64.6, 40.3, 25.9, 40.6], [8.7, 40.3, 25.8, 40.6]], [[13, 34.7, 25, 40.6], [66.6, 34.7, 20.1, 39.2]]]
  - ad: Foramen transversarium
    degerler: ["Ala atlantis üzerinde bulunur", Bulunmaz]
    gorseller: [anatomi/atlas-eq-dorsal.webp, anatomi/atlas-brum-dorsal.webp]
    cerceve: [[[62.4, 56.2, 19.9, 21], [10.4, 52.3, 20, 21.1]], [[11.2, 55.8, 20.7, 17.4], [65.2, 55.8, 20.7, 17.4]]]
```

```farklar
baslik: "Atlas: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Foramen alare
    degerler: ["Incisura alaris'e dönüşmüştür", "Kapalı delik hâlindedir"]
    gorseller: [anatomi/atlas-car-dorsal.webp, anatomi/atlas-krum-dorsal.webp]
    cerceve: [[[11.1, 10.3, 21.9, 29.1], [66, 10.3, 21.9, 29.1]], [[31, 20, 11, 18], [66, 20, 11, 18]]]
  - ad: Foramen transversarium
    degerler: ["Ala atlantis üzerinde bulunur", Bulunmaz]
    gorseller: [anatomi/atlas-car-dorsal.webp, anatomi/atlas-krum-dorsal.webp]
    cerceve: [[[16.3, 51.1, 20.3, 22.7], [62, 51.1, 20.3, 22.7]], [[18.2, 47.4, 22.4, 30.1], [63.8, 47.4, 22.3, 28.3]]]
```

:::onemli Tek bakışta atlas
Kanatta foramen transversarium **yoksa** ruminanttır. Varsa kanadın ön kenarına bak: çentik (incisura alaris) varsa **karnivor**, kapalı delik (foramen alare) varsa **Equidae**.
:::

## Axis: ikinci boyun omuru

Axis'i öndeki dişinden tanırsın. **Dens** adı verilen bu çıkıntı atlas'ın halkasına girer ve fovea dentis'e oturur. Dens'in iki yanında öndeki eklem yüzleri (**facies articularis cranialis**) bulunur. Üstte uzun ve yüksek bir **processus spinosus** vardır. Yanlarda processus transversus ile foramen transversarium, arkada processus articularis caudalis, altta crista ventralis yer alır. Kemerin yan yüzünde **foramen vertebrale laterale**, arka kenarında incisura vertebralis caudalis görülür. Slaytta incisura vertebralis cranialis de axis'in yapıları arasında sayılır.

```etiketli
baslik: At axis'i, yandan
gorsel: anatomi/axis-eq-lateral.webp
noktalar:
  - { x: 10, y: 69, ad: Dens, not: "Atlas'ın fovea dentis'ine oturur" }
  - { x: 57.8, y: 18, ad: Processus spinosus }
  - { x: 81, y: 35, ad: Processus articularis caudalis, not: "Equidae'de processus spinosus ile birleşir" }
  - { x: 31.5, y: 52, ad: Foramen vertebrale laterale }
  - { x: 72, y: 44, ad: Incisura vertebralis caudalis }
  - { x: 70, y: 74.5, ad: Crista ventralis }
```

```etiketli
baslik: At axis'i, cranial yüz
gorsel: anatomi/axis-eq-cranial.webp
noktalar:
  - { x: 53, y: 88, ad: Dens, not: "Equidae'de kürek biçimlidir" }
  - { x: 25, y: 73, ad: Facies articularis cranialis, not: "Equidae'de iki ayrı yüz" }
  - { x: 79, y: 73, ad: Facies articularis cranialis, not: "Equidae'de iki ayrı yüz" }
  - { x: 25.5, y: 46, ad: Processus transversus }
  - { x: 76.5, y: 46, ad: Processus transversus }
```

### Axis'te tür farkları

```farklar
baslik: "Axis: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Dens
    degerler: ["Kürek biçimlidir, üzerinde T harfi görülür", "Yarım silindir biçimlidir"]
    gorseller: [anatomi/axis-eq-cranial.webp, anatomi/axis-brum-cranial.webp]
    cerceve: [[37, 69, 32, 27], [36, 47, 39, 34]]
  - ad: Facies articularis cranialis
    degerler: ["İkiye ayrılmıştır, sağ ve sol yüz ayrıdır", "Tek parçadır, iki yanı alttan birleşir"]
    gorseller: [anatomi/axis-eq-cranial.webp, anatomi/axis-brum-cranial.webp]
    cerceve: [[[14, 58, 25, 31], [67, 58, 23, 31]], [44, 80, 22, 11]]
  - ad: "Processus spinosus, üstten"
    degerler: ["Arkada ikiye çatallanmıştır", "Çatallanmaz"]
    gorseller: [anatomi/axis-eq-dorsal.webp, anatomi/axis-brum-dorsal.webp]
    cerceve: [[21, 9, 64, 82], [38, 32, 44, 41]]
  - ad: "Processus spinosus, yandan"
    degerler: ["Geriye uzanıp processus articularis caudalis ile birleşir", "Geriye uzanmaz, dik sonlanır"]
    gorseller: [anatomi/axis-eq-lateral.webp, anatomi/axis-brum-lateral.webp]
    cerceve: [[65, 7.9, 24.8, 32.7], [57.6, 4.8, 33.4, 36.6]]
```

```farklar
baslik: "Axis: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Processus spinosus
    degerler: ["Öne doğru, dens'in ucuna kadar uzanır", "Dens'in ucuna ulaşmaz"]
    gorseller: [anatomi/axis-car-lateral.webp, anatomi/axis-krum-lateral.webp]
    cerceve: [[[7.4, 16, 20.4, 19.1], [5.6, 57.5, 20.4, 19.1]], [[29, 14, 14, 34], [7, 52, 18, 28]]]
  - ad: Dens
    degerler: ["Mil biçimlidir", "Yarım silindir biçimlidir"]
    gorseller: [anatomi/axis-car-dorsal.webp, anatomi/axis-krum-cranial.webp]
    cerceve: [[46, 82, 18, 15], [31, 66, 38, 25]]
```

## 3., 4. ve 5. boyun omurları

Bu üç omur birbirine benzer ve altlarında **crista ventralis** taşır. Boyun omurlarının corpus'u 3. omurdan 7.'ye doğru **kısalır**.

Üstten bakınca türü çerçevesinden tanırsın: Equidae'de omur **dikdörtgen**, büyük ruminantta **kare** görünür. Karnivorda ise processus articularis caudalis'in üst kısmında ek bir çıkıntı, **processus muscularis** vardır.

```farklar
baslik: "3-5. boyun omurları üstten"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Genel biçim
    degerler: ["Dikdörtgendir, boyu eninden uzundur", "Karedir, boyu enine yakındır"]
    gorseller: [anatomi/boyun-eq-dorsal.webp, anatomi/boyun-brum-dorsal.webp]
    cerceve: [[14.2, 8.1, 74.4, 85.9], [15.8, 3.7, 74.9, 89.7]]
```

```etiketli
baslik: Karnivor boyun omuru, dorsal yüz
gorsel: anatomi/boyun-car-dorsal.webp
noktalar:
  - { x: 33.5, y: 15, ad: Processus muscularis, not: "Processus articularis caudalis'in üstünde, karnivora özgü" }
  - { x: 66.5, y: 14, ad: Processus muscularis, not: "Processus articularis caudalis'in üstünde, karnivora özgü" }
  - { x: 31, y: 83, ad: Processus articularis cranialis }
  - { x: 82, y: 76, ad: Processus articularis cranialis }
  - { x: 54, y: 45, ad: Processus spinosus }
```

```etiketli
baslik: Karnivor boyun omuru, caudal yüz
gorsel: anatomi/boyun-car-caudal.webp
noktalar:
  - { x: 29.5, y: 21, ad: Processus muscularis, not: "Processus articularis caudalis'in üstünde, karnivora özgü" }
  - { x: 68.5, y: 20, ad: Processus muscularis, not: "Processus articularis caudalis'in üstünde, karnivora özgü" }
  - { x: 38.7, y: 62.5, ad: Foramen transversarium }
  - { x: 63.5, y: 63, ad: Foramen transversarium }
  - { x: 47.5, y: 17, ad: Processus spinosus }
  - { x: 50, y: 49, ad: Foramen vertebrale }
  - { x: 49, y: 73, ad: Fossa vertebrae }
```

## 6. ve 7. boyun omurunu ayırt etmek

Bu iki omuru tanımak için iki yere bakman yeter: altta crista ventralis var mı, yanlarda foramen transversarium var mı?

**6. boyun omurunda** crista ventralis yoktur, bu onu 3-5. omurlardan ayırır. Foramen transversarium vardır, bu da onu 7. omurdan ayırır.

**7. boyun omurunda** foramen transversarium bulunmaz. Buna karşılık arka kenarında kaburga için bir eklem çukuru, **fovea costalis caudalis** taşır.

**Sırt omurunda** ise hem **fovea costalis cranialis** hem **fovea costalis caudalis** vardır. 7. boyun omurunda yalnız caudalis bulunur.

```svg
baslik: Elindeki omur hangisi?
aciklama: Crista ventralis varsa 3-5. boyun omuru, yoksa ve foramen transversarium varsa 6., o da yoksa kaburga çukurlarına bakılır.
kod: |
  <svg viewBox="0 0 520 470">
    <defs><marker id="a2t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
    <g fill="var(--surface-2)" stroke="var(--line)" stroke-width="2"><rect x="10" y="10" width="280" height="66" rx="10"/><rect x="10" y="140" width="280" height="66" rx="10"/><rect x="10" y="270" width="280" height="86" rx="10"/></g>
    <g stroke-width="2.5"><rect x="372" y="10" width="138" height="66" rx="10" fill="var(--c1-soft)" stroke="var(--c1)"/><rect x="372" y="140" width="138" height="66" rx="10" fill="var(--c2-soft)" stroke="var(--c2)"/><rect x="372" y="280" width="138" height="66" rx="10" fill="var(--c5-soft)" stroke="var(--c5)"/><rect x="81" y="414" width="138" height="48" rx="10" fill="var(--c3-soft)" stroke="var(--c3)"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="2.5"><path d="M292 43 H368" marker-end="url(#a2t)"/><path d="M292 173 H368" marker-end="url(#a2t)"/><path d="M292 313 H368" marker-end="url(#a2t)"/><path d="M150 78 V136" marker-end="url(#a2t)"/><path d="M150 208 V266" marker-end="url(#a2t)"/><path d="M150 358 V410" marker-end="url(#a2t)"/></g>
    <g font-size="17" fill="var(--ink)" text-anchor="middle">
      <text x="150" y="38" font-weight="600">Altında crista ventralis</text><text x="150" y="60" font-weight="600">var mı?</text>
      <text x="150" y="168" font-weight="600">Yanlarda foramen</text><text x="150" y="190" font-weight="600">transversarium var mı?</text>
      <text x="150" y="298" font-weight="600">Kaburga için eklem çukuru</text><text x="150" y="320" font-weight="600">hem önde (cranialis) hem</text><text x="150" y="342" font-weight="600">arkada (caudalis) mı?</text>
      <text x="441" y="38" font-weight="600">3., 4. ya da 5.</text><text x="441" y="60">boyun omuru</text>
      <text x="441" y="168" font-weight="600">6.</text><text x="441" y="190">boyun omuru</text>
      <text x="441" y="308" font-weight="600">Sırt omuru</text><text x="441" y="330" font-size="15">(thoracal)</text>
      <text x="150" y="444"><tspan font-weight="600">7.</tspan> boyun omuru</text>
    </g>
    <g font-size="16" fill="var(--ink-2)"><text x="330" y="34" text-anchor="middle">evet</text><text x="330" y="164" text-anchor="middle">evet</text><text x="330" y="304" text-anchor="middle">evet</text><text x="162" y="112">hayır</text><text x="162" y="242">hayır</text><text x="162" y="390">hayır, yalnız arkada</text></g>
  </svg>
```

```karsilastir
baslik: Boyun ve sırt omurlarını ayıran işaretler
sutunlar: ["3-5. boyun", "6. boyun", "7. boyun", "Sırt"]
satirlar:
  - { ozellik: Ayırıcı işaret, degerler: ["Crista ventralis var", "Crista ventralis yok, foramen transversarium var", "Foramen transversarium yok", "İki kaburga çukuru birden var"] }
  - { ozellik: Kaburga çukuru, degerler: [Yok, Yok, "Yalnız fovea costalis caudalis", "Fovea costalis cranialis ve caudalis"] }
```

```etiketli
baslik: Büyük ruminantta 6. boyun omuru, cranial yüz
gorsel: anatomi/c6-brum-cranial.webp
noktalar:
  - { x: 53.5, y: 25, ad: Processus spinosus }
  - { x: 51, y: 50, ad: Foramen vertebrale }
  - { x: 51, y: 67, ad: Caput vertebrae }
  - { x: 37.5, y: 64.5, ad: Foramen transversarium, not: "7. boyun omurunda bulunmaz" }
  - { x: 27, y: 88, ad: Processus transversus, not: "Ventrale doğru uzamıştır" }
  - { x: 76, y: 88, ad: Processus transversus, not: "Ventrale doğru uzamıştır" }
```

```etiketli
baslik: "7. boyun omuru: cranial ve caudal yüz"
gorsel: anatomi/c7-brum.webp
noktalar:
  - { x: 6.8, y: 77.6, ad: Processus transversus, not: "Kökünde delik yok" }
  - { x: 40.9, y: 77.6, ad: Processus transversus, not: "Kökünde delik yok" }
  - { x: 64.4, y: 78.6, ad: Fovea costalis caudalis, not: "Kaburga için eklem çukuru, omurun arka kenarında" }
  - { x: 84.1, y: 78.6, ad: Fovea costalis caudalis, not: "Kaburga için eklem çukuru, omurun arka kenarında" }
```

```etiketli
baslik: "Karşılaştırmak için: at sırt omuru, cranial yüz"
gorsel: anatomi/thoracal-eq-fovea.webp
noktalar:
  - { x: 14, y: 77, ad: Fovea costalis cranialis, not: "7. boyun omurunda bulunmaz" }
  - { x: 72, y: 77, ad: Fovea costalis cranialis, not: "7. boyun omurunda bulunmaz" }
```

### 6. boyun omurunda tür farkı

Slaytlarda bu omur için iki benzetme verilir. Equidae'de omur bir **kızağa**, ruminantta processus transversus'ları ventrale uzadığı için **tahta bacaklı bir oyuncağa** benzetilir.

```farklar
baslik: "6. boyun omuru: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Önden görünüş
    degerler: ["Kızağa benzer", "Processus transversus'lar ventrale uzar, tahta bacaklı oyuncağa benzer"]
    gorseller: [anatomi/c6-eq-cranial.webp, anatomi/c6-brum-cranial.webp]
  - ad: Yandan görünüş
    degerler: ["Kızağa benzer", "Processus transversus'lar ventrale uzar, tahta bacaklı oyuncağa benzer"]
    gorseller: [anatomi/c6-eq-lateral.webp, anatomi/c6-brum-lateral.webp]
```

:::ozet Bölümün özü
Omur bir corpus, bir arcus ve bunlardan çıkan processus'lardan oluşur. Boyunda her türde 7 omur vardır. Atlas halka biçimlidir, axis dişinden tanınır. 3-5. omurlarda crista ventralis, 6.'da yalnız foramen transversarium bulunur, 7.'de o da yoktur ama fovea costalis caudalis vardır.
:::
