---
baslik: Hipotalamus, hipofiz ve pineal bez
ozet: Hipotalamusun hipofizi iki ayrı yoldan yönetmesi, geri bildirim, büyüme hormonu, gonadotropinler, prolaktin, ADH, oksitosin ve melatonin.
grup: Endokrin sistem
sure: 38
slaytlar: "262-278, 325-342"
hedefler:
  - Ön ve arka hipofizin hipotalamusla bağlantısını karşılaştırabilmek
  - Salgılatıcı ve baskılayıcı hormonları etkiledikleri ön hipofiz hormonuyla eşleştirebilmek
  - Uzun ve kısa erimli negatif geri bildirimi açıklayabilmek
  - Hormon düzeylerine bakarak bozukluğun yerini belirleyebilmek
  - Büyüme hormonunun metabolik etkilerini ve bozukluklarını anlatabilmek
  - ADH, oksitosin, prolaktin ve melatoninin görev ve düzenlenmesini açıklayabilmek
---

## Komuta zinciri: eksenler

Hipotalamus beyinle endokrin sistemin buluştuğu yerdir. Hipofizi yönetir, hipofiz de öteki bezleri. Bu üç basamaklı düzene **eksen (aks)** denir. Beş eksen vardır:

- Hipotalamo-hipofizer-**adrenal** eksen
- Hipotalamo-hipofizer-**tiroit** ekseni
- Hipotalamo-hipofizer-**gonadal** eksen
- Hipotalamo-hipofizer-**büyüme hormonu** ekseni
- Hipotalamo-hipofizer-**prolaktin** ekseni

Adrenal ve tiroit eksenleri kendi bölümlerinde ayrıntılı işlenir. Bu bölümde ortak düzen ile diğer üç eksen var.

| Hipotalamus | Ön hipofiz | Hedef | Hedefin ürünü |
|---|---|---|---|
| CRH | ACTH | Adrenal korteks | Kortizol |
| TRH | TSH (ve prolaktin) | Tiroit bezi | Tiroit hormonları |
| GnRH | FSH, LH | Gonadlar | Androjenler ya da östrojen ve progesteron |
| GHRH uyarır, GHIH baskılar | GH | Karaciğer ve birçok doku | IGF'ler |
| PRH uyarır, dopamin (PIH) baskılar | Prolaktin | Meme | – |

Dikkat et: prolaktinin hedefi olan meme bir endokrin bez değildir, zincir orada biter. GH hem karaciğer üzerinden (IGF) hem de **doğrudan** birçok dokuya etki eder. **TRH** ise TSH'nin yanında prolaktini de uyarır.

## Hipotalamus hormonları

Salgılatıcı (*releasing*) hormonlar "RH", baskılayıcı (*inhibiting*) hormonlar "IH" ile biter. Adları çoğu kez görevini söyler.

| Hormon | Yapısı | Etkisi ve düzenlenmesi |
|---|---|---|
| **CRH** | Polipeptit | Stresle artar. ACTH, β-lipotropin ve β-endorfin salınımı |
| **TRH** | Tripeptit | Düşük ısıyla artar. TSH ve prolaktin salınımı |
| **GHRH** | Polipeptit | Uykuda fazladır, hipoglisemi artırır, tiroksin azaltır. GH salınımı |
| **GHRIH / GHIH** (somatostatin) | Peptit | Slaytta egzersiz, uyku ve hipogliseminin salınımını artırdığı yazılıdır. TSH'yi azaltır |
| **GnRH** | Dekapeptit | FSH ve LH salınımı |
| **PRH** | | Prolaktin salınımı |
| **PIH** (dopamin) | | Prolaktin salınımının baskılanması |
| **MSHRH** | | MSH salınımı |
| **MSHIH** | | MSH salınımının baskılanması |

```esles
baslik: Hipotalamus hormonunu etkisiyle eşleştir
ciftler:
  - [CRH, ACTH salınımını uyarır]
  - [TRH, TSH ve prolaktin salınımını uyarır]
  - [GnRH, FSH ve LH salınımını uyarır]
  - [Somatostatin, GH salınımını baskılar]
  - [Dopamin, Prolaktin salınımını baskılar]
```

## Hipofizin iki lobu, iki ayrı bağlantı

Hipofiz iki lobdan oluşur ve bu loblar aslında iki farklı dokudur. **Nörohipofiz** (arka lob ve infundibulum) sinir dokusudur, **adenohipofiz** (ön lob) bez dokusudur. Bu fark, hipotalamusla nasıl haberleştiklerini de belirler.

