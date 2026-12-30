---
baslik: Sırt, bel, sağrı ve kuyruk omurları
ozet: Sırt omurlarının kaburga çukurları, bel omurlarının eklem çıkıntıları, os sacrum ve kuyruk omurları; türleri ayıran farklar.
grup: "Osteologia: gövde ve bacak"
sure: 28
slaytlar: "186-206"
hedefler:
  - Sırt omurundaki üç kaburga çukurunu ve yerini söyleyebilmek
  - Sırt, bel ve sağrı omurlarını türlere göre sayabilmek
  - Bel omurunda processus mamilloarticularis'in biçiminden türü tanıyabilmek
  - Os sacrum'un yüzlerini, kenarlarını ve deliklerini gösterebilmek
  - Os sacrum'u Equidae, ruminant ve karnivorda karşılaştırabilmek
---

## Sırt omurları: kaburgayla eklemleşenler

Sırt omurlarını (**vertebrae thoracicae**) tanıtan özellik kaburgalardır. Her omurda kaburgaların oturduğu eklem çukurları bulunur. Sayıları türe göre değişir:

| Tür | Sırt omuru sayısı |
|---|---|
| Equidae | **18** |
| Domuz | **14** |
| Ruminant | **13** |
| Karnivor | **13** |

Kaburga çukurunun Latincesi **fovea costalis**'tir. Omurda üç ayrı yerde bulunur:

1. **Fovea costalis cranialis**: corpus'un ön kenarında.
2. **Fovea costalis caudalis**: corpus'un arka kenarında.
3. **Fovea costalis processus transversi** (fovea costalis transversalis): processus transversus'un üzerinde.

Omurlar art arda dizilince bir omurun caudal çukuru ile arkasındaki omurun cranial çukuru yan yana gelir. Kaburganın başı bu iki omur gövdesine birden bağlanır.

```svg
baslik: Kaburga çukurları nerede?
aciklama: Art arda iki sırt omurunun yandan şeması. Öndeki omurun caudal çukuru ile arkadakinin cranial çukuru kaburga başı için ortak bir yuva oluşturur.
kod: |
  <svg viewBox="0 0 520 400">
    <defs><marker id="a3y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker>
      <g id="a3om" stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
        <path d="M36 170 C38 154 30 146 18 144 L14 132 L44 122 L84 14 C92 4 116 6 118 18 L98 118 L128 108 C138 108 140 118 132 124 L112 134 C104 142 102 156 100 170 Z" fill="var(--c1-soft)"/>
        <path d="M22 168 C0 176 0 224 22 232 L124 236 C112 218 112 184 124 164 Z" fill="var(--c3-soft)"/>
        <path d="M30 172 C24 176 20 182 20 190 L42 194 C44 184 42 176 38 170 Z" fill="var(--c4-soft)" stroke="var(--c4)"/>
        <path d="M118 166 C112 172 110 180 111 190 L96 190 C92 180 96 172 102 166 Z" fill="var(--c5-soft)" stroke="var(--c5)"/>
        <ellipse cx="66" cy="142" rx="12" ry="9" fill="var(--c6-soft)" stroke="var(--c6)"/>
      </g></defs>
    <use href="#a3om" x="126" y="66"/><use href="#a3om" x="246" y="66"/>
    <g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"><path d="M64 28 H22" marker-end="url(#a3y)"/><path d="M456 28 H498" marker-end="url(#a3y)"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M372 78 L352 92 M142 209 L182 208 M96 318 L154 256 M428 318 L358 252 M262 340 V282"/></g>
    <ellipse cx="262" cy="250" rx="34" ry="27" fill="none" stroke="var(--c4)" stroke-width="2.5" stroke-dasharray="6 5"/>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="72" y="34">Cranial</text><text x="448" y="34" text-anchor="end">Caudal</text>
      <text x="376" y="66">Processus</text><text x="376" y="86">spinosus</text>
      <text x="4" y="200">Fovea costalis</text><text x="4" y="220">proc. transversi</text>
      <text x="4" y="338">Fovea costalis</text><text x="4" y="358">cranialis</text><text x="386" y="338">Fovea costalis</text><text x="386" y="358">caudalis</text><text x="262" y="360" text-anchor="middle">Kaburga başı</text><text x="262" y="380" text-anchor="middle" font-size="15" font-weight="400" fill="var(--ink-2)">bu iki çukura oturur</text>
      
    </g>
  </svg>
```

