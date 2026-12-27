---
baslik: Viral genom ve mutasyonlar
ozet: Gen, kodon ve viral nükleik asidin yapısından yola çıkıp mutasyonların nasıl oluştuğunu, hangi türleri olduğunu ve virüsü nasıl değiştirdiğini öğreneceksin.
grup: Çoğalma ve genetik
sure: 35
slaytlar: "215-255"
hedefler:
  - Gen, kodon ve stop kodon kavramlarını protein sentezi içinde açıklayabilmek
  - Çıplak viral nükleik asidin hangi durumda enfektif olduğunu gerekçelendirebilmek
  - Tip, varyant, mutant, izolat, serotip, biyotip, genotip ve quasispecies terimlerini ayırabilmek
  - Nokta ve kalıp değiştirme mutasyonlarını sonuçlarıyla karşılaştırabilmek
  - Mutajenleri etki biçimine göre sınıflandırabilmek
  - Viral mutant tiplerini sayıp örneklendirebilmek
---

Bir virüs hücrede kısa sürede milyarlarca yeni nesil oluşturabilir. Bu kadar çok kopyalama hatasız olmaz. Kimi hata sessizce kaybolur, kimi virüsü zayıflatır, kimi de onu bağışıklığımızdan kaçabilen yeni bir tipe dönüştürür. Bu bölümde önce genomun dilini, sonra o dildeki yazım hatalarını inceleyeceğiz.

## Genetik bilginin dili

Nükleik asidin protein kodlayan bölümüne **gen** denir. Birbirini izleyen üç nükleotid bazının oluşturduğu yapı **kodondur** ve her kodon bir amino asidi şifreler. Bazı kodonlar ise amino asit şifrelemez; dizide bulundukları noktada protein sentezini durdururlar. Bunlara **stop kodon (terminasyon)** adı verilir: UAA, UAG ve UGA.

Gen sayısı virüsten virüse değişir; **DNA virüsleri daha fazla gen** taşır. Genler, replikasyon ve olgunlaşma aşamalarında görev alan enzimleri de şifreler.

```akis
baslik: DNA taşıyan virüste bilginin akışı
yon: yatay
dugumler:
  - { ad: DNA, ok: transkripsiyon }
  - { ad: mRNA kodonları, ok: translasyon }
  - { ad: Polipeptid zinciri }
```

### Nükleotid

Viral nükleik asit **polinükleotid** yapıdadır ve biyolojik özellikleri bakımından yüksek yapılı organizmalarınkine benzer. Yapı taşı nükleotiddir:

> Nükleotid = Baz + Şeker + Fosforik asit

| Grup | Bazlar |
|---|---|
| **Pürin** | Adenin (A), guanin (G) |
| **Pirimidin** | Sitozin (C), timin (T), urasil (U) |

Nükleotidler şeker ve fosfat üzerinden birbirine bağlanıp bir iplikçik kurar. Çift iplikçikli yapıda karşılıklı bazlar **hidrojen bağlarıyla** eşleşir.

## Viral nükleik asidin yapısı

### İplikçik sayısı ve form

- **RNA virüsleri tek iplikçiklidir;** reovirüsler, birnavirüs ve picobirnavirüs bunun dışındadır.
- **DNA virüsleri çift iplikçiklidir;** parvovirüsler ve circovirüsler bunun dışındadır.
- Viral nükleik asitlerin çoğu **lineerdir**. **Sirküler** olanlar *Circo-*, *Papilloma-*, *Polyoma-* ve *Hepadnavirüslerdir*.

Sirküler yapı enfektivite için gerekli değildir, ama **konak genomuna entegrasyonu** sağlar. Adenovirüs ve herpesvirüs gibi lineer genomlu virüslerin entegrasyondan önce sirküler hâle geçtiği gösterilmiştir.

### Segmentasyon

Önceleri viral nükleik asidin tek parça olduğu düşünülüyordu. Bugün bazı virüslerde genomun **segmentli** olduğu biliniyor:

```grafik
tur: cubuk
baslik: Segmentli RNA genomlarında parça sayısı
birim: segment
x: [Reovirales, Orthomyxoviridae, Bunyavirales, "Birna-, Picobirna- ve Arenaviridae"]
seriler:
  - { ad: En az, veri: [10, 6, 3, 2] }
  - { ad: En çok, veri: [12, 8, 3, 2] }
```

### Polarite

