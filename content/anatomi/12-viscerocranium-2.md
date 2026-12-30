---
baslik: "Viscerocranium: palatinum, mandibula ve hyoideum"
ozet: "Damağın arka kısmını kuran os palatinum, alt çenenin gövdesi, kolu ve kanalı, kafatasına asılı duran dil kemiği ve kafatasından türü tanıma."
grup: "Osteologia: kafatası"
sure: 38
slaytlar: "319-356"
hedefler:
  - Os palatinum'un iki levhasını ve sinus palatinus'un türe göre yerini söyleyebilmek
  - Mandibulanın corpus ve ramus'undaki yapıları gösterebilmek
  - Canalis mandibulae'nin girişini, çıkışını ve içinden geçen siniri yazabilmek
  - Mandibuladan at, ruminant ve karnivoru ayırt edebilmek
  - Os hyoideum'un parçalarını os temporale'den gırtlağa doğru sıralayabilmek
  - Birkaç işarete bakarak kafatasının hangi türe ait olduğunu bulabilmek
---

## Os palatinum: damağın arkası, burnun duvarı

**Os palatinum** (damak kemiği) ağız ve burun boşluklarının arka kısmındadır ve ikisini birbirinden ayırır. İki levhadan oluşur. Biri yatay, öteki diktir, bu yüzden kesitte köşeli bir "L" gibi görünür.

- **Lamina horizontalis:** yatay levha. **Sert damağın arka kısmını** kurar. Orta hattında iki sırt vardır: burun tarafındaki **crista nasalis** burun bölmesiyle birleşip boşluğu ikiye ayırır, ağız tarafındaki **crista palatina** damağa biçim verir ve sert dokuyu destekler.
- **Lamina perpendicularis:** dik levha. Burun boşluğunun **yan duvarındadır**, orbitanın alt kısmını da destekler. **Facies nasalis**'i burun boşluğuna, **facies maxillaris**'i maxilla'ya bakar.

Bu iki levhadan birinde **sinus palatinus** adlı bir hava boşluğu bulunur. Yeri türe göre değişir:

```etiketli
baslik: "Os palatinum'un enine kesiti (şematik)"
svg: |
  <svg viewBox="0 0 520 292">
    <g font-size="17" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="130" y="20">Ruminant</text><text x="390" y="20">At</text></g>
    <g fill="var(--c5-soft)"><rect x="44" y="44" width="172" height="150"/><rect x="304" y="44" width="172" height="150"/></g>
    <g fill="var(--c4-soft)"><path d="M18 226H242V280H18Z"/><path d="M278 226H502V280H278Z"/></g>
    <g fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M18 40H44V190H116L130 160L144 190H216V40H242V226H140L130 242L120 226H18Z"/>
      <path d="M278 40H316V198H376L390 168L404 198H464V40H502V226H400L390 242L380 226H278Z"/>
    </g>
    <path d="M130 48V160M390 48V168" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 9"/>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"><rect x="52" y="199" width="58" height="18" rx="8"/><rect x="150" y="199" width="58" height="18" rx="8"/><rect x="287" y="78" width="18" height="92" rx="8"/><rect x="475" y="78" width="18" height="92" rx="8"/></g>
    <g font-size="15" text-anchor="middle" fill="var(--ink)"><text x="86" y="100">burun</text><text x="86" y="118">boşluğu</text><text x="348" y="100">burun</text><text x="348" y="118">boşluğu</text><text x="130" y="268">ağız boşluğu</text><text x="390" y="268">ağız boşluğu</text></g>
  </svg>
noktalar:
  - { x: 66.3, y: 72.6, ad: Lamina horizontalis, not: "Sert damağın arka kısmı." }
  - { x: 6, y: 40, ad: Lamina perpendicularis, not: "Burun boşluğunun yan duvarı." }
  - { x: 25, y: 61, ad: Crista nasalis, not: "Burun bölmesiyle birleşir." }
  - { x: 25, y: 79.5, ad: Crista palatina, not: "Damağın orta hattında." }
  - { x: 15.6, y: 71.2, ad: "Sinus palatinus (ruminant)", not: "Lamina horizontalis'te." }
  - { x: 93, y: 42.5, ad: "Sinus palatinus (at)", not: "Lamina perpendicularis'te." }
```

:::onemli Sinus palatinus hangi levhada?
**Ruminantta yatay** levhada, **atta dik** levhadadır. İkisinde de burun boşluğuyla bağlantılıdır.
:::

Sert damakta, orta hattın iki yanında **foramen palatinum majus** açılır. Slaytlarda at, büyük ruminant ve karnivorda işaretlenir.

