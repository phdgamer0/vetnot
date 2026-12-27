---
baslik: Bakterilerde üreme ve üremenin ölçülmesi
ozet: İkiye bölünmenin aşamaları, sıvı ve katı besiyerinde üreme, jenerasyon süresi hesabı ve bakteri sayma yöntemleri.
grup: Üreme ve mikrop kontrolü
sure: 32
slaytlar: "210-252"
hedefler:
  - İkiye bölünmenin aşamalarını ve divizomun görevini açıklayabilmek
  - Üreme eğrisinin dört dönemini özellikleriyle yorumlayabilmek
  - Jenerasyon sayısını ve süresini hesaplayabilmek
  - Kemostat ile senkron kültürün amacını ayırabilmek
  - S, R ve M tipi kolonileri ve koloni incelemesinde bakılan özellikleri tanımlayabilmek
  - Doğrudan ve dolaylı ölçüm yöntemlerini karşılaştırabilmek
---

## Bir hücreden iki hücre

Bakteri **ortadan ikiye bölünerek** çoğalır. Bu, basit bir eşeysiz işlemdir. Bölünmeden önce hücre büyür; yapıları ve bileşenleri düzenli olarak artar. Bölünmeler art arda geldiği için sayı **logaritmik** yükselir: 1, 2, 4, 8... Genel ifadesi **2ⁿ**'dir; *n* bölünme sayısıdır.

```svg
baslik: İkiye bölünmenin aşamaları
aciklama: Kromozom kopyalanır, kopyalar uzaklaşır, Fts halkası oluşur, zar ve duvar içe kıvrılır, iki kardeş hücre ayrılır.
kod: |
  <svg viewBox="0 0 520 470">
    <g stroke="var(--c2)" stroke-width="4" fill="var(--c2-soft)">
      <rect x="30" y="20" width="130" height="56" rx="28"/>
      <rect x="24" y="106" width="142" height="56" rx="28"/>
      <rect x="14" y="192" width="162" height="56" rx="28"/>
      <path d="M36 278 H78 Q92 278 95 292 Q98 278 112 278 H154 A28 28 0 0 1 154 334 H112 Q98 334 95 320 Q92 334 78 334 H36 A28 28 0 0 1 36 278Z"/>
      <rect x="4" y="384" width="88" height="56" rx="28"/><rect x="100" y="384" width="88" height="56" rx="28"/>
    </g>
    <g fill="none" stroke="var(--c4)" stroke-width="4">
      <path d="M78 48 q8 -16 18 0 t18 0 q-6 14 -18 6 t-18 -6"/>
      <path d="M62 134 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/><path d="M98 134 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/>
      <path d="M32 220 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/><path d="M126 220 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/>
      <path d="M32 306 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/><path d="M126 306 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/>
      <path d="M32 412 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/><path d="M128 412 q8 -16 16 0 t16 0 q-6 14 -16 6 t-16 -6"/>
    </g>
    <g stroke="var(--c5)" stroke-width="6"><path d="M95 194V246" stroke-dasharray="5 4"/><path d="M95 294V318"/></g>
    <g fill="var(--ink)" font-size="17" font-weight="600"><text x="206" y="44">1. Kromozom hücrenin ortasında</text><text x="206" y="130">2. DNA replike olur</text><text x="206" y="214">3. Kromozomlar uzaklaşır</text><text x="206" y="300">4. Halka daralır, septum oluşur</text><text x="206" y="408">5. Bölünme tamamlanır</text></g>
    <g fill="var(--ink-2)" font-size="15"><text x="206" y="66">Hücre boyu artar</text><text x="206" y="152">İki kopya hazırdır</text><text x="206" y="236">Ortada Fts protein halkası kurulur</text><text x="206" y="322">Zar ve duvar içe kıvrılır</text><text x="206" y="430">İki kardeş hücre ayrılır</text></g>
  </svg>
```

### Neler nasıl paylaşılır?

Bölünme sırasında hücrenin içeriği aynı kurala göre dağılmaz:

- **Sitoplazma rasgele** ayrılır, içindeki bileşenler iki kardeş hücreye dağılır.
- **DNA rasgele değil, eşit** paylaşılır. Her hücre tam bir genetik kopya almak zorundadır.
- **Peptidoglikan**, sentezlendiği sabit yerleşime uygun biçimde ayrılır.

Bu farkın mantığı açıktır. Sitoplazmada her bileşenden çok sayıda bulunur, rasgele dağıtılsa da iki hücreye yeterince düşer. DNA ise bölünmeden hemen önce yalnızca iki kopyadır; biri bir hücreye, öbürü öteki hücreye gitmezse yavru hücre yaşayamaz.

