---
baslik: Pankreas hormonları
ozet: Langerhans adacıkları, insülin ve glukagonun karşıt etkileri, glikoz taşıyıcıları, somatostatin ve diyabet.
grup: Endokrin sistem
sure: 28
slaytlar: "358-379"
hedefler:
  - Langerhans adacığındaki hücreleri hormonlarıyla eşleştirebilmek
  - Glikoz taşıyıcılarını doku ve özellikleriyle ayırt edebilmek
  - İnsülinin GLUT4'ü zara taşıyan sinyal yolunu basamaklandırabilmek
  - İnsülin ve glukagonun metabolik etkilerini karşılaştırabilmek
  - İnsülin, glukagon ve somatostatin salgısını düzenleyen etkenleri sayabilmek
  - Tip I ve tip II diyabeti birbirinden ayırabilmek
---

## Langerhans adacıkları

Pankreasın sindirim enzimi üreten asinusları arasına dağılmış küçük hücre kümelerine **Langerhans adacıkları** denir. Bunlar bezin endokrin bölümüdür, ürünlerini kanala değil **kana** verirler. Üç hücre tipi öne çıkar:

- **Alfa (α) hücresi:** glukagon
- **Beta (β) hücresi:** insülin
- **Delta (D) hücresi:** somatostatin

![Mikroskopta Langerhans adacığı (kesikli çizginin içi) ve çevresindeki asinuslar](fizyoloji/langerhans-adacigi.webp)
![Adacık ve asinusların çizimi](ikon/langerhans-cizim.svg)

Üç hormon aynı küçük kümede üretildiği için birbirini yerinde etkileyebilir. Somatostatinin insülin ve glukagonu **lokal etkiyle** baskılaması buna örnektir.

```esles
baslik: Hücreyi hormonuyla eşleştir
ciftler:
  - [Alfa hücresi, Glukagon]
  - [Beta hücresi, İnsülin]
  - [Delta hücresi, Somatostatin]
  - [Asinus hücresi, Sindirim enzimleri]
```

## İnsülin: yapımı ve yıkımı

İnsülin 5808 molekül ağırlığında bir hormondur. Beta hücresinde yapımı endoplazmik retikulumda **preproinsülin** ile başlar. Öncül molekül parçalanarak kısalır, **Golgi aygıtında** parçalanma sürer ve hormon paketlenir. Salınım için uyarı **kan glikozunun artmasıdır**.

İnsülini **insülinaz** yıkar. Yıkımın çoğu **karaciğerde**, daha azı böbrek, kas ve diğer dokularda olur.

## Glikoz hücreye nasıl girer?

Glikoz hücre zarını taşıyıcı proteinlerle geçer. Bunların ortak adı **GLUT**'tur. Beş tipinin dağılımı, dokunun glikoza bakışını özetler.

| Taşıyıcı | Bulunduğu doku | Özelliği |
|---|---|---|
| **GLUT1** | Yaygın; beyin, eritrosit ve endotelde bol | Yapısal glikoz taşıyıcısı |
| **GLUT2** | Pankreas β hücresi, karaciğer, böbrek, ince bağırsak | **Düşük affiniteli**, β hücresinin glikozu algılamasında rol alır |
| **GLUT3** | Nöronlar, plasenta (bir listede böbrek de sayılır) | **Yüksek affiniteli** |
| **GLUT4** | İskelet kası, kalp kası, yağ hücresi | **İnsüline duyarlı** |
| **GLUT5** | İnce bağırsak; ayrıca sperm, böbrek, beyin, yağ, kas | **Fruktoz** taşıyıcısı, glikoza affinitesi düşük |

Listeye mantıkla bakınca şunu görürsün: nöron, düşük glikozda bile yakıt alabilsin diye **yüksek affiniteli** taşıyıcı kullanır. β hücresi ise düşük affiniteli taşıyıcısıyla kandaki glikoz düzeyini **algılar**. İnsüline bağlı olan tek taşıyıcı **GLUT4**'tür, yani insülinsizlikte en çok kas ve yağ dokusu glikozsuz kalır.

### Bağırsakta durum farklıdır

Bağırsak hücresinin lümen yüzünde glikoz, Na⁺ ile **birlikte** içeri alınır. Na⁺ derişimi lümende yüksek, hücrede düşük olduğu için Na⁺ kolay girer ve glikozu da sürükler. Ama glikoz kendi derişimine karşı taşındığı için sonuçta **enerji harcanır**. Bu enerjiyi Na⁺-K⁺ pompası sağlar. Bazolateral yüzde ise glikoz **GLUT2** ile, kolaylaştırılmış difüzyonla kana geçer.

