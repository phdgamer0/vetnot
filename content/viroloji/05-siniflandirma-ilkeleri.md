---
baslik: Sınıflandırma ilkeleri ve terminoloji
ozet: ICTV'nin sınıflandırma ölçütlerini, taksonomik basamakları, adlandırma kurallarını ve izolat, suş, serotip, biyotip, genotip kavramlarını öğreneceksin.
grup: Virüslerin sınıflandırılması
sure: 30
slaytlar: "98-110"
hedefler:
  - ICTV'nin görevini ve taksonomik basamakları sırasıyla verebilmek
  - Sınıflandırmada kullanılan yedi ölçüt grubunu sayabilmek
  - Takım, aile, alt aile ve cins eklerini doğru kullanabilmek
  - Virüs adlandırma kurallarını örnek üzerinde uygulayabilmek
  - İzolat, suş, referans suş, serotip, alt tip, serogrup, biyotip ve genotip kavramlarını ayırt edebilmek
---

Bugüne kadar binlerce virüs tanımlandı ve her yıl yenileri ekleniyor. Bu kalabalığı düzene sokmak için ortak bir sınıflandırma ve adlandırma sistemi gerekir. Bu bölümde o sistemi kuran kurulu, kullandığı ölçütleri ve virüs adlarının yazım kurallarını göreceğiz. Son kısımdaki kavramlar (suş, serotip, biyotip, genotip) laboratuvar raporlarında sürekli karşına çıkacak.

## Önce birkaç konak adı

Virüs adlarında konak türü çoğu kez İngilizce karşılığıyla geçer. Aşağıdaki küçük sözlük bütün ders boyunca işine yarayacak:

| Türkçe | İngilizce |
|---|---|
| Sığır | Bovine |
| Buzağı | Calf |
| At | Equine |
| Köpek | Canine |
| Kedi | Feline |
| Koyun | Ovine |
| Domuz | Porcine |
| Kanatlı | Avian |

Bu listeyi bilirsen *Bovine herpesvirus*, *Canine coronavirus* ya da *Avian paramyxovirus* gibi adları ilk görüşte çözebilirsin.

```esles
baslik: Konak adını eşleştir
ciftler:
  - [Sığır, Bovine]
  - [At, Equine]
  - [Köpek, Canine]
  - [Kedi, Feline]
  - [Koyun, Ovine]
  - [Domuz, Porcine]
  - [Kanatlı, Avian]
```

## ICTV: sınıflandırmayı yapan kurul

Virüslerin sınıflandırılmasını yapan komite **ICTV**'dir: *International Committee on Taxonomy of Viruses*. Sınıflandırma durağan değildir; kurul her yıl rapor yayımlar ve takson sayıları sürekli artar.

| Yıl | Takım | Aile | Alt aile | Cins | Tür |
|---|---|---|---|---|---|
| 1971 | 0 | 2 | 0 | 43 | 290 |
| 1979 | 0 | 24 | 8 | 84 | 1008 |
| 1982 | 0 | 29 | 8 | 97 | 1209 |
| 1991 | 1 | 40 | 9 | 142 | 1674 |
| 1995 | 1 | 50 | 9 | 166 | 2220 |
| 1999 | 3 | 64 | 9 | 234 | 1551 |
| 2004 | 3 | 73 | 11 | 290 | 1832 |
| 2009 | 6 | 87 | 19 | 349 | 2285 |
| 2015 | 7 | 111 | 27 | 609 | 3704 |
| 2020 | 9 | 189 | 136 | 2224 | 9110 |
| 2024 | 81 | 314 | 200 | 3522 | 14690 |
| 2025 | 93 | 368 | 213 | 3768 | 16213 |
| 2026 | 105 | 427 | 232 | 4149 | 17554 |