```farklar
baslik: Foramen palatinum majus'un yeri
turler: [Büyük ruminant, Equidae, Karnivor]
farklar:
  - ad: Sert damak, alttan
    metin: "Sert damağa alttan bak."
    degerler: ["Orta hatta yakın, azıların hizasında", "Choana'nın ön ucunun iki yanında, azı sırasına komşu", "Orta hattın iki yanında küçük bir delik"]
    gorseller: [anatomi/cranium-brum-ventral.webp, anatomi/cranium-eq-ventral.webp, anatomi/cranium-car-ventral.webp]
    cerceve: [[[42.4, 58, 6, 5], [51.6, 58, 6, 5]], [[46.4, 34.5, 6.4, 6], [46.4, 56.5, 6.4, 6]], [[40, 51.8, 7, 4.4], [58, 52.2, 7, 4.4]]]
```

```etiketli
baslik: "Büyük ruminant, os palatinum (alttan)"
gorsel: anatomi/cranium-brum-ventral.webp
noktalar:
  - { x: 42, y: 57, ad: Lamina horizontalis, not: "Sert damağın arka kısmı." }
  - { x: 41, y: 47, ad: Lamina perpendicularis }
  - { x: 54.6, y: 60.2, ad: Foramen palatinum majus }
  - { x: 45.5, y: 60.2, ad: Foramen palatinum majus }
```

```etiketli
baslik: "At, os palatinum (alttan)"
gorsel: anatomi/damak-choana-eq.webp
noktalar:
  - { x: 23.6, y: 45.0, ad: Lamina horizontalis }
  - { x: 44.0, y: 24.2, ad: Lamina perpendicularis }
  - { x: 32.4, y: 62.5, ad: Foramen palatinum majus }
  - { x: 33.3, y: 25.7, ad: Foramen palatinum majus }
```

```etiketli
baslik: "Karnivor, os palatinum (alttan)"
gorsel: anatomi/cranium-car-ventral.webp
noktalar:
  - { x: 51.2, y: 50, ad: Lamina horizontalis }
  - { x: 44.4, y: 39.5, ad: Lamina perpendicularis }
  - { x: 61.6, y: 54.5, ad: Foramen palatinum majus }
  - { x: 43.2, y: 53.7, ad: Foramen palatinum majus }
```

## Mandibula: yatay gövde, dik kol

**Mandibula** alt çene kemiğidir. Dişleri taşır, çiğnemede çalışan kaslara tutunma yeri verir. İki ana kısmı vardır:

- **Corpus mandibulae:** yatay gövde. Dişler buraya oturur.
- **Ramus mandibulae:** dik yükselen kol. Os temporale ile **articulatio temporomandibularis**'i, yani çene eklemini kurar. Çiğneme kasları buraya bağlanır.

Sağ ve sol yarı önde, orta hatta **synchondrosis intermandibularis** ile birleşir. Ön-yan kısımdaki köşe **angulus mentalis**'tir, çenenin dış biçimini belirler.

```etiketli
baslik: "At, mandibula (üstten)"
gorsel: anatomi/mandibula-eq-dorsal.webp
noktalar:
  - { x: 84, y: 53.6, ad: Synchondrosis intermandibularis, not: "Sağ ve sol yarının orta hattaki kıkırdaklı birleşmesi." }
  - { x: 76.6, y: 53.8, ad: Angulus mentalis, not: "Slayttaki ok iki yarının birleştiği köşeyi gösterir." }
  - { x: 34, y: 54, ad: Spatium mandibulare, not: "İki yarının arasındaki boşluk." }
```

:::dikkat Spatium mandibulare nerede?
Slayt metni bu boşluğu "alt çene kemiğinin içinde, sinir ve damarların geçtiği" yer diye anlatır. Slaydın fotoğrafında ise ok, mandibulanın **iki yarısının arasındaki** açıklığı gösterir. Sinir ve damarların geçtiği asıl kemik içi yol canalis mandibulae'dir. Tanımı hocana sor.
:::

### Corpus: kesici bölge ve azı bölgesi

Corpus önde **pars incisiva**, arkada **pars molaris** olarak ikiye ayrılır. Her diş bir yuvaya (**alveolus dentalis**, çoğulu alveoli dentales) oturur, yuvaların dizildiği kenar **margo alveolaris**'tir.

| Yapı | Bölge | Özelliği |
|---|---|---|
| **Facies labialis** | Pars incisiva | Dudağa bakan yüz |
| **Facies buccalis** | Pars molaris | Yanağa bakan yüz |
| **Facies lingualis** | İkisinde de | Dile bakan iç yüz |
| **Margo alveolaris** | İkisinde de | Diş yuvalarının dizildiği kenar |
| **Margo interalveolaris** | Pars incisiva | Diş yuvaları arasında kalan boşluk, ince kemik kenarı |
| **Foramen mentale** | Pars incisiva | Sinir ve damarlar çıkar. Karnivorda birden çoktur: **foramina mentalia** |
| **Margo ventralis** | Pars molaris | Alt kenar |
| **Incisura vasorum facialium** | Pars molaris, alt kenarda | Yüz damarlarının geçtiği çentik |

### Ramus: kaldıraç, menteşe ve kulp

