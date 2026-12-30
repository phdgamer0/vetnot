---
baslik: Eklem bilgisi
ozet: Lifli, kıkırdaksal ve sinoviyal eklemler, sinoviyal eklemin yapıları, eklem hareketleri ve eklem tipleri.
grup: Arthrologia
sure: 32
slaytlar: "357-387"
hedefler:
  - Eklemleri bağlayan dokuya ve hareket yeteneğine göre üç gruba ayırabilmek
  - Sutura çeşitlerini örnekleriyle sayabilmek
  - Synchondrosis, symphysis ve synsarcosis arasındaki farkı açıklayabilmek
  - Sinoviyal eklemin yapılarını ve görevlerini anlatabilmek
  - Sekiz eklem hareketini tanıyabilmek
  - Eklem çıkıntısının şekline göre eklem tiplerini birer örnekle yazabilmek
---

## Eklemler üç gruba ayrılır

Eklemleri inceleyen bölüme **arthrologia** denir. Eklemler, kemikleri birbirine bağlayan dokuya göre üç gruba ayrılır. Bağlayan doku değiştikçe hareket yeteneği de değişir.

```karsilastir
baslik: Üç eklem grubu
sutunlar: [Öteki adı, Bağlayan doku, Hareket, Örnek]
satirlar:
  - { ozellik: "Articulationes fibrosae (lifli)", degerler: ["**Synarthrosis**", Bağ dokusu, Yok ya da çok az, Kafatası suturaları] }
  - { ozellik: "Articulationes cartilagineae (kıkırdaksal)", degerler: ["**Amphiarthrosis**", Kıkırdak, Sınırlı, Omurlar arası eklem] }
  - { ozellik: "Articulationes synoviales (sinoviyal)", degerler: ["**Diarthrosis**", "Eklem kapsülü, içinde boşluk ve sıvı", Tam, Omuz ve kalça eklemi] }
```

```agac
baslik: Eklemlerin sınıflandırılması
kok:
  ad: Eklemler
  alt:
    - ad: Articulationes fibrosae
      not: Synarthrosis
      alt:
        - { ad: Syndesmosis, not: Bağ dokusuyla birleşme }
        - { ad: Sutura, not: "Serrata, squamosa, foliata, plana, schindylesis" }
        - { ad: Gomphosis, not: Dişin yuvasına oturması }
    - ad: Articulationes cartilagineae
      not: Amphiarthrosis
      alt:
        - { ad: Synchondrosis, not: Hyalin kıkırdakla birleşme }
        - { ad: Symphysis, not: Fibro-kıkırdakla birleşme }
        - { ad: Synsarcosis, not: Kasla birleşme }
    - ad: Articulationes synoviales
      not: Diarthrosis
      alt:
        - { ad: Yapısına göre, not: Simplex ve composita }
        - { ad: Eklem çıkıntısının şekline göre, not: "Plana, spheroidea, ellipsoidea, ginglymus, trochoidea, sellaris" }
```

## Lifli eklemler: articulationes fibrosae

Kemikler bağ dokusuyla birleşir. Hareket yoktur ya da çok azdır. Üç türü vardır.

### Syndesmosis

**Syndesmosis**, iki kemiğin bağ dokusu aracılığıyla birleşmesidir. Bağ dokusu genellikle güçlü bir ligament yapısındadır ve hareket sınırlıdır.

| Yer | Birleşen yapılar |
|---|---|
| Orta kulak (**syndesmosis tympanostapedia**) | Stapes ile timpanik kemik |
| Arcus costalis | Kaburgaların kıkırdakları |
| Ön kol (**membrana interossea**) | Radius ile ulna |
| Bacak | Tibia ile fibula |
| Karnivorda dil kemiği | Os hyoideum ile proc. stylomastoideum |

:::dikkat Proc. stylomastoideum mu?
Slayt 358'de karnivorda os hyoideum'un **proc. stylomastoideum** ile birleştiği yazıyor. Kafatasında bu adı taşıyan yapı bir çıkıntı değil deliktir (foramen stylomastoideum). Burada proc. mastoideus denmesi beklenir; hocana sor.
:::

