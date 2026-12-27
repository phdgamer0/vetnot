---
baslik: Pankreas, safra ve bağırsaklar
ozet: Pankreas ve safranın salgıları, bağırsak yüzeyi, karbonhidrat, protein, yağ ve suyun sindirilip emilmesi.
grup: Sindirim sistemi
sure: 30
slaytlar: "28-60"
hedefler:
  - Pankreasın iki tip salgısını, kaynağını ve uyaranını ayırt edebilmek
  - Enzimlerin neden zimojen olarak depolandığını ve tripsinle nasıl etkinleştiğini açıklayabilmek
  - Safranın bileşimini ve enterohepatik dolaşımı anlatabilmek
  - Bağırsağın yüzey alanını artıran yapıları sayısal olarak karşılaştırabilmek
  - Glikoz, amino asit, protein ve yağın emilim yollarını basamaklarıyla çizebilmek
  - Sindirim kanalına giren ve geri emilen su miktarını hesaplayabilmek
---

## Pankreasın yapısı

Pankreas hem hormon hem sindirim salgısı üretir. Sindirimle ilgili **ekzokrin** bölüm çok sayıda **asinustan** oluşur. Asinus, küçük bir boşluğu çevreleyen tek katlı salgı hücresi kümesidir. Hücreler enzimlerini bu boşluğa bırakır, boşluk da bir kanala açılır.

Kanalları döşeyen **duktus hücreleri** ayrı bir iş yapar: **bikarbonat** salgılar. Küçük kanallar birleşerek ana pankreas kanalını oluşturur, bu kanal da duodenuma açılır. Asinusların arasında kalan **Langerhans adacıkları** ise kana hormon veren endokrin bölümdür.

```etiketli
baslik: Pankreas dokusunda kim ne salgılar?
svg: |
  <svg viewBox="0 0 520 330">
    <rect x="5" y="5" width="510" height="320" rx="16" fill="var(--surface-2)"/>
    <path d="M250 325 V215 C250 185 215 178 195 165 M250 215 C250 185 300 178 325 160" fill="none" stroke="var(--c1)" stroke-width="34" stroke-linecap="round"/>
    <path d="M250 325 V215 C250 185 215 178 195 165 M250 215 C250 185 300 178 325 160" fill="none" stroke="var(--c1-soft)" stroke-width="18" stroke-linecap="round"/>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2">
      <circle cx="140" cy="115" r="72"/><circle cx="375" cy="112" r="72"/>
    </g>
    <g stroke="var(--c2)" stroke-width="2">
      <path d="M140 43 V95 M190 65 L154 100 M212 115 H160 M90 65 L126 100 M68 115 H120 M90 166 L126 130 M140 187 V135"/>
      <path d="M375 40 V92 M425 62 L389 97 M447 112 H395 M325 62 L361 97 M303 112 H355 M425 163 L389 127 M375 184 V132"/>
    </g>
    <circle cx="140" cy="115" r="20" fill="var(--surface)"/><circle cx="375" cy="112" r="20" fill="var(--surface)"/>
    <g fill="var(--c2)">
      <circle cx="122" cy="68" r="6"/><circle cx="160" cy="68" r="6"/><circle cx="188" cy="96" r="6"/><circle cx="92" cy="96" r="6"/><circle cx="92" cy="138" r="6"/><circle cx="120" cy="164" r="6"/>
      <circle cx="357" cy="65" r="6"/><circle cx="395" cy="65" r="6"/><circle cx="423" cy="93" r="6"/><circle cx="327" cy="93" r="6"/><circle cx="423" cy="135" r="6"/><circle cx="395" cy="161" r="6"/>
    </g>
    <circle cx="410" cy="255" r="55" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <g fill="var(--c3)"><circle cx="390" cy="235" r="9"/><circle cx="418" cy="228" r="9"/><circle cx="437" cy="252" r="9"/><circle cx="426" cy="280" r="9"/><circle cx="396" cy="284" r="9"/><circle cx="378" cy="260" r="9"/><circle cx="408" cy="257" r="9"/></g>
    <path d="M250 235 V300" stroke="var(--c1)" stroke-width="3" class="anim-akis" stroke-dasharray="8 7" fill="none"/>
  </svg>
noktalar:
  - { x: 27, y: 14, ad: Asinus hücresi, not: "Sindirim enzimlerini salgılar. Proteazlar zimojen granüllerde bekler. Uyaranı CCK'dır." }
  - { x: 48, y: 78, ad: Duktus hücresi, not: "Sodyum bikarbonattan zengin, sulu salgı yapar. Uyaranı sekretindir." }
  - { x: 72, y: 34, ad: Asinus boşluğu, not: "Enzimlerin ilk döküldüğü yerdir, kanala açılır." }
  - { x: 79, y: 92, ad: Langerhans adacığı, not: "Endokrin bölümdür, hormonlarını kana verir." }
```