| Yapı | Yeri | Görevi |
|---|---|---|
| **Processus muscularis** (coronoideus) | Yukarıda, önde | **M. temporalis** tutunur, çeneyi kaldırır |
| **Processus articularis** (condylaris) | Yukarıda, arkada | Çene eklemini yapar. Başı **caput mandibulae**, boynu **collum mandibulae** |
| **Incisura mandibulae** | İki çıkıntının arasında | Çiğneme kasına, özellikle m. masseter'in derin kısmına yol verir |
| **Angulus mandibulae** | Arka alt köşe | **M. masseter** tutunur |
| **Processus angularis** | Arka alt köşede | **Karnivorda.** Çiğneme kaslarına ek tutunma yeri |
| **Fossa masseterica** | Dış yüzde | **Karnivorda** belirgin çukur. M. masseter tutunur |
| **Foramen mandibulae** | **İç yüzde** | Canalis mandibulae'nin girişi |

:::onemli Öndeki kas, arkadaki eklem
Ramus'un tepesinde iki çıkıntı vardır. **Öndeki** processus muscularis kasa, **arkadaki** processus articularis ekleme aittir. Adları da bunu söyler.
:::

```etiketli
baslik: "At, mandibula (dış yüz)"
gorsel: anatomi/mandibula-eq-lateral.webp
noktalar:
  - { x: 16.2, y: 85, ad: Angulus mandibulae, not: "M. masseter tutunur." }
  - { x: 24.4, y: 9, ad: "Processus muscularis (coronoideus)", not: "M. temporalis tutunur." }
  - { x: 16.4, y: 19, ad: "Processus articularis (condylaris)", not: "Çene eklemi." }
  - { x: 20.8, y: 23.5, ad: Incisura mandibulae }
  - { x: 75, y: 82.7, ad: Foramen mentale, not: "Canalis mandibulae'nin çıkışı." }
  - { x: 80, y: 80, ad: Margo interalveolaris }
  - { x: 50, y: 79, ad: Corpus mandibulae }
  - { x: 18.4, y: 60, ad: Ramus mandibulae }
  - { x: 38.1, y: 88.6, ad: Incisura vasorum facialium, not: "Yüz damarları geçer." }
```

```etiketli
baslik: "At, mandibula (iç yüz)"
gorsel: anatomi/mandibula-eq-medial.webp
noktalar:
  - { x: 33.5, y: 80.5, ad: Angulus mandibulae }
  - { x: 32, y: 14, ad: "Processus muscularis (coronoideus)" }
  - { x: 25, y: 22, ad: "Processus articularis (condylaris)" }
  - { x: 30.4, y: 24.6, ad: Incisura mandibulae }
  - { x: 37.4, y: 49.8, ad: Foramen mandibulae, not: "İç yüzde. Canalis mandibulae buradan başlar." }
```

:::dikkat İç yüzdeki çukurun adı
Slaytta mandibulanın iç yüzündeki çukur **fossa pterygopalatina** diye numaralanır. Oysa bu ad maxilla'nın arkasındaki çukura aittir (önceki bölüm). Mandibuladaki çukur için **fossa pterygoidea** adı beklenir. Hocana sor.
:::

```etiketli
baslik: "Büyük ruminant, mandibula (dış yüz)"
gorsel: anatomi/mandibula-brum-lateral.webp
noktalar:
  - { x: 15.4, y: 80, ad: Angulus mandibulae }
  - { x: 14.6, y: 7.5, ad: "Processus muscularis (coronoideus)" }
  - { x: 13, y: 26.6, ad: "Processus articularis (condylaris)" }
  - { x: 17.4, y: 30.5, ad: Incisura mandibulae }
  - { x: 81.6, y: 72.7, ad: Foramen mentale }
  - { x: 73.4, y: 71.4, ad: Margo interalveolaris }
  - { x: 50, y: 82.3, ad: Corpus mandibulae }
  - { x: 19.6, y: 56.5, ad: Ramus mandibulae }
  - { x: 28, y: 86.8, ad: Incisura vasorum facialium }
```

```etiketli
baslik: "Karnivor, mandibula (dış yüz)"
gorsel: anatomi/mandibula-car-lateral.webp
noktalar:
  - { x: 26, y: 67.5, ad: Angulus mandibulae }
  - { x: 19.5, y: 22, ad: "Processus muscularis (coronoideus)" }
  - { x: 9.6, y: 46.8, ad: "Processus articularis (condylaris)" }
  - { x: 14.4, y: 45.6, ad: Incisura mandibulae }
  - { x: 77.6, y: 71.8, ad: Foramina mentalia, not: "Karnivorda birden çoktur." }
  - { x: 69.3, y: 74, ad: Foramina mentalia, not: "Karnivorda birden çoktur." }
  - { x: 53.3, y: 74.5, ad: Corpus mandibulae }
  - { x: 19.6, y: 55, ad: Fossa masseterica, not: "M. masseter tutunur." }
  - { x: 10.2, y: 65.4, ad: Processus angularis, not: "Karnivora özgü çıkıntı." }
```