## İnsülin GLUT4'ü nasıl zara taşır?

Kas ve yağ hücresinde GLUT4, dinlenirken hücre içindeki **veziküllerde** bekler. İnsülin gelince veziküller zara kayar ve glikoz içeri girer.

```svg
baslik: İnsülin ve egzersizin GLUT4'e iki ayrı yolu
aciklama: İnsülin reseptöründen başlayan zincir protein kinaz B ve atipik protein kinaz C ile vezikülü zara taşır. Egzersiz ise AMPK üzerinden ayrı bir vezikülü harekete geçirir.
kod: |
  <svg viewBox="0 0 520 540">
    <defs><marker id="p13a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
    <rect x="0" y="66" width="520" height="22" fill="var(--c3-soft)" stroke="var(--c3)"/>
    <rect x="50" y="54" width="28" height="46" rx="8" fill="var(--c2)"/><rect x="196" y="54" width="28" height="46" rx="8" fill="var(--c2)"/>
    <rect x="352" y="50" width="70" height="52" rx="10" fill="var(--c1)"/>
    <g stroke-width="2">
      <rect x="290" y="130" width="200" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="290" y="200" width="200" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="290" y="270" width="200" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="290" y="340" width="200" height="58" rx="10" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="290" y="432" width="200" height="58" rx="10" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <rect x="4" y="180" width="130" height="58" rx="10" fill="var(--c4-soft)" stroke="var(--c4)"/>
    </g>
    <circle cx="210" cy="440" r="34" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/><circle cx="64" cy="350" r="34" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="2.5">
      <path d="M387 26 V44" marker-end="url(#p13a)"/><path d="M387 102 V124" marker-end="url(#p13a)"/><path d="M387 170 V194" marker-end="url(#p13a)"/><path d="M387 240 V264" marker-end="url(#p13a)"/><path d="M387 310 V334" marker-end="url(#p13a)"/><path d="M387 398 V426" marker-end="url(#p13a)"/>
      <path d="M290 460 L252 450" marker-end="url(#p13a)"/><path d="M64 238 V308" marker-end="url(#p13a)"/>
      <path d="M100 50 C118 110 100 140 82 172" marker-end="url(#p13a)" stroke="none"/>
    </g>
    <g fill="none" stroke="var(--c2)" stroke-width="3" stroke-dasharray="9 7" class="anim-akis">
      <path d="M210 402 V108" marker-end="url(#p13a)"/><path d="M34 334 C-6 260 -2 150 50 106" marker-end="url(#p13a)"/>
    </g>
    <g font-size="15" fill="var(--ink)" text-anchor="middle">
      <text x="387" y="20" font-weight="700" font-size="16">İnsülin</text><text x="64" y="20" font-weight="700" font-size="16">Egzersiz</text>
      <text x="387" y="82" fill="var(--surface)" font-weight="700">reseptör</text>
      <text x="136" y="44">GLUT4 zarda</text>
      <text x="390" y="155">Tirozin fosforilasyonu</text><text x="390" y="225">İRS</text><text x="390" y="295">Fosfoinozitit 3-kinaz</text>
      <text x="390" y="364">Fosfoinozitite</text><text x="390" y="385">bağımlı kinazlar</text>
      <text x="390" y="456">Protein kinaz B ve</text><text x="390" y="477">atipik protein kinaz C</text>
      <text x="69" y="204" font-weight="700">AMPK</text><text x="69" y="226">5-AMP kinazı</text>
      <text x="210" y="445" font-weight="700">GLUT4</text><text x="64" y="355" font-weight="700">GLUT4</text>
      <text x="210" y="498">insüline duyarlı</text><text x="210" y="518">vezikül</text>
      <text x="70" y="408">egzersize duyarlı</text><text x="70" y="428">vezikül</text>
    </g>
  </svg>
```

Dikkat edilecek nokta, iki ayrı vezikül havuzu olmasıdır. **Egzersiz**, insülin zincirine uğramadan AMPK üzerinden kendi veziküllerini zara taşır. Bu yüzden orta ve ağır egzersizde kas, **insülin gerekmeden** glikoz alabilir.

```sirala
baslik: İnsülin sinyalini sırala
ogeler: [İnsülin reseptöre bağlanır, Tirozin fosforilasyonu olur, İRS etkinleşir, Fosfoinozitit 3-kinaz çalışır, Protein kinaz B ve atipik PKC etkinleşir, GLUT4 vezikülü zara kayar]
```

