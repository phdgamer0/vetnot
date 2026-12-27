---
baslik: DNA virüs aileleri
ozet: Çift ve tek iplikçikli DNA genomuna sahip ailelerin özellik tabloları, alt aileleri, cinsleri ve veteriner hekimliği ilgilendiren türleri.
grup: Virüslerin sınıflandırılması
sure: 35
slaytlar: "110-123"
hedefler:
  - dsDNA ve ssDNA ailelerini simetri, zarf, virion büyüklüğü ve genom özelliklerine göre tabloda okuyabilmek
  - Herpesvirales takımının ailelerini ve Orthoherpesviridae'nin üç alt ailesini cinsleriyle verebilmek
  - Poxviridae, Adenoviridae, Parvoviridae ve diğer DNA ailelerinin cinslerini sayabilmek
  - Veteriner hekimlikte önemli DNA virüslerini ait oldukları cinsle eşleştirebilmek
---

Bu bölümden itibaren aileleri tek tek tanıyacağız. Sıralamayı genom belirliyor: önce çift iplikçikli DNA taşıyan aileler, sonra tek iplikçikli DNA taşıyanlar. Her ailede önce özellik tablosuna, sonra alt aile ve cinslere bakacağız.

```widget
ad: viroloji/AileTablosu
```

## dsDNA genomuna sahip virüs ailelerinin özellikleri

| Virüs ailesi | Simetri | Zarf | Virion büyüklüğü (nm) | NA formu | NA uzunluğu (kb) |
|---|---|---|---|---|---|
| *Adenoviridae* | Kübik | − | 70-90 | Lineer | 36-44 |
| *Asfarviridae* | Kübik | + | 175-215 | Lineer | 170-190 |
| *Herpesvirales* | Kübik | + | 150 | Lineer | 125-235 |
| *Iridoviridae* | Kübik | + | 120-350 | Lineer | 150-350 |
| *Papillomaviridae* | Kübik | − | 50-55 | Sirküler | 5-8 |
| *Polyomaviridae* | Kübik | − | 45-50 | Sirküler | ~5 |
| *Poxviridae* | Kompleks | + | 200 x 300 | Lineer | 170-250 |
| *Hepadnaviridae* | Kübik | + | 42 | Sirküler | 3,2 |

Tabloda tek kompleks simetrili aile *Poxviridae*'dir; aynı aile en büyük virion boyutuna ve kompleks yapıya sahiptir. En küçük genom *Hepadnaviridae*'de (3,2 kb), en büyük genom *Iridoviridae*'dedir (150-350 kb). Zarfsız üç aile *Adenoviridae*, *Papillomaviridae* ve *Polyomaviridae*'dir; sirküler genomlu aileler de bu üçünün ikisiyle birlikte *Hepadnaviridae*'dir.

## Adenoviridae ailesi

| Cins | Türler ve virüsler |
|---|---|
| *Mastadenovirus* | *Mastadenovirus bovidae*, *Mastadenovirus canidae* (infeksiyöz köpek hepatitisi), *Mastadenovirus equi* |
| *Aviadenovirus* | *Aviadenovirus gallinae*, *Aviadenovirus gallopavoprimum* |
| *Barthadenovirus* | *Barthadenovirus galloanserae* (Egg drop sendromu 76) |
| *Icthadenovirus* | - |
| *Testadenovirus* | - |
| *Siadenovirus* | - |

## Herpesvirales takımı

Takım üç aileye ayrılır:

- ***Orthoherpesviridae***
- ***Alloherpesviridae*** (balık herpesviruslarını içerir)
- ***Malacoherpesviridae*** (deniz kabuklularının herpesviruslarını içerir)

*Orthoherpesviridae* ailesi üç alt aileden oluşur.