```svg
baslik: Hipotalamus hipofize iki yoldan ulaşır
aciklama: Ön lobla bağlantı damarsaldır, salgılatıcı hormonlar portal venlerle taşınır. Arka lobla bağlantı sinirseldir, ADH ve oksitosin aksonlarla iner.
kod: |
  <svg viewBox="0 0 520 470">
    <defs><marker id="p10a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
    <rect x="20" y="12" width="480" height="120" rx="18" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <path d="M222 132 H298 L286 240 H234 Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <path d="M244 240 C140 225 52 285 72 355 C92 420 205 425 244 385 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>
    <path d="M276 240 C375 225 455 285 438 350 C420 412 320 420 276 385 Z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>
    <g fill="var(--c4)"><circle cx="110" cy="96" r="9"/><circle cx="150" cy="104" r="9"/></g>
    <g fill="var(--c2)"><circle cx="360" cy="96" r="9"/><circle cx="410" cy="100" r="9"/></g>
    <path d="M110 96 C160 125 215 120 236 150 M150 104 C190 125 220 125 236 150" fill="none" stroke="var(--c4)" stroke-width="3"/>
    <path d="M236 152 C246 190 240 225 215 262 C190 292 160 300 150 330" fill="none" stroke="var(--c4)" stroke-width="7" stroke-dasharray="9 7" class="anim-akis"/>
    <path d="M360 96 C310 125 285 130 278 160 C272 210 300 270 340 320 M410 100 C330 130 296 140 288 170 C284 215 320 270 360 316" fill="none" stroke="var(--c2)" stroke-width="3"/>
    <circle cx="340" cy="322" r="6" fill="var(--c2)"/><circle cx="361" cy="319" r="6" fill="var(--c2)"/>
    <g stroke="var(--ink)" stroke-width="2.4" fill="none"><path d="M130 402 V428" marker-end="url(#p10a)"/><path d="M370 398 V428" marker-end="url(#p10a)"/></g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="260" y="38" font-weight="700">Hipotalamus</text>
      <text x="130" y="68" font-size="15">salgılatıcı, baskılayıcı</text><text x="385" y="68" font-size="15">supraoptik, paraventriküler</text>
      <text x="105" y="170">portal damar</text><text x="105" y="190" font-size="15" fill="var(--ink-2)">damarsal bağlantı</text>
      <text x="405" y="170">akson demeti</text><text x="405" y="190" font-size="15" fill="var(--ink-2)">sinirsel bağlantı</text>
      <text x="168" y="350" font-weight="700">Ön lob</text><text x="168" y="371" font-size="15">sentezler, salgılar</text>
      <text x="360" y="350" font-weight="700">Arka lob</text><text x="360" y="372" font-size="15">depolar, salar</text>
      <text x="130" y="452" font-size="15">TSH, ACTH, GH, FSH, LH, PRL</text><text x="380" y="452" font-size="15">ADH, oksitosin</text>
    </g>
  </svg>
```

### Ön hipofiz: damarla bağlı

Ön hipofizin hipotalamusla **doğrudan sinirsel bağlantısı yoktur**. Haberler damarla gelir. Yol şöyledir:

1. Hipotalamus sinir hücreleri salgılatıcı ve baskılayıcı hormonları yapar.
2. Hormonlar **median eminensteki** akson uçlarına taşınır.
3. Orada **primer kapiller pleksusa** verilir.
4. **Hipofizer portal venlerle** ön loba iner.
5. **Sekonder kapiller pleksustan** ön hipofiz hücrelerine ulaşır ve onların salgısını düzenler.

Portal sistem sayesinde hipotalamus hormonu, genel dolaşıma dağılmadan ilk olarak ön hipofize varır.

Ön hipofizde beş hücre tipi altı hormon üretir: **somatotroplar GH**, **kortikotroplar ACTH**, **tirotroplar TSH**, **gonadotroplar FSH ve LH**, **laktotroplar PRL**.

### Arka hipofiz: sinirle bağlı

Arka lob, hipotalamus sinir dokusunun aşağıya doğru devamıdır. **Kendi hormon yapmaz.** Hormonlar hipotalamustaki sinir hücrelerinin gövdesinde sentezlenir, kesecikler içinde aksonla aşağı taşınır, arka lobda depolanır ve gerektiğinde kana verilir. Bu yolculukta **nörofizinlerle** birlikte taşınırlar. Salınımı **nöroendokrin refleksler** yönetir.

- **ADH:** **supraoptik** çekirdekte yapılır.
- **Oksitosin:** **paraventriküler** çekirdekte yapılır.