### Fts proteinleri ve divizom

Hücre tam boyuna ulaşırken yeni replike olmuş kromozomlar birbirinden ayrılır. Bu sırada hücrenin ortasında, bölünme düzleminde **Fts proteinleri** adlı bir grup protein etkileşerek bir **halka** kurar. Bu proteinlerin oluşturduğu bölünme aygıtına **divizom** denir. Divizomdaki proteinlerin yeni membranı ve peptidoglikanı sentezlediği düşünülür. Halka daraldıkça zar ve duvar içe doğru büyür, iki hücreyi ayıran **septum** oluşur.

![Bölünen bir bakterinin elektron mikroskobundaki kesiti: iki yandan içe doğru ilerleyen septum görülüyor](mikrobiyoloji/a-bolunme-em.webp)

```sirala
baslik: Bölünmenin sırası
ogeler: [Hücre boyca büyür, DNA replike olur, Kromozomlar birbirinden uzaklaşır, Fts halkası kurulur, Septum oluşur, İki kardeş hücre ayrılır]
```

## Sıvı besiyerinde üreme

Bakteriler en uygun koşullarda sıvı besiyerinde katı besiyerindekinden **daha çabuk** ürer. Üreme hızı türe özgü, genetik bir özelliktir; ama besiyerinin bileşiminden ve öbür çevre koşullarından da etkilenir.

Laboratuvarda uygun koşullarda üreyen bir popülasyon düzenli aralıklarla ikiye katlanır. Canlı bakteri sayısının logaritması zamana karşı çizilirse dört dönemli **üreme eğrisi** ortaya çıkar:

```grafik
tur: cizgi
baslik: Üreme eğrisi
birim: log canlı hücre/ml
x: [0, 6, 12, 18, 24, 30, 36, 42]
seriler:
  - { ad: Canlı bakteri, veri: [1, 1, 3, 6, 9, 9, 6, 1] }
not: "Yatay eksen saattir. 0-8. saat latent, 8-24 logaritmik, 24-30 durma, 30-42 ölme dönemidir."
```

### 1. Latent dönem

Besiyerine yeni ekilen bakterilerde üreme **gözlenmez**. Ama hücre boş durmaz: Metabolizma artmıştır, gerekli enzimler ve öbür maddeler sentezlenir. Bakteri ortama uyum sağladıktan sonra bölünmeye başlar. Dönemin uzunluğu koşullara bağlıdır.

Eğrinin yatay görünmesi bu yüzden yanıltıcıdır: Sayı sabittir, hücrenin içi ise çok hareketlidir.

### 2. Logaritmik dönem

Bakteriler türlerine özgü jenerasyon süresinde bölünür, eğri dik biçimde yükselir. Hücreler fizyolojik olarak **çok aktiftir**; aynı nedenle fiziksel ve kimyasal etkenlere **çok duyarlıdır**.

### 3. Durma dönemi

Üreme kendi ortamını bozar. Besin maddeleri azalır, metabolizma artıkları ve toksik maddeler birikir, ozmotik basınç ve yüzey gerilimi değişir. Üreme yavaşlar. Popülasyon sayısı **bir süre değişmez**, sonra azalmaya başlar. Bu dönemde bütün hücreler durmuş değildir; bir kısmı bölünmeyi sürdürür, yeni oluşanlar ölenleri dengeler.

Durma dönemi uzarsa bakteriler değişir:

- **Morfoloji:** Biçimleri bozulur (**involüsyon formları**).
- **Kültür özellikleri:** R formları artar.
- **Fizyoloji:** Boyanma tepkimeleri ve pigment oluşumu değişir.

:::klinik Eski kültürle çalışma
Beklemiş bir kültürde bakterinin biçimi ve boyanması değişebilir. Bir preparatı değerlendirirken kültürün yaşını da hesaba kat: beklenmedik bir biçim ya da renk, durma döneminin uzamasından kaynaklanıyor olabilir.
:::

### 4. Ölme dönemi

Ölümler başlar, canlı sayısı azalır. Azalma da artış gibi **logaritmiktir**. Yine de bütün bakteriler ölmeyebilir.

```widget
ad: mikrobiyoloji/UremeHesabi
```

## Jenerasyon süresi