| Alt aile | Cins | Virüsler |
|---|---|---|
| *Alphaherpesvirinae* | *Simplexvirus* | *Herpes simplexvirus* 1 ve 2, BoHV-2 |
| *Alphaherpesvirinae* | *Varicellovirus* | HHV-3, BoHV-1, BoHV-5, CpHV-1, EHV-1, EHV-4, SuHV-1 |
| *Alphaherpesvirinae* | *Mardivirus* | GaHV-2 ve GaHV-3 |
| *Alphaherpesvirinae* | *İltovirus* | GaHV-1 |
| *Alphaherpesvirinae* | *Scutavirus* | - |
| *Betaherpesvirinae* | *Cytomegalovirus* | HHV-5 (human cytomegalovirus) |
| *Betaherpesvirinae* | *Muromegalovirus* | Fare herpesvirus tip 1 (*Murid herpesvirus 1*) |
| *Betaherpesvirinae* | *Proboscivirus* | Fil herpesvirus tip 1 (elephant endotheliotropic herpesvirus) |
| *Betaherpesvirinae* | *Roseolovirus* | HHV-6 |
| *Gammaherpesvirinae* | *Lymphocryptovirus* | HHV-4 (Epstein-Barr virus, Burkitt lenfoması) |
| *Gammaherpesvirinae* | *Macavirus* | OvHV-2, CpHV-2, AlHV-1 ve 2 |
| *Gammaherpesvirinae* | *Rhadinovirus* | Saimiri herpesvirus 1 (maymun herpesvirusu) |
| *Gammaherpesvirinae* | *Percavirus* | EHV-2 |

:::onemli Alt aileyi cinsten tanımak
Veteriner hekimlikte en çok karşılaşılan herpesvirusların büyük bölümü *Alphaherpesvirinae* alt ailesindedir: sığırın BoHV-1 ve BoHV-5'i, keçinin CpHV-1'i, atın EHV-1 ve EHV-4'ü, domuzun SuHV-1'i *Varicellovirus* cinsinde; kanatlıların GaHV-1, GaHV-2 ve GaHV-3 virusları *İltovirus* ve *Mardivirus* cinslerinde toplanır.
:::

```agac
baslik: Herpesvirales takımının yapısı
kok:
  ad: Herpesvirales
  alt:
    - ad: Orthoherpesviridae
      alt:
        - ad: Alphaherpesvirinae
          not: "Simplexvirus, Varicellovirus, Mardivirus, İltovirus, Scutavirus"
        - ad: Betaherpesvirinae
          not: "Cytomegalovirus, Muromegalovirus, Proboscivirus, Roseolovirus"
        - ad: Gammaherpesvirinae
          not: "Lymphocryptovirus, Macavirus, Rhadinovirus, Percavirus"
    - ad: Alloherpesviridae
      not: Balık herpesvirusları
    - ad: Malacoherpesviridae
      not: Deniz kabuklularının herpesvirusları
```

## Papillomaviridae ailesi

İki alt aileye ayrılır: *Firstpapillomavirinae* ve *Secondpapillomavirinae*. Ailede **100'den fazla insan papillomavirus cinsi** bulunur. Sığırlarda **14 papillomavirus cinsi** vardır (BPV 1-14). Atlarda, kedilerde ve tavşanlarda da papillomavirus enfeksiyonlarına rastlanır.

## Poxviridae ailesi

İki alt aileye ayrılır: *Chordopoxvirinae* (memelilerde) ve *Entomopoxvirinae* (insektlerde).

| *Chordopoxvirinae* cinsi | Virüsler |
|---|---|
| *Orthopoxvirus* | Cowpox virus, Vaccinia virus, Smallpox virus (Variola), Monkeypox virus |
| *Parapoxvirus* | Orf virus, Bovine papular stomatitis virus, Pseudocowpox virus |
| *Capripoxvirus* | Koyun çiçeği virusu, Keçi çiçeği virusu, Lumpy skin disease virus |

![Koyun çiçeğinde deri lezyonunun histolojik görünümü](viroloji/koyun-cicegi-deri.webp)

```gruplandir
baslik: Poksvirusu cinsine yerleştir
gruplar:
  Orthopoxvirus: [Cowpox virus, Vaccinia virus, Variola virus, Monkeypox virus]
  Parapoxvirus: [Orf virus, Bovine papular stomatitis virus, Pseudocowpox virus]
  Capripoxvirus: [Koyun çiçeği virusu, Keçi çiçeği virusu, Lumpy skin disease virus]
```

## Hepadnaviridae, Iridoviridae, Asfarviridae ve Polyomaviridae

### Hepadnaviridae

| Cins | Virüs |
|---|---|
| *Orthohepadnavirus* | Hepatitis B virus |
| *Avihepadnavirus* | Chicken anemia virus |

### Iridoviridae

| Alt aile | Cinsler |
|---|---|
| *Alphairidovirinae* | *Lymphocystivirus*, *Ranavirus*, *Megalocytivirus* |
| *Betairidovirinae* | *Iridovirus*, *Chloriridovirus*, *Decapodiridovirus* |

### Asfarviridae

