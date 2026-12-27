---
baslik: Rekombinasyon, antijen değişimi ve pandemiler
ozet: Virüslerin birbirleriyle ve hücreyle nasıl gen alışverişi yaptığını, antijen sürüklenmesi ile kaymasının farkını ve bunların pandemilerle ilişkisini öğreneceksin.
grup: Çoğalma ve genetik
sure: 30
slaytlar: "256-285"
hedefler:
  - İntramoleküler rekombinasyon, reassortment ve reaktivasyonu ayırt edebilmek
  - Multiplicity reaktivasyon ile çapraz reaktivasyonu karşılaştırabilmek
  - Komplementasyon, fenotipik karışım, poliploidi ve heteroploidiyi genetik değişimden ayırabilmek
  - Antijen sürüklenmesi ile antijen kaymasını mekanizma ve sonuçlarıyla açıklayabilmek
  - Genetik değişimin enfeksiyon, aşı ve tedavi üzerindeki etkilerini örneklendirebilmek
---

Mutasyon virüsün kendi içindeki değişimdir. Aynı hücreye iki virüs birden girdiğinde ise işler başka bir boyut kazanır: virüsler parça değiştirebilir, birbirinin eksiğini kapatabilir, hatta birbirinin kılığına girebilir. Bunların bazısı genomu kalıcı olarak değiştirir, bazısı yalnız görünüşü.

```agac
baslik: Virüslerde değişim ve etkileşim
kok:
  ad: Değişim ve etkileşim
  alt:
    - ad: Genetik değişimler
      alt:
        - { ad: Mutasyon }
        - { ad: Rekombinasyon, not: "İntramoleküler rekombinasyon, reassortment, reaktivasyon" }
        - { ad: Transdüksiyon }
    - ad: Genetik olmayan etkileşimler
      alt:
        - { ad: Komplementasyon }
        - { ad: Fenotipik karışım }
        - { ad: Poliploidi }
```

## Rekombinasyon

**Rekombinasyon**, virüsler arasında ya da virüsle içinde ürediği hücrenin DNA'sı arasında karşılıklı genetik materyal değişimidir. Sonunda yeni genetik karakterler taşıyan **hibrid** virüs suşları doğar. Hibrid suş doğal virüsten bazı yönleriyle ayrılır, ama kendisini oluşturan her iki virüsün genetik materyalini de taşır.

### İntramoleküler rekombinasyon

Bir hücre genetik olarak birbirine yakın iki virüsle **aynı anda** (koenfeksiyon) enfekte olduğunda, nükleik asitlerin sentezi sırasında karşılıklı gen alışverişi olabilir. HSV-1 ve HSV-2 örneğinde oluşan yeni suşlar hem tip 1'in hem tip 2'nin genetik materyaline sahiptir; bunlara **intertipik rekombinant virüsler** denir.

Rekombinasyon viral genomla **hücre genomu** arasında da olabilir; influenza ve retrovirüsler örnek verilir. BVD virüsünün **ncp biyotipinin cp biyotipine dönüşümünde** hücresel bir genin viral genoma girmesi de böyle bir olaydır.

:::dikkat Hangi virüslerde görülür?
Slaytlarda iki farklı bilgi var: 257. slaytta rekombinasyonun genellikle çift iplikçikli **RNA**, 259. slaytta ise genellikle çift iplikçikli **DNA** virüslerinde görüldüğü yazar.
:::

### Reassortment: segment değişimi

**Genetik reassortment (yeniden tasnif)**, aynı hücreyi enfekte eden ve birbirine çok yakın iki virüsün **segment** değiştirmesidir. Zincir kırılıp yeniden birleşmez; hazır parçalar yer değiştirir. Bu yüzden genomu segmentli virüslerde görülür, en sık da **influenza virüslerinde**.

Oluşan reassortantlar **aşı suşu** olarak kullanılabilir. Hepsi bu iş için uygun olmadığından çok iyi bir seçim yapmak gerekir.