```grafik
tur: cizgi
baslik: ICTV'nin tanımladığı takson sayıları
birim: adet
x: [1971, 1979, 1982, 1991, 1995, 1999, 2004, 2009, 2015, 2020, 2024, 2025, 2026]
seriler:
  - { ad: Tür, veri: [290, 1008, 1209, 1674, 2220, 1551, 1832, 2285, 3704, 9110, 14690, 16213, 17554] }
  - { ad: Cins, veri: [43, 84, 97, 142, 166, 234, 290, 349, 609, 2224, 3522, 3768, 4149] }
  - { ad: Aile, veri: [2, 24, 29, 40, 50, 64, 73, 87, 111, 189, 314, 368, 427] }
  - { ad: Takım, veri: [0, 0, 0, 1, 1, 3, 3, 6, 7, 9, 81, 93, 105] }
```

Tabloda iki nokta dikkat çeker. Birincisi, 1999 raporunda tür sayısı bir önceki rapora göre azalmış görünür: 2220'den 1551'e iner. İkincisi, 2020'den sonraki artış çok hızlıdır; takım sayısı 9'dan 105'e, aile sayısı 189'dan 427'ye çıkar.

## Sınıflandırmadaki ölçütler

ICTV sınıflandırmayı yedi ölçüt grubuna dayandırır:

1. **Viral genom özellikleri:** nükleik asit tipi, zincir durumu (ss, ds), formu (lineer, sirküler), polarite, segment durumu, baz dizilimi, replikasyon stratejisi
2. **Viriona ait morfolojik özellikler:** kapsid simetrisi, zarf durumu, virion ve kapsid büyüklüğü
3. **Fiziksel ve kimyasal etkilere duyarlılık**
4. **Antijenik ve serolojik özellikler**
5. **Biyolojik özellikler**
6. **Konakçı spektrumu, doku ve hücre tropizmi**
7. **Bulaşma şekli, patolojik ve klinik değişiklikler**

```agac
baslik: Sınıflandırma ölçütleri
kok:
  ad: Sınıflandırma ölçütleri
  alt:
    - ad: Genom özellikleri
      not: Nükleik asit tipi, zincir durumu, form, polarite, segment, baz dizilimi, replikasyon stratejisi
    - ad: Morfolojik özellikler
      not: Kapsid simetrisi, zarf durumu, virion ve kapsid büyüklüğü
    - ad: Fiziksel ve kimyasal duyarlılık
    - ad: Antijenik ve serolojik özellikler
    - ad: Biyolojik özellikler
    - ad: Konakçı spektrumu ve tropizm
      not: Doku ve hücre tropizmi
    - ad: Bulaşma şekli ve klinik
      not: Patolojik ve klinik değişiklikler
```

## Taksonomik basamaklar ve ekler

Her basamağın kendine özgü bir eki vardır. Ek, adın hangi düzeye ait olduğunu bir bakışta söyler:

| İngilizce | Türkçe | Ek | Örnek |
|---|---|---|---|
| Order | Takım (dizin) | **-virales** | *Herpesvirales* |
| Familya | Aile | **-viridae** | *Orthoherpesviridae* |
| Subfamilya | Alt aile | **-virinae** | *Alphaherpesvirinae* |
| Genus | Cins | **-virus** | *Bovine herpesvirus* |

Derste adı geçen takımlar: *Herpesvirales*, *Bunyavirales*, *Picornavirales*, *Nidovirales* ve *Mononegavirales*.

### İki örnek sıralama

| | Örnek 1 | Örnek 2 |
|---|---|---|
| **Takım** | *Herpesvirales* | *Mononegavirales* |
| **Aile** | *Herpesviridae* | *Paramyxoviridae* |
| **Alt aile** | *Alphaherpesvirinae* | *Orthoparamyxovirinae* |
| **Cins** | *Simplexvirus* | *Respirovirus* |
| **Tür** | *Herpes simplex virus* tip 1 | *Respirovirus bovis* (*Bovine parainfluenza virus* tip 3) |

```sirala
baslik: Taksonomik basamakları yukarıdan aşağıya sırala
ogeler: [Takım, Aile, Alt aile, Cins, Tür]
```

