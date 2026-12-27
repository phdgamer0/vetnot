---
baslik: Sindirime giriş, tükürük ve mide
ozet: Sindirim kanalının görevleri, türlerin beslenme biçimleri, besinin ağza alınması, tükürük ve mide salgıları.
grup: Sindirim sistemi
sure: 22
slaytlar: "1-27"
hedefler:
  - Sindirim, emilim, sentez ve ekskresyon görevlerini ayırt edebilmek
  - Ruminant ve tek tırnaklı herbivorların besinden yararlanma biçimini karşılaştırabilmek
  - Türlerin besini ve suyu ağza alma yollarını sıralayabilmek
  - Tükürük bezlerini, salgı tiplerini ve türlere göre günlük miktarları bilmek
  - Mide bezlerindeki hücreleri salgılarıyla eşleştirebilmek
  - HCl yapımını, müsinin koruyucu görevini ve renninin sütü nasıl pıhtılaştırdığını açıklayabilmek
---

## Sindirim nedir, kanal ne iş yapar?

Besin ağza alındığı anda uzun bir yolculuk başlar. Bu yolculuğun basamakları sırasıyla **prehensiyon** (besinin ağza alınması), **mastikasyon** (çiğneme), **deglütisyon** (yutma), enzimlerle küçük moleküllere parçalanma ve **emilimdir**. Emilemeyen artık en sonda vücuttan atılır.

Önce **mekanik sindirim** gelir: çiğneme besini küçük parçalara ayırır. Ardından **kimyasal sindirim** başlar: enzimler bu parçaları su katarak (hidroliz) moleküllere böler. Besin ancak bu küçük moleküllere indiğinde vücut hücrelerine girebilir.

```akis
baslik: Besinin izlediği yol
yon: yatay
dugumler:
  - ad: Alım
    not: prehensiyon, çiğneme, yutma
    ok: mekanik parçalanma
  - ad: Sindirim
    not: enzimlerle hidroliz, kimyasal parçalanma
    ok: küçük moleküller
  - ad: Emilim
    not: besin molekülleri vücut hücrelerine girer
    ok: kalan artık
  - ad: Atılım
    not: sindirilmeyen madde uzaklaştırılır
```

Sindirim kanalının dört temel görevi vardır:

| Görev | Ne yapar? | Nasıl? |
|---|---|---|
| **Sindirim** | Besini, emilip kana geçebilecek kadar küçük moleküllere böler | Çiğnemeyle mekanik, HCl ve enzimlerle kimyasal parçalanma |
| **Emilim** | Besin moleküllerini sindirim kanalı zarlarından kana geçirir | Pasif difüzyon ve aktif transport |
| **Sentez** | Yeni madde yapar | Protein, yağ asidi, nişasta ve vitamin sentezi |
| **Ekskresyon** | Atıkları vücuttan uzaklaştırır | Safrayla toksinler, rektumla Ca, Mg, P |

Bu dört görevi birbirine karıştırmamak için yöne bak. Sindirimde madde **kanalın içinde** küçülür. Emilimde kanaldan **kana** geçer. Ekskresyonda ise ters yön söz konusudur: vücudun istemediği madde kanala verilir ve dışkıyla uzaklaşır. Emilimin bir bölümü enerji istemeyen pasif difüzyonla, bir bölümü enerji harcayan aktif transportla olur.

## Beslenme biçimleri: herbivor, omnivor, karnivor

Hayvanları neyle beslendiklerine göre üçe ayırırız. **Herbivor** bitkiyle (*herb*: bitki), **omnivor** her şeyle (*omni*: her), **karnivor** etle (*carne*: et) beslenir.

Karnivorlar besini başlıca **kendi enzimleriyle** sindirir ve sindirim kanalları herbivorlarınkinden **kısadır**.

![Otlayan at: tek tırnaklı herbivor](fizyoloji/otlayan-at.webp)
![Kaba yem yiyen sığır: ruminant herbivor](fizyoloji/saman-yiyen-sigir.webp)

### İki herbivor, iki ayrı strateji