```etiketli
baslik: "Küçük ruminant, mandibula (dış yüz)"
gorsel: anatomi/mandibula-krum-lateral.webp
noktalar:
  - { x: 18.5, y: 71, ad: Angulus mandibulae }
  - { x: 16.2, y: 20, ad: "Processus muscularis (coronoideus)" }
  - { x: 15.4, y: 39.6, ad: "Processus articularis (condylaris)" }
  - { x: 19.4, y: 37.4, ad: Incisura mandibulae }
  - { x: 73.4, y: 61, ad: Foramen mentale, not: "Tektir." }
  - { x: 47.5, y: 70.3, ad: Corpus mandibulae }
```

## Alt dişlerin siniri kemiğin içinden geçer

Mandibulanın içinde bir tünel uzanır: **canalis mandibulae**. İç yüzdeki **foramen mandibulae**'den girilir, dış yüzde önde **foramen mentale**'den çıkılır. Tünel boyunca **n. alveolaris inferior** (kafa çiftleri bölümündeki adıyla n. alveolaris mandibularis) ilerler ve alt dişlere dal verir. Damarlar da aynı yolu kullanır.

```etiketli
baslik: "Canalis mandibulae (şematik, saydam görünüm)"
svg: |
  <svg viewBox="0 0 520 316">
    <path d="M52 78C54 62 72 56 84 66C90 72 92 86 102 92C112 96 116 86 116 72C116 52 118 34 128 26C140 20 150 30 152 46C156 88 160 128 182 154L198 172L384 192C404 206 424 212 446 210C464 208 480 200 494 192L506 206C500 222 484 232 462 238C430 246 400 250 370 254C310 262 250 264 206 260C188 256 178 252 168 262C150 282 116 288 88 274C54 254 40 214 42 170C44 136 46 104 52 78Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M206 174L202 152L230 148L234 178M236 178L234 150L262 150L264 181M266 181L266 153L292 154L296 184M298 184L298 158L324 160L327 187M330 187L330 163L356 166L358 190M361 190L361 170L382 173L385 193" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M458 210C458 196 464 184 470 176C476 188 476 200 474 206M484 198L494 170L502 174L496 193" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M116 158C126 200 170 226 230 230C300 234 370 230 424 226" fill="none" stroke="var(--c1)" stroke-width="17" stroke-linecap="round" opacity=".35"/>
    <path d="M96 128L116 158C126 200 170 226 230 230C300 234 370 230 424 226L452 254" fill="none" stroke="var(--c4)" stroke-width="4" stroke-linecap="round" class="anim-akis"/>
    <ellipse cx="116" cy="158" rx="9" ry="12" fill="var(--ink-2)"/><ellipse cx="424" cy="226" rx="9" ry="7" fill="var(--ink-2)"/>
  </svg>
noktalar:
  - { x: 14.4, y: 23, ad: "Processus articularis (condylaris)", not: "Çene eklemi." }
  - { x: 20.4, y: 32, ad: Incisura mandibulae }
  - { x: 26, y: 13, ad: "Processus muscularis (coronoideus)", not: "M. temporalis." }
  - { x: 11.5, y: 66, ad: Ramus mandibulae }
  - { x: 24, y: 86, ad: Angulus mandibulae, not: "M. masseter." }
  - { x: 22.3, y: 50, ad: Foramen mandibulae, not: "İç yüzde. Kanalın girişi." }
  - { x: 50, y: 72.8, ad: Canalis mandibulae, not: "N. alveolaris inferior ve damarlar." }
  - { x: 81.5, y: 71.5, ad: Foramen mentale, not: "Kanalın çıkışı." }
  - { x: 81.5, y: 61.5, ad: Margo interalveolaris, not: "Azılarla ön dişler arasındaki dişsiz kenar." }
  - { x: 34, y: 82.5, ad: Incisura vasorum facialium, not: "Yüz damarları." }
```

:::klinik Alt dişler nerede uyuşturulur?
Alt çene dişlerini uyuşturmak için bu kanaldaki sinir hedef alınır. Aynı dersin kafa çiftleri slaytlarında yöntemin adı **n. alveolaris inferior bloğu** diye geçer.
:::

## Mandibuladan türü tanı

