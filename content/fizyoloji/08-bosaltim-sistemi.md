---
baslik: Boşaltım sistemi
ozet: Nefronun yapısı, süzülme ve otoregülasyon, tubullerde geri emilim, idrarın yoğunlaşması, asit-baz dengesi ve işeme.
grup: Boşaltım sistemi
sure: 38
slaytlar: "202-245"
hedefler:
  - Filtrasyon, reabsorpsiyon ve sekresyonu tanımlayıp nefronda yerini gösterebilmek
  - Net filtrasyon basıncını oluşturan güçleri ve otoregülasyonu açıklayabilmek
  - Proksimal tubulde Na⁺, su, Cl⁻, glikoz ve amino asidin geri emilimini anlatabilmek
  - Henle kulpunun iki kolunu geçirgenlikleriyle karşılaştırabilmek
  - ADH'nin idrar miktarına etkisini yorumlayabilmek
  - İdrarın asitleştirilmesini ve tampon sistemlerini açıklayabilmek
  - İdrar kesesi ve sfinkterlerin sinirsel denetimini anlatabilmek
---

## Sistemin parçaları ve böbreğin üç işi

Boşaltım sistemi **böbrekler, üreterler, idrar kesesi ve üretradan** oluşur. Böbrek kesitinde dışta **korteks**, içte piramitler hâlinde **medulla** görülür. Piramitlerin arasına giren korteks uzantılarına **renal kolon** denir. İdrar **pelvis renaliste** toplanır, üreterle idrar kesesine gider.

Böbrekler, akciğerlerle birlikte iç dengeyi (**homeostaz**) korur. Görev yapan en küçük birimi **nefrondur**. Her nefronda üç olay yaşanır:

```karsilastir
baslik: Böbreğin üç temel işi
sutunlar: [Filtrasyon, Reabsorpsiyon, Sekresyon]
satirlar:
  - { ozellik: Ne olur?, degerler: [Kan süzülür, Gerekli maddeler geri emilir, Gereksiz maddeler filtrata verilir] }
  - { ozellik: Nerede?, degerler: [Glomerulus, Nefronun kanal sistemi, Nefronun kanal sistemi] }
  - { ozellik: Yönü, degerler: [Kandan filtrata, Filtrattan kana, Yeniden filtrata] }
```

Glomerulusta oluşan filtratın içeriği, **proteinler dışında** plazmayla aynıdır. Demek ki böbrek önce neredeyse her şeyi süzer, sonra işine yarayanı geri alır.

![Böbreğin dış görünümü](ikon/bobrek.svg)

## Nefronun yapısı

Nefron, **glomerulus kılcalları** ile **kanal sisteminden** oluşur. Kanal sistemi, glomerulusun içine oturduğu **Bowman kapsülüyle** başlar. Ardından şu bölümler gelir: **proksimal tubul, Henle kulpunun inen kolu, çıkan kolu, distal tubul ve toplama kanalı**. Glomerulus ve kıvrımlı tubuller kortekste, Henle kulpu medullaya doğru uzanır.

Kan glomerulusa **afferent arteriolle** girer, **efferent arteriolle** çıkar. Efferent arteriol sonra tubulleri saran **peritübüler kılcallara** ayrılır. Tubulden geri emilen maddeler bu kılcallara geçer. Kapsülün iç yaprağını **podositler** oluşturur.

Her bölümün duvarı yaptığı işe uygundur:

| Bölüm | Hücrenin görünümü | İpucu |
|---|---|---|
| **Proksimal tubul** | Çok sayıda uzun mikrovillus, bol mitokondri | Geniş yüzey ve enerji: yoğun geri emilim |
| **Henle, ince inen kol** | Yassı hücre, az mitokondri | Aktif taşıma değil, su geçişi |
| **Henle, kalın çıkan kol** | Bol mitokondri, az mikrovillus, lümen yüzünde glikoprotein tabakası | Aktif tuz taşınması, suya kapalı yüzey |
| **Kortikal toplama kanalı** | Principal ve **interkale** hücreler | Su ayarı ve asit-baz işi |
| **Medullar toplama kanalı** | Principal hücreler | Su ayarı |

```sirala
baslik: Filtratın yolunu sırala
ogeler: [Bowman kapsülü, Proksimal tubul, Henle kulpunun inen kolu, Henle kulpunun çıkan kolu, Distal tubul, Toplama kanalı]
```