```svg
baslik: İki yolla hibrid virüs
aciklama: İntramoleküler rekombinasyonda iki iplikçik aynı noktada parça değiştirir. Reassortmentta ise bütün hâlindeki segmentler yer değiştirir.
kod: |
  <svg viewBox="0 0 520 360">
    <g font-size="16" font-weight="600" fill="var(--ink)" text-anchor="middle"><text x="130" y="24">Rekombinasyon</text><text x="390" y="24">Reassortment</text></g>
    <line x1="260" y1="10" x2="260" y2="350" stroke="var(--line)" stroke-width="2"/>
    <g stroke-width="12" stroke-linecap="round"><path d="M30 70 H230" stroke="var(--c4)"/><path d="M30 110 H230" stroke="var(--c5)"/>
    <path d="M30 250 H124" stroke="var(--c4)"/><path d="M136 250 H230" stroke="var(--c5)"/><path d="M30 290 H124" stroke="var(--c5)"/><path d="M136 290 H230" stroke="var(--c4)"/></g>
    <path d="M118 62 L142 118 M142 62 L118 118" stroke="var(--ink)" stroke-width="3"/>
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="none" class="anim-akis"><path d="M130 140 V214"/><path d="M390 140 V214"/></g>
    <g fill="var(--ink-2)"><path d="M130 226 l-7 -12 h14z"/><path d="M390 226 l-7 -12 h14z"/></g>
    <g stroke-width="10" stroke-linecap="round"><path d="M298 56 H362 M298 76 H350 M298 96 H342 M298 116 H334" stroke="var(--c4)"/><path d="M420 56 H484 M420 76 H472 M420 96 H464 M420 116 H456" stroke="var(--c5)"/>
    <path d="M358 246 H422" stroke="var(--c5)"/><path d="M358 266 H410" stroke="var(--c4)"/><path d="M358 286 H402" stroke="var(--c5)"/><path d="M358 306 H394" stroke="var(--c5)"/></g>
    <circle cx="390" cy="276" r="54" fill="none" stroke="var(--c2)" stroke-width="4"/>
    <g font-size="15" fill="var(--ink-2)" text-anchor="middle"><text x="130" y="330">Hibrid iplikçikler</text><text x="390" y="352">Karma segmentli virüs</text></g>
  </svg>
```

### İnfluenza virüsünün sekiz segmenti

Reassortmentı anlamak için influenza A'nın yapısını bilmek gerekir. Lipid zarfın üzerinde **HA** ve **NA** çıkıntıları, zarfta **M2** iyon kanalı, zarfın altında **M1** matriks proteini bulunur. İçerideki sekiz segment ve ürünleri şöyledir:

| Segment | Ürün | |
|---|---|---|
| 1 | PB2 | Transkriptaz kompleksi |
| 2 | PB1 | Transkriptaz kompleksi |
| 3 | PA | Transkriptaz kompleksi |
| 4 | HA | Hemaglutinin |
| 5 | NP | Nükleokapsid |
| 6 | NA | Nöraminidaz |
| 7 | M1 ve M2 | Matriks proteini ve iyon kanalı |
| 8 | NS1 ve NS2 | NS1 enfekte hücrede bulunan proteindir |

![İnfluenza virüsü: yüzeyde hemaglutinin ve nöraminidaz çıkıntıları](ikon/vir-influenza.svg)

```widget
ad: viroloji/Reasortman
```

:::klinik 1997 Hong Kong örneği
Slayttaki şemaya göre tavuktaki H5N1 (A/chicken/HK/258/97) virüsünün **HA** segmenti kaz kökenli H5N1 virüsündendir (A/Goose/Guangdong/1/96). Öteki yedi segment çamurcun kökenli H6N1 virüsüyle (A/Teal/HK/W312/97) aynı gösterilir. Bu tavuk virüsü insana geçmiştir (A/HK/156/97). Bıldırcındaki H9N2 (A/Quail/HK/G1/97) da insanda saptanan H9N2'nin (A/HK/1073/99) kaynağı olarak çizilir.
:::