**Jenerasyon süresi**, bir hücrenin bölünmesi ya da bir popülasyonun ikiye katlanması için geçen zamandır. Bakteriden bakteriye çok değişir: 12 dakikadan 24 saate kadar, hatta daha uzun olabilir. Besiyeri de sonucu değiştirir. *Streptococcus lactis* sütte 26, laktozlu buyyonda 48 dakikada ikiye katlanır.

| Bakteri | Besiyeri | Jenerasyon süresi (dakika) |
|---|---|---|
| *Escherichia coli* | Glukoz-tuzlar | 17 |
| *Bacillus megaterium* | Sukroz-tuzlar | 25 |
| *Streptococcus lactis* | Süt | 26 |
| *Streptococcus lactis* | Laktozlu buyyon | 48 |
| *Staphylococcus aureus* | Kalp infüzyon buyyonu | 27-30 |
| *Lactobacillus acidophilus* | Süt | 66-87 |
| *Rhizobium japonicum* | Mannitol-tuzlar-maya ekstraktı | 344-461 |
| *Mycobacterium tuberculosis* | Sentetik | 792-932 |
| *Treponema pallidum* | Tavşan testisi | 1.980 |

### Nasıl hesaplanır?

Formüldeki harfler: **A** başlangıçtaki, **B** sondaki bakteri sayısı; **T** geçen süre; **N** jenerasyon sayısı; **G** jenerasyon süresi.

- **N = (log B - log A) / log 2**
- **G = T / N**
- İkisi birleşince: **G = T × log 2 / (log B - log A)**

```adimlar
baslik: Çözümlü örnek
adimlar:
  - ad: Verilenler
    metin: "Bir kültür 960 dakikada 10³ bakteriden 10⁹ bakteriye ulaşıyor. log A = 3, log B = 9, log 2 = 0,3."
  - ad: Jenerasyon sayısı
    metin: "N = (9 - 3) / 0,3 = **20**. Popülasyon 20 kez ikiye katlanmıştır."
  - ad: Jenerasyon süresi
    metin: "G = 960 / 20 = **48 dakika**."
  - ad: Yorum
    metin: "Bakteri her 48 dakikada bir ikiye katlanıyor. Tablodaki *S. lactis*'in laktozlu buyyondaki değeriyle aynıdır."
```

## Devamlı ve senkron kültür

### Kemostat

Kapalı bir şişede logaritmik dönem kısa sürer, çünkü besin tükenir ve artık birikir. Bakterileri bu dönemde tutmak için bu iki sorunu ortadan kaldırmak gerekir. **Kemostat** tam olarak bunu yapar: **devamlı hücre kültürü** sağlayan açık bir sistemdir. Taze besin sürekli eklenir, atıklar sürekli uzaklaştırılır. Hücreler sabit bir biyokütle derişiminde **log fazında** kalır.

```svg
baslik: Kemostatın çalışması
aciklama: Taze besiyeri bir vana üzerinden kültür kabına damlar, fazla kültür toplama kabına taşar; kaba süzülmüş hava verilir.
kod: |
  <svg viewBox="0 0 520 400">
    <g fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3">
      <path d="M60 60 H180 V150 Q180 164 166 164 H74 Q60 164 60 150Z"/>
      <path d="M196 256 H296 V330 Q296 362 246 362 Q196 362 196 330Z"/>
      <path d="M380 326 H470 V360 Q470 372 458 372 H392 Q380 372 380 360Z"/>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="3">
      <path d="M60 60 V40 H180 V60"/><path d="M196 256 V212 H296 V256"/><path d="M380 326 V282 H470 V326"/>
      <path d="M150 164 V184 H232 V212"/><path d="M296 262 H340 V240 H424 V282"/><path d="M20 232 H214 V340"/>
    </g>
    <g fill="none" stroke="var(--c5)" stroke-width="4" class="anim-akis"><path d="M150 166 V184 H232 V250"/><path d="M296 262 H340 V240 H424 V320"/></g>
    <rect x="180" y="172" width="22" height="24" rx="5" fill="var(--c4)"/>
    <rect x="96" y="222" width="34" height="20" rx="5" fill="var(--c2)"/>
    <g fill="var(--c1)"><circle cx="230" cy="290" r="4"/><circle cx="262" cy="282" r="4"/><circle cx="246" cy="312" r="4"/><circle cx="272" cy="318" r="4"/><circle cx="234" cy="336" r="4"/><circle cx="260" cy="342" r="4"/><circle cx="280" cy="296" r="4"/></g>
    <g fill="var(--ink)" font-size="16"><text x="78" y="118">Taze besiyeri</text><text x="212" y="178">Kontrol vanası</text><text x="20" y="266">Süzülmüş hava</text><text x="306" y="312">Kültür</text><text x="306" y="331">kabı</text><text x="372" y="394">Toplama kabı</text></g>
  </svg>
```