Aşağıdaki araçla filtratı bölüm bölüm izle. Her durakta çevre yoğunluğuna, kalan miktara ve geri emilenlere bak.

```widget
ad: fizyoloji/Nefron
```

## Glomerulus neden özeldir?

Glomerulus kılcalları vücudun öteki kılcallarına benzemez. Dört fark bütün işleyişi açıklar:

1. **İki arteriol arasındadır.** Bir ucunda afferent, öbür ucunda efferent arteriol vardır. Bu yüzden kılcalın her yerinde basınç aynıdır.
2. **Basıncı yüksektir.** Sistemik kılcallardaki basıncın **2 katıdır**.
3. **İki tabakalıdır.** Büyük moleküllerin geçişi engellenir, protein kanda kalır.
4. **Yalnızca süzer.** Burada geri emilim yoktur.

### Süzmeyi sağlayan güç

Süzülmeyi başlatan güç, glomerulus kılcallarının **hidrostatik basıncıdır**. Buna iki kuvvet karşı koyar: kandaki proteinlerin suyu tutan **ozmotik basıncı** ve Bowman kapsülünün içindeki **doku basıncı**. İkisini çıkarınca **net filtrasyon basıncı** bulunur:

> Net filtrasyon basıncı = hidrostatik basınç − (protein ozmotik basıncı + Bowman kapsülü basıncı)

```svg
baslik: Net filtrasyon basıncını oluşturan güçler
aciklama: Kılcal hidrostatik basıncı süzmeyi destekler, protein ozmotik basıncı ve kapsül basıncı ona karşı koyar.
kod: |
  <svg viewBox="0 0 520 280">
    <defs>
      <marker id="p8a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker>
      <marker id="p8b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c5)"/></marker>
    </defs>
    <rect x="0" y="20" width="235" height="235" rx="14" fill="var(--c4-soft)"/><rect x="247" y="20" width="273" height="235" rx="14" fill="var(--c3-soft)"/>
    <rect x="235" y="20" width="12" height="235" fill="var(--surface-2)" stroke="var(--line)"/>
    <g fill="none" stroke-linecap="round">
      <path d="M130 98 H330" stroke="var(--c4)" stroke-width="10" marker-end="url(#p8a)"/>
      <path d="M330 158 H190" stroke="var(--c5)" stroke-width="6" marker-end="url(#p8b)"/>
      <path d="M330 218 H215" stroke="var(--c5)" stroke-width="6" marker-end="url(#p8b)"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="14" y="46" font-weight="700">Glomerulus kılcalı</text><text x="506" y="46" text-anchor="end" font-weight="700">Bowman boşluğu</text>
      <text x="14" y="94">Hidrostatik</text><text x="14" y="114">basınç</text>
      <text x="14" y="154">Protein ozmotik</text><text x="14" y="174">basıncı</text>
      <text x="350" y="104" font-weight="700" fill="var(--c4)">süzer</text><text x="345" y="163">geri çeker</text>
      <text x="345" y="214">Kapsül basıncı</text><text x="345" y="234">geri iter</text>
    </g>
  </svg>
```

Dakikada süzülen miktar (**filtrasyon hızı**) insanda **125 mL**'dir.

## Otoregülasyon: basınç değişse de süzülme sabit

Kan basıncı **80-180 mmHg** arasında değişse bile filtrasyon hızı bundan etkilenmez. Bunu glomerulus arteriollerinin **otoregülasyonu** sağlar. İki düzenek çalışır.

**1. Miyojenik cevap.** Afferent arteriolde basınç yükselirse damar buna **vazokonstriksiyonla** karşılık verir. Damar daralınca yükselen basınç glomerulusa yansımaz.

**2. Distal tubul geri bildirimi.** Distal tubule gelen filtratta **Na⁺ ve Cl⁻ azsa** bu, süzülmenin yetersiz kaldığını gösterir. Jukstaglomerüler hücreler **renin** salgısını artırır ve zincir başlar:

```akis
baslik: Az süzülmeye verilen yanıt
yon: dikey
dugumler:
  - ad: Distal tubulde Na⁺ ve Cl⁻ azalır
    ok: jukstaglomerüler hücre uyarılır
  - ad: Renin artar
    ok: yapımını artırır
  - ad: Anjiyotensin I
    ok: dönüşür
  - ad: Anjiyotensin II
    not: slayta göre afferent arteriollerdeki basıncı artırır
    ok: sonuç
  - ad: Glomerüler filtrasyon oranı artar
```