## Reaktivasyon

**Reaktivasyon**, bir hücrede inaktif virüsten yeniden **enfeksiyöz** partikül oluşmasıdır. Kimyasal maddeler ya da UV ile inaktive edilmiş virüslerde daha iyi gözlenir.

```karsilastir
baslik: İki tür reaktivasyon
sutunlar: [Multiplicity reaktivasyon, Çapraz (kros) reaktivasyon]
satirlar:
  - { ozellik: Hücreye giren virüsler, degerler: ["İki inaktif virüs", "Bir aktif, bir inaktif virüs"] }
  - { ozellik: Koşul, degerler: ["Defektler farklı genlerde, virüsler çok yakın akraba", Virüsler genetik olarak yakın] }
  - { ozellik: Ne olur?, degerler: [Sağlam genler birbirini tamamlar, "İnaktif virüsün genomu aktif virüsünkine rekombine olur"] }
  - { ozellik: Sonucu, degerler: [Enfeksiyöz virüs oluşur, "Yeni nesil, inaktif virüsün özel markerlerini taşır"] }
```

Çapraz reaktivasyona bu nedenle **marker kurtarma** da denir: inaktif virüse ait bir işaret, aktif virüsün genomunda yaşamayı sürdürür.

## Transdüksiyon

**Transdüksiyon**, bir hücreye veya bakteriye ait genlerin **virüs aracılığıyla** başka bir hücreye veya bakteriye aktarılmasıdır. Özellikle **fajların** bakteriyel genetik materyali taşımasına olanak verdiği için önemlidir.

![Transdüksiyonda gen taşıyan bakteriyofaj](ikon/vir-bakteriyofaj.svg)

## Genetik olmayan etkileşimler

Buradaki olaylarda değişen şey genom değil, translasyondan sonra ortaya çıkan **gen ürünleridir**. Virüsün genetiği aynı kalır; **fenotipi ve antijenitesi** etkilenir.

### Komplementasyon

Tek başına üreyemeyen iki mutant virüs aynı hücreye girer. Birinin yapamadığı proteini öbürü kodlar ve ikisi birlikte ürer. Gen değişimi olmadığı için **yeni nesil virüslerde de defektif genler durur**. İkisi de aynı ürünün geninde defektliyse komplementasyon işe yaramaz, hiçbiri üreyemez.

Birbiriyle ilişkisiz virüsler, defektif virüsler, zarflı ve zarfsız virüsler arasında görülebilir. Adenovirüs ile *Adeno-associated virus* (AAV) ilişkisi buna örnektir.

:::onemli Komplementasyonun özü
Gen değişimi olmaksızın **gen ürünlerinin** (enzim, protein gibi) değişimidir.
:::

### Fenotipik karışım

Bir hücre iki virüsle birden enfekte olduğunda dış yapılar karışabilir:

- **Transkapsidasyon:** Bir virüsün genetik materyalinin **tümü**, öbür virüsün kapsid veya zarfı içine girer.
- **Fenotipik karışım:** Genomun çevresindeki kapsid ya da zarf, **iki virüsün proteinlerinden** birlikte oluşur.

### Poliploidi ve heteroploidi

Aynı zarf veya kapsid içinde birden fazla genom bulunabilir. Genomlar **aynı virüse** aitse **poliploidi**, **değişik virüslere** aitse **heteroploidi** denir. Daha çok tomurcuklanarak çıkan virüslerde, örneğin paramyxovirüslerde görülür.

