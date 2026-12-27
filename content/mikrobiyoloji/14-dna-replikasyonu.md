---
baslik: DNA replikasyonu
ozet: Bakteri kromozomunun nasıl kopyalandığı, replikasyon enzimlerinin iş bölümü ve dönen çember modeli.
grup: Bakteri genetiği
sure: 25
slaytlar: "477-498"
hedefler:
  - Semikonservatif ve çift yönlü replikasyonun ne demek olduğunu açıklayabilmek
  - Giraz, helikaz, stabilizan protein, primaz, DNA polimeraz I ve III ile ligazın görevlerini eşleştirebilmek
  - Kesintisiz ve kesintili sentezin nedenini antiparalel yapıyla ilişkilendirebilmek
  - Dönen çember replikasyonunun basamaklarını sıralayabilmek
---

## Replikasyonun temel ilkeleri

**Replikasyon**, DNA'nın kopyalanmasıdır; DNA sentezi de denir. Kalıtım bilgisini taşıyan DNA iki katına çıkar ve hücre bölününce iki kardeş hücreye **eşit** aktarılır. Kopyalama hatasız olmalıdır, çünkü yanlış yerleşen bir baz yavru hücreye mutasyon olarak geçer. Bu nedenle sürece **tamir enzimleri** de katılır.

İlke şudur: önce sarmal ve çift iplikçikli DNA açılır, sonra her iplikçiğin karşısına enzimler yeni bir iplikçik sentezler. Eski iplikçik, yenisi için **kalıp** görevi görür. A karşısına T, G karşısına C geldiği için kalıbın dizisi yeni iplikçiğin dizisini belirler.

Sonuçta oluşan her DNA molekülünün bir iplikçiği **eski (parental)**, bir iplikçiği **yenidir**. Bilginin yarısı korunduğu için replikasyona **semikonservatif (yarı korunumlu)** denir.

![Çift sarmal açılır, her eski iplikçiğin karşısına yenisi sentezlenir](ikon/b-dna-catal.svg)

### Nerede başlar, nasıl ilerler?

Bakteri kromozomunda replikasyon **tek bir noktadan** başlar. Bu noktaya **orijin** denir. Olaylar şu sırayla gelişir:

1. Replikasyondan önce bakteri genomu orijinden **mezozoma** tutunur.
2. Özgül bazı proteinler bu bölgede toplanır.
3. Tutunma noktasında iplikçikler birbirinden ayrılır ve bir **replikasyon kabarcığı** oluşur.
4. Sentez iki yöne birden ilerler (**bidireksiyonel replikasyon**), kabarcık iki ucundan büyür.
5. İki yöndeki sentez bir noktada sona erer.

```svg
baslik: Halkasal kromozomda çift yönlü replikasyon
aciklama: Orijinde bir kabarcık açılır, iki uçtan birden büyür ve sonunda iki halkasal DNA oluşur.
kod: |
  <svg viewBox="0 0 520 220">
    <circle cx="82" cy="96" r="56" fill="none" stroke="var(--c1)" stroke-width="5"/><circle cx="82" cy="96" r="47" fill="none" stroke="var(--c1)" stroke-width="5"/>
    <circle cx="82" cy="44" r="10" fill="var(--c4)" class="anim-nabiz"/><text x="82" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">orijin</text>
    <path d="M150 96H182M174 88L184 96L174 104" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <circle cx="256" cy="96" r="56" fill="none" stroke="var(--c1)" stroke-width="5"/>
    <path d="M206 72C222 118 290 118 306 72" fill="none" stroke="var(--c1)" stroke-width="5"/>
    <path d="M214 74C226 40 286 40 298 74" fill="none" stroke="var(--c3)" stroke-width="5"/>
    <path d="M218 76C234 98 278 98 294 76" fill="none" stroke="var(--c3)" stroke-width="5"/>
    <path d="M240 24C222 26 208 34 196 48M194 34V50H210" fill="none" stroke="var(--c4)" stroke-width="3"/><path d="M272 24C290 26 304 34 316 48M318 34V50H302" fill="none" stroke="var(--c4)" stroke-width="3"/>
    <path d="M326 96H358M350 88L360 96L350 104" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <circle cx="410" cy="62" r="38" fill="none" stroke="var(--c1)" stroke-width="5"/><circle cx="410" cy="62" r="29" fill="none" stroke="var(--c3)" stroke-width="5"/>
    <circle cx="468" cy="130" r="38" fill="none" stroke="var(--c1)" stroke-width="5"/><circle cx="468" cy="130" r="29" fill="none" stroke="var(--c3)" stroke-width="5"/>
    <text x="256" y="178" text-anchor="middle" font-size="15" fill="var(--ink)">kabarcık iki uçtan büyür</text>
    <rect x="16" y="198" width="22" height="8" fill="var(--c1)"/><text x="46" y="208" font-size="15" fill="var(--ink)">eski iplikçik</text>
    <rect x="156" y="198" width="22" height="8" fill="var(--c3)"/><text x="186" y="208" font-size="15" fill="var(--ink)">yeni iplikçik</text>
  </svg>
```