## İnsülin dokularda ne yapar?

İnsülin bir **depolama hormonudur**. Yemekten sonra kanda dolaşan yakıtı hücrelere sokar ve saklatır.

**İskelet kası.** Yemekten sonraki birkaç saatte GLUT4 yapımını uyarır, kasa glikoz girişini ve **glikojen depolanmasını** artırır.

**Yağ dokusu.** Yağ asidi sentezini uyarır. **Lipoprotein lipazı** etkinleştirir. α-gliserol fosfat yapılabilmesi için GLUT4 sentezini artırır. Yağı yıkan **hormona duyarlı lipazı** baskılar, yani lipolizi durdurur. **Leptin** yapımını uyarır.

**Protein.** Amino asitlerin hücreye girişini kolaylaştırır, mRNA translasyonunu ve seçilmiş genlerin transkripsiyonunu hızlandırır. Protein yıkımını ve karaciğerde glikoneogenezi baskılar. Büyüme hormonuyla **sinerjik** çalışır.

**Diğer.** Glikozla birlikte K⁺, Na⁺, Cl⁻, fosfat ve Mg²⁺'nin hücreye girişini artırır. K⁺ ve fosfatın idrarla kaybını azaltır, Na⁺-K⁺ ATPazı uyarır. Hipotalamusta **nöropeptit Y** sentezini azaltarak **besin alımını düşürür**.

:::dikkat İki lipazı karıştırma
**Lipoprotein lipaz** insülinle **artar**, **hormona duyarlı lipaz** ise insülinle **baskılanır**. İkincisi yağ hücresindeki lipolizi yürütür.
:::

## İnsülin salgısının denetimi

Glikoz yükselince insülin iki dalgada salınır:

1. **İlk aşama (ilk 15 dakika):** Hücrede hazır bekleyen insülin hızla salınır. Birkaç dakikada tepe yapar ve düşer.
2. **İkinci aşama (15 dakikadan sonra):** Yeni insülin sentezlenir ve salınır. Düzey yavaş yavaş yükselir ve yüksek kalır.

```grafik
tur: cizgi
baslik: Glikoz verilince plazma insülini
x: ["0", "5", "10", "15", "20", "30", "40", "50", "60"]
seriler:
  - { ad: Plazma insülini, veri: [3, 86, 58, 48, 52, 74, 90, 96, 98] }
not: "Yatay eksen dakika. Eğilim slayttaki eğriden alınmıştır."
sematik: true
```

| Artıranlar | Azaltanlar |
|---|---|
| Kan glikozunun artması | Kan glikozunun azalması |
| Kan serbest yağ asidi ve amino asitlerinin artması | Açlık |
| Sindirim kanalı hormonları (gastrin, CCK, sekretin, GIP) | Somatostatin |
| Glukagon, GH, kortizol | Katekolaminler |
| Parasempatik uyarı (asetilkolin) | α agonistler |
| İnsülin direnci, obezite | |
| Sülfonilüre bileşikleri (gliburid, tolbutamid) | |

Tablodaki mantığı bul: yemek yendiğini haber veren her şey (glikoz, amino asit, sindirim hormonları, parasempatik uyarı) insülini artırır. Açlık ve sempatik sistemin habercisi olan katekolaminler ise azaltır.

## Glukagon: açlığın hormonu

Glukagon **alfa hücrelerinde** yapılır, molekül ağırlığı 3485'tir. Güçlü bir **hiperglisemik** etkendir, yani kan glikozunu yükseltir. Ana hedefi **karaciğerdir**:

- **Glikojenolizi uyarır.** Glikojenin glikoz-1-fosfata dönüşümünü artırır.
- **Glikoneogenezi uyarır.** Karaciğerin amino asit alımını ve pirüvatın fosfoenolpirüvata dönüşümünü hızlandırır.
- Karaciğerden kana **glikoz geçişini** artırır.

Yağ dokusunda **lipaz etkinliğini** artırır, karaciğerde trigliserit depolanmasını baskılar. Anormal yüksek düzeylerde kalbin gücünü artırır, safra salgısını şiddetlendirir ve mide asidini baskılar.

| Glukagonu artıran | Glukagonu azaltan |
|---|---|
| Kan glikozunun **90 mg/dL altına** inmesi (glukagon birkaç kat artar) | İnsülin |
| Kan amino asitlerinin artması | Somatostatin |
| Egzersiz | Yağ asidi ve ketoasitlerin artması |
| Kolesistokinin, asetilkolin, kortizol, beta adrenerjik agonistler | |