![Tibia ile fibula arasındaki syndesmosis](anatomi/tibia-eq-cranial.webp)
![Radius ile ulna arasındaki syndesmosis](anatomi/radius-ulna-eq.webp)

### Sutura

**Sutura** yalnız kafatası kemikleri arasında bulunur. Kemikler kıvrımlı ya da düz kenarlarla birbirine bağlanır. Hayvan yaşlandıkça sutura kemikleşir ve hareketsiz hâle gelir. Kafatasındaki suturalar beyni korur.

Çeşitleri kenarların biçimine göre adlandırılır:

```svg
baslik: Sutura çeşitleri ve gomphosis
aciklama: "Şematik kesitler. Mavi çizgi iki yapının birleştiği yerdir. En altta örnek kemikler yazılıdır."
kod: |
  <svg viewBox="0 0 520 372">
    <defs><clipPath id="s13k"><rect x="0" y="0" width="156" height="84" rx="8"/></clipPath></defs>
    <g stroke="var(--ink-2)" stroke-width="2" stroke-linejoin="round">
      <g transform="translate(8 34)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--c3-soft)"/><path d="M78 0 L90 7 L66 14 L90 21 L66 28 L90 35 L66 42 L90 49 L66 56 L90 63 L66 70 L90 77 L78 84 H160 V0 Z" fill="var(--c5-soft)" stroke="none"/><path d="M78 0 L90 7 L66 14 L90 21 L66 28 L90 35 L66 42 L90 49 L66 56 L90 63 L66 70 L90 77 L78 84" fill="none" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
      <g transform="translate(182 34)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--surface-2)" stroke="none"/><path d="M0 22 H104 L58 62 H0 Z" fill="var(--c3-soft)"/><path d="M156 22 H104 L58 62 H156 Z" fill="var(--c5-soft)"/><path d="M104 22 L58 62" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
      <g transform="translate(356 34)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--c3-soft)"/><path d="M70 0 C76 8 104 4 106 14 C104 24 78 18 72 28 C64 36 50 30 48 42 C50 54 66 46 72 56 C78 66 104 58 106 70 C104 80 78 76 72 84 H160 V0 Z" fill="var(--c5-soft)" stroke="none"/><path d="M70 0 C76 8 104 4 106 14 C104 24 78 18 72 28 C64 36 50 30 48 42 C50 54 66 46 72 56 C78 66 104 58 106 70 C104 80 78 76 72 84" fill="none" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
      <g transform="translate(8 230)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--c3-soft)"/><path d="M78 0 V84 H160 V0 Z" fill="var(--c5-soft)" stroke="none"/><path d="M78 0 V84" fill="none" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
      <g transform="translate(182 230)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--surface-2)" stroke="none"/><path d="M0 8 H78 V30 H34 V54 H78 V76 H0 Z" fill="var(--c3-soft)"/><path d="M156 34 H40 V50 H156 Z" fill="var(--c5-soft)" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
      <g transform="translate(356 230)"><g clip-path="url(#s13k)"><rect width="156" height="84" fill="var(--surface-2)" stroke="none"/><path d="M0 26 H50 C54 60 64 76 78 78 C92 76 102 60 106 26 H156 V84 H0 Z" fill="var(--c3-soft)"/><path d="M56 26 C54 14 60 6 66 8 C72 12 84 12 90 8 C96 6 102 14 100 26 C98 54 88 70 78 72 C68 70 58 54 56 26 Z" fill="var(--c5-soft)" stroke="var(--accent)" stroke-width="3.5"/></g><rect width="156" height="84" rx="8" fill="none"/></g>
    </g>
    <g font-size="16" text-anchor="middle">
      <text x="86" y="24" font-weight="700">serrata</text><text x="260" y="24" font-weight="700">squamosa</text><text x="434" y="24" font-weight="700">foliata</text>
      <text x="86" y="140">testere dişi</text><text x="260" y="140">üst üste binme</text><text x="434" y="140">yaprak biçimi</text>
      <text x="86" y="162" font-size="15" fill="var(--ink-2)">frontale-frontale</text><text x="260" y="162" font-size="15" fill="var(--ink-2)">temporale-parietale</text><text x="434" y="162" font-size="15" fill="var(--ink-2)">frontale-nasale</text>
      <text x="86" y="220" font-weight="700">plana</text><text x="260" y="220" font-weight="700">schindylesis</text><text x="434" y="220" font-weight="700">gomphosis</text>
      <text x="86" y="336">düz kenar</text><text x="260" y="336">oluğa giren yaprak</text><text x="434" y="336">yuvaya oturan diş</text>
      <text x="86" y="358" font-size="15" fill="var(--ink-2)">palatinum-maxilla</text><text x="260" y="358" font-size="15" fill="var(--ink-2)">sphenoidale-vomer</text><text x="434" y="358" font-size="15" fill="var(--ink-2)">diş-alveolus</text>
    </g>
  </svg>
```