**Pozitif (+) polariteli** genomda RNA molekülü mRNA gibi çalışır, ribozomla birleşir ve böyle replike olur. Bu virüslerin RNA polimeraz (transkriptaz) enzimi yoktur. **Negatif (−) polariteli** genom önce mRNA'ya transkribe olmak zorundadır; bunu virüsün yapısındaki **RNA polimeraz** yapar.

| Polarite | Aileler |
|---|---|
| **Pozitif (10 aile)** | *Picornaviridae*, *Dicistroviridae*, *Caliciviridae*, *Iflaviridae*, *Astroviridae*, *Togaviridae*, *Flaviviridae*, *Arteriviridae*, *Retroviridae*, *Coronaviridae* |
| **Negatif (7 aile)** | *Paramyxoviridae*, *Rhabdoviridae*, *Bornaviridae*, *Filoviridae*, *Orthomyxoviridae*, *Bunyaviridae*, *Arenaviridae* |

## Çıplak nükleik asit enfeksiyon yapabilir mi?

Bir viral nükleik asit bütün genetik bilgiyi taşıdığı hâlde tek başına enfektif olmayabilir. Üç nedeni vardır:

1. DNA virüsü transkripsiyon için hücresel değil **viral transkriptaza** gerek duyuyorsa hücreyi enfekte etme yeteneği azalır.
2. **Negatif polariteli RNA virüslerinde** durum aynıdır. mRNA sentezi için viriona bağlı transkriptaz gerekir; çıplak RNA bu enzimi getiremez.
3. Çıplak nükleik asitler, normal virüs partikülüne göre **daha zayıf** enfektiviteye sahiptir.

Mantık tek cümleye sığar: nükleik asit, işini hücrenin kendi enzimleriyle görebiliyorsa enfektif olabilir.

| Çıplak nükleik asidi enfektif aileler | |
|---|---|
| **RNA** | *Picorna-*, *Calici-*, *Astro-*, *Toga-*, *Flavi-*, *Arteri-*, *Coronaviridae* |
| **DNA** | *Parvo-*, *Papilloma-*, *Polyoma-*, *Adeno-*, *Herpesviridae* |

```karsilastir
baslik: Virion ve çıplak nükleik asit
sutunlar: [Virion, Çıplak nükleik asit]
satirlar:
  - { ozellik: Enfektivite, degerler: [Güçlü, Daha zayıf] }
  - { ozellik: Nükleazlara karşı, degerler: [Kapsidle korunur, "Hücre dışı sıvıda ve hücrede çabuk tahrip olur"] }
  - { ozellik: Konakçı spektrumu, degerler: [Reseptör uyumuyla sınırlı, "Genişler; reseptör seçiciliği ortadan kalkar"] }
  - { ozellik: Kapsid antikorları, degerler: [Nötralize edilebilir, Nötralize edilemez] }
```

### Genomu farklı partiküller

Kapsidin içinden her zaman tam bir viral genom çıkmaz:

- **Pseudovirion:** Kapsidin içinde konak hücre DNA'sının bir segmenti bulunur. Örnek: papillomavirüsler.
- **Birkaç genom parçası** taşıyan partikül: paramyxovirüsler.
- **Boş kapsid:** Hiç nükleik asit yoktur.
- **Defektif virüs:** Genom eksiktir.

```esles
baslik: Partikülü içeriğiyle eşleştir
ciftler:
  - [Pseudovirion, Konak hücre DNA'sı]
  - [Boş kapsid, Nükleik asit yok]
  - [Defektif virüs, Eksik genom]
  - [Paramyxovirüs partikülü, Birkaç genom parçası]
```

## Mutasyon ve ilgili terimler

**Mutasyon**, viral genomun baz sıralarında ve nükleotidlerinin yapısında oluşan, genetik şifreyi değiştirerek sentezlenecek polipeptidi bozan **kalıcı** değişikliktir. Ortaya çıkan yeni virüs tipine **mutant** denir.

Virüsler genetik varyasyona öbür mikroorganizmalardan daha açıktır. Çok sayıda replikasyon sırasında değişim olması doğaldır, ama oran genoma göre değişir:

| | Mutasyon oranı | Neden? |
|---|---|---|
| **DNA virüsleri** | 10<sup>-8</sup> - 10<sup>-11</sup> | DNA polimeraz onarıcı görev de yapar (*proofreading*) |
| **RNA virüsleri** | 10<sup>-3</sup> - 10<sup>-4</sup> | Bu onarım yoktur |

Aradaki fark 1 milyon kata ulaşabilir. RNA virüslerinin sürekli yeni tiplerle karşımıza çıkmasının temelinde bu fark yatar.