**Amino asitler hem insülini hem glukagonu** artırır. Glikoz ise ikisini zıt yönde etkiler.

## Terazinin iki kefesi

```karsilastir
baslik: Tokluk ve açlık
sutunlar: [Tokluk (insülin baskın), Açlık (glukagon baskın)]
satirlar:
  - { ozellik: Karbonhidrat, degerler: [Glikoz oksidasyonu ve glikojen sentezi artar, Glikojenoliz ve glikoneogenez artar] }
  - { ozellik: Yağ, degerler: [Yağ sentezi artar, Ketojenez artar] }
  - { ozellik: Protein, degerler: [Protein sentezi artar, "Amino asit glikoneogeneze gider"] }
  - { ozellik: Kan glikozuna etkisi, degerler: [Düşürür, Yükseltir] }
```

```gruplandir
baslik: Hangi hormon baskın?
gruplar:
  İnsülin: [Glikojen sentezi, Yağ sentezi, Protein sentezi, Glikoz oksidasyonu]
  Glukagon: [Glikojenoliz, Glikoneogenez, Ketojenez]
```

## Somatostatin: genel fren

Adacıkların **delta hücrelerinden** salgılanır, kandaki yarı ömrü yalnızca **3 dakikadır**. Besin alımıyla ilgili hemen her şey onu uyarır: kan glikozunun, amino asitlerin ve yağ asitlerinin artması, yemekten sonra salınan hormonlar.

Etkisi hep baskılayıcıdır:

- Adacıkta **insülin ve glukagonu** lokal olarak baskılar.
- Mide, duodenum ve safra kesesinin **motilitesini** azaltır.
- Sindirim kanalında **salgı ve emilimi** azaltır.

Üç etki aynı sonuca götürür: besin daha yavaş işlenir ve kana daha yavaş geçer.

## Diyabetes mellitus

Diyabette kan glikozu yüksektir, ama iki tip birbirinden kökten farklıdır. **Tip I'de insülin yoktur, tip II'de insülin vardır ama hücre dinlemez.**

| Özellik | Tip I | Tip II |
|---|---|---|
| Başlama yaşı | Juvenil, 20 yaşın altı | Erişkin, 40 yaşın üstü |
| Temel sorun | **Beta hücre hasarı** | **İnsüline duyarlılığın azalması** |
| Vücut kitlesi | Düşük | Obez |
| Plazma insülini | Çok az ya da yok | **Yüksek** |
| Plazma glukagonu | Yüksek, **baskılanabilir** | Yüksek, baskılanmaya **dirençli** |
| Plazma glikozu | Yüksek | Yüksek |
| İnsüline duyarlılık | Var | Azalmış |
| Tedavi | İnsülin | Kilo kaybı, tiyazolidinler, metformin, sülfonilüreler, insülin |

Tedaviler de bu farkı izler. Tip I'de eksik olan yerine konur. Tip II'de önce duyarlılığı artırmak hedeflenir, **kilo kaybı** bu yüzden listenin başındadır. Sülfonilüreler beta hücresinden insülin salgısını artırır, bunun için çalışan beta hücresi gerekir.

:::klinik Kan ve idrarda glikoz
Kan glikozu yükselince böbreğin renal eşiği aşılabilir ve glikoz idrara geçer. Bu eşik insanda 180 mg/dL'dir (Boşaltım sistemi bölümü).
:::

```kartlar
baslik: Hızlı tekrar
kartlar:
  - { on: GLUT4, arka: "Kas ve yağda, insüline duyarlı taşıyıcı" }
  - { on: İnsülinaz, arka: "İnsülini başlıca karaciğerde yıkan enzim" }
  - { on: "Glukagonu birkaç kat artıran glikoz düzeyi", arka: "90 mg/dL'nin altı" }
  - { on: "Somatostatinin yarı ömrü", arka: 3 dakika }
  - { on: AMPK, arka: "Egzersizde GLUT4'ü insülinsiz zara taşıtan kinaz" }
  - { on: "Nöropeptit Y", arka: "İnsülin azaltır, besin alımı düşer" }
```

:::ozet Bölümün özü
Beta hücresi insülin, alfa hücresi glukagon, delta hücresi somatostatin yapar. İnsülin GLUT4'ü zara taşır, glikozu, yağı ve proteini depolatır. Glukagon karaciğerden glikoz çıkarttırır. Somatostatin ikisini de frenler. Tip I diyabette insülin yoktur, tip II'de insüline yanıt azalmıştır.
:::