```etiketli
baslik: "At sırt omuru: caudal, cranial ve yandan görünüş"
gorsel: anatomi/thoracal-eq.webp
noktalar:
  - { x: 4.8, y: 78, ad: Fovea costalis caudalis, not: "Corpus'un arka kenarında" }
  - { x: 18.8, y: 78, ad: Fovea costalis caudalis, not: "Corpus'un arka kenarında" }
  - { x: 43.8, y: 82, ad: Fovea costalis cranialis, not: "Corpus'un ön kenarında" }
  - { x: 56.6, y: 82, ad: Fovea costalis cranialis, not: "Corpus'un ön kenarında" }
  - { x: 80, y: 80, ad: Fovea costalis processus transversi, not: "Processus transversus'un üzerinde" }
```

Sırt omurlarında ayrıca **processus mamillaris** bulunur. Slaytta **vertebra anticlinalis** de bu bölgenin terimleri arasında yalnız adıyla geçer.

### Sırt omurunda tür farkları

```farklar
baslik: "Sırt omuru: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: "Processus spinosus, arkadan"
    degerler: ["İkiye çatallanmış ve küttür", "Keskindir"]
    gorseller: [anatomi/thoracal-eq-caudal.webp, anatomi/thoracal-brum-caudal.webp]
    cerceve: [[18.6, 0.6, 49.6, 73.8], [28, 0.8, 50, 73.7]]
  - ad: "Processus spinosus'un serbest ucu"
    degerler: ["Kalın ve kabarıktır", "Yassıdır"]
    gorseller: [anatomi/thoracal-eq-cranial.webp, anatomi/thoracal-brum-cranial.webp]
    cerceve: [[25.3, 0.5, 43.4, 15.5], [26.6, 0.6, 46.9, 15.8]]
  - ad: Incisura vertebralis caudalis
    degerler: ["Açık bir çentiktir", "Kapanıp foramen vertebrale laterale'ye dönüşmüştür"]
    gorseller: [anatomi/thoracal-eq-lateral.webp, anatomi/thoracal-brum-lateral.webp]
    cerceve: [[38, 67.5, 49, 16.7], [25.4, 66.7, 56.4, 16.7]]
  - ad: Fovea costalis cranialis
    degerler: ["Geniş ve belirgindir", "Sığ ve yayvandır"]
    gorseller: [anatomi/thoracal-eq-fovea.webp, anatomi/thoracal-brum-fovea.webp]
    cerceve: [[[4.4, 73, 30.5, 11.2], [50.7, 72.5, 30.5, 11.1]], [[24.9, 77.5, 24.4, 11.1], [64.9, 77.4, 24.4, 11.1]]]
  - ad: Corpus vertebrae
    degerler: ["Kısadır", "Uzun ve makara biçimlidir"]
    gorseller: [anatomi/thoracal-eq-corpus.webp, anatomi/thoracal-brum-corpus.webp]
    cerceve: [[18.5, 71.4, 67, 21.4], [8.3, 67, 67, 25.8]]
```

Karnivorun corpus'u da kısadır. Karnivoru küçük ruminanttan ayırmak için bir ölçü kullanılır: incisura vertebralis caudalis'in **en derin noktasından** corpus'a bir çizgi indir. Çizgi corpus'u iki eşit parçaya bölüyorsa **karnivor**, üçte bire üçte iki oranında bölüyorsa **küçük ruminanttır**.

