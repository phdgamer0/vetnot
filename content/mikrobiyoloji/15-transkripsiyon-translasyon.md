---
baslik: Transkripsiyon ve translasyon
ozet: Gendeki bilginin mRNA'ya, oradan proteine çevrilmesi; promotor, terminasyon, ribozom ve protein sentezinin adımları.
grup: Bakteri genetiği
sure: 35
slaytlar: "499-553"
hedefler:
  - Transkripsiyonun gerekli moleküllerini ve RNA polimerazın alt birimlerini açıklayabilmek
  - Promotordaki -35 ve -10 dizilerinin görevlerini ayırt edebilmek
  - Transkripsiyonun iki sonlanma biçimini karşılaştırabilmek
  - Bir DNA dizisini mRNA'ya, mRNA'yı amino asit dizisine çevirebilmek
  - Translasyonun başlama, uzama ve sonlanma adımlarını faktörleriyle sıralayabilmek
---

## Genden proteine iki aşama

Protein sentezi iki aşamada olur. **Transkripsiyon**, DNA'daki bilginin mRNA'ya kopyalanmasıdır. **Translasyon (çevirim)**, mRNA'daki şifrenin çözülüp protein yapılmasıdır.

İki aşama arasındaki fark, kullanılan "dil"dir. Transkripsiyonda dil değişmez: DNA da RNA da nükleotidlerle yazılır, yalnızca timinin yerini urasil alır. Translasyonda ise nükleotid dilinden **amino asit diline** geçilir. İki dil arasında çeviri yapmak için bir sözlük gerekir. Bu sözlük **genetik koddur**.

```akis
baslik: Bilginin akışı
yon: yatay
dugumler:
  - ad: DNA
    not: genin asıl kopyası
    ok: transkripsiyon
  - ad: mRNA
    not: nükleotid dili
    ok: translasyon
  - ad: Protein
    not: amino asit dili
```

### Bir DNA'dan çok protein: amplifikasyon

Gen, bir zinciri önce mRNA'ya, sonra proteine çevrilen DNA parçasıdır. Hücrede genin bir kopyası vardır, ama bu tek kalıptan aynı bilgiyi taşıyan **çok sayıda mRNA** yapılabilir. Her mRNA'dan da çok sayıda protein üretilir. Bu çoğaltmaya **amplifikasyon** denir ve şöyle özetlenir: 1 gen → n mRNA → **n × n' protein**. Slayttaki örnekte n = 1000 ve n' = 1000'dir; tek bir gen kopyasından 1000 × 1000 = 1 000 000 aynı özellikte protein molekülü çıkabilir.

Transkripsiyonun tek ürünü mRNA değildir. Genomda üç tür gen bölgesi vardır:

| DNA bölgesi | Transkripsiyon ürünü | Proteine çevrilir mi? |
|---|---|---|
| Yapısal gen | mRNA | Evet |
| tRNA gen kompleksi | tRNA | Hayır, tRNA olarak iş görür |
| rRNA gen kompleksi | rRNA | Hayır, ribozomun yapısına girer |

## Transkripsiyonun kuralları

Tek bir DNA ipliği kalıp alınır ve **RNA polimeraz** mRNA'yı sentezler. Üç kural vardır:

1. **Yalnızca gen kopyalanır.** Genomun tümü aynı anda mRNA'ya çevrilmez. Hücre neye ihtiyaç duyuyorsa o DNA parçası kopyalanır.
2. **Genin yalnız bir zinciri kopyalanır.** Bu zincir bütün genlerde aynı değildir. Bir genin bir zinciri, başka bir genin öteki zinciri kalıp olabilir.
3. **Sentez 5' → 3' yönündedir.** mRNA, kalıba antiparalel ve tamamlayıcıdır.

DNA'nın kalıp olmayan zincirine **kodlayan (anlamlı, sense) iplikçik**, kalıp olan zincire **kalıp (antisense) iplikçik** denir. mRNA kalıbın tamamlayıcısı olduğu için dizisi kodlayan iplikçikle aynıdır; tek fark T yerine U bulunmasıdır.