At da sığır da bitki yer, ama nişastayı farklı yerde sindirir. Sığırda nişasta rumende mikroorganizmalar tarafından parçalanır ve **uçucu yağ asitlerine (UYA)** dönüşür. Atta ise nişasta ince bağırsakta sindirilir ve glikoz açığa çıkar. Kan glikozunun ruminantta düşük, tek tırnaklıda görece yüksek olması buradan gelir.

İkinci fark, mikroorganizmaların proteinindedir. Her iki hayvanın sindirim kanalında da mikroorganizmalar yaşar ve ölür. Ruminant bu ölü mikroorganizmaları ince bağırsağında sindirir, proteinlerini kendi hesabına kullanır. Tek tırnaklı ise bu proteini sindiremez, dışkıyla kaybeder.

```karsilastir
baslik: Ruminant ve tek tırnaklı
sutunlar: [Ruminant, Tek tırnaklı]
satirlar:
  - { ozellik: Kan glikozu, degerler: [Düşük, Görece yüksek] }
  - { ozellik: Çözünebilir karbonhidratın (nişasta) sindirim yeri, degerler: [Rumen, İnce bağırsak] }
  - { ozellik: Nişastadan elde edilen ürün, degerler: [Uçucu yağ asitleri, Glikoz] }
  - { ozellik: Ölü mikroorganizma proteini, degerler: [İnce bağırsakta sindirilip kullanılır, Sindirilemez ve dışkıyla atılır] }
```

:::bilgi NPN nedir?
**NPN** (*non-protein nitrogen*), protein yapısında olmayan azot demektir. Ruminantı ayrıcalıklı kılan şey, bu azotu verimli biçimde mikrop proteinine çevirebilmesidir.
:::

## Besinin ve suyun ağza alınması

Her tür, ağız yapısına uygun bir yol kullanır. Hangi organın öne çıktığını bilmek konuyu ezberlemeyi kolaylaştırır.

- **Köpek ve kedi:** Yiyeceği tutmak için çoğunlukla ön ayaklarını kullanır. Lokmayı koparıp ağza almayı baş ve çene hareketleri sağlar.
- **At:** Asıl organ duyarlı ve hareketli **dudaklardır**. Otlarken dudaklar geriye çekilir, ot kesici dişlerle tabanından koparılır.
- **İnek ve koyun:** Dudaklar sınırlı hareket eder. Asıl organ **dildir**: uzun, kaba ve hareketli dil otun etrafına sarılır, otu kesici dişler ile damak arasına getirir. Baş hareketiyle ot koparılır.
- **Domuz:** Toprağı burnuyla kazar, yiyeceği **alt dudağının** hareketiyle ağzına alır.

Su içmede de ayrım nettir. Kedi ve köpek suyu diliyle taşır, dilin serbest ucu bir **kepçe** gibi kıvrılır. Diğer hayvanlar suyu **emerek** alır, bunu soluk alma ve dilin kasılması sağlar.

```esles
baslik: Türü, besini alırken öne çıkan yapıyla eşleştir
ciftler:
  - [At, Hareketli dudaklar ve kesici dişler]
  - [Sığır, "Uzun, kaba ve hareketli dil"]
  - [Domuz, Burun ve alt dudak]
  - [Köpek, Ön ayaklar ile baş ve çene hareketi]
```

## Yemek borusu ve düz kasın uyarılması

Yemek borusunda birçok hayvanda boru boyunca **çizgili kas** iplikçikleri bulunur. Bunlar dairesel ya da uzunlamasına tabakalar oluşturur. Düz kastan oluşan bölümlerde **miyenterik sinir pleksusu** vardır. Lokma, ağızdan uzaklaşma yönünde ilerleyen **peristaltik hareketlerle** taşınır. Bu hareketler **birincil** ve **ikincil peristalsis** olarak ikiye ayrılır.

İki kas tipini birbirinden ayırt et: çizgili kas iplikçikleri borunun duvarında iki tabaka hâlinde dizilir (halka biçiminde ve boyuna). Miyenterik pleksus ise yalnızca **düz kaslı** bölümler için söylenir.

Sindirim kanalındaki düz kas hücrelerinin zarında yaklaşık **−50 mV** potansiyel farkı vardır. Bu fark iki biçimde değişir:

1. **Yavaş dalgalar**
2. **Dikensi potansiyeller** (*spike*)