```svg
baslik: Çentikten inen çizgi corpus'u nasıl böler?
aciklama: Karnivorda iki parça eşittir. Küçük ruminantta parçaların oranı üçte bir ile üçte ikidir. Şematik.
kod: |
  <svg viewBox="0 0 520 330">
    <defs><g id="a3c" stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round"><path d="M0 0" /></g></defs>
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M46 176 C44 150 40 140 22 136 L22 122 L66 116 L92 44 C98 34 116 36 118 46 L112 112 L196 108 C210 108 212 122 202 128 L150 134 C126 138 116 146 120 156 C122 166 134 172 146 176 Z" fill="var(--c1-soft)"/>
      <path d="M34 172 C16 178 16 228 34 236 L222 238 C212 220 212 188 222 170 Z" fill="var(--c3-soft)"/>
      <path d="M306 176 C304 150 300 140 282 136 L282 122 L326 116 L352 44 C358 34 376 36 378 46 L372 112 L484 108 C498 108 500 122 490 128 L450 134 C427 138 417 146 421 156 C423 166 435 172 447 176 Z" fill="var(--c1-soft)"/>
      <path d="M294 172 C276 178 276 228 294 236 L496 238 C486 220 486 188 496 170 Z" fill="var(--c3-soft)"/>
    </g>
    <g stroke="var(--c4)" stroke-width="3" fill="none"><path d="M120 150 V268" stroke-dasharray="7 5"/><path d="M421 150 V268" stroke-dasharray="7 5"/><path d="M22 258 H116 M124 258 H216 M282 258 H416 M424 258 H490"/></g>
    <circle cx="133" cy="154" r="0"/>
    <path d="M260 20 V310" stroke="var(--line)" stroke-width="2"/>
    <g font-size="17" fill="var(--ink)" text-anchor="middle" font-weight="600"><text x="122" y="26">Karnivor</text><text x="392" y="26">Küçük ruminant</text><text x="69" y="284">X</text><text x="170" y="284">X</text><text x="349" y="284">2X</text><text x="457" y="284">X</text></g>
    <g font-size="15" fill="var(--ink-2)" text-anchor="middle"><text x="122" y="310">iki eşit parça</text><text x="392" y="310">üçte iki, üçte bir</text><text x="180" y="158">incisura</text><text x="474" y="158">incisura</text></g>
  </svg>
```

```farklar
baslik: "Sırt omuru: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Corpus oranı
    metin: Çizgi, incisura vertebralis caudalis'in en derin noktasından iner.
    degerler: ["Corpus'u iki eşit parçaya böler", "Corpus'u 1/3 ve 2/3 oranında böler"]
    gorseller: [anatomi/thoracal-car-lateral.webp, anatomi/thoracal-krum-lateral.webp]
    cerceve: [[56.8, 76.7, 11.2, 15.1], [48.2, 61.3, 6.4, 26.1]]
```

## Bel omurları: eklem çıkıntısına bak

Bel omurlarında (**vertebrae lumbales**) processus transversus'lar yana doğru uzun birer kanat gibi uzanır. Öndeki eklem çıkıntısı ile processus mamillaris birleşip **processus mamilloarticularis**'i oluşturur, adı da buradan gelir. Türü en kolay bu çıkıntının biçiminden tanırsın.

| Tür | Bel omuru sayısı |
|---|---|
| At | **6** |
| Merkep ve Arap atı | **5** |
| Ruminant | **6** |
| Karnivor | **7** |

:::dikkat Küçük ruminantta 6 mı, 7 mi?
Bel omurları slaytında ruminantın tümü için 6 yazıyor. Omurganın genel sayı tablosunda ise küçük ruminant için **6-7** verilmiş. Hangisini kullanacağını hocana sor.
:::

Son bel omurunun kemeri ile sacrum'un kemeri arasında kalan açıklığa **spatium interarcuale lumbosacrale** denir.