```svg
baslik: Kodlayan iplikçik, kalıp iplikçik ve mRNA
aciklama: mRNA kalıp iplikçiğin tamamlayıcısıdır. Dizisi kodlayan iplikçikle aynıdır, yalnızca T yerine U gelir.
kod: |
  <svg viewBox="0 0 520 260">
    <g font-size="15" fill="var(--ink-2)"><text x="16" y="24">DNA, kodlayan iplikçik</text><text x="16" y="132">DNA, kalıp iplikçik</text><text x="16" y="250">mRNA</text></g>
    <g font-size="16" font-weight="700" fill="var(--ink)"><text x="16" y="56">5'</text><text x="488" y="56">3'</text><text x="16" y="102">3'</text><text x="488" y="102">5'</text><text x="16" y="216">5'</text><text x="488" y="216">3'</text></g>
    <g fill="var(--c5-soft)" stroke="var(--c5)"><rect x="42" y="34" width="144" height="32" rx="6"/><rect x="190" y="34" width="144" height="32" rx="6"/><rect x="338" y="34" width="144" height="32" rx="6"/></g>
    <g fill="var(--c4-soft)" stroke="var(--c4)"><rect x="42" y="80" width="144" height="32" rx="6"/><rect x="190" y="80" width="144" height="32" rx="6"/><rect x="338" y="80" width="144" height="32" rx="6"/></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)"><rect x="42" y="194" width="144" height="32" rx="6"/><rect x="190" y="194" width="144" height="32" rx="6"/><rect x="338" y="194" width="144" height="32" rx="6"/></g>
    <g font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="66" y="56">A</text><text x="114" y="56">T</text><text x="162" y="56">G</text><text x="214" y="56">C</text><text x="262" y="56">C</text><text x="310" y="56">G</text><text x="362" y="56">T</text><text x="410" y="56">T</text><text x="458" y="56">A</text><text x="66" y="102">T</text><text x="114" y="102">A</text><text x="162" y="102">C</text><text x="214" y="102">G</text><text x="262" y="102">G</text><text x="310" y="102">C</text><text x="362" y="102">A</text><text x="410" y="102">A</text><text x="458" y="102">T</text><text x="66" y="216">A</text><text x="114" y="216">U</text><text x="162" y="216">G</text><text x="214" y="216">C</text><text x="262" y="216">C</text><text x="310" y="216">G</text><text x="362" y="216">U</text><text x="410" y="216">U</text><text x="458" y="216">A</text></g>
    <g fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="6 5"><path d="M180 142V186"/><path d="M344 142V186"/></g><g fill="var(--c4)"><path d="M173 180L180 192L187 180z"/><path d="M337 180L344 192L351 180z"/></g>
    <text x="262" y="170" text-anchor="middle" font-size="15" fill="var(--ink)">RNA polimeraz</text>
  </svg>
```

### Neler gerekir?

- **Aktif nükleotidler.** RNA'nın yapı taşları riboz ile A, G, C ve U bazlarını içerir. Monofosfat değil **trifosfat** biçiminde (ATP, GTP, CTP, UTP) olmaları gerekir. Trifosfatlar iki iş görür: zincire girecek monofosfat nükleotidi verir ve nükleotidleri bağlayan ester bağının enerjisini karşılar.
- **Kalıp DNA.** RNA polimeraz kalıp olmadan çalışamaz; bu yüzden enzim "DNA bağımlı"dır. mRNA, DNA'nın kopyasıdır.
- **RNA polimeraz (transkriptaz).** Birçok alt birimden oluşan karmaşık bir enzimdir: iki α molekülü, bir β', bir β'' ve bir sigma (σ) faktörü. İlk dördü **merkez enzimi** oluşturur.

| Alt birim | Görevi |
|---|---|
| α (iki adet) | mRNA zincirinin başlaması |
| β' | Başlama ve zincirin uzaması |
| β'' | DNA'ya bağlanma |
| σ (sigma) | Promotorun tanınması |

:::dikkat Sigma işini bitirince ayrılır
Sigma faktörü yalnızca **promotoru bulmak** için gereklidir. Transkripsiyon başlayınca enzimden ayrılır, zinciri merkez enzim uzatır.
:::

### Kopyalama anı

RNA polimeraz genin başlangıcına bağlanır ve sarmalı yerel olarak açar. Kalıbı okuyarak nükleotidleri sırayla birbirine bağlar, RNA zinciri uzadıkça DNA'dan sıyrılır. Genin sonuna gelince enzim DNA'dan ayrılır, RNA serbest kalır ve DNA yeniden sarmal hâline döner. DNA bu süreçte tüketilmez; aynı gen art arda defalarca kopyalanabilir.

## Başlama: promotor

Transkripsiyon seçicidir. Hangi genin ne zaman kopyalanacağını, başlangıcı ve bitişi belirleyen **sinyal dizileri** düzenler.