Bu elektriksel etkinlikle birlikte anılan hücreler, hücreler arasında yer alan **Cajal hücreleridir**.

```svg
baslik: Düz kas hücresinde iki tür potansiyel değişimi
aciklama: Yavaş dalgalar zar potansiyelini hafifçe yükseltip alçaltır, dikensi potansiyeller dalganın üzerine binen keskin sıçramalardır. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 250">
    <line x1="70" y1="20" x2="70" y2="215" stroke="var(--line)" stroke-width="2"/>
    <line x1="70" y1="215" x2="505" y2="215" stroke="var(--line)" stroke-width="2"/>
    <line x1="70" y1="160" x2="505" y2="160" stroke="var(--line)" stroke-dasharray="5 5"/>
    <path d="M75 165 C95 165 100 135 120 135 S145 165 165 165 S190 135 210 135 S235 165 255 165 C275 165 280 130 295 128" fill="none" stroke="var(--c1)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M295 128 L302 55 L309 122 L317 50 L325 122 L333 58 L341 130 C350 150 355 165 372 165 C392 165 397 130 410 128 L417 52 L424 122 L432 55 L440 128 C450 150 458 165 480 165 L500 165" fill="none" stroke="var(--c2)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
    <g font-size="15" fill="var(--ink)">
      <text x="4" y="165">−50 mV</text>
      <text x="165" y="112" text-anchor="middle">Yavaş dalgalar</text>
      <text x="368" y="34" text-anchor="middle">Dikensi potansiyeller</text>
      <text x="500" y="238" text-anchor="end" fill="var(--ink-2)">Zaman</text>
    </g>
  </svg>
```

## Tükürük bezleri ve tükürük salgısı

Tükürük üç büyük bez çifti ile yanaktaki küçük bezlerden gelir. Aşağıdaki yüzdeler insandaki paylardır.

| Bez | Salgının niteliği | Pay (insan) |
|---|---|---|
| **Parotis** (yanakta) | Sulu (seröz) | %20 |
| **Submandibular** | Hem seröz hem müköz | %70 |
| **Dil altı** | Müköz, koyu kıvamlı (visköz) | %5 |
| Yanaktaki diğer bezler | – | %5 |

```grafik
tur: pasta
baslik: İnsanda tükürüğün bezlere göre dağılımı
birim: "%"
x: [Submandibular, Parotis, Dil altı, Yanaktaki diğer bezler]
seriler:
  - { ad: Pay, veri: [70, 20, 5, 5] }
```

Salgılanan miktar **çiğnemeye bağlıdır**. Köpek az çiğnediği için tükürüğü de azdır ve yalnızca ıslatmaya yarar. Uzun uzun çiğneyen sığırda günlük miktar 180 litreye çıkabilir.

```grafik
tur: cubuk
baslik: Günlük tükürük miktarı
birim: L/gün
x: [Koyun, At, Sığır]
seriler:
  - { ad: En az, veri: [3, 10, 130] }
  - { ad: En çok, veri: [10, 12, 180] }
not: Köpekte tükürük en az düzeydedir, sayı verilmemiştir.
```

Bezlerin salgısı kıvam bakımından bir dizi oluşturur. Bir uçta **parotisin** sulu salgısı, öteki uçta **dil altı bezinin** koyu ve müköz salgısı vardır. **Submandibular bez** ikisini birden yapar ve insanda toplamın büyük bölümünü tek başına üretir.

### Ruminant neden bu kadar çok tükürük salgılar?

Rumendeki mikroorganizmalar çalışmak için **sulu bir ortam** ister. Oysa ön midelerde salgı bezi yoktur. Gereken sıvıyı tükürük sağlar. Tükürüğün ikinci görevi, mikrobiyal sindirimde ortaya çıkan bol miktardaki **asidi tamponlamaktır**. Bu işi tükürükteki **HCO₃⁻** ve **PO₄** yapar.

İki görevi birleştirince tablo tamamlanır. Fermentasyon asit üretir, asit birikirse mikroorganizmalar zarar görür. Tükürük hem suyu hem tamponu aynı anda getirdiği için sığırın günde 130-180 litre salgılaması israf değil, fermentasyonun koşuludur. Uzun çiğneme de bu salgıyı artırır.