```svg
baslik: Processus mamilloarticularis'in iki biçimi
aciklama: Bel omurunun önden şeması. Equidae ve karnivorda çıkıntılar düz ve sagittal, ruminantta koç boynuzu gibi kıvrıktır.
kod: |
  <svg viewBox="0 0 520 330">
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <g id="a3g"><path d="M130 40 C122 40 122 54 124 62 L122 134 H142 L140 62 C142 54 140 40 130 40 Z" fill="var(--surface-2)"/>
      <path d="M100 176 C70 168 40 168 10 176 L10 186 C40 184 70 188 100 194 Z M164 176 C194 168 224 168 252 176 L252 186 C224 184 194 188 164 194 Z" fill="var(--surface-2)"/>
      <path d="M94 210 C88 160 104 130 132 130 C160 130 176 160 170 210 Z" fill="var(--surface-2)"/><ellipse cx="132" cy="174" rx="22" ry="18" fill="var(--surface)"/>
      <circle cx="132" cy="226" r="38" fill="var(--surface-2)"/></g>
      <use href="#a3g" x="258"/>
      <path d="M98 160 L92 98 C92 90 104 90 105 98 L112 150 Z M166 160 L172 98 C172 90 160 90 159 98 L152 150 Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
      <path d="M352 162 C334 148 332 116 348 104 C362 94 378 104 372 116 C366 120 360 116 354 120 C348 130 356 146 368 150 Z M428 162 C446 148 448 116 432 104 C418 94 402 104 408 116 C414 120 420 116 426 120 C432 130 424 146 412 150 Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/>
    </g>
    <path d="M260 20 V310" stroke="var(--line)" stroke-width="2"/>
    <g font-size="17" fill="var(--ink)" text-anchor="middle"><text x="131" y="26" font-weight="600">Equidae ve karnivor</text><text x="390" y="26" font-weight="600">Ruminant</text>
      <text x="131" y="290">düz ve sagittal</text><text x="390" y="290">koç boynuzu biçimli</text></g>
    <g font-size="15" fill="var(--ink-2)" text-anchor="middle"><text x="131" y="312">dik duran iki çıkıntı</text><text x="390" y="312">uçları içe kıvrık</text></g>
  </svg>
```

### Bel omurunda tür farkları

```farklar
baslik: "Bel omuru: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Processus mamilloarticularis
    degerler: ["Düz ve sagittaldir", "Koç boynuzuna benzer"]
    gorseller: [anatomi/lumbal-eq-cranial.webp, anatomi/lumbal-brum-cranial.webp]
    cerceve: [[[35.6, 44.4, 9.6, 13.9], [47, 44.4, 9.7, 13.9]], [[32.1, 35.5, 11.5, 22.8], [54.6, 32.6, 11.5, 22.8]]]
  - ad: Processus spinosus
    metin: Yükseklik ile genişlik oranına bak.
    degerler: ["Yüksekliği genişliğinden fazladır (5/3)", "Yüksekliği genişliğine eşittir (1/1)"]
    gorseller: [anatomi/lumbal-eq-lateral.webp, anatomi/lumbal-brum-lateral.webp]
    cerceve: [[24.5, 8.1, 50, 36.7], [12.1, 12.2, 48.3, 31.6]]
```

```farklar
baslik: "Bel omuru: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Processus mamilloarticularis
    degerler: ["Düz ve sagittaldir", "Koç boynuzuna benzer"]
    gorseller: [anatomi/lumbal-car-cranial.webp, anatomi/lumbal-krum-cranial.webp]
    cerceve: [[[27.3, 25.3, 20.9, 23.6], [55.5, 25.3, 20.9, 23.6]], [[27.4, 36.9, 14.3, 18.5], [54.6, 36.9, 14.3, 18.5]]]
  - ad: Processus accessorius
    metin: Processus articularis caudalis'lerin altındaki ek çıkıntı.
    degerler: ["Bulunur", "Bulunmaz"]
    gorseller: [anatomi/lumbal-car-dorsal.webp, anatomi/lumbal-krum-dorsal.webp]
    cerceve: [[[23.1, 27, 17.5, 14.7], [59, 27, 17.5, 14.7]], null]
```

:::onemli Bel omurunda üç adımlı tanıma
Çıkıntı **koç boynuzu** gibiyse ruminanttır. Düz ve sagittalse Equidae ya da karnivordur. Arkadaki eklem çıkıntısının altında **processus accessorius** varsa karnivordur.
:::

## Os sacrum: kaynaşmış omurlar

Sağrı omurları (**vertebrae sacrales**) birbirine kaynaşır ve tek kemik olur: **os sacrum**. Kaç omurdan oluştuğu türe göre değişir.