:::bilgi İki ayrı terim, iki ayrı soru
**Semikonservatif** sözcüğü, yeni moleküllerin neyden oluştuğunu anlatır (bir eski, bir yeni iplikçik). **Bidireksiyonel** sözcüğü ise kopyalamanın orijinden hangi yöne gittiğini anlatır (iki yöne birden).
:::

## Replikasyon proteinleri

Enzimler kalıbı ancak iplikçikler ayrıyken okuyabilir. Bu yüzden DNA'nın önce **tek iplikçikli** duruma gelmesi gerekir. Bir dizi protein sarmalı açar, iplikçikleri ayırır, açık tutar ve kopyalar.

| Protein | Görevi |
|---|---|
| **DNA giraz** (topoizomeraz) | Süpersarmalı ters yönde açar, iplikçiklerin açılmasına yardım eder |
| **DNA helikaz** | Çift iplikçiğe bağlanıp açılmayı sürdürür, sürekli ilerleyen **replikasyon çatalını** oluşturur |
| **Stabilizan proteinler** (SSB) | Ayrılan iki iplikçiğe de bağlanır, yeniden birleşmelerini önler |
| **Primaz** | RNA primerlerini sentezler, serbest 3'-OH ucunu sağlar |
| **DNA polimeraz III** | Temel enzimdir, 5' → 3' polimeraz aktivitesinde en büyük pay onundur |
| **DNA polimeraz I** | Primeri çıkarır, boşluğu doldurur, hatayı düzeltir |
| **DNA ligaz** | 3'-hidroksil ile 5'-fosfat arasında kovalent fosfodiester bağı kurar |

### DNA'yı açan ve açık tutan proteinler

Halkasal bakteri DNA'sı kendi üzerine de burulmuştur; bu duruma **süpersarmal** denir. **Giraz** bu burulmayı ters yönde çözer. **Helikaz** çift iplikçikteki açılmayı devam ettirir ve ayrılma noktası ilerledikçe **replikasyon çatalı** da ilerler. Ayrılan iplikçikler tamamlayıcı oldukları için yeniden birleşme eğilimindedir. **Stabilizan proteinler** (Single Strand Binding Proteins, SSB) her iki iplikçiğe bağlanıp bunu engeller ve DNA'yı sentez boyunca açık tutar.

### DNA polimeraz neye ihtiyaç duyar?

DNA polimeraz, nükleotidleri art arda ekleyerek DNA zincirini uzatır. Bu tepkime için üç şey şarttır:

- bir **DNA polimeri**, yani kalıp,
- dört deoksinükleozid 5'-trifosfatın hepsi (**dATP, dGTP, dCTP, dTTP**),
- **magnezyum** iyonları.

Bunlara bir koşul daha eklenir: polimeraz ancak **serbest bir 3'-OH ucuna** nükleotid ekleyebilir. İki iplikçik birbirinden ayrıldığında böyle bir uç oluşmaz. Eksikliği **primaz** giderir: kısa bir RNA **primeri** sentezler, replikasyon primerin 3'-OH grubundan başlar.

### Polimeraz I'in üç aktivitesi

**DNA polimeraz I**, aynı molekülde üç ayrı iş yapar:

1. **5' → 3' polimeraz aktivitesi:** zinciri uzatır.
2. **3' → 5' ekzonükleaz aktivitesi:** geriye doğru okur (**düzeltme okuması**), yanlış yerleşen bazları zincirden koparır.
3. **5' → 3' ekzonükleaz aktivitesi:** tamir yapar, RNA primerlerini uzaklaştırır.