:::onemli Ruminant tükürüğünün iki görevi
1. Ön midelere sulu ortam sağlamak (ön midede salgı bezi yoktur).
2. Fermentasyon asitlerini HCO₃⁻ ve PO₄ ile tamponlamak.
:::

## Mide bezleri ve salgıları

Mide; **H⁺ iyonu, pepsinojen, mukus, HCO₃⁻, intrinsik faktör ve su** salgılar. Mukozadaki bezler bulundukları bölgeye göre üç gruptur: kardiya, fundus ve pilorus bezleri. En karmaşığı fundus bezleridir: aynı bezin içinde mukus, enzim ve asit yapan hücreler yan yana dizilir. Kardiya bezleri yalnızca mukus salgılar. Pilorus bezleri mukusun yanında, asidi yöneten G ve D hücrelerini taşır.

```svg
baslik: Mide bezinin hücreleri
aciklama: Bezin yüzeyinden dibine doğru yüzeysel müköz, kollum, pariyetal, principal ve enteroendokrin hücreler sıralanır.
kod: |
  <svg viewBox="0 0 520 430">
    <rect x="10" y="10" width="190" height="410" rx="14" fill="var(--surface-2)"/>
    <path d="M10 60 H70 C78 60 80 66 80 80 V370 Q80 398 105 398 Q130 398 130 370 V80 C130 66 132 60 140 60 H200" fill="none" stroke="var(--line)" stroke-width="42" stroke-linejoin="round"/>
    <path d="M85 38 Q105 48 125 38 L118 372 Q105 384 92 372 Z" fill="var(--surface)"/>
    <g stroke="var(--surface)" stroke-width="2">
      <rect x="54" y="62" width="34" height="34" rx="6" fill="var(--c4)"/><rect x="122" y="62" width="34" height="34" rx="6" fill="var(--c4)"/>
      <rect x="54" y="100" width="34" height="34" rx="6" fill="var(--c4)"/><rect x="122" y="100" width="34" height="34" rx="6" fill="var(--c4)"/>
      <rect x="54" y="138" width="34" height="34" rx="6" fill="var(--c3)"/><rect x="122" y="138" width="34" height="34" rx="6" fill="var(--c3)"/>
      <rect x="54" y="176" width="34" height="34" rx="6" fill="var(--c3)"/><rect x="122" y="176" width="34" height="34" rx="6" fill="var(--c2)"/>
      <rect x="54" y="214" width="34" height="34" rx="6" fill="var(--c2)"/><rect x="122" y="214" width="34" height="34" rx="6" fill="var(--c2)"/>
      <rect x="54" y="252" width="34" height="34" rx="6" fill="var(--c2)"/><rect x="122" y="252" width="34" height="34" rx="6" fill="var(--c1)"/>
      <rect x="54" y="290" width="34" height="34" rx="6" fill="var(--c1)"/><rect x="122" y="290" width="34" height="34" rx="6" fill="var(--c1)"/>
      <rect x="54" y="328" width="34" height="34" rx="6" fill="var(--c1)"/><rect x="122" y="328" width="34" height="34" rx="6" fill="var(--c5)"/>
      <rect x="66" y="366" width="34" height="34" rx="6" fill="var(--c5)"/><rect x="110" y="366" width="34" height="34" rx="6" fill="var(--c1)"/>
    </g>
    <g stroke="var(--ink-2)" stroke-width="1.5">
      <line x1="158" y1="80" x2="222" y2="54"/><line x1="158" y1="156" x2="222" y2="132"/><line x1="158" y1="214" x2="222" y2="210"/><line x1="158" y1="290" x2="222" y2="288"/><line x1="158" y1="345" x2="222" y2="366"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="228" y="52" font-weight="700">Yüzeysel müköz hücre</text><text x="228" y="73" fill="var(--ink-2)">Mukus (müsin)</text>
      <text x="228" y="130" font-weight="700">Kollum hücresi</text><text x="228" y="151" fill="var(--ink-2)">Müsin</text>
      <text x="228" y="208" font-weight="700">Pariyetal hücre</text><text x="228" y="229" fill="var(--ink-2)">HCl</text>
      <text x="228" y="286" font-weight="700">Principal hücre</text><text x="228" y="307" fill="var(--ink-2)">Pepsinojen, yavruda rennin</text>
      <text x="228" y="364" font-weight="700">Enteroendokrin hücre</text><text x="228" y="385" fill="var(--ink-2)">Gastrin (G hücresi)</text>
    </g>
  </svg>
```