```svg
baslik: "Alt çenede bakılacak yerler (şematik, kesiciler sağda)"
aciklama: "At: alt kenar yere paralel, canine diş var. Ruminant: alt kenar dışbükey, canine yok, processus muscularis uzun ve arkaya kıvrık. Karnivor: processus angularis ve fossa masseterica var, foramen mentale birden çok."
kod: |
  <svg viewBox="0 0 520 560">
    <g fill="var(--surface-2)"><rect x="0" y="0" width="520" height="178" rx="12"/><rect x="0" y="191" width="520" height="178" rx="12"/><rect x="0" y="382" width="520" height="178" rx="12"/></g>
    <g stroke="var(--ink-2)" stroke-width="1.8" stroke-dasharray="6 5"><path d="M18 160H290"/><path d="M18 350H290"/><path d="M18 540H290"/></g>
    <g fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M30 60C31 50 44 48 50 56C54 64 58 68 64 64C66 48 66 30 74 24C82 20 88 26 89 38C92 66 96 84 110 100L214 114C226 122 240 126 254 122L276 112L284 120C278 132 266 138 250 141C200 146 160 146 124 146C110 146 104 158 86 158C50 156 26 128 26 98C26 84 28 72 30 60Z"/>
      <path d="M42 256C40 248 52 246 58 252C62 260 72 258 72 246C70 230 58 220 48 214C66 208 90 222 98 252C100 272 106 288 118 298L214 304C236 300 258 288 280 276L288 286C276 304 250 318 216 330C180 342 140 346 104 338C66 334 40 322 36 300C36 284 42 270 42 256Z"/>
      <path d="M26 454C28 446 42 446 54 450C60 440 56 420 62 408C74 396 92 402 100 420C108 442 112 460 124 472L252 468C264 466 272 460 278 456L286 470C276 492 246 512 200 524C164 532 132 528 108 512C92 504 76 504 58 506C46 508 34 500 32 488C42 490 50 482 48 472C40 466 28 464 26 454Z"/>
    </g>
    <ellipse cx="82" cy="468" rx="19" ry="26" fill="var(--c3)" opacity=".4"/>
    <g fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2" stroke-linejoin="round">
      <path d="M116 101V88H134V103ZM137 103V90H155V106ZM158 106V92H176V108ZM179 109V95H196V111Z"/><path d="M244 124C244 112 248 104 252 98C257 106 258 114 257 122Z"/><path d="M270 115L276 98L284 102L281 117Z"/>
      <path d="M122 298V285H140V299ZM143 299V286H161V301ZM164 301V287H182V302ZM185 302V289H203V303Z"/>
      <path d="M132 471L138 460L146 471ZM150 471L160 448L170 460L178 470ZM186 470L194 456L202 469ZM210 469L217 456L224 469Z"/><path d="M252 468C250 452 256 440 262 432C268 444 268 456 266 465Z"/><path d="M271 460L276 446L284 450L281 460Z"/>
    </g>
    <g fill="var(--ink-2)"><ellipse cx="232" cy="131" rx="5" ry="4"/><ellipse cx="236" cy="310" rx="5" ry="4"/><ellipse cx="238" cy="492" rx="7" ry="4.5"/><ellipse cx="212" cy="498" rx="4.5" ry="3.5"/></g>
    <g font-size="17" font-weight="700" fill="var(--ink)"><text x="308" y="38">At</text><text x="308" y="229">Ruminant</text><text x="308" y="420">Karnivor</text></g>
    <g font-size="16" fill="var(--ink)">
      <text x="308" y="68">Alt kenar yere paralel</text><text x="308" y="94">Canine diş var</text><text x="308" y="120">Foramen mentale tek</text>
      <text x="308" y="259">Alt kenar dışbükey</text><text x="308" y="285">Canine diş yok</text><text x="308" y="311">Foramen mentale tek</text>
      <text x="308" y="450">Processus angularis var</text><text x="308" y="476">Fossa masseterica çukur</text><text x="308" y="502">Canine diş var</text><text x="308" y="528">Foramina mentalia</text>
    </g>
  </svg>
```

```farklar
baslik: "Mandibula: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Margo ventralis
    degerler: ["Alt kenar yere paralel uzanır", "Alt kenar dışbükeydir"]
    gorseller: [anatomi/mandibula-eq-lateral.webp, anatomi/mandibula-brum-lateral.webp]
    cerceve: [[36, 84, 46, 9], [16, 80, 58, 14]]
  - ad: Tepedeki çıkıntı
    metin: "Slayt bu farkı processus condylaris adıyla verir, aşağıdaki kutuya bak."
    degerler: ["Dik biçimde yukarı uzanır", "Uzundur ve arkaya doğru kıvrılır"]
    gorseller: [anatomi/mandibula-eq-lateral.webp, anatomi/mandibula-brum-lateral.webp]
    cerceve: [[19, 3, 13, 24], [10, 2, 17, 27]]
  - ad: Canine diş
    degerler: [Bulunur, Bulunmaz]
    gorseller: [anatomi/mandibula-eq-lateral.webp, anatomi/mandibula-brum-lateral.webp]
    cerceve: [[80, 73, 7, 11], [67, 63, 20, 14]]
```