```karsilastir
baslik: Ön ve arka hipofiz
sutunlar: [Ön hipofiz, Arka hipofiz]
satirlar:
  - { ozellik: Doku, degerler: [Bez dokusu, Sinir dokusu] }
  - { ozellik: Hipotalamusla bağlantı, degerler: [Damarsal (portal sistem), Sinirsel (hipotalamus-hipofiz yolu)] }
  - { ozellik: Hormonu kim yapar?, degerler: [Ön hipofiz hücreleri, Hipotalamus çekirdekleri] }
  - { ozellik: Hipofizin görevi, degerler: [Sentezleyip salgılamak, Depolayıp salmak] }
  - { ozellik: Hormonlar, degerler: ["GH, ACTH, TSH, FSH, LH, PRL", "ADH, oksitosin"] }
```

## Geri bildirim: sistem kendini nasıl frenler?

Hipotalamus ve ön hipofizin salgısını **hedef bezin hormonu** denetler. Hedef hormon yükselince frene basar. Negatif geri bildirim iki düzeyde çalışır:

- Hedef hormon **hipotalamusu** etkiler, salgılatıcı hormon azalır.
- Hedef hormon **ön hipofizi** etkiler, bezi uyaran hormon azalır.

Bu iki yola birden **uzun erimli** geri bildirim denir. Bir de **kısa erimli** yol vardır: ön hipofizin kendi hormonu hipotalamusu baskılar.

```dongu
baslik: Hedef hormonun frenlediği döngü
merkez: Negatif geri bildirim
dugumler:
  - { ad: Hipotalamus, not: "Uyaranla salgılatıcı hormonu artırır." }
  - { ad: Ön hipofiz, not: "Trofik hormon salgılar. Bu hormon hipotalamusu baskılayabilir (kısa erimli)." }
  - { ad: Endokrin bez, not: "Kendi hormonunu salgılar." }
  - { ad: Hedef doku, not: "Yanıt ortaya çıkar. Yükselen hormon hipotalamusu ve ön hipofizi baskılar (uzun erimli)." }
```

### Bozukluğun yerini hormon düzeyinden bul

Aşırı kortizol salgısı üç farklı yerden kaynaklanabilir. Kortizol üçünde de yüksektir, ayırt ettiren **CRH ve ACTH** düzeyidir. Sorun hedef bezdeyse **primer**, hipotalamus ya da hipofizdeyse **sekonder** aşırı salgı denir.

```widget
ad: fizyoloji/GeriBildirim
```

| Sorunun yeri | CRH | ACTH | Kortizol |
|---|---|---|---|
| Hipotalamus (sekonder) | Yüksek | Yüksek | Yüksek |
| Ön hipofiz (sekonder) | Düşük | Yüksek | Yüksek |
| Adrenal korteks (primer) | Düşük | Düşük | Yüksek |
| Dışarıdan kortizol verilmesi | Düşük | Düşük | Bezin kendi üretimi düşük |

:::onemli Okuma anahtarı
Kendi başına çalışan bezin **üstündeki** hormonlar düşer, çünkü geri bildirim sağlamdır. Zinciri yukarıdan aşağı izle, yükselmenin başladığı basamak sorunun yeridir.
:::

## Büyüme hormonu (GH)

GH'nin diğer adları somatotropin ve somatotrop hormondur. Ön lobun somatotrop hücreleri yapar. Pek çok hücreyi uyarır, asıl hedefi **kemik ve iskelet kasıdır**. Protein sentezini başlatır ve yağın yakıt olarak kullanılmasını sağlar.

### Metabolik etkileri

GH'nin mantığını tek cümleye sığdırabilirsin: **proteini biriktir, yağı yak, glikozu koru.**

| Alan | GH ne yapar? |
|---|---|
| **Protein** | Dokularda protein depolanmasını artırır: hücre zarından amino asit taşınması, ribozomda RNA translasyonu ve çekirdekte DNA transkripsiyonu artar. Protein ve amino asit yıkımı azalır |
| **Yağ** | Enerji için yağ kullanımı artar, **yağsız vücut ağırlığı** yükselir. Aşırısı **ketoza** ve karaciğer yağlanmasına yol açar |
| **Karbonhidrat** | Kullanım azalır: glikoz tutulumu düşer, karaciğerde glikoz yapımı artar, insülin salgısı artar. **İnsülin direnci** gelişebilir (**diyabetojenik etki**) |
| **Kıkırdak ve kemik** | Kondrositik ve osteojenik hücrelerde protein birikir, bu hücreler hızla çoğalır, kondrositler osteojenik hücrelere dönüşür |