| Bölge | Hücre | Salgı |
|---|---|---|
| **Kardiya bezleri** | Müköz hücreler | Mukus |
| **Fundus bezleri** | Kollum hücresi | Müsin |
| | Principal (prinsipal, esas) hücre | Pepsinojen ve intrinsik faktör, süt emen yavruda ayrıca rennin |
| | Pariyetal hücre | HCl |
| | D hücresi | Somatostatin |
| | Enterokromafin benzeri hücre | Histamin |
| **Pilorus bezleri** | Müköz hücreler | Mukus |
| | G ve D hücreleri | Gastrin ve somatostatin |

:::dikkat İntrinsik faktör hangi hücreden?
Slaytlarda iki farklı bilgi var: metin listesinde intrinsik faktör **principal** hücreye, mide bezi şemasında **pariyetal** hücreye yazılmış. Hangisinin geçerli sayıldığını hocana sor.
:::

```gruplandir
baslik: Hangi bez bölgesi?
gruplar:
  Fundus bezleri: [Pariyetal hücre, Principal hücre, Kollum hücresi, Enterokromafin benzeri hücre]
  Pilorus bezleri: [G hücresi]
  Kardiya bezleri: [Yalnızca mukus salgılayan bezler]
```

## HCl nasıl yapılır ve denetlenir?

Pariyetal hücre asidi hazır almaz, CO₂ ve sudan yola çıkarak kendisi üretir. **Karbonik anhidraz**, CO₂ ile suyu karbonik aside (H₂CO₃) çevirir. Karbonik asit H⁺ ve HCO₃⁻ iyonlarına ayrılır. H⁺ **aktif taşımayla** bez lümenine atılır. HCO₃⁻ ise hücrenin öbür yüzünden doku sıvısına geçer ve karşılığında Cl⁻ hücreye girer. Cl⁻ de lümene geçince HCl tamamlanır. Kana karışan bikarbonatın yarattığı bu alkalileşmeye **alkali dalga** (*alkaline tide*) denir.

Sonuca dikkat et: hücre bir yüzünden **asit**, öbür yüzünden **baz** çıkarır. Mide lümenine verilen her H⁺ için kana bir HCO₃⁻ geçer. Enerji harcanan basamak H⁺'nin lümene pompalanmasıdır, Cl⁻ lümene difüzyonla geçer.

```adimlar
baslik: Pariyetal hücrede HCl yapımı
adimlar:
  - ad: Karbonik asit oluşur
    metin: "Hücre içinde CO₂ + H₂O → **H₂CO₃**. Tepkimeyi **karbonik anhidraz** hızlandırır."
  - ad: Karbonik asit ayrışır
    metin: "H₂CO₃ → **H⁺** + **HCO₃⁻**"
  - ad: H⁺ lümene pompalanır
    metin: "H⁺ mide bezinin lümenine **aktif taşımayla** verilir."
  - ad: Bikarbonat ile klor yer değiştirir
    metin: "HCO₃⁻ doku sıvısına çıkar, karşılığında **Cl⁻** hücreye girer. Kana geçen bikarbonat alkali dalgayı oluşturur."
  - ad: Klor lümene geçer
    metin: "Cl⁻ difüzyonla lümene ulaşır ve H⁺ ile birlikte **HCl** oluşturur."
```

Asit salgısının iki önemli düzenleyicisi mide kaynaklı peptitlerdir:

- **Gastrin** HCl salgısını **artırır**. G hücrelerinden salınır. Asetilkolin ve histamin de aynı yöndeki uyaranlar olarak birlikte anılır.
- **Somatostatin** hem gastrini hem HCl'yi **baskılar**. D hücrelerinden salınır. Mide pH'sı **2'nin altına** düştüğünde salınımı uyarılır. Böylece asit, kendi yapımını frenlemiş olur.