:::dikkat Afferent mi, efferent mi?
Slaytta anjiyotensin II'nin **afferent** arteriollerdeki basıncı artırdığı yazıyor. Filtrasyonu artırması için **efferent** arteriolü daraltması beklenir; hocana sor.
:::

## Proksimal tubul: en büyük geri alım

Filtrattaki **su, Na⁺ ve Cl⁻'nin yaklaşık %65'i** burada geri emilir. Dakikada 125 mL filtrat geldiği düşünülürse, bu bölümden sonra geriye yaklaşık 44 mL kalır.

### Zinciri başlatan Na⁺'dur

Hücrenin bazal yüzündeki **Na⁺-K⁺ ATPaz**, Na⁺'u **aktif olarak** interstisyel sıvıya pompalar. Hücre içinde Na⁺ azalınca lümenle arasında kimyasal gradyent doğar ve filtrattaki Na⁺ hücreye girer. Giriş üç yoldan olur:

1. **Na⁺-H⁺ kontratransportu:** Na⁺ girer, H⁺ çıkar.
2. **Glikoz ve amino asitlerle kotransport:** Na⁺ onlarla birlikte girer.
3. **Serbest Na⁺ kanalları.**

Pompalanan Na⁺'u iki madde izler. **Su**, ozmolariteyi dengelemek için geçer. **Cl⁻**, artı yüklü Na⁺'un bozduğu elektriksel dengeyi sağlamak için geçer. Yani enerji yalnızca Na⁺ için harcanır, su ve Cl⁻ peşinden sürüklenir.

### Glikoz ve amino asitler

Bu maddeler filtrattan hücreye **özel taşıyıcılarla** alınır. Slaytta bu geçiş kolaylaştırılmış difüzyon olarak adlandırılır. Normalde filtrata giren glikozun **%100'ü** geri emilir, bu yüzden sağlıklı idrarda glikoz bulunmaz.

:::klinik Renal eşik
Taşıyıcıların bir kapasitesi vardır. Kan glikozu bu kapasiteyi aşarsa fazlası idrara geçer. Bu sınıra **renal eşik** denir. İnsanda glikoz için **180 mg/dL**'dir. İdrarda glikoz görüyorsan kan glikozu büyük olasılıkla bu eşiği geçmiştir.
:::

## Henle kulpu ve idrarın yoğunlaşması

Henle kulpunun inen kolu incedir. Çıkan kolu ise **çıkan ince** ve **çıkan kalın** bölümlerden oluşur. Kulp korteksten medullaya indikçe çevresindeki ortam yoğunlaşır: kortekste **300 mOsm** olan yoğunluk medullanın dibinde **1200 mOsm**'e çıkar. Çıkan kolda ise tersine, yoğunluğu giderek azalan bir ortamdan geçer.

İki kolun geçirgenliği birbirinin **tam tersidir**. Yoğunlaştırmanın sırrı burada yatar.

```svg
baslik: Henle kulpunun iki kolu
aciklama: İnen koldan yalnızca su çıkar, filtrat 1200 mOsm'e kadar yoğunlaşır. Çıkan koldan yalnızca tuz çıkar, filtrat seyrelir.
kod: |
  <svg viewBox="0 0 520 430">
    <defs>
      <marker id="p8s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c5)"/></marker>
      <marker id="p8t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c3)"/></marker>
    </defs>
    <rect x="0" y="0" width="520" height="80" fill="var(--c3-soft)"/><rect x="0" y="80" width="520" height="350" fill="var(--c4-soft)"/>
    <path d="M178 20 V320 C178 392 342 392 342 320 V20" fill="none" stroke="var(--ink-2)" stroke-width="46"/>
    <path d="M178 20 V320 C178 392 342 392 342 320 V20" fill="none" stroke="var(--surface)" stroke-width="38"/>
    <path d="M178 30 V320 C178 380 342 380 342 320 V36" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="9 8" class="anim-akis"/>
    <g fill="none" stroke-width="4">
      <path d="M152 130 H100" stroke="var(--c5)" marker-end="url(#p8s)"/><path d="M152 200 H100" stroke="var(--c5)" marker-end="url(#p8s)"/><path d="M152 270 H100" stroke="var(--c5)" marker-end="url(#p8s)"/>
      <path d="M368 130 H420" stroke="var(--c3)" marker-end="url(#p8t)"/><path d="M368 200 H420" stroke="var(--c3)" marker-end="url(#p8t)"/><path d="M368 270 H420" stroke="var(--c3)" marker-end="url(#p8t)"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="260" y="24" font-weight="700">Korteks</text><text x="260" y="70">300</text>
      <text x="260" y="136">400</text><text x="260" y="180">600</text><text x="260" y="224">800</text><text x="260" y="268">1000</text><text x="260" y="312">1200</text>
      <text x="75" y="40" font-weight="700">İnen kol</text><text x="445" y="40" font-weight="700">Çıkan kol</text>
      <text x="66" y="135">su çıkar</text><text x="66" y="205">su çıkar</text><text x="66" y="275">su çıkar</text>
      <text x="466" y="128">Na⁺, K⁺,</text><text x="466" y="148">Cl⁻ çıkar</text>
      <text x="75" y="330" font-size="15">tuza kapalı</text><text x="445" y="330" font-size="15">suya kapalı</text>
      <text x="260" y="418" font-weight="700">Medulla (mOsm)</text>
    </g>
  </svg>
```