Slaytlara göre polimerizasyon sırasında bu geriye yönelik kontrol okumasını **polimeraz I ve II** yapar: sıraya giren hatalı nükleotidleri tanır, 3' yönünden başlayarak çıkarır ve yerlerine doğrularını koyarlar.

```esles
baslik: Enzimi göreviyle eşleştir
ciftler:
  - [Helikaz, Çift iplikçiği açıp çatalı ilerletir]
  - [Giraz, Süpersarmalı çözer]
  - [Primaz, RNA primeri sentezler]
  - [Polimeraz III, Yeni DNA zincirini uzatan temel enzimdir]
  - [Polimeraz I, RNA primerini çıkarıp boşluğu doldurur]
  - [Ligaz, DNA parçalarını birbirine bağlar]
```

## Replikasyon çatalı: kesintisiz ve kesintili sentez

DNA'nın iki iplikçiği antiparaleldir: biri 5' → 3', öteki 3' → 5' yönünde uzanır. Çatal tek yönde ilerler, polimeraz III ise yalnızca **5' → 3' yönünde** sentez yapar. Bu üç kural bir araya gelince iki iplikçik aynı biçimde kopyalanamaz.

- **Kesintisiz sentez.** Kalıp iplikçik **3' → 5'** yönündeyse, karşısındaki yeni iplikçik 5' → 3' yönünde, yani çatalla aynı yönde uzar. Polimeraz III durmadan ilerler.
- **Kesintili sentez.** Kalıp iplikçik **5' → 3'** yönündeyse, yeni iplikçiğin çatalı izlemek için 3' → 5' yönünde uzaması gerekirdi. Bu yön polimeraz III'ün çalışma yönüne terstir. Çözüm, sentezi çatala ters yönde, **parça parça** yapmaktır. Bu 1000-2000 nükleotidlik kısa parçalara **Okazaki fragmentleri** (Okazaki segmentleri) denir.

```svg
baslik: Replikasyon çatalı
aciklama: Üstteki iplikçik kesintisiz, alttaki Okazaki fragmentleri hâlinde kesintili sentezlenir. Helikaz çatalı açar, stabilizan proteinler iplikçikleri açık tutar.
kod: |
  <svg viewBox="0 0 520 400">
    <g fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round"><path d="M50 74H290L372 180H500"/><path d="M50 306H290L372 200H500"/></g>
    <g stroke="var(--c5)" stroke-width="2"><path d="M412 183V197M432 183V197M452 183V197M472 183V197"/></g>
    <path d="M60 100H262" stroke="var(--c2)" stroke-width="6" stroke-linecap="round"/><path d="M250 89L266 100L250 111" fill="none" stroke="var(--c2)" stroke-width="5"/>
    <ellipse cx="288" cy="104" rx="20" ry="17" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="288" y="109" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">III</text>
    <g stroke-width="6" stroke-linecap="round"><path d="M258 280H282" stroke="var(--c3)"/><path d="M186 280H248" stroke="var(--c2)"/><path d="M146 280H168" stroke="var(--c3)"/><path d="M66 280H136" stroke="var(--c2)"/></g>
    <g fill="none" stroke="var(--c2)" stroke-width="4"><path d="M194 270L182 280L194 290"/><path d="M74 270L62 280L74 290"/></g>
    <path d="M352 164L392 190L352 216Z" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="2" class="anim-nabiz"/>
    <text x="398" y="162" font-size="15" fill="var(--ink)">helikaz</text>
    <g fill="var(--c1)"><circle cx="318" cy="124" r="6"/><circle cx="328" cy="138" r="6"/><circle cx="338" cy="152" r="6"/><circle cx="312" cy="264" r="6"/><circle cx="324" cy="250" r="6"/><circle cx="336" cy="236" r="6"/></g>
    <g font-size="16" font-weight="700" fill="var(--ink)"><text x="22" y="80">3'</text><text x="22" y="106">5'</text><text x="22" y="286">3'</text><text x="22" y="312">5'</text></g>
    <text x="60" y="54" font-size="15" fill="var(--ink-2)">kalıp iplikçik</text>
    <text x="60" y="136" font-size="16" font-weight="700" fill="var(--ink)">kesintisiz sentez</text>
    <text x="60" y="256" font-size="16" font-weight="700" fill="var(--ink)">kesintili sentez</text>
    <text x="60" y="334" font-size="15" fill="var(--ink-2)">kalıp iplikçik</text>
    <path d="M400 230H470M460 222L472 230L460 238" fill="none" stroke="var(--ink-2)" stroke-width="3"/><text x="438" y="256" text-anchor="middle" font-size="15" fill="var(--ink-2)">çatalın yönü</text>
    <rect x="20" y="358" width="24" height="8" fill="var(--c2)"/><text x="52" y="368" font-size="15" fill="var(--ink)">yeni DNA</text>
    <rect x="140" y="358" width="24" height="8" fill="var(--c3)"/><text x="172" y="368" font-size="15" fill="var(--ink)">RNA primeri</text>
    <circle cx="290" cy="362" r="6" fill="var(--c1)"/><text x="304" y="368" font-size="15" fill="var(--ink)">stabilizan protein</text>
    <text x="20" y="392" font-size="15" fill="var(--ink-2)">III: DNA polimeraz III</text>
  </svg>
```