## Pankreasın iki salgısı

Mideden gelen asidik karışım (**kimus**) duodenuma ulaştığında pankreas iki farklı salgı yapar. Bunları ayrı hücreler üretir, ayrı duodenum hormonları başlatır. Her hormon kimusun farklı bir özelliğine yanıt verir: biri asidi giderecek salgıyı, öteki besini parçalayacak salgıyı getirir.

```karsilastir
baslik: Sulu salgı ve enzim salgısı
sutunlar: [Sulu bikarbonat salgısı, Enzim salgısı]
satirlar:
  - { ozellik: Kaynak, degerler: [Duktus hücreleri, Asinus hücreleri] }
  - { ozellik: Uyaran hormon, degerler: [Sekretin, CCK] }
  - { ozellik: Kıvam, degerler: [Sulu, "Koyu, proteinden zengin"] }
  - { ozellik: Görev, degerler: [Mide asidini nötrlemek ve enzimlere alkali ortam hazırlamak, Besinlerdeki büyük molekülleri parçalamak] }
```

### Bikarbonat asidi nasıl nötrler?

Pankreas sıvısının pH'sı sodyum bikarbonat sayesinde **8,0**'dır. Bikarbonat duodenumun girişinde hidroklorik asitle tepkimeye girer:

- NaHCO₃ + HCl → NaCl + H₂CO₃
- H₂CO₃ kararsızdır, hemen **su ve karbondioksite** dönüşür.

Böylece hidrojen iyonları kimustan adım adım uzaklaştırılır, ortam nötr, hatta alkali olur. Bunun iki yararı vardır: aside karşı yeterli savunması olmayan **duodenum mukozası korunur** ve pankreas ile bağırsak **enzimleri çalışabilecekleri alkali ortamı** bulur.

### Enzim salgısını ne başlatır?

Asıl uyarı duodenumdaki **yağ ve proteindir**. Bunlar duodenumdan **CCK** salınmasına yol açar, CCK da asinus hücrelerinden enzim çıkışını uyarır. **Vagus** siniri uyarıldığında da enzim üretimi artar. Salgıda **proteaz, amilaz, lipaz ve nükleazlar** bulunur.

Zincirin tamamı şöyle işler: kimus duodenuma girer, yağ ve proteini algılanır, CCK kana karışır, asinus hücresi zimojen granüllerini boşaltır, enzimler kanaldan duodenuma iner. Yolda onlara duktus hücrelerinin bikarbonatı eklenir. Enzimler bağırsağa vardığında çalışacakları alkali ortam da hazır olur.

```gruplandir
baslik: Sekretin mi, CCK mı?
gruplar:
  Sekretin: [Duktus hücresi, Bikarbonat, Sulu salgı]
  CCK: [Asinus hücresi, Enzimlerin salgılanması, Yağ ve protein uyarısı]
```

## Zimojenler ve tripsinin anahtar rolü

Tripsin gibi hücre zarına zarar verebilecek enzimler, **zimojen granüllerde inaktif biçimde** (tripsinojen) saklanır. Amilaz ve lipaz ise aktif hâlde depolanır (başka bir slaytta tripsinin inaktif lipazları da etkinleştirdiği yazıyor; lipaz için hangisinin geçerli olduğunu hocana sor). Bu önlem olmasa güçlü enzimler bağırsağa ulaşmadan pankreas dokusunu kısa sürede sindirirdi.