- **Sutura serrata:** Kenarlar testere dişi gibidir. İki os frontale arasında görülür.
- **Sutura squamosa:** İki kemiğin yüzü üst üste biner. Os temporale ile os parietale arasındadır.
- **Sutura foliata:** Kenarlar yaprak biçimindedir. Os frontale ile os nasale arasındadır.
- **Sutura plana:** Kenarlar düzdür. Os palatinum ile maxilla'nın proc. palatinus'u arasındadır.
- **Schindylesis:** Bir kemiğin oluklu yüzüne öteki kemik girer. Rostrum sphenoidale ile vomer arasındadır.

```etiketli
baslik: Kafatasında sutura çizgileri
gorsel: anatomi/cranium-brum-sutura.webp
noktalar:
  - { x: 51.2, y: 32.3, ad: Sutura foliata, not: Os frontale ile os nasale arası. }
  - { x: 53.2, y: 41.5, ad: Sutura, not: Kemikler arasındaki kıvrımlı çizgi. }
  - { x: 57.9, y: 59.1, ad: Sutura, not: Kemikler arasındaki kıvrımlı çizgi. }
  - { x: 83, y: 50.4, ad: Sutura, not: Kemikler arasındaki kıvrımlı çizgi. }
```

### Gomphosis

**Gomphosis** (articulatio dentoalveolaris), dişlerin çene kemiklerindeki alveolus yuvalarına bağlanmasıdır. Diş yuvasında bağ dokusuyla sabitlenir, bu bağ az miktarda esneklik verir.

![Çene kemiği açılmış, dişlerin kökleri alveolus içinde görülüyor](anatomi/dis-alveolus-eq.webp)

:::ozet Lifli eklemlerin işi
Dayanıklılık verirler, hareketi sınırlarlar. Suturalar beyni korur, öteki lifli eklemler kemikleri bir arada tutar.
:::

```esles
baslik: Suturayı örneğiyle eşleştir
ciftler:
  - [Sutura serrata, İki os frontale]
  - [Sutura squamosa, Os temporale ile os parietale]
  - [Sutura foliata, Os frontale ile os nasale]
  - [Sutura plana, "Os palatinum ile maxilla'nın proc. palatinus'u"]
  - [Schindylesis, Rostrum sphenoidale ile vomer]
  - [Gomphosis, Diş ile alveolus]
```

## Kıkırdaksal eklemler: articulationes cartilagineae

Kemikler kıkırdakla bağlanır. Hareket azdır, buna karşılık bağlantı sağlamdır. Slaytta üç tür sayılır.

### Synchondrosis

**Synchondrosis**'te kemikler **hyalin kıkırdakla** bağlanır. Genellikle büyüme döneminde görülür, kemiklerin büyümesini sağlar. Bazıları yaşla birlikte kemikleşir.

- **Synchondroses intersternebrales:** sternum'u oluşturan sternebra'lar arasında.
- **Synchondrosis intermandibularis:** ruminantta mandibula'nın iki yarısı arasında. (Slayt 364 yalnız ruminantı anıyor, slayt 332 ise aynı birleşmeyi atta gösteriyor; hocana sor.)
- **Synchondrosis sphenooccipitalis:** os sphenoidale ile os occipitale arasında.
- **Synchondrosis intersphenoidalis:** os sphenoidale'nin iki parçası arasında.