```farklar
baslik: "Mandibula: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Processus angularis
    degerler: [Bulunur, Bulunmaz]
    gorseller: [anatomi/mandibula-car-lateral.webp, anatomi/mandibula-krum-lateral.webp]
    cerceve: [[5, 58, 13, 13], [11, 60, 13, 16]]
  - ad: Fossa masseterica
    degerler: ["Belirgin bir çukurdur", "Çukur görülmez"]
    gorseller: [anatomi/mandibula-car-lateral.webp, anatomi/mandibula-krum-lateral.webp]
    cerceve: [[14, 42, 17, 24], [14, 44, 14, 24]]
  - ad: Tepedeki çıkıntı
    metin: "Slayt bu farkı processus condylaris adıyla verir, aşağıdaki kutuya bak."
    degerler: ["Dik biçimde yukarı uzanır", "Uzundur ve arkaya doğru kıvrılır"]
    gorseller: [anatomi/mandibula-car-lateral.webp, anatomi/mandibula-krum-lateral.webp]
    cerceve: [[13, 14, 20, 28], [8, 13, 18, 25]]
  - ad: Canine diş
    degerler: [Bulunur, Bulunmaz]
    gorseller: [anatomi/mandibula-car-lateral.webp, anatomi/mandibula-krum-lateral.webp]
    cerceve: [[82, 40, 9, 24], [62, 53, 23, 13]]
  - ad: Foramen mentale
    degerler: ["Birden çoktur, foramina mentalia denir", "Tektir"]
    gorseller: [anatomi/mandibula-car-lateral.webp, anatomi/mandibula-krum-lateral.webp]
    cerceve: [[[74, 68, 7.5, 7.5], [66, 70.5, 6.5, 7]], [69.5, 57, 8, 8.5]]
```

:::dikkat Kıvrılan çıkıntı hangisi?
Slaytlar "dik uzanan" ve "arkaya kıvrılan" çıkıntıya **processus condylaris** der. Ama oklar öndeki yüksek çıkıntının tepesine, **processus muscularis**'e (coronoideus) gelir. Kemikte kıvrılan da odur. Fark gerçektir, adını hocana sor.
:::

```gruplandir
baslik: Bu alt çene kimin?
gruplar:
  Equidae: [Alt kenar yere paralel, "Canine diş var, processus angularis yok"]
  Ruminant: [Alt kenar dışbükey, Canine diş yok]
  Karnivor: [Processus angularis, Fossa masseterica, Foramina mentalia]
```

## Os hyoideum: asılı duran dil kemiği

**Os hyoideum** dil, yutak ve gırtlak kaslarının destek noktasıdır. Dili hareket ettirirken ve yutarken çalışan kaslar buraya tutunur. Tek parça değildir, art arda eklenen küçük kemiklerden kurulur. Zincirin üst ucu **os temporale**'ye asılır, alt ucu dile ve gırtlağa uzanır.

```etiketli
baslik: "Os hyoideum'un parçaları (şematik, dil solda)"
svg: |
  <svg viewBox="0 0 520 336">
    <path d="M356 14H506C514 14 516 20 516 28V60C516 70 508 72 500 72H372C360 72 352 66 350 56V26C350 18 352 14 356 14Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2"/>
    <path d="M428 72L436 72L430 100L414 98Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M432 100C426 118 414 132 398 134C400 124 394 120 380 124C320 138 250 158 186 176C178 178 174 168 182 162C250 136 320 112 384 98C402 94 418 94 432 100Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M176 164L184 178L156 192L146 178Z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M144 184L160 194C162 216 168 236 176 254L156 260C148 236 142 210 144 184Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M150 262L184 256C194 264 194 282 184 290L152 288C142 282 142 268 150 262Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M146 266L145 284C104 274 58 254 18 226C62 236 106 250 146 266Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M190 264L190 284C240 296 290 304 336 306L338 290C290 286 240 278 190 264Z" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M344 270H436C450 270 456 280 454 294C452 316 440 326 424 326H350C342 312 340 286 344 270Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2"/>
    <g font-size="16" text-anchor="middle" fill="var(--ink)"><text x="433" y="48">Os temporale</text><text x="400" y="304">Gırtlak</text><text x="50" y="216">Dil</text></g>
  </svg>
noktalar:
  - { x: 81.7, y: 26, ad: Tympanohyoideum, not: "En üstte. İnce ya da kıkırdak yapıda, os temporale'ye bağlar." }
  - { x: 54, y: 41, ad: Stylohyoideum, not: "Uzun ve ince. Çene altı kaslarına destek verir." }
  - { x: 31.7, y: 52.7, ad: Epihyoideum, not: "Ceratohyoideum ile stylohyoideum arasında." }
  - { x: 30.2, y: 67, ad: Ceratohyoideum, not: "Epihyoideum ile basihyoideum arasında, küçük." }
  - { x: 32.5, y: 81, ad: Basihyoideum, not: "Ortadaki ana parça." }
  - { x: 17.3, y: 77.4, ad: Processus lingualis, not: "Basihyoideum'dan öne, dile doğru uzanır." }
  - { x: 50.7, y: 85, ad: Thyrohyoideum, not: "Basihyoideum'u gırtlağa bağlar. Yutkunurken hareketi kolaylaştırır." }
```