Tripsinojen ince bağırsağa varınca, epitel hücrelerinin fırça kenarındaki **enterokinaz** (enteropeptidaz) tarafından **tripsine** çevrilir. Tripsin çok çeşitli proteinleri hidrolize edebilen güçlü bir proteazdır. Hem yeni tripsinojenleri hem de öteki proenzimleri etkinleştirir. Bu yüzden başlangıçta az miktarda tripsin yeterlidir, zincir kendini büyütür. Amilaz gibi bazı enzimlerin tripsine ihtiyacı yoktur.

```svg
baslik: Tripsin zinciri
aciklama: Enterokinaz tripsinojeni tripsine çevirir. Tripsin kimotripsinojen, prokarboksipeptidaz, prokolipaz ve profosfolipazı etkinleştirir, ayrıca yeni tripsinojenleri de tripsine dönüştürür.
kod: |
  <svg viewBox="0 0 520 400">
    <defs><marker id="p2ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
    <rect x="25" y="30" width="150" height="50" rx="12" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
    <rect x="335" y="30" width="150" height="50" rx="12" fill="var(--c2)" />
    <path d="M175 55 H327" stroke="var(--ink-2)" stroke-width="2.5" marker-end="url(#p2ok)" fill="none" class="anim-akis" stroke-dasharray="8 6"/>
    <path d="M440 84 C440 128 110 128 100 88" stroke="var(--c2)" stroke-width="2" stroke-dasharray="5 5" fill="none" marker-end="url(#p2ok)"/>
    <path d="M410 80 V160" stroke="var(--ink-2)" stroke-width="2.5" marker-end="url(#p2ok)" fill="none"/>
    <rect x="15" y="168" width="490" height="215" rx="14" fill="var(--surface-2)"/>
    <g stroke="var(--ink-2)" stroke-width="2" fill="none">
      <path d="M225 195 H283" marker-end="url(#p2ok)"/><path d="M225 245 H283" marker-end="url(#p2ok)"/><path d="M225 295 H283" marker-end="url(#p2ok)"/><path d="M225 345 H283" marker-end="url(#p2ok)"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="100" y="61" text-anchor="middle">Tripsinojen</text>
      <text x="410" y="61" text-anchor="middle" fill="var(--surface)" font-weight="700">Tripsin</text>
      <text x="252" y="44" text-anchor="middle" font-weight="700" fill="var(--c1)">enterokinaz</text>
      <text x="215" y="141" text-anchor="middle" font-size="15" fill="var(--ink-2)">yeni tripsinojenleri de etkinleştirir</text>
      <text x="215" y="201" text-anchor="end">Kimotripsinojen</text><text x="295" y="201" font-weight="700">Kimotripsin</text>
      <text x="215" y="251" text-anchor="end">Prokarboksipeptidaz</text><text x="295" y="251" font-weight="700">Karboksipeptidaz</text>
      <text x="215" y="301" text-anchor="end">Prokolipaz</text><text x="295" y="301" font-weight="700">Kolipaz</text>
      <text x="215" y="351" text-anchor="end">Profosfolipaz</text><text x="295" y="351" font-weight="700">Fosfolipaz</text>
    </g>
  </svg>
```

:::klinik Akut pankreatitis
Bu hastalıkta enzimler bağırsak boşluğuna ulaşmadan önce etkinleşir ve pankreas kendi dokusunu sindirmeye başlar. Zimojen biçiminde depolamanın neden hayati olduğunu en iyi bu tablo gösterir.
:::

## Safra

Safranın **%97'si sudur**. Kalanında elektrolitler ile organik maddeler (kolesterol, lesitin, ürobilinojen, safra asitleri, müsin) bulunur. En önemli iki bileşen **safra tuzları** ve **safra pigmentleridir**.