| Tür | Os sacrum'u oluşturan omur |
|---|---|
| Equidae | **5** |
| Büyük ruminant (sığır) | **5** |
| Küçük ruminant | **4** |
| Karnivor | **3** |

:::dikkat Keçi 4 mü, 5 mi?
Os sacrum'un giriş slaytında "sığır-keçi 5, koyun 4" yazıyor. Genel sayı tablosunda ve tür farkları slaytında ise küçük ruminantın tümü için 4 verilmiş. Koyunda 4 olduğu kesin, keçi için hocana sor.
:::

Kemik üçgene benzer. Geniş olan ön tarafına **basis ossis sacri**, dar olan arka ucuna **apex ossis sacri** denir. Üst yüzü **facies dorsalis**, pelvis boşluğuna bakan alt yüzü **facies pelvina** adını alır. Yanlardaki bölüm **pars lateralis**'tir.

| Bölge | Yapılar |
|---|---|
| **Facies dorsalis** | Ortada **crista sacralis mediana**, yanında **crista sacralis intermedia**, en dışta **crista sacralis lateralis**; ayrıca **foramina sacralia dorsalia** (üst delikler) |
| **Facies pelvina** | **Foramina sacralia ventralia** (alt delikler) ve kaynaşma izleri olan **linea transversa**'lar |
| **Basis ossis sacri** | **Processus articularis cranialis** ve alt kenardaki çıkıntı olan **promontorium** |
| **Apex ossis sacri** | **Processus articularis caudalis** |
| **Pars lateralis** | Kanat biçimli **ala ossis sacri** ve onun üzerindeki eklem yüzü **facies auricularis** |
| **İçinde** | Omurga kanalının devamı olan **canalis sacralis** |

```svg
baslik: Os sacrum, facies dorsalis
aciklama: Üç kabartı ortadan dışa doğru mediana, intermedia ve lateralis sırasıyla uzanır. Yanlardaki ala üzerinde facies auricularis bulunur. Şematik.
kod: |
  <svg viewBox="0 0 520 470">
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M200 106 L104 92 C78 92 68 112 78 130 L152 168 C178 180 192 198 198 222 L214 382 C218 400 236 406 260 406 C284 406 302 400 306 382 L322 222 C328 198 342 180 368 168 L442 130 C452 112 442 92 416 92 L320 106 C300 94 284 90 260 90 C236 90 220 94 200 106 Z" fill="var(--c3-soft)"/>
      <path d="M212 104 C206 90 212 76 224 76 C236 78 238 92 234 104 Z M308 104 C314 90 308 76 296 76 C284 78 282 92 286 104 Z" fill="var(--c2-soft)"/>
      <path d="M108 98 C88 98 80 112 88 126 L146 156 C162 160 172 150 164 138 L148 112 Z M412 98 C432 98 440 112 432 126 L374 156 C358 160 348 150 356 138 L372 112 Z" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <g fill="var(--surface)"><ellipse cx="226" cy="190" rx="8" ry="10"/><ellipse cx="294" cy="190" rx="8" ry="10"/><ellipse cx="229" cy="242" rx="7" ry="9"/><ellipse cx="291" cy="242" rx="7" ry="9"/><ellipse cx="232" cy="294" rx="6.5" ry="8"/><ellipse cx="288" cy="294" rx="6.5" ry="8"/><ellipse cx="235" cy="344" rx="6" ry="8"/><ellipse cx="285" cy="344" rx="6" ry="8"/></g>
    </g>
    <g fill="none" stroke-linecap="round"><path d="M260 112 V392" stroke="var(--c1)" stroke-width="8"/><path d="M243 124 L248 386 M277 124 L272 386" stroke="var(--c5)" stroke-width="4" stroke-dasharray="9 7"/><path d="M206 212 L221 388 M314 212 L299 388" stroke="var(--c6)" stroke-width="4"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M100 60 L118 90 M96 206 L122 132 M128 280 L208 264 M128 356 L226 298 M390 56 L304 82 M384 214 L264 232 M384 288 L280 300"/></g>
    <g font-size="17" fill="var(--ink)" font-weight="600">
      <text x="4" y="54">Ala ossis sacri</text><text x="4" y="222">Facies</text><text x="4" y="242">auricularis</text><text x="4" y="284">Crista sacralis</text><text x="4" y="304">lateralis</text><text x="4" y="354">Foramina</text><text x="4" y="374">sacralia</text><text x="4" y="394">dorsalia</text>
      <text x="394" y="40">Processus</text><text x="394" y="60">articularis</text><text x="394" y="80">cranialis</text>
      <text x="388" y="212">Crista sacralis</text><text x="388" y="232">mediana</text><text x="388" y="286">Crista sacralis</text><text x="388" y="306">intermedia</text>
      <text x="260" y="50" text-anchor="middle">Basis ossis sacri</text><text x="260" y="432" text-anchor="middle">Apex ossis sacri</text>
    </g>
    <g font-size="15" fill="var(--ink-2)" text-anchor="middle"><text x="260" y="30">öne bakar</text><text x="260" y="452">arkaya bakar</text></g>
  </svg>
```