```etiketli
baslik: Kafatası tabanındaki iki synchondrosis (Equidae)
gorsel: anatomi/cranium-eq-ventral.webp
noktalar:
  - { x: 66.5, y: 50.5, ad: Synchondrosis intersphenoidalis, not: "Os sphenoidale'nin iki parçası arasında, daha rostralde." }
  - { x: 77.4, y: 50.7, ad: Synchondrosis sphenooccipitalis, not: "Os sphenoidale ile os occipitale arasında, daha caudalde." }
```

### Symphysis

**Symphysis**'te kemikler **fibro-kıkırdakla** birleşir. Eklem hem dayanıklıdır hem de hafif harekete izin verir.

- **Symphysis intervertebralis:** Omurlar arasındadır. Aradaki fibro-kıkırdak diskler omurgaya esneklik verir.
- **Symphysis pelvina:** Sağ ve sol os coxae'yi orta hatta birleştirir. Özellikle doğumda hafif bir esneklik sağlar.

```etiketli
baslik: Symphysis pelvina (Equidae)
gorsel: anatomi/pelvis-eq-taban.webp
noktalar:
  - { x: 49.8, y: 54, ad: Symphysis pelvina, not: Sağ ve sol os coxae arasındaki orta çizgi. }
```

### Synsarcosis

**Synsarcosis** kemiklerin kasla bağlanmasıdır. Örneği ön bacaktır: **ossa membri thoracici** gövdeye yalnız kaslarla tutunur. Bu yüzden bacak gövdeye hem güçlü hem de esnek bir biçimde bağlanır. Hareket yeteneği kıkırdaklı birleşmelerden fazladır.

:::dikkat Kasla birleşme, kıkırdaksal eklem mi?
Slaytta synsarcosis, kıkırdaksal eklemlerin üçüncü türü olarak veriliyor. Oysa bağlayan doku kıkırdak değil **kastır**. Ayrı bir grup sayılması beklenir; hocana sor.
:::

```gruplandir
baslik: Hangi birleşme?
gruplar:
  Syndesmosis: [Radius ile ulna, Stapes ile timpanik kemik]
  Synchondrosis: ["Sternebra'lar arası", "Ruminantta mandibula'nın iki yarısı", Os sphenoidale ile os occipitale]
  Symphysis: [Omurlar arası, Sağ ve sol os coxae]
  Synsarcosis: [Ön bacak ile gövde]
```

## Sinoviyal eklemler: articulationes synoviales

**Diarthrosis** da denen bu eklemler tam hareket yeteneğine sahiptir. Özellikle bacaklar gibi hareketli bölgelerde bulunurlar. Yapıları da en karmaşık olanlardır.

### Eklem yüzleri ve kapsül

Kemiklerin eklemi oluşturan yüzüne **facies articularis** denir. Üstünü **cartilago articularis** örter. Bu hyalin kıkırdak kaygandır, sürtünmeyi azaltır ve kemiğin aşınmasını önler.

Eklemi **capsula articularis** sarar ve yüzleri bir arada tutar. Kapsül iki tabakadır:

- **Membrana fibrosa:** Dıştaki sert, lifli tabakadır. Eklem yüzlerinin ayrılmasını önler.
- **Membrana synovialis:** İçteki yumuşak tabakadır ve **synovia** üretir. Katlantılarına **plica synovialis**, küçük çıkıntılarına **villi synoviales** denir. Plica eklemle birlikte esner, villi sıvı üretimini destekler.

Yüzlerin arasındaki boşluk **cavum articulare**'dir. İçini dolduran kaygan sıvı **synovia**'dır (eklem sıvısı). Synovia sürtünmeyi azaltır ve kıkırdağı besler.