```agac
baslik: Safranın bileşimi
kok:
  ad: Safra
  alt:
    - ad: Su
      not: "%97"
    - ad: Safra asitleri ve tuzları
      not: "glikokolik ve taurokolik asit, kolik ve deoksikolik asit"
    - ad: Safra pigmentleri
      not: biliverdin ve bilirubin
    - ad: İnorganik tuzlar
      not: "NaCl ve NaHCO₃, safrayı alkali yapar"
    - ad: Diğer organik maddeler
      not: "kolesterol, lesitin, ürobilinojen, müsin"
```

- **Safra asitleri** glikokolik ve taurokolik asittir. Safra tuzları, safra asitlerinin **sodyum ve potasyum tuzlarıdır**.
- Kolik asit ve deoksikolik asit gibi safra tuzları karaciğer hücrelerinde **kolesterolden** sentezlenir. Karaciğer vücudun en önemli kolesterol üreticisidir.
- Safra yollarından **sekretin** etkisiyle ayrıca **HCO₃⁻** salınır. Demek ki sekretin hem pankreasa hem safra yollarına aynı işi yaptırır: duodenuma bikarbonat göndermek.

:::dikkat Slaytta iki şüpheli cümle
- Slaytta kolesterolün büyük kısmının **yağ asitlerinin** sentezinde kullanıldığı yazıyor, **safra asitlerinin** olması beklenir.
- Slaytta fosfolipidler safra asitlerini oluşturanlar arasında sayılıyor. Fosfolipidin (lesitin) safranın ayrı bir bileşeni olması beklenir.

İkisini de hocana sor.
:::

### Bilirubin nereden gelir?

Alyuvarlar yıkılınca hemoglobindeki **hem** parçalanır ve **bilirubin** oluşur. Karaciğer hücreleri bilirubini kandan alır, glukuronik asitle birleştirir. Ortaya çıkan **bilirubin glukuronid** suda çözünür, sarı renklidir ve safraya rengini verir.

### Enterohepatik dolaşım

Karaciğer günde yaklaşık **4 g safra tuzu** ve **1,5 g safra pigmenti** salgılar. Safra tuzlarının **%90'ı ileumdan geri emilir** ve kanla karaciğere döner. Pigmentlerin büyük bölümü dışkıyla, kalanı böbreklerle atılır. Dışkıya ve idrara tipik renklerini veren de bu pigmentlerdir.

Burada iki bileşenin kaderi birbirinden ayrılır. **Safra tuzu** bir araçtır, işi bitince toplanıp yeniden kullanılır. **Safra pigmenti** ise bir atıktır, vücuttan çıkarılır.

```dongu
baslik: Safra tuzlarının enterohepatik dolaşımı
merkez: "%90'ı geri döner"
dugumler:
  - { ad: Karaciğer, not: "Safra tuzlarını kolesterolden sentezler. Günde yaklaşık 4 g salgılanır." }
  - { ad: Duodenum, not: "Safra bağırsağa dökülür, yağların emülsiyonunu sağlar." }
  - { ad: İleum, not: "Safra asitlerinin %90'ı buradan geri emilir." }
  - { ad: Kan, not: "Emilen safra tuzları karaciğere geri taşınır." }
```

## Bağırsağın yüzeyi ve hücreleri

Emilimin gücü yüzey alanına dayanır. Bağırsak düz bir boru olsaydı iç yüzeyi yalnızca 3300 cm² olurdu. Kıvrımlar, villuslar ve mikrovilluslar bu alanı yaklaşık **600 katına** çıkarır.

| Yapı | Artış | Toplam yüzey |
|---|---|---|
| Düz silindir | – | 3300 cm² |
| Kıvrımlar | 3 kat | 10 000 cm² |
| Villuslar | 10 kat daha | 100 000 cm² |
| Mikrovilluslar | 20 kat daha | 2 000 000 cm² |

![İnce bağırsak villuslarının taramalı elektron mikroskobu görüntüsü](fizyoloji/villus-sem-1.webp)
![Villusların yandan ve tepeden yakın görünümü](fizyoloji/villus-sem-2.webp)