```etiketli
baslik: Büyük ruminant os sacrum'u, facies dorsalis
gorsel: anatomi/sacrum-brum-dorsal.webp
noktalar:
  - { x: 49, y: 34, ad: Crista sacralis mediana, not: "Birleşmiş processus spinosus'lar" }
  - { x: 59.8, y: 43.5, ad: Crista sacralis intermedia }
  - { x: 67.6, y: 54, ad: Crista sacralis lateralis }
```

```etiketli
baslik: Büyük ruminant os sacrum'u, önden
gorsel: anatomi/sacrum-brum-cranial.webp
noktalar:
  - { x: 51, y: 72, ad: Promontorium, not: "Basis'in alt kenarındaki çıkıntı" }
  - { x: 50, y: 47, ad: Canalis sacralis }
  - { x: 35.8, y: 34, ad: Processus articularis cranialis, not: "Koç boynuzu biçimli" }
  - { x: 64, y: 35.5, ad: Processus articularis cranialis, not: "Koç boynuzu biçimli" }
  - { x: 14, y: 60, ad: Ala ossis sacri }
  - { x: 87, y: 60, ad: Ala ossis sacri }
```

```etiketli
baslik: At os sacrum'u, facies dorsalis
gorsel: anatomi/sacrum-eq-dorsal.webp
noktalar:
  - { x: 57.7, y: 51.5, ad: Foramina sacralia dorsalia }
  - { x: 26.5, y: 72, ad: Facies auricularis, not: "Equidae'de dorsale bakar" }
  - { x: 75, y: 70.5, ad: Facies auricularis, not: "Equidae'de dorsale bakar" }
  - { x: 43.5, y: 75.5, ad: Processus articularis cranialis }
  - { x: 58, y: 75.5, ad: Processus articularis cranialis }
```

```etiketli
baslik: At os sacrum'u, facies pelvina
gorsel: anatomi/sacrum-eq-ventral.webp
noktalar:
  - { x: 50, y: 36.5, ad: Linea transversa, not: "İki omurun kaynaşma yeri" }
  - { x: 61, y: 52.5, ad: Foramina sacralia ventralia }
  - { x: 23.5, y: 76, ad: Ala ossis sacri }
  - { x: 76, y: 76, ad: Ala ossis sacri }
```

### Os sacrum'da tür farkları