İki peptidin yerini de hatırla: G hücreleri pilorus bezlerinde, D hücreleri hem pilorusta hem fundusta bulunur. Fundustaki enterokromafin benzeri hücreler ise uyaranlardan biri olan histamini salgılar.

```dongu
baslik: Mide asidi kendini nasıl frenler?
merkez: Mide pH'sı
dugumler:
  - { ad: G hücresi, not: "Gastrin salgılar." }
  - { ad: Pariyetal hücre, not: "Gastrinin etkisiyle daha çok HCl salgılar." }
  - { ad: "pH 2'nin altına iner", not: "Artan asit D hücrelerini uyarır." }
  - { ad: D hücresi, not: "Somatostatin salgılar. Somatostatin gastrin ve HCl salgısını baskılar." }
```

## Müsin ve rennin

### Müsin: midenin kalkanı

Mide yüzeyini döşeyen prizmatik hücrelerin granüllerinden çıkan müsin, mide yüzeyini **tamamen örter**. Kardiya ve pilorus bezleri ile fundus bezlerinin kollum hücreleri de müsin salgılar. Müsin, mideyi kimyasal, mekanik ve ısısal etkilere karşı korur. En önemlisi, **HCl ile pepsinin birlikte oluşturduğu sindirici etkiye** karşı kalkan olmasıdır. Salgı alkalidir: **pH 6,8-9,2**. Bu özellik ayrıca önemlidir, çünkü mide içindeki asit mukozaya ulaşmadan önce alkali bir tabakayla karşılaşır.

### Rennin: sütü midede tutan enzim

Rennin principal hücrelerden **prorennin** olarak salgılanır. Genç ruminantların midesinde bulunur, hem sütü pıhtılaştırır hem de proteini parçalayabilir. Sütü pıhtılaştırmanın amacı, sütün mideden geçişini **yavaşlatıp pepsine zaman kazandırmaktır**. Pıhtılaşma iki adımdır: rennin kazeini **suda eriyen** parakazeine çevirir, parakazein **kalsiyumla** birleşince **suda erimeyen** pıhtı oluşur. Pıhtıyı daha sonra pepsin parçalar ve ürünler yeniden suda erir hâle gelir.

```akis
baslik: Sütün pıhtılaşması ve sindirimi
yon: dikey
dugumler:
  - ad: Kazein
    not: sütün ana proteini
    ok: rennin
  - ad: Parakazein + süt albüminozları
    not: parakazein suda erir
    ok: kalsiyum
  - ad: Kalsiyum parakazeinat
    not: suda erimez, süt pıhtısı budur
    ok: pepsin
  - ad: Albümin + paranüklein
    not: "parakazeinin pepsinle ayrılan iki parçası"
    ok: sindirim sürer
  - ad: Peptonlar + paranüklein asidi
    not: suda eriyen son ürünler
```

Sütün türü sonucu değiştirir. **Albüminden zengin** sütler (insan, tek tırnaklılar, karnivorlar) rennin ve pepsinle tamamen sindirilebilir. **Kazeinden zengin** sütler (inek, keçi, manda) ise suda erimeyen bir artık bırakır, buna **psödonüklein** denir. Pepsinin de sütü pıhtılaştırabildiği bildirilmiştir.

```kartlar
baslik: Terim kartları
kartlar:
  - { on: Prehensiyon, arka: Besinin ağza alınması }
  - { on: Mastikasyon, arka: Çiğneme }
  - { on: Deglütisyon, arka: Yutma }
  - { on: NPN, arka: Protein yapısında olmayan azot }
  - { on: Alkali dalga, arka: "HCl yapılırken kana geçen HCO₃⁻'ün yarattığı alkalileşme" }
  - { on: Prorennin, arka: "Renninin principal hücreden salgılanan ilk biçimi" }
  - { on: Psödonüklein, arka: "Kazeinden zengin sütün sindiriminden kalan, suda erimeyen artık" }
```

:::ozet Bölümün özü
Tükürük ruminantta fermentasyonun sıvısını ve tamponunu sağlar. Midede asidi pariyetal, pepsinojeni principal hücre yapar. Gastrin asidi artırır, pH 2'nin altına inince somatostatin frene basar. Müsin mukozayı korur, rennin sütü pıhtılaştırıp pepsine süre kazandırır.
:::