### Terimleri ayıralım

| Terim | Anlamı |
|---|---|
| **Doğal (vahşi) tip** | Mutantların karşılaştırıldığı orijinal, genellikle laboratuvara adapte virüs suşu |
| **Varyant** | Doğal tipten **fenotipik** olarak farklı virüs |
| **Mutant** | Fenotipik değişimin yanında **genotipik** değişimi de kapsar; pratikte varyantla eş anlamlı kullanılır |
| **İzolat / suş** | Doğal tipten farklı şekillenen ya da değişik bölge ve ülkelerden elde edilen virüs |
| **Serotip** | Farklı **serolojik** özellik gösteren tip |
| **Biyotip** | Farklı **biyolojik** özellik gösteren tip |
| **Genotip** | **Genomik** farklılığa dayanan tip |
| **Topotip** | Genellikle bir bölgeye özgü filogenetik hat |
| **Quasispecies (varsayılan tür)** | Virüs popülasyonunun **heterojen** yapısını anlatan terim |

## Genomda oluşan mutasyonlar

Mutasyonlar üç açıdan sınıflandırılır: genomda nasıl bir değişiklik olduğu, nasıl oluştuğu ve fenotipi nasıl etkilediği.

```agac
baslik: Mutasyon çeşitleri
kok:
  ad: Mutasyonlar
  alt:
    - ad: Genom üzerinde
      alt:
        - { ad: Nokta mutasyon }
        - { ad: Çatısal değişiklik, not: Kalıp değiştirme (frameshift) }
    - ad: Oluşum şekline göre
      alt:
        - { ad: Spontan }
        - { ad: İndükte }
    - ad: Fenotipik özellikler üzerinde
      not: Viral mutant tipleri
```

### Nokta mutasyon

Bir bazın yerini başka bir baz alır. Değişiklik bir nükleotidde ya da birden fazla baz çiftinde olabilir. Moleküler ağırlık değişmez, kodlanan protein yapısı genellikle aynı kalır ve değişim **geri dönebilir**. Kedi panlökopeni virüsünden köpek parvovirüsü CPV-2'nin ortaya çıkışı örnek verilir.

Nokta mutasyonun proteine etkisi üç türlüdür:

| Tür | Kodonda ne olur? | Sonuç |
|---|---|---|
| **Yanlış anlamlı (missense)** | Tek amino asit değişir | Protein fonksiyonu etkilenmez |
| **Belirsiz (silent)** | Kodon değişir, amino asit aynı kalır | Amino asit değişimi yok |
| **Anlamsız (nonsense)** | Kodon **stop kodonuna** dönüşür | Polipeptid sentezi durur |

### Kalıp değiştirme (frameshift)

Diziye bir veya daha fazla baz **eklenir (inzersiyon)** ya da **silinir (delesyon)**. Kodonlar üçer üçer okunduğu için o noktadan sonraki bütün üçlüler kayar. Viral protein sentezi durur ya da proteinler fonksiyonunu yitirir. Belli bir gen bölgesinde sürekli oluşan nokta mutasyonlar da nedenlerden biridir. Bu mutasyonda **geri dönüş yoktur**.

Delesyon sonucu **defektif mutantlar** oluşabilir. Bunlar kendi başına üreyemez, çoğalmak için başka bir virüse gerek duyar.

Aşağıda ikisini de dene: önce bir bazı değiştir, sonra bir baz ekle ya da sil.

```widget
ad: viroloji/KodonMutasyonu
```

:::onemli Nokta mı, kalıp mı?
Nokta mutasyon tek kodonu etkiler ve geri dönebilir. Kalıp değiştirmede okuma çerçevesi kayar ve geri dönüş olmaz.
:::

### Mutasyonun oluşma yolları

1. **Baz değişimi:** Tek bazın yeri değişir, nokta mutasyon oluşur; en fazla bir amino asit değişir.
2. **İnzersiyon ve delesyon:** Kalıp değiştirme mutasyonuna yol açar.
3. **Dimerizasyon:** Dizideki bazlar arasında bağ kurulur. Özellikle **UV** etkisinde **pirimidin** bazları arasında kovalent bağlar oluşur ve zincir yamulur.
4. **Bağ kopması:** Baz, şeker ve fosfat arasındaki bağlar kopar, nükleik asidin bütünlüğü bozulur.

## Spontan ve indükte mutasyonlar

**Spontan mutasyon**, yeni virüsler oluşurken çok sayıda kopyalama yapılmasından kaynaklanır ve sık görülür. RNA virüslerinde oranı daha yüksektir; DNA virüslerini koruyan, DNA polimerazın onarıcı görevidir.