```farklar
baslik: "Os sacrum: Equidae ile büyük ruminant"
turler: [Equidae, Büyük ruminant]
farklar:
  - ad: Ön eklem yüzleri
    degerler: ["Düz ve sagittaldir", "Koç boynuzuna benzer"]
    gorseller: [anatomi/sacrum-eq-cranial.webp, anatomi/sacrum-brum-cranial.webp]
    cerceve: [[[35.8, 47.8, 12.3, 18.3], [50.8, 47.8, 12.3, 18.3]], [[28.4, 21.8, 12.1, 17.1], [58.4, 24, 12.1, 17.1]]]
  - ad: "Processus spinosus'lar"
    degerler: ["Uçları serbesttir, birleşmez", "Birleşip crista sacralis mediana'yı oluşturur"]
    gorseller: [anatomi/sacrum-eq-lateral.webp, anatomi/sacrum-brum-lateral.webp]
    cerceve: [[38, 6, 55, 42], [34, 10, 53, 31]]
  - ad: Crista sacralis intermedia
    degerler: ["Bulunmaz", "Crista sacralis mediana'ya ek olarak bulunur"]
    gorseller: [anatomi/sacrum-eq-dorsal.webp, anatomi/sacrum-brum-dorsal.webp]
  - ad: Facies pelvina
    degerler: ["Yatay düzleme paraleldir", "Yatay düzleme göre dışbükeydir, yani düz değil kavislidir"]
    gorseller: [anatomi/sacrum-eq-lateral.webp, anatomi/sacrum-brum-lateral.webp]
    cerceve: [[42, 60, 50, 16], [36, 45, 62, 18]]
  - ad: Son bel omuruyla eklem yüzü
    metin: Ala ossis sacri'nin ön kenarındaki ek eklem yüzü.
    degerler: ["Bulunur", "Bulunmaz"]
    gorseller: [anatomi/sacrum-eq-cranial.webp, anatomi/sacrum-brum-cranial.webp]
    cerceve: [[[10.8, 65.2, 33.3, 22], [60, 67, 33.3, 22]], null]
  - ad: Ala ossis sacri
    degerler: ["Yere paraleldir, facies auricularis dorsale bakar", "Yere eğiktir, facies auricularis caudodorsale bakar"]
    gorseller: [anatomi/sacrum-eq-cranial.webp, anatomi/sacrum-brum-cranial.webp]
    cerceve: [[0.5, 63.5, 40, 30], [0.7, 26.3, 32.8, 68.5]]
```

:::dikkat Facies pelvina dışbükey mi?
Slaytta ruminantın facies pelvina'sı "yatay düzleme göre dışbükey" diye tanımlanmış. Kemik yukarı doğru kavislendiği için bu yüzün alttan, pelvis boşluğundan bakınca **içbükey** görünmesi beklenir. İfadeyi hocana sor.
:::

```farklar
baslik: "Os sacrum: karnivor ile küçük ruminant"
turler: [Karnivor, Küçük ruminant]
farklar:
  - ad: Ala ve facies auricularis
    degerler: ["Ala yere diktir, facies auricularis laterale bakar", "Ala yere eğiktir, facies auricularis caudodorsale bakar"]
    gorseller: [anatomi/sacrum-car.webp, anatomi/sacrum-krum.webp]
    cerceve: [[46, 9, 24, 41], [44.6, 8.8, 20.6, 38]]
  - ad: Ön eklem yüzleri
    degerler: ["Düz ve sagittaldir", "Koç boynuzuna benzer"]
    gorseller: [anatomi/sacrum-car.webp, anatomi/sacrum-krum.webp]
    cerceve: [[4.5, 71.1, 11.4, 19.8], [53.2, 54.5, 10.3, 17]]
  - ad: Omur sayısı
    degerler: ["3 omurdan oluşur", "4 omurdan oluşur"]
    gorseller: [anatomi/sacrum-car-lateral.webp, anatomi/sacrum-krum-lateral.webp]
```

Kanadın eğimi üç grubu birbirinden ayırır. Yere paralelse Equidae, eğikse ruminant, dikse karnivordur.