```sirala
baslik: "Os hyoideum'u os temporale'den gırtlağa doğru sırala"
ogeler: [Tympanohyoideum, Stylohyoideum, Epihyoideum, Ceratohyoideum, Basihyoideum, Thyrohyoideum]
```

:::dikkat "Hiçbir kemikle eklem yapmaz" mı?
Bir slayt os hyoideum'un serbest asılı durduğunu ve öteki kemiklerle eklem yapmadığını yazar. Sonraki slayt ise tympanohyoideum'un onu **os temporale'ye bağladığını** söyler. İkinci bilgi asılı kalmasını açıklar. Bağlantının türünü hocana sor.
:::

```etiketli
baslik: "At, os hyoideum (yandan)"
gorsel: anatomi/os-hyoideum-eq-lateral.webp
noktalar:
  - { x: 93.4, y: 35, ad: Tympanohyoideum }
  - { x: 58.5, y: 55, ad: Stylohyoideum }
  - { x: 20.2, y: 31, ad: Epihyoideum, not: "Atta küçük bir parça." }
  - { x: 24, y: 57, ad: Ceratohyoideum }
  - { x: 41.7, y: 74, ad: Thyrohyoideum }
  - { x: 10, y: 53, ad: Processus lingualis, not: "Atta uzun ve keskin." }
```

```etiketli
baslik: "Büyük ruminant, os hyoideum (yandan)"
gorsel: anatomi/os-hyoideum-brum-lateral.webp
noktalar:
  - { x: 92.6, y: 37, ad: Tympanohyoideum }
  - { x: 67.3, y: 53.6, ad: Stylohyoideum }
  - { x: 20, y: 36.8, ad: Epihyoideum, not: "Ruminantta geniş." }
  - { x: 35.1, y: 73.6, ad: Thyrohyoideum }
  - { x: 13.4, y: 72, ad: Processus lingualis, not: "Kısa ve yumru gibi." }
  - { x: 16, y: 50, ad: Ceratohyoideum }
```

```etiketli
baslik: "Karnivor, os hyoideum (yandan)"
gorsel: anatomi/os-hyoideum-car-lateral.webp
noktalar:
  - { x: 84, y: 48.6, ad: Tympanohyoideum }
  - { x: 70.8, y: 44.6, ad: Stylohyoideum }
  - { x: 49.5, y: 34.8, ad: Epihyoideum, not: "Karnivorda çok uzun." }
  - { x: 42.7, y: 68, ad: Thyrohyoideum }
  - { x: 19.4, y: 66.4, ad: Basihyoideum, not: "Önünde processus lingualis yok." }
  - { x: 19.4, y: 41.4, ad: Ceratohyoideum }
```

### İki işaretle tür ayrımı

```svg
baslik: "Os hyoideum üç türde (şematik)"
aciklama: "Epihyoideum atta küçük, ruminantta geniş, karnivorda çok uzundur. Processus lingualis atta uzun ve keskin, ruminantta kısa ve yumrudur, karnivorda yoktur."
kod: |
  <svg viewBox="0 0 520 482">
    <g fill="var(--surface-2)"><rect x="0" y="0" width="520" height="152" rx="12"/><rect x="0" y="165" width="520" height="152" rx="12"/><rect x="0" y="330" width="520" height="152" rx="12"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-linecap="round">
      <path d="M118 52L282 24" stroke-width="13"/><path d="M102 64L112 98" stroke-width="11"/><path d="M120 108H132" stroke-width="16"/><path d="M142 110L226 122" stroke-width="10"/>
      <path d="M146 212L282 189" stroke-width="13"/><path d="M102 229L112 263" stroke-width="11"/><path d="M120 273H132" stroke-width="16"/><path d="M142 275L226 287" stroke-width="10"/>
      <path d="M200 368L282 354" stroke-width="9"/><path d="M102 394L112 428" stroke-width="11"/><path d="M120 438H132" stroke-width="16"/><path d="M142 440L226 452" stroke-width="10"/>
    </g>
    <path d="M112 100V116C78 108 44 96 12 78C46 84 80 92 112 100Z" fill="var(--c4)"/><path d="M112 266V282C100 284 88 280 86 272C88 264 100 262 112 266Z" fill="var(--c4)"/>
    <circle cx="103" cy="54" r="8" fill="var(--c2)"/><path d="M106 220L130 215" stroke="var(--c2)" stroke-width="19" stroke-linecap="round"/><path d="M106 384L186 370" stroke="var(--c2)" stroke-width="13" stroke-linecap="round"/>
    <g font-size="17" font-weight="700" fill="var(--ink)"><text x="304" y="36">At</text><text x="304" y="201">Ruminant</text><text x="304" y="366">Karnivor</text></g>
    <g fill="var(--c2)"><circle cx="312" cy="62" r="6"/><circle cx="312" cy="227" r="6"/><circle cx="312" cy="392" r="6"/></g><g fill="var(--c4)"><circle cx="312" cy="106" r="6"/><circle cx="312" cy="271" r="6"/></g><circle cx="312" cy="436" r="5" fill="none" stroke="var(--c4)" stroke-width="2.5"/>
    <g font-size="16" fill="var(--ink)">
      <text x="326" y="67">Epihyoideum küçük</text><text x="326" y="111">Processus lingualis</text><text x="326" y="131">uzun ve keskin</text>
      <text x="326" y="232">Epihyoideum geniş</text><text x="326" y="276">Processus lingualis</text><text x="326" y="296">kısa, yumru gibi</text>
      <text x="326" y="397">Epihyoideum çok uzun</text><text x="326" y="441">Processus lingualis</text><text x="326" y="461">yok</text>
    </g>
  </svg>
```