Başlama sinyali **promotordur**. Prokaryotlarda transkripsiyonun başlayacağı yerin hemen önünde bulunur ve yaklaşık **40 nükleotid** uzunluğundadır. *E. coli*'de 100'den fazla promotor tanımlanmıştır. Promotorların hepsinde birbirine çok benzeyen kısa diziler vardır; bunlara **korunmuş diziler** denir ve her biri 6 nükleotid çiftidir.

Yerleri numarayla belirtilir. Kopyalanan ilk nükleotid **+1**, onun hemen önündeki **-1**'dir. Sıfır yoktur.

| Dizi | Yeri | Örnek dizi | Taşıdığı sinyal |
|---|---|---|---|
| **-35 dizisi** | -35 ile -30 arası | TTGACA | RNA polimerazın bölgeyi **tanıması** |
| **-10 dizisi (Pribnow kutusu)** | -12 ile -7 arası | TATAAT (metinde TATATT) | DNA'nın **açılması**, enzim için başlama uyarısı |

Slaytlar bu iki dizinin arasında 25 kadar nükleotid çifti olduğunu yazar.

```svg
baslik: "*E. coli* promotoru"
aciklama: -35 dizisi tanıma, -10 dizisi açılma sinyali taşır. Transkripsiyon +1 numaralı nükleotidden başlar.
kod: |
  <svg viewBox="0 0 520 230">
    <path d="M10 96H510M10 118H510" stroke="var(--c5)" stroke-width="4"/>
    <rect x="66" y="82" width="104" height="50" rx="8" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <rect x="236" y="82" width="104" height="50" rx="8" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>
    <rect x="392" y="82" width="118" height="50" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>
    <g text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)"><text x="118" y="113">TTGACA</text><text x="288" y="113">TATAAT</text><text x="451" y="113">ATGGCG…</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="118" y="72">-35 … -30</text><text x="288" y="72">-12 … -7</text><text x="404" y="72">+1</text></g>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="118" y="156">tanıma</text><text x="288" y="156">açılma</text></g>
    <path d="M66 28H378" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="4 4"/><text x="222" y="20" text-anchor="middle" font-size="16" fill="var(--ink)">promotor (yaklaşık 40 nükleotid)</text>
    <path d="M392 78V44H488" fill="none" stroke="var(--c2)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/><path d="M482 37L494 44L482 51z" fill="var(--c2)"/>
    <text x="451" y="156" text-anchor="middle" font-size="16" fill="var(--ink)">kodlanan bölge</text>
    <path d="M451 166V190" stroke="var(--c2)" stroke-width="3"/><path d="M444 184L451 196L458 184z" fill="var(--c2)"/>
    <text x="400" y="216" text-anchor="middle" font-size="16" fill="var(--ink)">mRNA: 5'-AUGGCG…-3'</text>
  </svg>
```

Slaytlarda ayrıca, başlama noktası ile -10 bölgesi arasında 6-7 bazlık **Shine-Dalgarno (SD) dizisi** olduğu ve bu dizinin aynen mRNA'ya aktarıldığı belirtilir. SD dizisi mRNA'nın ribozoma bağlanmasında görev alır; translasyonda yeniden karşımıza çıkacak.

## Bitiş: terminasyon

Transkripsiyon iki yolla sonlanır.

**1. Dizinin kendisiyle sonlanma.** Genin bitişine doğru DNA'da iki sinyal bulunur:

- **Eksik simetri bölgesi:** kendi içinde neredeyse simetrik iki dizidir ve G-C yönünden zengindir. mRNA'ya geçtiğinde iki yarı birbirine tamamlayıcı olduğu için kıvrılıp eşleşir ve çift zincirli bir **toka** oluşur.
- **AT bölgesi:** simetri bölgesinin hemen ardından gelir. Kalıp zincir burada A'dan zengindir, mRNA'da karşılığı U dizisidir (AUUUU). A ile T arasındaki bağ zayıf olduğundan RNA polimeraz DNA'dan kolayca ayrılır.

**2. Rho faktörüne bağımlı sonlanma.** **Rho** proteini RNA üzerinde özel bir yere sıkıca bağlanır ve ribonükleotid trifosfatları difosfata hidrolize eder. Oluşan açıklık RNA polimerazın ilerlemesini engeller. Sonunda polimeraz, mRNA ve rho faktörünün üçü de serbest kalır.