GH'nin pek çok etkisi dolaylıdır. GH karaciğeri ve başka hücreleri uyarır, onlar **somatomedin (IGF)** üretir, etkiyi IGF'ler gösterir. IGF-1 hem hipofizi hem hipotalamusu baskılar, GH de hipotalamusu baskılar. Böylece uzun ve kısa erimli iki fren çalışır.

### Salınımı ne düzenler?

GH'yi iki karşıt hipotalamus hormonu yönetir: **GHRH** uyarır, **GHIH** (somatostatin) baskılar.

| Uyaranlar | Baskılayanlar |
|---|---|
| GHRH | Somatostatin |
| Glikozun azalması | Glikozun artması |
| Serbest yağ asitlerinin azalması | Serbest yağ asitlerinin artması |
| Açlık, uzamış kalori kısıtlaması | Obezite |
| Uyku, egzersiz | Büyüme hormonunun kendisi, somatomedinler |
| Puberta, östrojenler, androjenler | Yaşlılık, gebelik, kortizol |

Listenin mantığı metabolik etkilerle uyumludur. Yakıt azaldığında (düşük glikoz, düşük yağ asidi, açlık) GH yükselir ve depolardaki yağı devreye sokar. Yakıt boldur, GH düşer.

:::dikkat Somatostatin satırı
Slaytta egzersiz, uyku ve hipoglisemi bir yerde **somatostatini** artıran, başka bir yerde **GH'yi** uyaran etkenler olarak geçer. Somatostatin GH'yi baskıladığı için bu iki bilgi birbiriyle uyuşmaz. Hangisinin esas alındığını hocana sor.
:::

```gruplandir
baslik: GH salınımını artırır mı, azaltır mı?
gruplar:
  Artırır: [Açlık, Uyku, Puberta, Glikozun azalması]
  Azaltır: [Obezite, Yaşlılık, Kortizol, Glikozun artması]
```

### Gün ve yaş boyunca GH

GH bir **günlük ritim** izler. Gece yarısı dolayında ortalamanın yaklaşık iki katına çıkar, gündüz ortalamanın altında kalır. Yaşla birlikte de belirgin düşer.

```grafik
tur: alan
baslik: Yaşa göre GH düzeyi
x: ["10", "20", "30", "40", "50", "60", "70", "80"]
seriler:
  - { ad: GH düzeyi, veri: [1870, 1000, 470, 290, 230, 200, 140, 90] }
not: "Yatay eksen yaş (yıl). Slayttaki grafikte birim verilmemiştir, değerler yaklaşık okunmuştur."
```

### Fazlası ve azı

Aynı fazlalığın sonucu, **büyüme plaklarının** açık ya da kapalı olmasına göre değişir.

| Bozukluk | GH | Büyüme plakları |
|---|---|---|
| **Gigantizm** | Aşırı | Kapanmadan önce |
| **Akromegali** | Aşırı | Kapandıktan sonra |
| **Hipofizer cücelik** | Az | Kapanmadan önce |

## Gonadal eksen

Hipotalamustan gelen **GnRH**, ön hipofizin gonadotrop hücrelerini uyarır. Bunlardan **FSH** (folikül uyarıcı hormon) ve **LH** (lüteinizan hormon) salınır. İkisine birden **gonadotropin** denir, ovaryum ve testislerin çalışmasını düzenlerler. Testisten **testosteron**, ovaryumdan **östradiol** salgılanır.

- **FSH** eşey hücrelerinin (ovum ve sperm) **üretimini** uyarır.
- **LH** eşey hücrelerinin **gelişiminde** ve **ovulasyonda** rol alır.

Puberta öncesinde kan düzeyleri çok düşüktür. Puberta ve sonrasında GnRH onları uyarmaya başlar.

```akis
baslik: Gonadal eksen
yon: yatay
dugumler:
  - ad: Hipotalamus
    ok: GnRH
  - ad: Ön hipofiz
    not: gonadotrop hücreler
    ok: FSH ve LH
  - ad: Gonadlar
    not: testis ve ovaryum
    ok: seks steroitleri
  - ad: Testosteron, östradiol
```

## Prolaktin ekseni

Prolaktin (PRL) protein yapıdadır. Laktotrop hormon ya da lüteotrop hormon (LTH) da denir. Dişide memede **süt yapımını** uyarır. Sıçan, fare, kokarca, domuz ve köpekte **luteotropik** etkisi de vardır. Reseptörü yalnızca memede değildir: ovaryum, testis, uterus, böbrek, prostat ve karaciğer başta olmak üzere birçok dokuda bulunur.