Primerler bu düzenin zorunlu parçasıdır. Kesintisiz iplikçikte başlangıç için bir 3'-OH ucu yeterliyken, kesintili iplikçikte her Okazaki fragmenti yeni bir başlangıç ister, dolayısıyla her birine ayrı primer gerekir. Primerler RNA'dan yapıldığı için de DNA'da kalamaz. Söküldüklerinde arkalarında boşluklar bırakırlar; boşluk DNA ile doldurulur, ama komşu iki parça hâlâ birbirine bağlı değildir. Aradaki son bağı kurmak ligazın işidir.

```adimlar
baslik: Kesintili iplikçik nasıl tamamlanır?
adimlar:
  - ad: Hazırlık
    metin: "Giraz, helikaz ve stabilizan proteinler halkasal DNA'yı senteze hazırlar."
  - ad: Primer
    metin: "Primaz, kesintili sentezin olacağı iplikçiğe bağlanır ve **50-100 nükleotidlik primerleri** yapar. Her primer bir 3'-OH ucu sunar ve polimeraz III için basamak olur."
  - ad: Okazaki fragmenti
    metin: "Polimeraz III bu basamaktan başlayıp **1000-2000 nükleotidlik** DNA parçasını sentezler."
  - ad: Primerin çıkarılması
    metin: "Polimeraz I, **5' → 3' ekzonükleaz** aktivitesiyle RNA primerini uzaklaştırır. Son üründe RNA kalmamalıdır."
  - ad: Boşluğun doldurulması
    metin: "Primerin bıraktığı boşluğu yine polimeraz I DNA ile doldurur."
  - ad: Birleştirme
    metin: "Son bağı **DNA ligaz** kurar. İki DNA parçası birleşir, yeni iplikçik tamamlanır."
```

:::onemli Tek cümlede kesintili sentez
Polimeraz yalnızca 5' → 3' yönünde çalıştığı ve iplikçikler antiparalel olduğu için, iki iplikçikten biri Okazaki fragmentleri hâlinde kopyalanır.
:::

:::dikkat Polimeraz I ile III'ü karıştırma
**III** asıl kopyalamayı yapar. **I** ise işi bitirir: primeri söker, boşluğu doldurur, hatayı düzeltir. Ligaz ne sentez yapar ne söker, yalnızca birleştirir.
:::

## Dönen çember (rolling circle) replikasyonu

Halkasal DNA moleküllerinin çoğalmasını açıklamak için geliştirilen ikinci model **dönen çember** modelidir. Bazı hayvan virüslerinde, fajlarda ve plazmidlerde görülür. Konjugasyonda plazmidin alıcı hücreye geçişi de bu yolla olur: verici, plazmidini hem elinde tutar hem karşıya aktarır.

Slaytta bu modelde de sentezin bir noktadan başlayıp iki ters yöne ilerlediği yazılıdır. Basamaklar ise şöyledir:

```adimlar
baslik: Dönen çember replikasyonunun basamakları
adimlar:
  - ad: Başlatma
    metin: "Süreç kapalı halkasal DNA üzerinde başlar. Bu DNA artı (+) ve eksi (−) ipliklerden oluşur. Replikasyonu, plazmid veya faj DNA'sının kendi kodladığı bir **başlangıç proteini** başlatır."
  - ad: Çentik
    metin: "**Endonükleaz** artı iplikte bir çentik açar."
  - ad: Uzama
    metin: "Çentikte serbest kalan **3'-OH ucu primer görevi** görür. DNA polimeraz III bu uca nükleotid ekler ve sentez başlar."
  - ad: Kalıp
    metin: "Çentik açılmamış iplik kalıp olarak kullanılır. Replikasyon halka boyunca sürer, eski artı iplik doğrusal bir DNA olarak ayrılır."
  - ad: Kesim
    metin: "Oluşan doğrusal DNA, halkasal DNA'dan **nükleazla** kesilir."
  - ad: Kapanma
    metin: "Kopan parça halkalaşır, çentiği **ligaz** kapatır."
```