Kullanım alanları şunlardır:

- Belirli bir hızda üreyen, log fazındaki hücreler için sabit kaynak oluşturmak
- Doğadakine benzer biçimde, çok düşük besin derişiminde üremeyi incelemek
- Sucul ortama benzer koşullarda mikroorganizmaların etkileşimini araştırmak
- Gıda ve endüstri mikrobiyolojisi

### Senkron üreme

Olağan bir saf kültürde hücreler aynı anda bölünmez; bir kısmı bölünürken bir kısmı henüz olgunlaşır. **Senkron üremede** amaç hepsinin aynı anda bölünmesidir. Bunun için üreme kısa süre durdurulur, sonra birden serbest bırakılır. Örneğin kültür **15 °C'de 15-20 dakika** tutulur, ardından birden **37 °C'ye** alınır.

:::dikkat Kemostat ve senkron kültür
**Kemostat** hücreleri uzun süre log fazında **tutar**. **Senkron kültür** hücrelerin bölünmesini aynı ana **denk getirir**. Biri süreyi, öbürü eş zamanlılığı çözer.
:::

## Katı besiyerinde üreme

Katı besiyerinde koşullar daha sınırlıdır, bu yüzden üreme kısıtlanır:

- Besin maddeleri bakteriye ancak difüzyonla ulaşır, bu zorlaşır.
- Hücre metabolik artıklarını ve toksik maddeleri uzaklaştıramaz.
- Üreyen öbür koloniler beslenme alanını daraltır.

Yoğun üremenin olduğu yerde koloniler **daha küçüktür**, birbirine bitişen koloniler gelişemez.

:::bilgi Etüvde iki pratik kural
**Petri kutusu ters çevrilir.** Böylece koloninin altındaki bakteriler basınçtan etkilenmez.
**Etüve bir kap su konur.** İnkübasyon ısısı besiyerinden su kaybettirir; su kabı ortamı nemli tutar.
:::

### Koloni ne zaman görünür?

Gözle görülür koloninin oluşma süresi türe özgüdür:

```grafik
tur: cubuk
baslik: Gözle görülür koloni oluşma süresi
birim: gün
x: ["E. coli, S. aureus", "Salmonella Enteritidis", "Brucella abortus, mikoplazmalar", "M. tuberculosis"]
seriler:
  - { ad: En az, veri: [1, 2, 4, 15] }
  - { ad: En çok, veri: [1, 2, 5, 20] }
```

Bu fark jenerasyon süreleriyle uyumludur. *E. coli* 17 dakikada, *M. tuberculosis* 792-932 dakikada ikiye katlanır; ilki 24 saatte, ikincisi 15-20 günde koloni verir.

### Koloni nasıl incelenir?

Koloninin rengi, kokusu, yapısı, biçimi, büyüklüğü, parlaklığı, besiyerine yapışması ve hemoliz yapıp yapmaması incelenir. Bu özellikler cinse ve türe bağlıdır, ama besiyeri ve çevre koşullarıyla da değişir.

| Özellik | Seçenekler |
|---|---|
| Şekil ve büyüklük | Yuvarlak, düzensiz, nokta biçiminde (ince) |
| Sınır | Bütün (düzgün), dalgalı, loblu |
| Yükseklik | Konveks, düz, kabarık |
| Renk | Pigmentli ya da pigmentsiz, opak ya da saydam, parlak ya da mat |
| Yapı | Nemli, mukoid, kuru |

Kolonilerin üç temel tipi vardır: **S** (*smooth*, düzgün), **R** (*rough*, pürüzlü) ve **M** (mukoid, sümüksü).

![S tipi koloniler: küçük, düzgün](mikrobiyoloji/a-s-koloni.webp)
![R tipi koloniler: kenarları pürüzlü](mikrobiyoloji/a-r-koloni.webp)

![M tipi koloniler: sümüksü, kabarık](mikrobiyoloji/a-m-koloni.webp)
![Kanlı agarda farklı koloniler](mikrobiyoloji/a-kanli-agar.webp)

## Üreme nasıl ölçülür?