```etiketli
baslik: Sinoviyal eklemin yapıları (şematik kesit)
svg: |
  <svg viewBox="0 0 520 470">
    <g stroke="var(--ink-2)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M140 150 C104 164 98 200 100 234 C102 270 112 294 142 304 L378 304 C408 294 418 270 420 234 C422 200 416 164 380 150 Z" fill="var(--accent-soft)" stroke="none"/>
      <path d="M196 8 L198 88 C190 116 148 126 138 156 C132 188 168 214 260 216 C352 214 388 188 382 156 C372 126 330 116 322 88 L324 8 Z" fill="var(--c3-soft)"/>
      <path d="M194 462 L196 372 C188 340 142 332 138 300 C138 280 148 262 168 256 C210 274 310 274 352 256 C372 262 382 280 382 300 C378 332 332 340 324 372 L326 462 Z" fill="var(--c3-soft)"/>
      <path d="M144 178 C168 206 216 214 260 214 C304 214 352 206 376 178" fill="none" stroke="var(--c5)" stroke-width="11"/>
      <path d="M162 260 C210 280 310 280 358 260" fill="none" stroke="var(--c5)" stroke-width="11"/>
      <path d="M196 206 C200 226 206 250 214 272" fill="none" stroke="var(--c1)" stroke-width="11"/>
      <path d="M138 152 C104 164 98 200 100 234 C102 270 112 292 140 302" fill="none" stroke="var(--c2)" stroke-width="5"/>
      <path d="M382 152 C416 164 422 200 420 234 C418 270 408 292 380 302" fill="none" stroke="var(--c2)" stroke-width="5"/>
      <path d="M100 226 C116 218 140 222 150 232 C142 244 118 248 101 240" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="4"/>
      <path d="M419 208 H404 M420 220 H398 M420 232 H400 M420 244 H398 M418 256 H404" stroke="var(--c2)" stroke-width="5"/>
      <path d="M136 140 C88 154 82 196 84 234 C86 278 98 306 138 316" fill="none" stroke="var(--c4)" stroke-width="8"/>
      <path d="M384 140 C432 154 438 196 436 234 C434 278 422 306 382 316" fill="none" stroke="var(--c4)" stroke-width="8"/>
      <path d="M338 107 C456 126 486 186 484 234 C482 286 458 336 340 352" fill="none" stroke="var(--c1)" stroke-width="13"/>
    </g>
  </svg>
noktalar:
  - { x: 50, y: 46, ad: Cartilago articularis, not: "Hyalin kıkırdak. Sürtünmeyi azaltır, aşınmayı önler." }
  - { x: 63, y: 58, ad: Facies articularis, not: "Kemiğin eklemi oluşturan yüzü. Üstünü kıkırdak örter." }
  - { x: 57, y: 52, ad: Cavum articulare, not: "Eklem boşluğu, synovia ile doludur." }
  - { x: 82.5, y: 38, ad: Capsula articularis, not: "Dışta membrana fibrosa, içte membrana synovialis." }
  - { x: 16.2, y: 49.8, ad: Membrana fibrosa, not: Kapsülün dıştaki lifli tabakası. }
  - { x: 21.8, y: 59.5, ad: Membrana synovialis, not: Kapsülün synovia üreten iç tabakası. }
  - { x: 26, y: 49.5, ad: Plica synovialis, not: "Membrana synovialis'in katlantısı." }
  - { x: 77.5, y: 49.4, ad: Villi synoviales, not: Sıvı üretimini destekleyen küçük çıkıntılar. }
  - { x: 39.8, y: 51.5, ad: Ligamentum intracapsulare, not: "Kapsülün içindeki bağ. Örnek: dizdeki çapraz bağlar." }
  - { x: 93, y: 49.8, ad: Ligamentum extracapsulare, not: "Kapsülün dışındaki bağ. Örnek: dizdeki yan bağlar." }
```

### Uyumu artıran fibro-kıkırdaklar

Bazı eklemlerde yüzler birbirine tam oturmaz. Araya giren ya da kenara eklenen fibro-kıkırdaklar uyumu ve dengeyi artırır.