```svg
baslik: Toka yapısı
aciklama: Simetrik iki dizi mRNA üzerinde birbirine eşleşip toka oluşturur, ardından gelen U dizisi polimerazın ayrılmasını kolaylaştırır.
kod: |
  <svg viewBox="0 0 420 380">
    <text x="210" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="var(--c4)">U U C C G</text>
    <path d="M176 52C150 20 270 20 244 52" fill="none" stroke="var(--c4)" stroke-width="2" opacity="0"/>
    <g font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="180" y="66">G</text><text x="240" y="66">C</text><text x="180" y="98">A</text><text x="240" y="98">U</text><text x="180" y="130">C</text><text x="240" y="130">G</text><text x="180" y="162">C</text><text x="240" y="162">G</text><text x="180" y="194">G</text><text x="240" y="194">C</text><text x="180" y="226">C</text><text x="240" y="226">G</text><text x="180" y="258">C</text><text x="240" y="258">G</text><text x="180" y="290">G</text><text x="240" y="290">C</text>
    </g>
    <g stroke="var(--c1)" stroke-width="3"><path d="M194 60H226M194 92H226M194 124H226M194 156H226M194 188H226M194 220H226M194 252H226M194 284H226"/></g>
    <g font-size="17" font-weight="700" fill="var(--ink)"><text x="54" y="324">5'-CCCACA</text><text x="252" y="324">AUUUU-3'</text></g>
    <path d="M150 316L170 296M262 306L250 296" stroke="var(--ink-2)" stroke-width="2"/>
    <g font-size="15" fill="var(--ink-2)"><text x="290" y="150">G-C zengin</text><text x="290" y="170">toka</text><text x="252" y="350">zayıf bağlı bölge:</text><text x="252" y="370">polimeraz ayrılır</text></g>
  </svg>
```

:::onemli Başlangıç ve bitiş sinyalleri
**Başlama:** promotor (-35 tanıma, -10 açılma). **Bitiş:** toka + AT bölgesi ya da rho faktörü.
:::

## Translasyonun elemanları

Protein sentezi için dört şey gerekir: **mRNA, tRNA, ribozom ve amino asitler**.

**mRNA** genin kalıp zincirinin tamamlayıcısı olan tek iplikçikli bir moleküldür. Genetik bilgiyi genomdan alıp ribozoma taşır ve üçlü gruplar hâlinde okunur. AUG AAG CAC UAC dizisi dört kodondur ve Met-Lys-His-Tyr demektir.

**tRNA** nükleik asit ile peptid arasında çevirmendir. Bunu iki bölgesiyle yapar: kıvrımındaki **antikodon** mRNA'daki kodonu tanır, 3' ucundaki **CCA** bölgesi amino asidi taşır. Her tRNA bir amino asit taşır. Doğru amino asidin doğru tRNA'ya bağlanmasını **aminoaçil-tRNA sentetaz** sağlar. Her amino asidin kendine özgü bir enzimi vardır ve bu enzim yalnızca özgül tRNA ile amino asit çiftini tanır. Çevirinin doğruluğu bu seçiciliğe dayanır.

**Ribozom** protein fabrikasıdır. Bakteride 70S'tir, 50S ve 30S alt birimlerinden oluşur. 70S ribozomda tRNA'ların oturduğu iki oluk vardır: **P bölgesi (peptidil)** uzayan peptidi, **A bölgesi (aminoaçil)** yeni gelen amino asidi taşıyan tRNA'yı barındırır. rRNA ribozoma biçim verir, mRNA'nın bağlanmasına ve AUG'nin tanınmasına yardım eder, proteinin gendeki bilgiye sadık yapılmasını sağlar.

### Genetik kod tablosu

| 1. baz | U | C | A | G |
|---|---|---|---|---|
| **U** | UUU, UUC: Fenilalanin; UUA, UUG: Lösin | UCU, UCC, UCA, UCG: Serin | UAU, UAC: Tirozin; **UAA, UAG: Stop** | UGU, UGC: Sistein; **UGA: Stop**; UGG: Triptofan |
| **C** | CUU, CUC, CUA, CUG: Lösin | CCU, CCC, CCA, CCG: Prolin | CAU, CAC: Histidin; CAA, CAG: Glutamin | CGU, CGC, CGA, CGG: Arjinin |
| **A** | AUU, AUC, AUA: İzolösin; **AUG: Metiyonin (başlangıç)** | ACU, ACC, ACA, ACG: Treonin | AAU, AAC: Asparajin; AAA, AAG: Lizin | AGU, AGC: Serin; AGA, AGG: Arjinin |
| **G** | GUU, GUC, GUA, GUG: Valin | GCU, GCC, GCA, GCG: Alanin | GAU, GAC: Aspartik asit; GAA, GAG: Glutamik asit | GGU, GGC, GGA, GGG: Glisin |