Her villusun ortasında bir **kılcal damar yatağı** ve bir **lenf kapileri** (*lakteal*) bulunur. Kılcallar portal venle karaciğere, lakteal ise lenf dolaşımına açılır. Bu iki yol besinleri paylaşır: birazdan göreceğin gibi şekerler portal vene, yağlar lenfe gider. Epitelde şu hücreler yer alır:

- **Kolumnar hücreler:** emilimi yapar.
- **Goblet hücreleri:** mukus salgılar.
- **Enterokromafin (endokrin) hücreler:** hormon üretir.
- **Başkalaşmamış hücreler:** diğer hücrelerin kaynağıdır.

```karsilastir
baslik: İnce ve kalın bağırsak
sutunlar: [İnce bağırsak, Kalın bağırsak]
satirlar:
  - { ozellik: Yüzey yapısı, degerler: [Villus ve mikrovillus, Yalnızca villus] }
  - { ozellik: Emilen besinler, degerler: ["Amino asit, yağ asidi, trigliserit, glikoz", Uçucu yağ asitleri] }
  - { ozellik: Uçucu yağ asidi, degerler: [Emilemez, Emilir] }
  - { ozellik: Enzim salgısı, degerler: [Var, "–"] }
  - { ozellik: Su, degerler: [Emilir, "Emilir, Na⁺ konsantrasyon gradyentine karşı bile (aktif)"] }
```

:::dikkat Kalın bağırsakta villus
Slaytta kalın bağırsakta "sadece villuslar bulunur" yazıyor. Kalın bağırsakta villus olmaması, mikrovillus olması beklenir; hocana sor.
:::

:::klinik Hipotansiyonda villus neden ölür?
Ekstraselüler sıvı hacmi azalınca kan basıncı düşer. Kalbin pompaladığı kan azalır, sempatik sistem ve anjiyotensin devreye girer. Mezenterik kan akımı düştüğünde villustaki **ters akımla madde değişimi** verimsizleşir. Ardından mukozal hipoksi, villus nekrozu, toksinlerin emilmesi ve geri dönüşümsüz şok gelir.
:::

```sirala
baslik: Hipotansiyondan şoka giden yolu sırala
ogeler: [Ekstraselüler sıvı hacmi azalır, Kalpten pompalanan kan azalır, Mezenterik kan akımı azalır, Mukozal hipoksi gelişir, Villuslar nekroza uğrar, Toksinler emilir, Geri dönüşümsüz şok oluşur]
```

## Karbonhidrat sindirimi ve emilimi

Karbonhidratlar üç evreden geçer. **İntestinal evrede** lümende büyük moleküller kısalır. **Mukozal evrede** fırça kenardaki enzimler basit şekerleri ayırır. **Taşınma evresinde** şekerler hücreden geçip portal vene ulaşır.

| Besin | Lümende | Fırça kenar enzimi | Sonuç |
|---|---|---|---|
| Nişasta | α-dekstrin, maltotrioz, maltoz | α-dekstrinaz, maltaz | Glikoz |
| Sükroz | – | Sükraz | Glikoz + fruktoz |
| Laktoz | – | Laktaz | Galaktoz + glikoz |

Glikoz ince bağırsağın proksimal bölümünde iki kapıdan geçer. **Lümen yüzünde** Na⁺ ile birlikte taşınır: 2 Na⁺ yanında 1 glikoz içeri girer. Enerjiyi doğrudan ATP değil, Na⁺'un hücre dışındaki yüksek derişimi verir. Bu yüzden adı **sekonder aktif transporttur**. Na⁺ kendi gradyentiyle içeri akarken glikozu da yanında sürükler. **Bazal yüzde** glikoz, **GLUT2** taşıyıcısıyla kolaylaştırılmış difüzyonla kana çıkar. Na⁺-K⁺ ATPaz, 3 Na⁺'u dışarı atıp 2 K⁺'u içeri alarak bu düzeni ayakta tutar. Pompa dursaydı hücre içinde Na⁺ birikir, gradyent kaybolur ve lümendeki glikoz içeri giremezdi. ATP'nin harcandığı yer taşıyıcının kendisi değil, bu pompadır.