```svg
baslik: Discus, meniscus ve labrum
aciklama: "Şematik kesitler. Pembe parçalar fibro-kıkırdaktır."
kod: |
  <svg viewBox="0 0 520 270">
    <g stroke="var(--ink-2)" stroke-width="2.2" stroke-linejoin="round">
      <path d="M14 38 H156 V98 C146 102 138 97 131 88 C121 76 104 71 85 71 C66 71 49 76 39 88 C32 97 24 102 14 98 Z" fill="var(--c3-soft)"/>
      <path d="M44 196 L50 150 C36 128 58 118 84 118 C112 118 134 128 120 150 L126 196 Z" fill="var(--c3-soft)"/>
      <path d="M38 116 C42 96 60 82 85 82 C110 82 128 96 132 116 C122 110 106 106 85 106 C64 106 48 110 38 116 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
      <path d="M236 38 H288 L296 78 A38 38 0 1 1 228 78 Z" fill="var(--c3-soft)"/>
      <path d="M190 146 H334 L322 176 L294 188 V196 H230 V188 L202 176 Z" fill="var(--c3-soft)"/>
      <path d="M207 141 C204 130 208 114 218 107 C222 122 234 136 252 141 Z M317 141 C320 130 316 114 306 107 C302 122 290 136 272 141 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
      <path d="M384 32 H492 C500 56 498 84 484 98 L474 92 A38 38 0 1 0 402 92 L392 98 C378 84 376 56 384 32 Z" fill="var(--c3-soft)"/>
      <path d="M392 98 L402 92 L410 112 C400 114 394 108 392 98 Z M484 98 L474 92 L466 112 C476 114 482 108 484 98 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
      <path d="M427 110 L428 196 H450 L451 110 Z" fill="var(--c3-soft)"/><circle cx="438" cy="81" r="31" fill="var(--c3-soft)"/>
    </g>
    <g font-size="16" text-anchor="middle">
      <text x="85" y="22" font-weight="700" fill="var(--c4)">discus</text><text x="262" y="22" font-weight="700" fill="var(--c4)">meniscus</text><text x="438" y="22" font-weight="700" fill="var(--c4)">labrum</text>
      <text x="85" y="222">araya giren disk</text><text x="85" y="246">çene eklemi</text>
      <text x="262" y="222">yarımay takoz</text><text x="262" y="246">diz eklemi</text>
      <text x="438" y="222">yuvanın kenarı</text><text x="438" y="246">omuz ve kalça</text>
    </g>
  </svg>
```

- **Discus articularis:** Yüzler arasındaki disktir. Yükü dağıtır, dengeyi artırır. Örnek: articulatio temporomandibularis (çene eklemi).
- **Meniscus articularis:** Yarımay biçimindedir, yüzlerin uyumunu sağlar. Örnek: diz eklemi.
- **Labrum articulare:** Eklem yuvasının kenarındadır, yuvayı genişletir. Örnek: omuz ve kalça eklemi.

### Bağlar

Eklemi sağlamlaştıran bağlar kapsüle göre ikiye ayrılır:

- **Ligamenta extracapsularia:** Kapsülün **dışındadır**. Yüzleri bir arada tutar, aşırı hareketi engeller. Örnek: dizdeki yan bağlar (collateral bağlar).
- **Ligamenta intracapsularia:** Kapsülün **içindedir** ve üzerini membrana synovialis örter. Ek destek sağlar. Örnek: dizdeki ön ve arka çapraz bağlar (**ligamenta cruciata**).

```kartlar
baslik: Sinoviyal eklem kartları
kartlar:
  - { on: Cartilago articularis, arka: "Eklem yüzünü örten hyalin kıkırdak. Sürtünmeyi azaltır." }
  - { on: Membrana fibrosa, arka: "Kapsülün dıştaki sert, lifli tabakası" }
  - { on: Membrana synovialis, arka: "Kapsülün içteki tabakası. Synovia üretir." }
  - { on: Synovia, arka: "Kaygan eklem sıvısı. Sürtünmeyi azaltır, kıkırdağı besler." }
  - { on: Villi synoviales, arka: "Membrana synovialis'in sıvı üretimini destekleyen küçük çıkıntıları" }
  - { on: Discus articularis, arka: "Yüzler arasındaki fibro-kıkırdak disk. Çene ekleminde bulunur." }
  - { on: Meniscus articularis, arka: "Yarımay biçimli fibro-kıkırdak. Diz ekleminde bulunur." }
  - { on: Labrum articulare, arka: "Eklem yuvasının kenarındaki fibro-kıkırdak. Omuz ve kalçada bulunur." }
```