Üremeyi izlemek için üç şeyden birine bakılır: hücre **sayısındaki**, kültürün **bulanıklığındaki** (türbidite) ya da bir hücre **bileşeninin miktarındaki** değişikliğe. Yöntemler ikiye ayrılır. **Doğrudan ölçümde** hücre ya da koloni sayılır; **dolaylı ölçümde** hücre kütlesi veya etkinliği ölçülür, sayı buradan tahmin edilir.

```agac
baslik: Ölçüm yöntemleri
kok:
  ad: Üremenin ölçülmesi
  alt:
    - ad: Doğrudan
      alt:
        - ad: Elektronik sayıcı
          not: Canlı ve ölüyü ayırmaz
        - ad: Sayma kamarası
          not: Kolay, ucuz, hızlı
        - ad: Filtrede fluoresan sayım
          not: Bazı boyalar canlıyı ölüden ayırır
        - ad: Plak yöntemi
          not: Canlı sayımı, sonuç cfu
        - ad: Membran filtrasyon
          not: Canlı sayımı, örneği yoğunlaştırır
    - ad: Dolaylı
      alt:
        - ad: Kuru ve yaş ağırlık
        - ad: Hücre bileşeni miktarı
          not: Protein, DNA, ATP, klorofil
        - ad: Türbidometri
          not: Spektrofotometre
        - ad: Metabolik aktivite
```

### Doğrudan ölçümler

**Elektronik sayıcılar** hızlı ve kolaydır, ama canlı hücreyi ölüden ayıramaz. Büyük mikroorganizmalar ve kan hücreleri için uygundur, prokaryotlar için uygun değildir.

**Sayma kamarası**, üzerinde bölmeli kareler bulunan özel bir lamdır. Bilinen hacimdeki hücreler karelerde sayılır. Kolay, ucuz ve hızlıdır; hem ökaryotlarda hem prokaryotlarda kullanılır.

**Membran filtrede doğrudan sayım:** Hücreler, koyu arka plan sağlayan özel bir membrandan süzülür ve fluoresan boyalarla boyanır. Bakteri sayımı için elverişlidir. Bazı boyalar canlı ve ölü hücreleri ayırt ettirir.

**Plak yöntemi** yalnızca **canlı** hücreleri sayar, çünkü ancak canlı hücre koloni oluşturur. Sonuç **koloni oluşturan birim (cfu)** olarak verilir. Koloniler Quebec koloni sayıcısı ile görüntülenip sayılabilir.

```akis
baslik: Plak yöntemiyle sayım
yon: yatay
dugumler:
  - ad: Sulandırma ve ekim
    not: Uygun katı besiyerine
    ok: inkübasyon
  - ad: Kolonileri sayma
    ok: sulandırma oranı
  - ad: Hücre sayısını hesaplama
    not: cfu
```

Basit ve duyarlıdır; gıda, su ve topraktaki canlı mikroorganizmaları saymada sık kullanılır. Zayıf yanı kümelerdir: Bir arada duran hücreler tek koloni yapar, sayı olduğundan az çıkar.

**Membran filtrasyon** seyrek örnekler için geliştirilmiştir. Yüzme havuzu suyu gibi az bakteri içeren bir örnekten birkaç damla ekmek yetmez; bakterileri yoğunlaştırmak gerekir:

```adimlar
baslik: Membran filtrasyon
adimlar:
  - ad: Süzme
    metin: Bilinen hacimdeki sıvı ya da hava, vakumla membran filtreden (0,45 µm) geçirilir. Bakteriler filtrede kalır.
  - ad: Aktarma
    metin: Filtre uygun bir katı besiyerinin üzerine konur.
  - ad: İnkübasyon
    metin: Örneğin 24 saat inkübe edilir.
  - ad: Sayma
    metin: Koloni sayısı, süzülen hacimdeki **canlı** hücre sayısını verir.
```

### Dolaylı ölçümler

**Kuru ve yaş ağırlık** zaman alır, çok duyarlı değildir.

**Belirli bir hücre bileşeninin miktarı** (protein, DNA, ATP, klorofil) ölçülebilir. Bu yöntem ancak bileşenin miktarı **her hücrede sabitse** işe yarar.

**Türbidometri** hızlı, kolay ve duyarlıdır. Spektrofotometrede kültürün içinden ışık geçirilir. Bakteri çoğaldıkça kültür bulanıklaşır, ışığı daha çok saçar ve dedektöre daha az ışık ulaşır.