```svg
baslik: Ala ossis sacri'nin üç duruşu
aciklama: Os sacrum'un önden şeması. Oklar facies auricularis'in baktığı yönü gösterir. Ruminantta bu yüz yukarıyla birlikte arkaya da bakar.
kod: |
  <svg viewBox="0 0 520 300">
    <defs><marker id="a3a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker></defs>
    <g stroke="var(--ink-2)" stroke-width="2.4" stroke-linejoin="round">
      <path d="M70 150 L10 142 C4 142 4 154 10 156 L70 172 Z M104 150 L164 142 C170 142 170 154 164 156 L104 172 Z" fill="var(--c5-soft)"/>
      <path d="M244 150 L190 172 C184 176 188 188 196 188 L246 176 Z M276 150 L330 172 C336 176 332 188 324 188 L274 176 Z" fill="var(--c5-soft)"/>
      <path d="M414 142 C398 146 392 160 392 184 C392 208 404 214 410 200 L418 172 Z M452 142 C468 146 474 160 474 184 C474 208 462 214 456 200 L448 172 Z" fill="var(--c5-soft)"/>
      <g fill="var(--c3-soft)"><path id="a3s" d="M66 144 C66 132 76 128 82 124 L83 92 H91 L92 124 C98 128 108 132 108 144 C112 168 104 186 87 186 C70 186 62 168 66 144 Z"/><use href="#a3s" x="173"/><use href="#a3s" x="346"/></g>
      <g fill="var(--surface)"><path id="a3k" d="M76 144 L87 132 L98 144 Z"/><use href="#a3k" x="173"/><use href="#a3k" x="346"/></g>
    </g>
    <g stroke="var(--c4)" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M36 138 V102" marker-end="url(#a3a)"/><path d="M138 138 V102" marker-end="url(#a3a)"/><path d="M212 158 L194 124" marker-end="url(#a3a)"/><path d="M308 158 L326 124" marker-end="url(#a3a)"/><path d="M390 178 H362" marker-end="url(#a3a)"/><path d="M476 178 H504" marker-end="url(#a3a)"/></g>
    <path d="M174 30 V280 M347 30 V280" stroke="var(--line)" stroke-width="2"/>
    <g font-size="17" fill="var(--ink)" text-anchor="middle" font-weight="600"><text x="87" y="46">Equidae</text><text x="260" y="46">Ruminant</text><text x="433" y="46">Karnivor</text></g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle"><text x="87" y="234">ala yere paralel</text><text x="260" y="234">ala yere eğik</text><text x="433" y="234">ala yere dik</text></g>
    <g font-size="15" fill="var(--ink-2)" text-anchor="middle"><text x="87" y="258">eklem yüzü</text><text x="87" y="276">dorsale</text><text x="260" y="258">eklem yüzü</text><text x="260" y="276">caudodorsale</text><text x="433" y="258">eklem yüzü</text><text x="433" y="276">laterale</text></g>
  </svg>
```

```gruplandir
baslik: Hangi türün os sacrum'u?
gruplar:
  Equidae: [Processus spinosus'ların ucu serbest, Ala yere paralel, Facies auricularis dorsale bakar]
  Ruminant: [Crista sacralis intermedia var, Ala yere eğik, Ön eklem yüzleri koç boynuzu gibi]
  Karnivor: [Üç omurdan oluşur, Ala yere dik, Facies auricularis laterale bakar]
```

## Kuyruk omurları

Kuyruk omurları (**vertebrae caudales**) omurganın en değişken bölümüdür. Slaytta 16-22 kuyruk omuru bulunduğu yazar, genel tabloda domuz için üst sınır 23'tür. Sığır ve köpekte bu omurlarda **processus hemalis** görülür. Bölgenin öteki terimi **arcus hemalis**'tir.

```karsilastir
baslik: Omurganın arka yarısı, üç grupta
sutunlar: [Equidae, Ruminant, Karnivor]
satirlar:
  - { ozellik: Sırt omuru, degerler: ["18", "13", "13"] }
  - { ozellik: Bel omurunda eklem çıkıntısı, degerler: ["Düz, sagittal", "Koç boynuzu", "Düz, sagittal"] }
  - { ozellik: Processus accessorius, degerler: ["Yok", "Yok", "Var"] }
  - { ozellik: Os sacrum'un kanadı, degerler: ["Yere paralel", "Yere eğik", "Yere dik"] }
  - { ozellik: Facies auricularis, degerler: ["Dorsale bakar", "Caudodorsale bakar", "Laterale bakar"] }
```

:::ozet Bölümün özü
Sırt omurunu kaburga çukurları, bel omurunu processus mamilloarticularis tanıtır. Koç boynuzu biçimi ruminantındır. Os sacrum kaynaşmış omurlardır: Equidae'de processus spinosus'ların ucu serbest ve ala yere paralel, ruminantta crista sacralis mediana birleşik ve ala eğik, karnivorda ala diktir.
:::
