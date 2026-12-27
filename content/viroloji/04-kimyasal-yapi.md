---
baslik: Virüslerin kimyasal yapısı
ozet: Viral genomun tipleri ve formları, polarite, segmentasyon, yapısal ve yapısal olmayan proteinler, lipid ve virion enzimleri bu bölümde.
grup: Virüsün yapısı
sure: 35
slaytlar: "79-97"
hedefler:
  - Viral genomu nükleik asit tipi, iplikçik sayısı ve forma göre sınıflandırabilmek
  - Pozitif ve negatif polarite kavramını mRNA üzerinden açıklayabilmek
  - Segmentli genomlu aileleri segment sayılarıyla verebilmek
  - Yapısal ve yapısal olmayan proteinleri ayırt edip özel görevli viral proteinleri tanıyabilmek
  - Virionun taşıdığı enzimleri ve bunların neden gerekli olduğunu açıklayabilmek
---

Virüsü parçalarına ayırıp tarttığımızda karşımıza çıkan dört madde var: nükleik asit, protein, lipid ve karbonhidrat. Zarflı olsun ya da olmasın virüslerin **temel komponentleri nükleik asit ve proteindir**. Zarflı virüsler ayrıca **çift tabaka (bilayer) lipid** içerir ve glikoprotein peplomerlerinde **karbonhidrat** taşır. Bu bölümde bu maddelerin her birine tek tek bakacağız; özellikle nükleik aside, çünkü virüsün nasıl çoğalacağını baştan belirleyen şey odur.

## Nükleik asit

Virüsler nükleik asitlerden **yalnız birini**, DNA ya da RNA'yı taşır. Nükleik asit, özyapı bölgesinde, merkezde yer alır.

Genetik materyal dört biçimde karşımıza çıkar:

| Genom tipi | Kısaltma | Örnek aileler |
|---|---|---|
| Çift iplikçikli DNA | dsDNA | *Poxviridae*, *Adenoviridae* |
| Tek iplikçikli DNA | ssDNA | *Parvoviridae* |
| Çift iplikçikli RNA | dsRNA | *Birnaviridae*, *Reoviridae* |
| Tek iplikçikli RNA | ssRNA | *Picornaviridae*, *Rhabdoviridae* |

### Genomun formu: lineer mi, sirküler mi?

Virüslerin genomu **lineer (ışınsal)** ya da **sirküler (dairesel)** olabilir. İkisi birbirinden bağımsız iki ölçüttür: iplikçik sayısı ayrı, form ayrı.

| Form | Örnek |
|---|---|
| ssDNA lineer | *Parvoviridae* |
| ssDNA sirküler | *Circoviridae* |
| dsDNA lineer | *Poxviridae* |
| dsDNA sirküler | *Papillomaviridae* |
| ssRNA lineer | *Caliciviridae* |
| ssRNA sirküler | Hepatitis delta virus |
| dsRNA lineer | *Birnaviridae*, *Reoviridae* |

```gruplandir
baslik: Genom tipini eşleştir
gruplar:
  ssDNA: [Parvoviridae, Circoviridae]
  dsDNA: [Poxviridae, Adenoviridae, Papillomaviridae]
  ssRNA: [Picornaviridae, Rhabdoviridae, Caliciviridae]
  dsRNA: [Reoviridae, Birnaviridae]
```

### Genom olarak DNA

DNA taşıyan virüslerde durum RNA'ya göre daha düzenlidir:

- Genom **tek bir molekülden** oluşmuştur.
- DNA virüs ailelerinin çoğu çift iplikçiklidir (ds). Tek iplikçikli olanlar *Parvoviridae* ve *Circoviridae*'dir.
- Viral genom olarak DNA **sirküler ya da lineer** olabilir. *Herpesviridae* üyeleri lineer, *Hepadnaviridae* ve *Papovaviridae* üyeleri sirkülerdir.