### Serbest cins (floating genus)

Bazı virüs cinsleri henüz aile düzeyinde sınıflandırılmamıştır. Bu cinsler taksonomik düzen içinde **serbest cins (floating genus)** olarak tanımlanır. Hepatitis D virüsünün yer aldığı **Deltavirus** cinsi bir serbest cins örneğidir.

## Adlandırma kuralları

1. Virüslerin adlandırılmasında **takım, aile, alt aile, cins ve tür adları italik** karakterde yazılır ve **ilk harfleri büyük** olur.
2. Cins isimlerinde **-virus** son eki bitişik yazılır (*Morbillivirus*); tür isimlerinde ise ayrı gösterilir (Sığır vebası virusu).
3. Tür isimlerinde **ilk kelimenin ilk harfi** büyük yazılır: Köpek gençlik hastalığı virusu.
4. Özel isimler söz konusu olduğunda tür adındaki diğer kelimelerde de büyük harf kullanılabilir: Batı Nil virusu, Kırım-Kongo kanamalı ateşi virusu.
5. Virüs türleri italik yazılırken **belirteçler** varsa büyük harfle yazılır: İnfluenza A virusu.
6. Virüs türleri italik yazılırken, **virüs suşlarına ilişkin bilgiler düz karakterde** yazılır: *Bovine viral diarrhea virus* NADL suşu.

:::dikkat Yazımda karıştırılan üç nokta
Cins adında *-virus* eki bitişiktir (*Morbillivirus*), tür adında ayrı yazılır. Suş bilgisi italik değil düz karakterdedir. Tür adında yalnız ilk kelimenin ilk harfi büyüktür; özel isim varsa diğer kelimelerde de büyük harf kullanılabilir.
:::

```gruplandir
baslik: Yazım doğru mu?
gruplar:
  Doğru yazım: [Morbillivirus, "Bovine viral diarrhea virus NADL suşu", İnfluenza A virusu, Alphaherpesvirinae]
  Yanlış yazım: ["Morbilli virus", "Köpek Gençlik Hastalığı Virusu", Alphaherpesviridae]
```

## Suşlar ve tipler: aynı türün içindeki çeşitlilik

Bir virüs türünü tanımladıktan sonra iş bitmez. Aynı tür içinde serolojik, biyolojik ve genetik olarak birbirinden ayrılan gruplar bulunur. Bunların her birinin ayrı adı vardır.

### İzolat, suş, referans suş

- **İzolat (saha izolatı):** Bir virüs türünün sahadan ya da belirli bir kaynaktan elde edilen örneklerinin tanımıdır.
- **Suş (strain):** Saha izolatlarının ayrıntılı özellikleri tam bilinmez. Değişik bölgelerden ya da ülkelerden elde edilen, serolojik, biyolojik ve genetik gibi karakteristik özellikleri belirlenerek tiplendirilmiş izolatlara suş adı verilir.
- **Referans suş (laboratuvar suşu):** Bazı suşlar yoğun kullanım alanı bulur; bunlara referans suş ya da laboratuvar suşu denir. Örnek: *Bovine viral diarrhea virus* NADL suşu, *Herpes simplex virus* tip KOS suşu.

Aradaki fark aslında **bilgi düzeyidir**: izolat eldeki örnektir, suş tiplendirilmiş izolattır, referans suş ise herkesin karşılaştırma için kullandığı, iyi tanımlanmış suştur.

### Serotip, alt tip, serogrup

- **Serotip:** Bir virüs türünün farklı serolojik özelliklere sahip suşlarının oluşturduğu gruplardır. Şap virüsünün **7 serotipi**, mavi dil virüsünün de çok sayıda serotipi vardır (slaytta 30).
- **Alt tip:** Aynı serotipteki suşlar arasında serolojik olarak küçük farklılıklar gösteren gruplardır. Şap virüsü 7 serotipi içinde **50 alt tipe** sahiptir.
- **Serogrup:** Bir virüs türünün farklı suşları arasındaki serolojik benzerliklerdir. 29 serotipi olan mavi dil virüsü ile 10 serotipi olan *Epizootic haemorrhagic disease virus* aynı serogrup içinde yer alır. *Bunyaviridae* ailesindeki *Orthobunyavirus* cinsinde **19 serogrup** bulunur; bu grupların büyük çoğunluğu Bunyamwera ve Simbu serogrubundadır.