**İnen kol:** Suya geçirgen, solütlere geçirgen değildir. Burada Na⁺ ve Cl⁻ çıkışı olmaz. Filtrat yoğun ortama ilerledikçe ozmotik dengeyi korumak için **sürekli su kaybeder** ve kulpun dibinde **1200 mOsm** yoğunluğa ulaşır.

**Çıkan kol:** Solütlere geçirgen, suya geçirgen değildir. Yoğunlaşmış filtrat az yoğun ortama doğru çıkarken içinden **Na⁺, K⁺ ve Cl⁻** uzaklaştırılır. Su içeride kaldığı için filtratın yoğunluğu yeniden **azalır**. (Slaytın son cümlesinde kulptan çıkan filtratın "yoğunlaştırılmış" olduğu yazıyor, "seyreltilmiş" olması beklenir; hocana sor.)

```gruplandir
baslik: Hangi kol?
gruplar:
  İnen kol: [Suya geçirgendir, Filtrat yoğunlaşır, Na⁺ ve Cl⁻ çıkmaz]
  Çıkan kol: [Suya geçirgen değildir, Na⁺ K⁺ ve Cl⁻ çıkar, Filtratın yoğunluğu azalır]
```

:::onemli Ezber değil mantık
İnen kolda **su** gider, tuz kalır: filtrat koyulaşır. Çıkan kolda **tuz** gider, su kalır: filtrat seyrelir. Proksimal tubul ve Henle kulpundan geçen filtrat, dakikada 125 mL'den yaklaşık 16 mL'ye inmiş olarak distal tubule varır.
:::

## Distal tubul ve ADH

Filtrat distal tubule geldiğinde gerekli maddelerin çoğu geri alınmıştır. Yine de dakikada yaklaşık **16 mL** sıvı kalır. Bu miktar idrar için çok yüksektir. Suyun ne kadarının geri alınacağına artık vücudun ihtiyacı karar verir. Kararı ileten hormon, hipofizden salınan **ADH**'dir. Bu bölgeye etki eden ikinci hormon, böbreküstü bezinden gelen **aldosterondur**.

| Durum | ADH salınımı | Su | İdrar |
|---|---|---|---|
| Vücut susuz | Artar | Geri emilir, vücutta tutulur | Azalır |
| Fazla su alınmış | Azalır | Tubulde kalır | Artar |

## İdrarın asitleştirilmesi ve bikarbonat geri emilimi

Hücre metabolizması sürekli asit üretir. Bir günde **50-80 mEq** metabolik H⁺ oluşur ve bunun böbrekten atılması gerekir. H⁺'nin üç kaynağı vardır:

1. **Kükürt ve fosfor yıkımı.** Proteinlerde bol bulunan S ve P oksitlenince fosforik ve sülfirik asit oluşur, bunlar ayrışıp H⁺ verir: H₂PO₄ → HPO₄ + H, H₂SO₄ → SO₄ + 2H.
2. **Metabolik tepkimeler.** Yağ asitleri ve laktik asit kana geçer ve H⁺ verir.
3. **CO₂.** Kanda H₂CO₃'e dönüşür, bu da H⁺ açığa çıkarır.

Hücre dışı H⁺ derişimi üç yolla düzenlenir: **H⁺ salgılanması**, **filtre edilen bikarbonatın geri emilmesi** ve **yeni bikarbonat emilmesi**.

### Bikarbonat nasıl geri kazanılır?