Tabloyu okumak için kodonun birinci bazını satırdan, ikinci bazını sütundan bul; üçüncü baz hücrenin içindeki kodonu seçtirir. Aynı amino asidin kodonları çoğunlukla aynı hücrede toplanır, çünkü yalnızca üçüncü bazları farklıdır.

```widget
ad: mikrobiyoloji/KodonCevirici
```

## Translasyonun adımları

### Hazırlık: amino asidin aktivasyonu

Amino asitler ribozoma çıplak gelmez. Önce ATP ile aktive edilir, sonra kendi tRNA'larına bağlanırlar. İki tepkimeyi de aminoaçil sentetaz katalizler:

1. Amino asit + ATP → aminoaçil-AMP + PP
2. Aminoaçil-AMP + tRNA → aminoaçil-tRNA + AMP

### Başlama

mRNA, 30S alt biriminin yüzeyindeki oluğa yerleşir. Doğru yere oturmasını **SD dizisi** sağlar: mRNA'nın 5' ucundaki bu ribozom bağlama bölgesi, 16S rRNA'nın 3' ucuyla tamamlayıcıdır. Bütün mRNA'larda ilk kodon metiyonini kodlayan **AUG**'dir. Bu kodona yalnızca özel bir başlatıcı tRNA bağlanır. Taşıdığı metiyoninin NH₂ grubu formillenmiştir (**N-formil metiyonin, f-Met**).

Önce **30S + mRNA + f-Met-tRNA** kompleksi oluşur. Bunun için **IF1, IF2 ve IF3** başlama faktörleri ile **GTP** gerekir. Ardından 50S alt birimi eklenir ve **70S kompleksi** tamamlanır. f-Met-tRNA **P bölgesindedir**, A bölgesi boştur.

### Uzama

```adimlar
baslik: Zincirin bir amino asit uzaması
adimlar:
  - ad: Yeni tRNA gelir
    metin: "İkinci kodonun amino asidini taşıyan tRNA **A bölgesine** girer. **EF-Tu** ve GTP gerekir. Antikodon ile kodon hidrojen bağlarıyla eşleşir."
  - ad: Peptid bağı kurulur
    metin: "**Peptidil transferaz**, P bölgesindeki amino asidi tRNA'sından koparır ve A bölgesindeki amino aside bağlar. **Dipeptid** A bölgesindeki tRNA'nın ucundadır."
  - ad: Translokasyon
    metin: "**EF-G** etkisiyle ribozom mRNA üzerinde **bir kodon** kayar."
  - ad: Yer değişimi
    metin: "Boşalan ilk tRNA ribozomdan çıkar. Dipeptid taşıyan tRNA **P bölgesine** geçer, A bölgesi boşalır."
  - ad: Döngü yinelenir
    metin: "Üçüncü kodonu tanıyan tRNA A bölgesine gelir, dipeptid ona bağlanır ve **tripeptid** oluşur. Aynı adımlar zincir bitene kadar sürer."
```

Zincir her adımda bir amino asit uzar. Yeni bağ, P bölgesindeki peptidin serbestleşen **COOH** ucu ile A bölgesindeki amino asidin serbest **NH₂** ucu arasında kurulur. Bu yüzden protein **NH₂ (amino) ucundan COOH (karboksil) ucuna** doğru yapılır. Amino asitlerin bu dizilişi proteinin **primer yapısıdır**.