:::dikkat Mavi dil virüsünün serotip sayısı iki ayrı yerde farklı veriliyor
Aynı slaytta mavi dil virüsü için önce 30 serotip, serogrup açıklamasında ise 29 serotip yazılmıştır. İki sayı da ders materyalinde geçtiği için burada olduğu gibi aktarıldı.
:::

### Biyotip ve genotip

- **Biyotip:** Bir virüs türü içinde üreme özellikleri ve sitopatojenite gibi biyolojik özellikler bakımından farklılık gösteren gruplardır. *Bovine viral diarrhea virus* **sitopatojen (cp)** ve **non-sitopatojen (ncp)** olmak üzere iki biyotipe sahiptir.
- **Genotip:** Virüsler çoğalırken başta nokta mutasyonlar olmak üzere birçok genetik değişime uğrar. Bu durum nükleik asit dizilimlerinde değişiklik yaratarak genetik ve serolojik özellikleri, hastalık oluşturma gücünü ve semptomları değiştirir. Genetik farklılaşmayla oluşan bu gruplara genotip denir. Örnek: *Bovine viral diarrhea virus* genotip 1 ve 2.

```karsilastir
baslik: Tipleri ayıran ölçüt nedir?
sutunlar: [Ayırt eden özellik, Örnek]
satirlar:
  - { ozellik: Serotip, degerler: [Serolojik farklılık, "Şap virüsü: 7 serotip"] }
  - { ozellik: Alt tip, degerler: [Aynı serotip içindeki küçük serolojik farklar, "Şap virüsü: 50 alt tip"] }
  - { ozellik: Serogrup, degerler: [Suşlar arasındaki serolojik benzerlik, "Mavi dil ve EHD virusu aynı serogrupta"] }
  - { ozellik: Biyotip, degerler: ["Biyolojik özellikler, sitopatojenite", "BVDV: cp ve ncp"] }
  - { ozellik: Genotip, degerler: [Genomik farklılık, "BVDV genotip 1 ve 2"] }
```

```kartlar
baslik: Terim kartları
kartlar:
  - { on: ICTV, arka: "International Committee on Taxonomy of Viruses; sınıflandırmayı yapan komite" }
  - { on: Serbest cins, arka: "Henüz aile düzeyinde sınıflandırılmamış cins; örnek Deltavirus" }
  - { on: İzolat, arka: Sahadan ya da belirli bir kaynaktan elde edilen örnek }
  - { on: Suş, arka: Karakteristik özellikleri belirlenerek tiplendirilmiş izolat }
  - { on: Referans suş, arka: "Yoğun kullanılan, iyi tanımlanmış laboratuvar suşu" }
  - { on: Biyotip, arka: Biyolojik özellikler yönünden ayrılan grup }
  - { on: Genotip, arka: Genomik farklılığa dayanan grup }
```

:::ozet Bölümün özeti
- Sınıflandırmayı ICTV yapar; 2026 raporunda 105 takım, 427 aile, 232 alt aile, 4149 cins ve 17.554 tür bulunur.
- Yedi ölçüt grubu kullanılır; en başta genom özellikleri, en sonda bulaşma ve klinik gelir.
- Ekler: takım -virales, aile -viridae, alt aile -virinae, cins -virus.
- Takson adları italik ve büyük harfle başlar; suş bilgisi düz yazılır.
- İzolat, suş ve referans suş bilgi düzeyine göre; serotip, alt tip ve serogrup serolojiye göre; biyotip biyolojik özelliğe, genotip genoma göre ayrılır.
:::