**İndükte mutasyon**, virüslerin ya da izole enfektif nükleik asitlerin fiziksel veya kimyasal yolla uyarılmasıyla oluşur. Popülasyonda mutasyon oranını artıran bu maddelere **mutajen** denir.

| Mutajen grubu | Örnekler |
|---|---|
| **Fiziksel** | Ultraviyole (iyonize etmeyen), gama ve X ışınları (iyonize eden), ısı, pH |
| **Baz analogları** | 5-bromourasil, 5-florourasil, 2-aminopürin, 5-azasidin |
| **Bazları değiştirenler** | Nitröz asidi, hidroksilamin |
| **Alkilleyiciler** | Nitrozoguanidin, etil metil sülfonat, metil metan sülfonat, sülfür |
| **Asilleyiciler** | Asetik anhidrit, maleik anhidrit, benzoil klorid |
| **İnterkalasyon yapanlar** | Akridin boyaları: proflavin, akriflavin, akridin oranj |

```gruplandir
baslik: Mutajeni grubuna yerleştir
gruplar:
  Baz analoğu: [5-bromourasil, 2-aminopürin]
  Alkilleyici: [Nitrozoguanidin, Etil metil sülfonat]
  Asilleyici: [Maleik anhidrit, Benzoil klorid]
  İnterkalasyon: [Proflavin, Akridin oranj]
```

### Attenüasyon

Spontan mutasyonlar sonucunda bir virüs **virülansını kaybedip çoğalma ve immünojenik özelliklerini koruyabilir**. Buna **attenüasyon** denir. Kısacası virüs hastalık yapma gücünü yitirir, bağışıklık uyandırma gücünü korur.

## Viral mutant tipleri

Fenotipi etkileyen mutasyonlar sekiz mutant tipinde toplanır:

1. **Kondisyonel (şarta bağlı) letal mutantlar:** ısıya duyarlı (*temperature sensitive*, TS), soğuğa adapte (*cold adapted*) ve konağa bağlı mutantlar
2. **Isı mutantları**
3. **Plak morfoloji mutantları**
4. **Nodül tipi mutantlar**
5. **Antiviral ajanlara dirençli mutantlar:** herpesvirüs ve retrovirüslerde önemlidir.
6. **Enzim kusurlu mutantlar:** herpesvirüslerde timidin kinaz kusuru
7. **Defektif interfere edici mutantlar:** *Adeno-associated virus* (*Parvoviridae*, *Dependovirus*) ancak adenovirüs varlığında çoğalır.
8. **Nötralizasyondan kaçan mutantlar**

![Altı gözlü kültür kabında virüs plakları; plak morfoloji mutantları bu görüntüden ayırt edilir](viroloji/plak-testi.webp)

:::klinik Timidin kinaz ve asiklovir
Asikloviri etkin hâle getiren enzim viral timidin kinazdır. Enzim kusurlu mutantların timidin kinaz örneğiyle, ilaca dirençli mutantların da herpesvirüs örneğiyle verildiğine dikkat et.
:::

```kartlar
baslik: Terim kartları
kartlar:
  - { on: Kodon, arka: Bir amino asidi şifreleyen üç bazlık dizi }
  - { on: Stop kodon, arka: "Amino asit şifrelemeyen, sentezi durduran kodon: UAA, UAG, UGA" }
  - { on: Quasispecies, arka: Heterojen virüs popülasyonunu anlatan terim }
  - { on: Mutajen, arka: Popülasyonda mutasyon oranını artıran madde }
  - { on: Attenüasyon, arka: "Virülansın kaybı, çoğalma ve immünojenitenin korunması" }
  - { on: Pseudovirion, arka: Konak DNA'sı taşıyan virüs partikülü }
```

:::ozet Bölümün özeti
- Kodon üç bazdır; DNA virüsleri daha çok gen taşır.
- Çıplak nükleik asit, virion enzimine gerek duymuyorsa enfektif olabilir. Konak spektrumu genişler, nükleaza dayanamaz.
- Mutasyon oranı RNA virüslerinde yüksektir, çünkü DNA polimerazın onarımı yoktur.
- Nokta mutasyon: missense, silent, nonsense; geri dönebilir. Kalıp değiştirme: ekleme veya silme; geri dönmez.
- Sekiz mutant tipi vardır; şarta bağlı letal mutantlar ısıya, soğuğa ya da konağa bağlıdır.
:::