```svg
baslik: Glikozun bağırsak hücresinden kana geçişi
aciklama: Lümen yüzünde iki sodyumla birlikte taşınan glikoz, bazal yüzde GLUT2 ile kana çıkar. Sodyum potasyum pompası sodyum gradyentini korur.
kod: |
  <svg viewBox="0 0 520 330">
    <defs><marker id="p2g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
    <rect x="0" y="0" width="150" height="330" fill="var(--c5-soft)"/>
    <rect x="390" y="0" width="130" height="330" fill="var(--c4-soft)"/>
    <path d="M165 40 H375 Q390 40 390 55 V285 Q390 300 375 300 H165 C150 300 150 285 160 280 C140 272 140 258 160 250 C140 242 140 226 160 218 C140 210 140 194 160 186 C140 178 140 162 160 154 C140 146 140 130 160 122 C140 114 140 98 160 90 C140 82 140 66 160 58 C150 52 150 40 165 40Z" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2"/>
    <rect x="130" y="88" width="44" height="40" rx="9" fill="var(--c4)"/>
    <rect x="368" y="88" width="44" height="40" rx="9" fill="var(--c1)"/>
    <circle cx="390" cy="225" r="26" fill="var(--c2)"/>
    <g stroke="var(--ink)" stroke-width="2.5" fill="none">
      <path d="M70 108 H124" marker-end="url(#p2g)"/>
      <path d="M178 108 H360" marker-end="url(#p2g)" class="anim-akis" stroke-dasharray="8 6"/>
      <path d="M416 108 H470" marker-end="url(#p2g)"/>
      <path d="M340 214 H440" marker-end="url(#p2g)"/>
      <path d="M440 240 H340" marker-end="url(#p2g)"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="70" y="26" text-anchor="middle" font-weight="700">Lümen</text>
      <text x="270" y="26" text-anchor="middle" font-weight="700">Epitel hücresi</text>
      <text x="455" y="26" text-anchor="middle" font-weight="700">Kan</text>
      <text x="8" y="80">2 Na⁺ +</text><text x="8" y="100">glikoz</text>
      <text x="270" y="98" text-anchor="middle">glikoz</text>
      <text x="425" y="98">glikoz</text>
      <text x="184" y="148" font-size="15" fill="var(--ink-2)">Na⁺ bağımlı</text><text x="184" y="167" font-size="15" fill="var(--ink-2)">kotransport</text>
      <text x="362" y="148" font-size="15" text-anchor="end" fill="var(--ink-2)">GLUT2</text>
      <text x="446" y="219">3 Na⁺</text><text x="446" y="246">2 K⁺</text>
      <text x="390" y="231" text-anchor="middle" fill="var(--surface)" font-weight="700" font-size="15">ATP</text>
      <text x="376" y="276" text-anchor="end" font-size="15" fill="var(--ink-2)">Na⁺-K⁺ ATPaz</text>
    </g>
  </svg>
```

## Protein sindirimi ve emilimi

Protein sindirimi, pankreastan gelen inaktif enzimlerin lümende etkinleşmesine bağlıdır (tripsin zinciri). Etkinleşen **proteazlar** proteini peptitlere, **peptidazlar** da peptitleri serbest amino asitlere ayırır. Karbonhidrattan farklı olarak protein tümüyle parçalanmadan da emilebilir. Emilim üç yoldan olur:

1. **Amino asitler** glikoz gibi, Na⁺ ile birlikte taşınır (sekonder aktif transport). Bazal yüzden kolaylaştırılmış difüzyonla kana geçer.
2. **Di- ve tripeptitler** H⁺ ile birlikte taşınır. Hücre içindeki peptidazlar bir bölümünü amino asitlere böler, bir bölümü olduğu gibi kana geçer.
3. **Küçük peptitler** nadiren hiç parçalanmadan, transsitozla hücreyi boydan boya geçer.