```svg
baslik: Dönen çember
aciklama: Artı iplikte çentik açılır, 3' ucuna nükleotid eklendikçe eski iplik 5' ucundan sıyrılıp uzar, sonunda kesilir ve halkalaşır.
kod: |
  <svg viewBox="0 0 520 200">
    <g fill="none" stroke-width="5"><circle cx="76" cy="88" r="46" stroke="var(--c5)"/><path d="M82 28A60 60 0 1 1 68 28" stroke="var(--c1)"/></g>
    <text x="76" y="16" text-anchor="middle" font-size="15" fill="var(--ink)">çentik</text>
    <path d="M148 88H176M168 80L178 88L168 96" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <g fill="none" stroke-width="5"><circle cx="252" cy="88" r="46" stroke="var(--c5)"/><path d="M252 28A60 60 0 1 1 194 104" stroke="var(--c3)"/><path d="M194 104A60 60 0 0 1 238 30C262 14 300 12 330 18" stroke="var(--c1)" class="anim-akis"/></g>
    <text x="336" y="24" font-size="16" font-weight="700" fill="var(--ink)">5'</text>
    <text x="252" y="86" text-anchor="middle" font-size="15" fill="var(--ink)">kalıp</text><text x="252" y="105" text-anchor="middle" font-size="15" fill="var(--ink)">iplik</text>
    <path d="M330 88H358M350 80L360 88L350 96" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <g fill="none" stroke-width="5"><circle cx="410" cy="58" r="26" stroke="var(--c5)"/><circle cx="410" cy="58" r="35" stroke="var(--c3)"/><circle cx="474" cy="122" r="26" stroke="var(--c3)"/><circle cx="474" cy="122" r="35" stroke="var(--c1)"/></g>
    <rect x="10" y="180" width="22" height="8" fill="var(--c1)"/><text x="40" y="190" font-size="15" fill="var(--ink)">eski artı iplik</text><rect x="176" y="180" width="22" height="8" fill="var(--c3)"/><text x="206" y="190" font-size="15" fill="var(--ink)">yeni sentez</text><rect x="326" y="180" width="22" height="8" fill="var(--c5)"/><text x="356" y="190" font-size="15" fill="var(--ink)">eksi iplik (kalıp)</text>
  </svg>
```

```sirala
baslik: Dönen çemberi sırala
ogeler: [Endonükleaz artı iplikte çentik açar, "3'-OH ucuna nükleotid eklenir", Doğrusal DNA halkadan nükleazla kesilir, Kopan parça halkalaşır, Ligaz çentiği kapatır]
```

```karsilastir
baslik: İki replikasyon modeli
sutunlar: [Kromozom replikasyonu, Dönen çember]
satirlar:
  - { ozellik: Nerede görülür, degerler: [Bakteri kromozomu, "Bazı hayvan virüsleri, fajlar ve plazmidler"] }
  - { ozellik: Başlatan olay, degerler: ["Orijinde iplikçiklerin ayrılması", "Endonükleazın çentik açması"] }
  - { ozellik: "3'-OH ucunun kaynağı", degerler: [Primazın yaptığı RNA primeri, "Çentikte serbest kalan uç"] }
  - { ozellik: Sentezi yapan enzim, degerler: [DNA polimeraz III, DNA polimeraz III] }
  - { ozellik: Son bağlayan enzim, degerler: [Ligaz, Ligaz] }
```

:::ozet Bölüm özeti
Replikasyon semikonservatiftir, orijinden başlayıp iki yöne ilerler. Giraz ve helikaz DNA'yı açar, stabilizan proteinler açık tutar, primaz primer yapar, polimeraz III sentezler, polimeraz I primeri söküp boşluğu doldurur, ligaz birleştirir. Plazmid ve fajlar dönen çemberle de çoğalabilir.
:::