```svg
baslik: Kılıf kimin, genom kimin?
aciklama: Turuncu ve mavi iki ayrı virüsü gösterir. Halka kılıfı, içindeki çizgi genomu temsil eder.
kod: |
  <svg viewBox="0 0 520 330">
    <g fill="var(--surface-2)"><rect x="6" y="6" width="248" height="154" rx="10"/><rect x="266" y="6" width="248" height="154" rx="10"/><rect x="6" y="170" width="248" height="154" rx="10"/><rect x="266" y="170" width="248" height="154" rx="10"/></g>
    <g fill="var(--surface)" stroke-width="9"><circle cx="130" cy="60" r="40" stroke="var(--c5)"/><circle cx="390" cy="60" r="40" stroke="var(--c3)" stroke-dasharray="21 21"/><circle cx="390" cy="60" r="40" fill="none" stroke="var(--c5)" stroke-dasharray="21 21" stroke-dashoffset="21"/><circle cx="130" cy="224" r="40" stroke="var(--c3)"/><circle cx="390" cy="224" r="40" stroke="var(--c3)"/></g>
    <g fill="none" stroke-width="5" stroke-linecap="round"><path d="M112 62 q9 -16 18 0 t18 0" stroke="var(--c3)"/><path d="M372 62 q9 -16 18 0 t18 0" stroke="var(--c3)"/><path d="M112 212 q9 -14 18 0 t18 0 M112 238 q9 -14 18 0 t18 0" stroke="var(--c3)"/><path d="M372 212 q9 -14 18 0 t18 0" stroke="var(--c3)"/><path d="M372 238 q9 -14 18 0 t18 0" stroke="var(--c5)"/></g>
    <g text-anchor="middle" fill="var(--ink)"><g font-size="17" font-weight="600"><text x="130" y="126">Transkapsidasyon</text><text x="390" y="126">Fenotipik karışım</text><text x="130" y="290">Poliploidi</text><text x="390" y="290">Heteroploidi</text></g>
    <g font-size="15" fill="var(--ink-2)"><text x="130" y="148">Öbür virüsün kılıfı</text><text x="390" y="148">İki virüsün proteinleri</text><text x="130" y="312">Aynı virüsün genomları</text><text x="390" y="312">Farklı virüs genomları</text></g></g>
  </svg>
```

```gruplandir
baslik: Genom değişiyor mu?
gruplar:
  Genetik değişim: [Reassortment, İntramoleküler rekombinasyon, Çapraz reaktivasyon, Mutasyon]
  Genetik olmayan etkileşim: [Komplementasyon, Transkapsidasyon, Poliploidi, Heteroploidi]
```

## Antijen sürüklenmesi ve antijen kayması

İnfluenza virüsünün yüzey glikoproteinleri iki farklı hızla değişir.

**Antijen sürüklenmesi (antigenic drift):** Yüzey glikoproteinlerindeki **nokta mutasyonlar birikir**. Toplumda dolaşan suşa benzeyen, ama ondan farklı bir suş çıkar. Toplum kışın ortaya çıkan bu farklı suşlara duyarlı olduğu için **her yıl grip salgını** görülür.

**Antijen kayması (antigenic shift):** Yüzey glikoproteinlerinde **büyük** bir değişme olur. Yalnız hemaglutinini ya da hem hemaglutinini hem nöraminidazı yeni olan, tümüyle **yeni** bir virüs doğar. Böyle virüslerin **pandemi potansiyeli** vardır.

```karsilastir
baslik: Drift ve shift
sutunlar: [Sürüklenme (drift), Kayma (shift)]
satirlar:
  - { ozellik: Mekanizma, degerler: [Nokta mutasyonların birikmesi, "Yüzey glikoproteininde büyük değişim, örneğin reassortment"] }
  - { ozellik: Değişimin boyu, degerler: [Küçük, Büyük] }
  - { ozellik: Ortaya çıkan virüs, degerler: ["Öncekine benzer, ama farklı", Tümüyle yeni] }
  - { ozellik: Sonuç, degerler: [Her yıl görülen grip salgınları, Pandemi potansiyeli] }
```