## Eklem hareketleri

Hareketlerin çoğu birbirinin tersi olan çiftlerdir:

| Hareket | Ne olur? | Tersi |
|---|---|---|
| **Flexion** | Eklem açısı küçülür | Extension |
| **Extension** | Eklem açısı büyür, uzuv düzleşir | Flexion |
| **Abduction** | Uzuv orta hattan uzaklaşır | Adduction |
| **Adduction** | Uzuv orta hatta yaklaşır | Abduction |
| **Pronation** | Ön kol ya da ayak içe döner, avuç içi aşağı bakar | Supination |
| **Supination** | Ön kol ya da ayak dışa döner, avuç içi yukarı bakar | Pronation |

İki hareketin tersi yoktur. **Circumduction**'da uzuv, eklem merkezi sabit kalarak daire ya da koni çizer. Flexion, extension, abduction ve adduction bu harekette birleşir. **Rotation**, kemiğin kendi ekseni etrafında dönmesidir. Atlas'ın dens etrafında dönmesiyle başın sağa sola çevrilmesi buna örnektir.

```widget
ad: anatomi/EklemHareketi
```

:::onemli Abduction ile adduction'ı karıştırma
**Ab**duction orta hattan uzaklaşmadır, **ad**duction orta hatta yaklaşmadır. Tek harf hareketin yönünü tersine çevirir.
:::

## Eklem tipleri

Sinoviyal eklemler iki ayrı ölçüte göre sınıflandırılır: kaç kemikten oluştuğuna ve eklem çıkıntısının şekline göre.

### Yapısına göre

- **Articulatio simplex** (basit eklem): İki kemik arasındadır. Örnek: articulatio humeri (omuz eklemi).
- **Articulatio composita** (bileşik eklem): Üç ya da daha fazla kemik katılır. Örnek: articulationes manus et pedis (el ve ayak eklemleri).

### Eklem çıkıntısının şekline göre

```karsilastir
baslik: Şekline göre eklem tipleri
sutunlar: [Yüzler ve hareket, Örnek]
satirlar:
  - { ozellik: Articulatio plana (düz), degerler: ["Yüzler düz ya da hafif eğimlidir, sınırlı kayma olur", Articulatio sacroiliaca] }
  - { ozellik: Articulatio spheroidea (küre), degerler: ["Küre ile çukur, geniş hareket", Articulatio humeri ve articulatio coxae] }
  - { ozellik: "Articulatio ellipsoidea (elips, condylaris)", degerler: ["Elips biçimli yüz, sınırlı ama çeşitli yönlerde", Articulatio atlantooccipitalis] }
  - { ozellik: "Ginglymus (menteşe), congruent", degerler: ["Silindir ile çukur birbirine uyar, ileri-geri hareket", Articulatio cubiti] }
  - { ozellik: "Ginglymus (menteşe), incongruent", degerler: ["Yüzler tam uymaz, ileri-geri hareket", Articulatio femorotibialis] }
  - { ozellik: Articulatio trochoidea (döner), degerler: [Çıkıntının ekseni çevresinde dönme, Articulatio atlantoaxialis] }
  - { ozellik: Articulatio sellaris (eyer), degerler: ["Karşılıklı yüzler eyer biçimindedir, çeşitli yönlerde", Articulatio interphalangea proximalis ve distalis] }
```

```widget
ad: anatomi/EklemTipi
```

:::onemli Slayttaki örnek çalışma sorusu
"Eklem çıkıntısının şekline göre eklem tiplerini yazarak birer örnek veriniz." Yedi satırlık tabloyu kapatıp ezberden yazabiliyorsan hazırsın.
:::

:::ozet Bölümün özü
Lifli eklemler bağ dokusuyla, kıkırdaksal eklemler kıkırdakla bağlanır, sinoviyal eklemlerde boşluk ve sıvı vardır. Hareket bu sırayla artar. Synovia'yı membrana synovialis üretir. Omuz ve kalça küre, dirsek uyumlu menteşe, diz uyumsuz menteşe, atlantooccipital eklem elips, atlantoaxial eklem döner, parmak eklemleri eyer tiptedir.
:::