```svg
baslik: Ribozomda uzama
aciklama: Ribozomun P bölgesinde peptid taşıyan tRNA, A bölgesinde yeni amino asidi taşıyan tRNA bulunur. Ribozom mRNA üzerinde 3' yönüne kayar.
kod: |
  <svg viewBox="0 0 520 370">
    <ellipse cx="260" cy="180" rx="150" ry="112" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <ellipse cx="260" cy="292" rx="132" ry="34" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <text x="260" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">50S</text><text x="260" y="314" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">30S</text>
    <path d="M30 276H490" stroke="var(--c5)" stroke-width="5"/>
    <g fill="var(--surface)" stroke="var(--c5)" stroke-width="2"><rect x="176" y="256" width="78" height="32" rx="6"/><rect x="266" y="256" width="78" height="32" rx="6"/></g>
    <g text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)"><text x="215" y="278">CCG</text><text x="305" y="278">UAU</text></g>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"><rect x="182" y="164" width="66" height="84" rx="12"/><rect x="272" y="164" width="66" height="84" rx="12"/></g>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="215" y="192">tRNA</text><text x="305" y="192">tRNA</text><text x="215" y="238" font-weight="700">GGC</text><text x="305" y="238" font-weight="700">AUA</text></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><circle cx="215" cy="138" r="24"/><circle cx="158" cy="124" r="24"/><circle cx="305" cy="138" r="24"/></g>
    <g text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)"><text x="215" y="143">Pro</text><text x="158" y="129">Met</text><text x="305" y="143">Tyr</text></g>
    <path d="M241 128Q260 112 279 128" fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="6 4"/>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="215" y="346">P bölgesi</text><text x="305" y="346">A bölgesi</text></g>
    <text x="28" y="262" font-size="16" fill="var(--ink)">5'</text><text x="476" y="262" font-size="16" fill="var(--ink)">3'</text>
    <path d="M420 200H482M474 192L484 200L474 208" fill="none" stroke="var(--ink-2)" stroke-width="3"/><text x="452" y="186" text-anchor="middle" font-size="15" fill="var(--ink-2)">hareket</text>
    <text x="260" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">yeni peptid bağı, peptidil transferazla kurulur</text><path d="M260 32V112" stroke="var(--c4)" stroke-width="1.5" stroke-dasharray="3 4" opacity=".0"/>
  </svg>
```

### Sonlanma

Ribozom **UAA, UAG veya UGA**'ya ulaştığında A bölgesine tRNA gelmez, çünkü bu kodonlar hiçbir amino asidi kodlamaz. Onun yerine bir protein olan **serbest bırakma faktörü (RF; R1 ve R2)** girer. RF, tRNA ile polipeptid arasındaki bağı koparır. Polipeptid ve tRNA serbest kalır, ribozom alt birimleri ayrılır. Serbest kalan polipeptid proteini oluşturur.

Bir mRNA'yı aynı anda birden çok ribozom okuyabilir. mRNA'nın başına yakın ribozomların peptidi kısa, sonuna yaklaşanların peptidi uzundur. Amplifikasyonun translasyon ayağı böyle işler.

![Bir mRNA üzerinde art arda ilerleyen ribozomlar (temsilî çizim)](ikon/b-polizom.svg)

| Faktör | Aşama | Görevi |
|---|---|---|
| IF1, IF2, IF3 (+ GTP) | Başlama | 30S-mRNA-f-Met-tRNA kompleksinin kurulması |
| EF-Tu (+ GTP) | Uzama | Aminoaçil-tRNA'nın A bölgesine taşınması |
| Peptidil transferaz | Uzama | Peptid bağının kurulması |
| EF-G | Uzama | Translokasyon |
| RF (R1, R2) | Sonlanma | Polipeptidin serbest bırakılması |

```sirala
baslik: Translasyonu sırala
ogeler: ["mRNA ve f-Met-tRNA 30S'ye bağlanır", "50S eklenir, 70S oluşur", "İkinci tRNA A bölgesine girer", "Peptidil transferaz peptid bağını kurar", "EF-G ile ribozom bir kodon kayar", "RF, stop kodonunda polipeptidi serbest bırakır"]
```

```esles
baslik: Faktörü göreviyle eşleştir
ciftler:
  - [Sigma faktörü, Promotoru tanır]
  - [Rho faktörü, Transkripsiyonu sonlandırır]
  - [EF-Tu, "Aminoaçil-tRNA'yı A bölgesine taşır"]
  - [EF-G, Translokasyonu sağlar]
  - [Peptidil transferaz, Peptid bağını kurar]
  - [RF, Polipeptidi serbest bırakır]
```

:::ozet Bölüm özeti
RNA polimeraz promotoru sigma faktörüyle bulur, genin kalıp zincirini 5' → 3' yönünde mRNA'ya kopyalar ve toka ya da rho ile durur. Ribozom mRNA'yı AUG'den başlayarak kodon kodon okur; tRNA'lar amino asitleri getirir, peptidil transferaz bağları kurar, EF-G ribozomu ilerletir. Stop kodonunda RF zinciri serbest bırakır.
:::