Tek cins: ***Asfivirus***. Türü *Asfivirus haemorrhagiae*, yani **Afrika domuz vebası virusudur**.

### Polyomaviridae

Cinsleri: *Alphapolyomavirus*, *Betapolyomavirus*, *Deltapolyomavirus*, *Epsilonpolyomavirus*, *Gammapolyomavirus*, *Zetapolyomavirus*.

## ssDNA genomuna sahip virüs aileleri

| Virüs ailesi | Simetri | Zarf | Virion büyüklüğü (nm) | NA formu | NA uzunluğu (kb) |
|---|---|---|---|---|---|
| *Parvoviridae* | Kübik | − | 18-25 | Lineer | 5 |
| *Circoviridae* | Kübik | − | 17-23 | Sirküler | 1,7-2,3 |

İki aile de kübik simetrili ve zarfsızdır; bütün virüsler içinde en küçük virionlar ve en kısa genomlar buradadır. İkisini ayıran ölçüt genomun formudur: *Parvoviridae* lineer, *Circoviridae* sirkülerdir.

### Parvoviridae

İki alt aile bulunur: *Parvovirinae* ve *Densovirinae*.

| *Parvovirinae* cinsi | Türler |
|---|---|
| *Amdoparvovirus* | *Amdoparvovirus carnivore 1* |
| *Aveparvovirus* | *Aveparvovirus galliform 1* |
| *Bocaparvovirus* | *Bocaparvovirus carnivoran 1, 2, 3*; *Bocaparvovirus ungulate 1, 2* |
| *Copiparvovirus* | *Copiparvovirus ungulate 1, 2, 5* |
| *Dependoparvovirus* | *Dependoparvovirus anseriform 1* |
| *Protoparvovirus* | *Protoparvovirus carnivoran 1*, *Protoparvovirus ungulate 1* |
| *Tetraparvovirus* | *Tetraparvovirus ungulate 1, 2* |
| *Erythroparvovirus* | *Erythroparvovirus ungulate 1*, *Erythroparvovirus primate 1* |

Tür adlarındaki ikinci kelime konak grubunu gösterir: *carnivore* ve *carnivoran* etçilleri, *ungulate* toynaklıları, *galliform* tavukgilleri, *anseriform* ördekgilleri, *primate* primatları anlatır. Bu ipucuyla cins listesini konakla birlikte aklında tutabilirsin.

```esles
baslik: Aileyi ayırt edici özelliğiyle eşleştir
ciftler:
  - [Poxviridae, Tek kompleks simetrili DNA ailesi]
  - [Circoviridae, Sirküler ssDNA genomu]
  - [Parvoviridae, Lineer ssDNA genomu]
  - [Asfarviridae, Afrika domuz vebası virusu]
  - [Hepadnaviridae, 42 nm virion ve 3,2 kb sirküler genom]
```

```sirala
baslik: dsDNA ailelerini virion büyüklüğüne göre küçükten büyüğe sırala
ogeler: [Hepadnaviridae, Polyomaviridae, Papillomaviridae, Adenoviridae, Herpesvirales, Asfarviridae, Poxviridae]
```

:::dikkat Slaytta dikkat çeken iki nokta
Birincisi, dsDNA tablosunda aile sütununda *Herpesviridae* yerine takım adı olan *Herpesvirales* yazılıdır. İkincisi, *Hepadnaviridae* ailesinin *Avihepadnavirus* cinsi altında Chicken anemia virus verilmiştir. Her iki bilgi de ders materyalinde bu şekilde geçmektedir.
:::

:::ozet Bölümün özeti
- dsDNA aileleri: *Adenoviridae*, *Asfarviridae*, *Herpesvirales*, *Iridoviridae*, *Papillomaviridae*, *Polyomaviridae*, *Poxviridae*, *Hepadnaviridae*.
- ssDNA aileleri: *Parvoviridae* (lineer) ve *Circoviridae* (sirküler).
- *Herpesvirales* üç aile, *Orthoherpesviridae* üç alt aile içerir; veteriner hekimlikte önemli virusların çoğu *Alphaherpesvirinae*'dedir.
- *Poxviridae* iki alt aileye, *Chordopoxvirinae* ise *Orthopoxvirus*, *Parapoxvirus* ve *Capripoxvirus* cinslerine ayrılır.
- *Parvovirinae* cinslerinin tür adları konak grubunu (carnivoran, ungulate, galliform, anseriform, primate) gösterir.
:::