:::dikkat Yenidoğanda durum farklı
Yenidoğan, protein gibi **büyük molekülleri** bütün hâlde emebilir. Molekül lümenden hücreye **pinositozla** girer, öbür yüzden **ekzositozla** kana verilir. Yani molekül hücreyi bir taşıyıcıyla değil, zardan oluşan bir kesecik içinde geçer. Bu yol, amino asitlerin Na⁺ bağımlı taşınmasından bütünüyle farklıdır.
:::

## Yağ sindirimi ve emilimi

Yağ suda çözünmediği için önce safra tuzları gerekir. Safra tuzları büyük yağ damlalarını küçültüp **emülsiyon** oluşturur. **Pankreatik lipaz** (kolipazla birlikte) trigliseridi bir **monogliserit** ve iki **serbest yağ asidine** ayırır. Bu ürünler safra tuzlarıyla **misel** yapar. Miselin suyu seven yüzü dışa, yağı seven yüzü içe bakar, böylece yağ sulu ortamda taşınır.

Emülsiyon ile miseli karıştırma. **Emülsiyon**, lipazdan **önce** büyük yağ damlasının küçültülmesidir. **Misel**, lipazdan **sonra** ortaya çıkan ürünleri epitele taşıyan çok küçük kümedir. Safra tuzu iki aşamada da görev alır, sonunda geri kazanılır.

```adimlar
baslik: Yağ damlasından lenfe
adimlar:
  - ad: Emülsiyon
    metin: "Karaciğerden gelen **safra tuzları** büyük yağ damlalarını küçük damlacıklara böler."
  - ad: Lipaz etkisi
    metin: "**Lipaz ve kolipaz** trigliseridi monogliserit ve serbest yağ asitlerine ayırır. Ürünler **misellerde** toplanır."
  - ad: Hücreye giriş
    metin: "Yağ asitleri ve monogliseritler miselden ayrılıp bağırsak hücresine girer. Kolesterol de hücreye taşınır. Safra tuzları yeniden kullanılır."
  - ad: Yeniden birleşme
    metin: "Hücre içinde, düz endoplazmik retikulumda **trigliserit yeniden kurulur**. Trigliserit, kolesterol ve protein birleşip **şilomikronu** oluşturur."
  - ad: Lenfe çıkış
    metin: "Golgi aygıtında paketlenen şilomikron hücreden ekzositozla çıkar. Kılcal damara giremez, **laktealden** lenfe ve oradan vena kavaya ulaşır."
```

![Bağırsak askısında lenf damarları (iki yönlü ok) ve lenf nodülü (LN)](fizyoloji/lenf-damari.webp)

## Su emilimi

Sindirim kanalına yalnızca içtiğimiz su girmez. Salgılar çok daha fazla sıvı taşır ve bunun neredeyse tamamı geri kazanılır.

```grafik
tur: cubuk
baslik: Sindirim kanalına giren sıvı
birim: mL
x: [İçilen su, Tükürük, Mide salgısı, Safra, Pankreas salgısı, Bağırsak salgısı]
seriler:
  - { ad: Miktar, veri: [1200, 1500, 2000, 500, 1500, 1500] }
```

Toplam giriş **8200 mL**'dir. İnce bağırsaktan **6700 mL**, kolondan **1400 mL** emilir. Dışkıyla çıkan su yalnızca **100 mL** kalır.

Hesap tutarlıdır: 8200 − 6700 − 1400 = 100. İçilen su toplamın yalnızca küçük bir parçasıdır (1200 mL), gerisini kanalın kendi salgıları oluşturur. Asıl geri kazanım ince bağırsaktadır. Kolon ise kalan suyu, Na⁺'un derişim farkına karşı bile taşınabilmesi sayesinde neredeyse bitirir. Emilim aksarsa bu büyük hacmin dışarı atılacağını düşünmek yeterlidir.

:::ozet Bölümün özü
Sekretin bikarbonatı, CCK enzimi getirir. Tripsin, enterokinazla uyanıp diğer proenzimleri uyandırır. Safra tuzlarının %90'ı ileumdan karaciğere döner. Glikoz ve amino asit Na⁺ ile girer, kolaylaştırılmış difüzyonla çıkar. Yağ, misel ve şilomikron üzerinden lenfe geçer.
:::