```adimlar
baslik: Bir tubul hücresinde bikarbonatın geri emilimi
adimlar:
  - ad: H⁺ lümene verilir
    metin: "Hücre H⁺'yi **Na⁺ ile değiştirerek** lümene çıkarır (Na⁺-H⁺ değiştiricisi)."
  - ad: Lümende karbonik asit oluşur
    metin: "H⁺, süzülmüş HCO₃⁻ ile birleşir: **H₂CO₃**."
  - ad: Karbonik anhidraz parçalar
    metin: "Lümen yüzündeki **karbonik anhidraz**, H₂CO₃'ü **CO₂ ve suya** ayırır. CO₂ hücreye geçer."
  - ad: Hücrede yeniden kurulur
    metin: "Hücre içindeki karbonik anhidraz CO₂ ve sudan yine H₂CO₃ yapar. H₂CO₃, H⁺ ve HCO₃⁻'e ayrılır."
  - ad: Bikarbonat kana döner
    metin: "**HCO₃⁻ kana geçer**, H⁺ ise yeniden lümene çıkmaya hazırdır. Na⁺-K⁺ ATPaz bu düzeni ayakta tutar."
```

Distal tubul ve toplama kanalında bikarbonat emilimini **interkale hücreler** yapar. Aynı hücreler H⁺ salgısından da sorumludur.

### Tamponlar olmasa ne olurdu?

İdrarın pH'sı en fazla **4,5**'e kadar düşebilir. Bu değer yalnızca **0,03 mEq/L** serbest H⁺ demektir. Günde yaklaşık 80 mEq uçucu olmayan asidi serbest H⁺ olarak atmak için şu kadar idrar gerekirdi:

> 80 ÷ 0,03 = yaklaşık **2667 litre**

Bu elbette olanaksızdır. H⁺'yi idrarda **tamponlara bağlayarak** taşımak sorunu çözer. En çok iş gören iki sistem **fosfat** ve **amonyaktır**. **Ürat ve sitrat** daha az katkı yapar.

- **Fosfat:** HPO₄ + H → H₂PO₄
- **Amonyak:** Glutamin parçalanınca **2 HCO₃⁻** ve **2 NH₃** oluşur. NH₃ ortamdan H⁺ alıp **amonyum (NH₄⁺)** tuzuna dönüşür.

```agac
baslik: İdrardaki H⁺ tamponları
kok:
  ad: Tamponlar
  alt:
    - ad: En etkili
      alt:
        - ad: Fosfat
          not: "HPO₄ + H → H₂PO₄"
        - ad: Amonyak
          not: "NH₃ + H⁺ → NH₄⁺"
    - ad: Az etkili
      alt: [ { ad: Ürat }, { ad: Sitrat } ]
```

## İdrarın atılması

İdrar toplama kanallarından **pelvis renalise**, oradan üreterle **idrar kesesine** gelir. Kese belirli bir düzeye kadar **iç basıncı artmadan** dolabilir. Üreterin keseye girdiği yerdeki güçlü **valvula**, idrarın üretere geri kaçmasını önler. Basınç belirli bir düzeye ulaşınca **refleks olarak ürinasyon** başlar.

Kesenin iki sfinkteri vardır. **İç sfinkteri** otonom sinirler yönetir. **Dış sfinkter** çizgili kastan yapılmıştır ve **istemlidir**. Kese kası ile iç sfinkter hep **ters yönde** uyarı alır, biri kasılırken öteki gevşer.

```karsilastir
baslik: Otonom sinirler ne yapar?
sutunlar: [Parasempatik, Sempatik]
satirlar:
  - { ozellik: Kese kası, degerler: [Kasılır, Gevşer] }
  - { ozellik: İç sfinkter, degerler: [Gevşer, Kasılır] }
  - { ozellik: Sonuç, degerler: [İdrar çıkar, İdrar tutulur] }
```

:::dikkat İstemli olan hangisi?
İç sfinkter otonomdur, iradeyle yönetilmez. İdrarı bilinçli tutabilmeyi sağlayan **dış sfinkterdir**.
:::

:::ozet Bölümün özü
Glomerulus dakikada 125 mL süzer, otoregülasyon 80-180 mmHg arasında bunu sabit tutar. Proksimal tubul %65'i ve glikozun tamamını geri alır. İnen kol suya, çıkan kol tuza açıktır. Son su ayarını ADH yapar. H⁺ idrarda fosfat ve amonyakla taşınır. Parasempatik sistem idrarı boşaltır.
:::