```svg
baslik: Bulanıklık ölçümünün mantığı
aciklama: Seyrek kültürden dedektöre çok, yoğun kültürden az ışık ulaşır.
kod: |
  <svg viewBox="0 0 520 330">
    <g fill="var(--c3)"><path d="M20 46 A32 32 0 0 1 20 110Z"/><path d="M20 206 A32 32 0 0 1 20 270Z"/></g>
    <g fill="var(--c5-soft)" stroke="var(--ink-2)" stroke-width="3"><rect x="180" y="30" width="60" height="100" rx="26"/><rect x="180" y="190" width="60" height="100" rx="26"/></g>
    <g fill="var(--c1)"><circle cx="200" cy="66" r="4"/><circle cx="220" cy="92" r="4"/><circle cx="204" cy="112" r="4"/>
    <circle cx="194" cy="214" r="4"/><circle cx="208" cy="222" r="4"/><circle cx="224" cy="214" r="4"/><circle cx="196" cy="234" r="4"/><circle cx="212" cy="240" r="4"/><circle cx="228" cy="232" r="4"/><circle cx="200" cy="254" r="4"/><circle cx="216" cy="258" r="4"/><circle cx="228" cy="250" r="4"/><circle cx="204" cy="272" r="4"/><circle cx="220" cy="276" r="4"/></g>
    <g stroke="var(--c3)" stroke-width="3" fill="none" class="anim-akis"><path d="M60 62H176M60 78H176M60 94H176"/><path d="M244 62H336M244 78H336M244 94H336"/><path d="M60 222H176M60 238H176M60 254H176"/><path d="M244 238H336"/><path d="M244 222L300 184M244 254L300 292"/></g>
    <g fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"><rect x="342" y="48" width="26" height="60" rx="6"/><rect x="342" y="208" width="26" height="60" rx="6"/></g>
    <g fill="var(--ink)" font-size="17" font-weight="600"><text x="382" y="74">Çok ışık</text><text x="382" y="234">Az ışık</text></g>
    <g fill="var(--ink-2)" font-size="15"><text x="382" y="96">seyrek kültür</text><text x="382" y="256">yoğun kültür</text><text x="14" y="136">Lamba</text><text x="178" y="154">Kültür tüpü</text><text x="318" y="136">Dedektör</text></g>
  </svg>
```

**Metabolik aktivite** üç yoldan izlenir:

1. Kültürde oluşan gaz ya da asit gibi ürünlerin oluşum hızı
2. Oksijen ya da glukoz gibi bir substratın kullanım hızı
3. Bazı boyaların indirgenme hızı: metilen mavisi indirgendiğinde renksizleşir

### Hangi yöntemi seçmeli?

Seçim iki soruya bağlıdır: Yalnızca canlı hücreleri mi saymak istiyorsun? Örneğinde yeterince hücre var mı?

| Yöntem | Güçlü yanı | Sınırı |
|---|---|---|
| Elektronik sayıcı | Hızlı, kolay | Canlıyı ölüden ayırmaz, prokaryota uygun değil |
| Sayma kamarası | Kolay, ucuz, hızlı; ökaryot ve prokaryotta kullanılır | Hücreler tek tek sayılır |
| Fluoresan boyayla filtrede sayım | Bakteri için elverişli, uygun boya canlıyı ayırır | Özel membran ve boya ister |
| Plak yöntemi | Canlı sayısını verir, basit ve duyarlı | Kümeler yanlış sayıma yol açar |
| Membran filtrasyon | Canlı sayısını verir, seyrek örneği yoğunlaştırır | İnkübasyon gerekir |
| Kuru ve yaş ağırlık | Kütleyi doğrudan verir | Zaman alır, az duyarlıdır |
| Hücre bileşeni | Protein, DNA, ATP ya da klorofille çalışılır | Hücre başına miktar sabit olmalı |
| Türbidometri | Hızlı, kolay, duyarlı | Sayıyı tahmin yoluyla verir |

```gruplandir
baslik: Yöntem neyi sayar?
gruplar:
  Yalnız canlı hücre: [Plak yöntemi, Membran filtrasyon ve inkübasyon]
  Canlı ve ölüyü ayırmaz: [Elektronik sayıcı]
  Dolaylı ölçüm: [Türbidometri, Kuru ağırlık, ATP miktarı, Metilen mavisi indirgenmesi]
```

:::ozet Bölümün özü
Bakteri 2ⁿ ile çoğalır; bölünmeyi Fts halkası ve septum yürütür. Üreme eğrisi latent, logaritmik, durma ve ölme dönemlerinden geçer. N = (log B - log A) / log 2 ve G = T / N. Canlı sayısı için plak ve membran filtrasyon, hızlı sonuç için türbidometri kullanılır.
:::