```farklar
baslik: "Os hyoideum: tür farkları"
turler: [Equidae, Büyük ruminant, Karnivor]
farklar:
  - ad: Epihyoideum
    degerler: ["Küçük bir parçadır", "Geniştir", "Öteki türlerden farklı olarak oldukça uzundur"]
    gorseller: [anatomi/os-hyoideum-eq-lateral.webp, anatomi/os-hyoideum-brum-lateral.webp, anatomi/os-hyoideum-car-lateral.webp]
    cerceve: [[16, 24, 9, 18], [[14, 28, 13, 14], [17, 47, 20, 13]], [23, 26, 41, 17]]
  - ad: Processus lingualis
    degerler: ["Uzun ve keskindir", "Kısa ve yumru biçimindedir", Bulunmaz]
    gorseller: [anatomi/os-hyoideum-eq-lateral.webp, anatomi/os-hyoideum-brum-lateral.webp, anatomi/os-hyoideum-car-lateral.webp]
    cerceve: [[3, 40, 21, 30], [10, 65, 9, 14], [14, 58, 12, 16]]
```

## Delikler: hangi kemikte, içinden ne geçer?

| Delik, kanal, çentik | İçinden geçen | Kemik | Tür |
|---|---|---|---|
| **Foramen palatinum majus** | Slaytta yazmıyor | Os palatinum | Equidae, ruminant, karnivorda işaretli |
| **Foramen mandibulae** | Alt dişlere giden sinir ve damarlar | Mandibula, ramus'un iç yüzü | Ortak |
| **Canalis mandibulae** | N. alveolaris inferior | Mandibulanın içi | Ortak |
| **Foramen mentale** | Sinir ve damarlar | Mandibula, corpus'un ön kısmı | Equidae ve ruminantta tek, karnivorda birden çok (foramina mentalia) |
| **Incisura vasorum facialium** | Yüz damarları | Mandibula, alt kenar | Equidae ve ruminantta işaretli |

```esles
baslik: "Mandibula: yapıyı geçen ya da tutunanla eşleştir"
ciftler:
  - [Processus muscularis, M. temporalis]
  - [Angulus mandibulae, M. masseter]
  - [Canalis mandibulae, N. alveolaris inferior]
  - [Incisura vasorum facialium, Yüz damarları]
  - [Processus articularis, Os temporale ile eklem]
```

## Kafatasından türü tanı

Dört bölüm boyunca gördüğün tür farklarını tek tabloda topla. Boş hücre, slaytlarda o tür için bilgi olmadığını gösterir.

| Yapı | At | Ruminant | Karnivor | Domuz |
|---|---|---|---|---|
| **Ense kenarı** | Crista nuchae | Linea nuchae | Crista nuchae | Crista nuchae |
| **Foramen lacerum** | Var | Yok | Yok | Var |
| **Orbita delikleri** | Fissura orbitalis ve for. rotundum ayrı | Tek delik: for. orbitorotundum | Fissura orbitalis ve for. rotundum ayrı | |
| **Processus septalis** | Tek sivri uç | Sığır, keçi girintili; koyun sivri | Köpekte ortası oyuk | Tek sivri uç |
| **Os lacrimale** | Processus lacrimalis rostralis | Koyunda fossa lacrimalis externa | Yalnız processus lacrimalis caudalis | Foramina lacrimalia, fossa lacrimalis externa |
| **Üst kesici diş** | Var | Yok | Var | |
| **Alt çenede canine** | Var | Yok | Var | |
| **Processus angularis** | Sayılmaz | Yok | Var | |
| **Processus lingualis** | Uzun, keskin | Kısa, yumru | Yok | |

```widget
ad: anatomi/TurIpucu
```

:::ozet Bölümün özü
Os palatinum'un yatay levhası damağı, dik levhası burnun yan duvarını kurar; sinus palatinus ruminantta yatay, atta dik levhadadır. Mandibulada kas öndeki, eklem arkadaki çıkıntıdadır. N. alveolaris inferior foramen mandibulae'den girer, canalis mandibulae'den ilerler, kanal foramen mentale'de biter. Karnivoru processus angularis, fossa masseterica ve foramina mentalia ele verir. Os hyoideum os temporale'ye asılıdır; epihyoideum'un boyu ve processus lingualis'in biçimi türü söyler.
:::