```akis
baslik: Kanatlı ve insan virüsünden pandemiye
yon: dikey
dugumler:
  - { ad: Yabani su kuşu, not: Kanatlı virüsünü taşır, ok: bulaşma }
  - { ad: Kümes kanatlısı, ok: bulaşma }
  - { ad: İnsan, not: Aynı anda insan influenza virüsüyle de enfekte, ok: hücrede reassortment }
  - { ad: Yeni virüs, not: İki virüsün segmentlerini taşır, ok: insandan insana }
  - { ad: Pandemi potansiyeli }
```

## Pandemi yapan influenza tipleri

| Yıl | Adı | Alt tip | Slaytlarda verilen ölüm sayısı |
|---|---|---|---|
| 1918 | İspanyol gribi | **H1N1** | 20-40 milyon ya da 40-50 milyon |
| 1957 | Asya gribi | **H2N2** | ABD'de 70.000 |
| 1968 | Hong Kong gribi | **H3N2** | 34.000 |
| 1977 | - | **H1N1** | - |
| 2009 | - | **H1N1** | - |

Yirminci yüzyılda pandemiler **9-39 yıl arayla** görüldü: 1918, 1957, 1968 ve 1977. H harfi hemaglutinin, N harfi nöraminidaz tipini gösterir. 1918'den 1957'ye geçişte ikisi birden (H1N1'den H2N2'ye), 1957'den 1968'e geçişte yalnız hemaglutinin (H2N2'den H3N2'ye) değişmiştir. Antijen kaymasının iki biçimi de bu tabloda görülür.

```zaman
baslik: İnfluenza pandemileri
olaylar:
  - { yil: "1918", ad: "İspanyol gribi, H1N1", not: "1918-1919" }
  - { yil: "1957", ad: "Asya gribi, H2N2", not: "1957-1958; HA ve NA birlikte yeni" }
  - { yil: "1968", ad: "Hong Kong gribi, H3N2", not: "1968-1969; yalnız HA yeni" }
  - { yil: "1977", ad: H1N1, not: "1977-1978" }
  - { yil: "2009", ad: H1N1, not: "2009-2010" }
```

## Genetik değişimin enfeksiyonlara etkisi

| Etki | Örnek |
|---|---|
| Yeni virüs türlerinin çıkması | Kedi panlökopeni virüsünden (FPV) CPV-2 |
| Hastalık patogenezinin değişmesi | Kedilerin enterik koronavirüsünden FIP; HIV ve Maedi-Visna virüsü |
| Epidemiyolojinin değişmesi | Mortalite, morbidite ve letalite |
| Virülansın değişmesi | Özellikle RNA virüslerinde |
| Aşılamanın etkilenmesi | Köpek gençlik hastalığında yüzey glikoproteinlerinin değişmesi |
| İlaç direnci | Antiviral ajanlara direnç gelişmesi |

```esles
baslik: Olayı tanımıyla eşleştir
ciftler:
  - [Reassortment, İki virüs arasında segment değişimi]
  - [Transdüksiyon, Genin virüs aracılığıyla taşınması]
  - [Transkapsidasyon, Genomun başka virüsün kılıfına girmesi]
  - [Heteroploidi, Aynı kılıfta farklı virüslerin genomları]
  - [Antijen sürüklenmesi, Nokta mutasyonların birikmesi]
```

:::ozet Bölümün özeti
- Rekombinasyonda gen, reassortmentta segment değişir. Reaktivasyonda inaktif virüsten enfeksiyöz partikül oluşur.
- Multiplicity reaktivasyon iki inaktif, çapraz reaktivasyon bir aktif ve bir inaktif virüsle olur.
- Komplementasyon, fenotipik karışım ve poliploidide genom değişmez.
- Drift küçük ve yıllık, shift büyük ve pandemi potansiyellidir.
- 1918 H1N1, 1957 H2N2, 1968 H3N2, 1977 ve 2009 H1N1.
:::