| Grup | Aileler |
|---|---|
| **Çift iplikçikli DNA içeren aileler** | *Poxviridae*, *Papillomaviridae*, *Polyomaviridae*, *Adenoviridae*, *Herpesviridae*, *Asfarviridae*, *Iridoviridae*, *Hepadnaviridae* |
| **Tek iplikçikli DNA içeren aileler** | *Parvoviridae*, *Circoviridae* |
| **Sirküler yapıda DNA içeren aileler** | *Circoviridae*, *Papillomaviridae*, *Polyomaviridae* |
| **Kompleks simetrili DNA virüs ailesi** | *Poxviridae* |

### Genom olarak RNA

RNA taşıyan virüsler, DNA taşıyanlara göre **daha komplike** bir yapıya sahiptir:

- Genom tek iplikçikli (ssRNA) ya da çift iplikçikli (dsRNA) olabilir.
- Genom **segmentli** yapı gösterebilir.
- **Lineer** formdadırlar.
- Tek iplikçikli RNA virüsleri **pozitif polariteli** ve **negatif polariteli** olmak üzere ikiye ayrılır.

:::bilgi Nükleik asit miktarı
Olgun bir virionda nükleik asit miktarı ağırlıkça **%20-50** oranında değişir. Kapsidin tamamı proteindir; zarflı virüslerde ağırlığa lipit de katılır.
:::

## Polarite: genom mRNA gibi davranabiliyor mu?

Protein sentezi sırasında ribozomlarda okunan şifreyi **mRNA** taşır. Virüsün bu şifreyi ribozoma ulaştırma yolu, genomunun polaritesine bağlıdır:

- **Pozitif polariteli** RNA virüs genomları kendileri mRNA gibi davranır. Doğrudan ribozomlara ulaşır ve protein sentezini başlatırlar.
- **Negatif polariteli** virüslerde RNA genomu protein sentezini başlatabilmek için **önce mRNA sentezlemek zorundadır**.

Bu küçük fark büyük bir sonuç doğurur: negatif polariteli bir virüs, hücreye girer girmez mRNA yapabilmek için yanında kendi enzimini getirmek zorundadır; pozitif polariteli virüsün böyle bir zorunluluğu yoktur.

```akis
baslik: Polariteye göre protein sentezine giden yol
yon: dikey
dugumler:
  - ad: Pozitif polariteli genom
    not: Kendisi mRNA gibi davranır
    ok: doğrudan
  - ad: Ribozom
    not: Translasyon başlar
  - ad: Negatif polariteli genom
    not: Kendisi okunamaz
    ok: virionda taşınan enzimle
  - ad: mRNA sentezi
    not: Ancak bundan sonra ribozoma gidilir
```

:::dikkat Slaytlar arasında çelişki var
Pozitif ve negatif polariteli aile listeleri derste iki ayrı yerde veriliyor ve bu iki liste birbirini tutmuyor. 88. slayttaki listede *Retroviridae*, *Coronaviridae*, *Flaviviridae* ve *Togaviridae* gibi aileler pozitif, *Reoviridae*, *Picornaviridae* ve *Caliciviridae* negatif gösterilirken; 225 ve 226. slaytlarda pozitif polariteli aileler *Picornaviridae*, *Dicistroviridae*, *Caliciviridae*, *Iflaviridae*, *Astroviridae*, *Togaviridae*, *Flaviviridae*, *Arteriviridae*, *Retroviridae* ve koronavirüsler (10 aile), negatif polariteli aileler ise *Paramyxoviridae*, *Rhabdoviridae*, *Bornaviridae*, *Filoviridae*, *Orthomyxoviridae*, *Bunyaviridae* ve *Arenaviridae* (7 aile) olarak sıralanıyor. İkinci liste, "negatif polariteli virüslerin virionunda RNA bağımlı RNA polimeraz bulunur" kuralıyla da uyumludur. Bu konudaki ayrıntıyı viral nükleik asit bölümünde ele alacağız.
:::

### Helikal simetrili RNA virüs aileleri

Slaytta ayrıca helikal simetrili RNA virüs aileleri sayılır: *Coronaviridae*, *Paramyxoviridae*, *Rhabdoviridae*, *Orthomyxoviridae*, *Bunyaviridae*, *Arenaviridae*.

### Segmentli RNA virüs aileleri

Bazı RNA virüslerinde genom tek parça değildir, birden çok parçaya (segmente) bölünmüştür:

| Aile | Segment sayısı |
|---|---|
| *Reoviridae* | 10-12 |
| *Orthomyxoviridae* | 6-8 |
| *Bunyaviridae* | 3 |
| *Birnaviridae* | 2 |
| *Arenaviridae* | 2 |

**Çift iplikçikli RNA içeren aileler:** *Reoviridae* ve *Birnaviridae*.

Segmentli yapı ileride göreceğimiz **reassortment** (genetik yeniden tasnif) olayının ön koşuludur: iki virüs aynı hücreyi enfekte ettiğinde, parçalı genomlar arasında segment değiş tokuşu olabilir.

```esles
baslik: Aileyi segment sayısıyla eşleştir
ciftler:
  - [Reoviridae, 10-12 segment]
  - [Orthomyxoviridae, 6-8 segment]
  - [Bunyaviridae, 3 segment]
  - [Birnaviridae, 2 segment]
```

```widget
ad: viroloji/GenomSinifi
```

## Protein

Protein **kapsidin tamamını** oluşturur. Viral proteinler iki grupta toplanır:

- **Yapısal (structural) proteinler:** Virionun morfolojik yapısında yer alan proteinlerdir. Temel görevleri kapsidi oluşturmaktır.
- **Yapısal olmayan (non-structural) proteinler:** Bir kısmı virionun morfolojik yapısında yer alır, büyük bir kısmı ise viral nükleik asit replikasyon sürecinde sentezlenir ve virüsün çoğalma basamaklarını düzenlemekten sorumludur.

Kısaca: yapısal protein partikülün tuğlasıdır, yapısal olmayan protein ise inşaatı yöneten ustadır.

### Özel görev üstlenen viral proteinler

| Protein | Kısaltma | Görevi |
|---|---|---|
| Hemaglutinin | **HA** | Eritrositleri aglütine eder |
| Füzyon | **F** | Enfekte olan hücre ile enfekte olmamış hücrelerin membranlarının kaynaşmasına yardım eder |
| Nöraminidaz | **NA** | Virionun hücreden ayrılmasına katkı yapar |
| Tegument | **T** | Virüs simetrisini destekler, morfolojik stabiliteye yardım eder |
| Matriks | **M** | Virüs simetrisini destekler, morfolojik stabiliteye yardım eder |

Bu proteinlerin bazıları ilerideki bölümlerde yeniden karşımıza çıkacak: hemaglutininin eritrositleri aglütine etmesi embriyolu tavuk yumurtasında yapılan **HA testinin** temelidir, füzyon proteini hücre membranlarının kaynaşmasını sağlar, nöraminidaz ise antiviral ilaçların hedeflerinden biridir.

```esles
baslik: Proteini görevine bağla
ciftler:
  - [Hemaglutinin (HA), Eritrositleri aglütine eder]
  - [Füzyon (F), Hücre membranlarının kaynaşmasına yardım eder]
  - [Nöraminidaz (NA), Virionun hücreden ayrılmasına katkı yapar]
  - [Matriks (M), Morfolojik stabiliteye yardım eder]
```

## Lipid

- Zarf içeren virüslerde ağırlığın **%30-35'i** lipitten oluşur. Viral zar **hücresel lipitlerden** köken alır.
- Zarflı virüslerde lipidin **%50-60'ı fosfolipittir**; kalan kısım kolesterolden oluşur.

```grafik
tur: cubuk
baslik: Virionun ağırlık payları ve lipidin bileşimi
birim: "%"
x: [Virionda nükleik asit, Zarflı virüste lipit, Lipit içinde fosfolipit]
seriler:
  - { ad: En az, veri: [20, 30, 50] }
  - { ad: En çok, veri: [50, 35, 60] }
not: İlk iki değer virion ağırlığına, üçüncüsü zarf lipidine oranlanmıştır. Lipidin fosfolipit dışında kalan kısmı kolesteroldür.
```

## Enzimler

Virüslerin yapısında **çok fazla enzim bulunmaz**. Virion yapısında bulunan başlıca enzimler şunlardır:

- **Nöraminidaz**
- **Polimeraz** (RNA ve DNA)
- **Revers transkriptaz**

Bazı virüsler, enfekte hücrede viral nükleik asit sentezini başlatabilmek için bu enzimleri **virion içinde taşımak zorundadır**. Bu enzimlerin temel işlevi, viral RNA'yı kalıp olarak kullanarak **mRNA sentezlemektir**.

- **Negatif polariteli RNA virüslerinde** virion içinde **RNA bağımlı RNA polimeraz** bulunur.
- **Retrovirüslerde** ise **RNA bağımlı DNA polimeraz** bulunur. Bu enzim **revers transkriptaz** olarak bilinir ve RNA genoma sahip retrovirüslerin DNA'ya transkribe edilerek çoğalmasına yardım eder.

Kural şöyle özetlenebilir: mRNA sentezini hücrenin enzimiyle yaptıramayan virüs, gereken enzimi virionunun içinde taşır.

### Çoğalma yeri ve polimeraz gereksinimi

- DNA genomu içeren virüslerin büyük çoğunluğu **nükleusta** çoğalır. Bunlar **hücresel RNA polimeraz** enzimini kullanarak mRNA sentezleyebilirler.
- Hücre **sitoplazmasında** çoğalan DNA virüsleri için (*Poxvirus* gibi) **viral DNA bağımlı RNA polimeraz** enzimi gereklidir.

```karsilastir
baslik: Enzimi kim taşır, neden?
sutunlar: [Virionda bulunan enzim, Gerekçe]
satirlar:
  - { ozellik: Negatif polariteli RNA virüsleri, degerler: [RNA bağımlı RNA polimeraz, Genom mRNA gibi okunamaz] }
  - { ozellik: Retrovirüsler, degerler: ["RNA bağımlı DNA polimeraz (revers transkriptaz)", "RNA genomun DNA'ya çevrilmesi gerekir"] }
  - { ozellik: Sitoplazmada çoğalan DNA virüsleri, degerler: [Viral DNA bağımlı RNA polimeraz, Hücresel RNA polimerazı kullanamaz] }
  - { ozellik: Çekirdekte çoğalan DNA virüsleri, degerler: ["Gerek yok", Hücresel RNA polimerazı kullanır] }
```

:::onemli Bölümün anahtar cümlesi
Virüsün hangi enzimi taşıyacağını, genomunun tipi ve çoğalma yeri belirler. Bu cümleyi kurabilirsen replikasyon bölümündeki yedi grubun mantığını da kurmuş olursun.
:::

```kartlar
baslik: Terim kartları
kartlar:
  - { on: Pozitif polarite, arka: Genom doğrudan mRNA gibi davranır }
  - { on: Negatif polarite, arka: Protein sentezi için önce mRNA sentezlenmesi gerekir }
  - { on: Segmentli genom, arka: "Genomun birden çok parçaya bölünmüş olması; reassortmentin ön koşulu" }
  - { on: Yapısal protein, arka: Virionun morfolojik yapısında yer alan, kapsidi oluşturan protein }
  - { on: Revers transkriptaz, arka: "RNA bağımlı DNA polimeraz; retrovirüslerin virionunda bulunur" }
  - { on: Peplomer, arka: "Zarf üzerindeki glikoprotein çıkıntı; karbonhidrat taşır" }
```

:::ozet Bölümün özeti
- Temel komponentler nükleik asit ve proteindir; zarflılarda lipid ve karbonhidrat eklenir.
- DNA virüslerinde *Parvoviridae* ve *Circoviridae* dışındakiler çift iplikçiklidir; RNA virüsleri lineer, bazen segmentlidir.
- Pozitif polariteli genom doğrudan mRNA gibi okunur, negatif polariteli genom önce mRNA sentezletmek zorundadır.
- Yapısal proteinler kapsidi kurar, yapısal olmayanlar çoğalmayı düzenler; HA, F, NA, T ve M özel görevlidir.
- Negatif polariteli RNA virüsleri RNA bağımlı RNA polimeraz, retrovirüsler revers transkriptaz taşır; sitoplazmada çoğalan DNA virüsleri kendi RNA polimerazını getirir.
:::