Salınımını **PRH** uyarır, **PIH** baskılar. Kan düzeyi gebeliğin son döneminde yükselmeye başlar. **Emme**, PRH salınımını uyararak süt yapımının sürmesini sağlar. **Uyku ve egzersiz** de PRL salınımını artırır.

## Arka hipofiz hormonları

### Antidiüretik hormon (ADH, vazopressin)

ADH'nin iki etkisi iki ayrı reseptöre bağlıdır:

- **V₂ reseptörü:** Distal tubul ve toplayıcı kanallarda **su kanallarının (aquaporin)** oluşumunu sağlar. Su geri emilir, idrarla su kaybı azalır.
- **V₁ reseptörü:** Damarları daraltır (vazopressör etki), kan basıncı yükselir.

ADH ayrıca ön hipofizden ACTH salgısını uyarabilir.

| ADH'yi artıran | ADH'yi azaltan |
|---|---|
| Hücre dışı sıvı ozmolalitesinin artması | Hücre dışı sıvı ozmolalitesinin azalması |
| Sıvı hacminin azalması | Sıvı hacminin artması |
| Kan basıncının düşmesi | ANP |
| Beyin omurilik sıvısında sodyum artışı, anjiyotensin II | Alfa adrenerjik agonistler |
| Isı artışı | Isı azalması |
| Ağrı, bulantı, kusma, stres, sitokinler | Kortizol, tiroit hormonu |
| Yaşlılık, barbitüratlar, antineoplastik ilaçlar | Etanol (alkol) |

Tablonun üst yarısı tek bir amaca hizmet eder: vücut su kaybediyor ya da kan basıncı düşüyorsa ADH yükselir, su tutulur ve basınç korunur.

### Oksitosin

- Doğum eyleminde **uterus kasılmalarını** uyarır.
- **Meme bezi alveollerini** kasarak sütü dışarı iter. **Süt fışkırma refleksi** prolaktini de uyarır.
- **Annelik duygusunun** oluşmasında rol alır.
- Duktus deferens ve prostata etki ederek **ejekülasyona** katılır.
- **Beslenme davranışını** etkiler.

:::dikkat Prolaktin mi, oksitosin mi?
**Prolaktin sütü yaptırır**, oksitosin **sütü çıkarttırır**. Prolaktin ön hipofizden, oksitosin arka hipofizden salınır. Emme her ikisini de devreye sokar.
:::

```karsilastir
baslik: Emmeyle ilgili iki hormon
sutunlar: [Prolaktin, Oksitosin]
satirlar:
  - { ozellik: Salındığı lob, degerler: [Ön hipofiz, Arka hipofiz] }
  - { ozellik: Yapıldığı yer, degerler: [Laktotrop hücreler, Paraventriküler çekirdek] }
  - { ozellik: Memedeki etkisi, degerler: [Süt yapımı, Alveollerin kasılması] }
```

## Pineal bez ve melatonin

Pineal bez **üçüncü ventrikülün duvarına asılı** küçük bir bezdir. Hormonu **melatonin**, triptofandan sentezlenir. Yapımını hipotalamustaki **suprakiyazmatik çekirdek (SCN)** uyarır. SCN, günlük (sirkadiyen) ritimleri yöneten birincil merkezdir. Aydınlık ve karanlık değişimiyle vücut saatini uyumlar.

Işık bilgisi göze gelir ve melatonin yapımına kadar bir zincir izler:

```akis
baslik: Işıktan melatonine
yon: dikey
dugumler:
  - ad: Göz (retina)
    not: ışık yapımı baskılar, karanlık uyarır
    ok: retinohipotalamik yol
  - ad: Suprakiyazmatik çekirdek
    not: vücut saati
    ok: sempatik sinirler (GCS)
  - ad: Pineal bez
    not: triptofandan yapar
    ok: salgılar
  - ad: Melatonin
    not: karanlıkta artar, gece yarısı en yüksek
```

Melatoninin antioksidan etkinliği de olabilir. Slaytta bu özellik soru işaretiyle verilir, yani kesin değildir.

:::ozet Bölümün özü
Ön hipofiz hormon üretir ve hipotalamusa portal damarla bağlıdır. Arka hipofiz yalnızca depolar, aksonla bağlıdır. Hedef hormon hipotalamusu ve hipofizi frenler. GH proteini biriktirir, yağı kullandırır, glikoz kullanımını azaltır. ADH su tutar, oksitosin kas kasar, melatonin karanlıkta artar.
:::
