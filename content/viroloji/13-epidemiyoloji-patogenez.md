---
baslik: Viral enfeksiyonların epidemiyolojisi ve patogenezi
ozet: Epidemiyolojinin temel kavramları, bulaşma yolları, arbovirüsler, virüsün vücuda girişi, yayılışı, hastalık oluşturması, enfeksiyon modelleri, tümör ve teratogenezis ilişkisi.
grup: Epidemiyoloji ve patogenez
sure: 45
slaytlar: "352-390"
hedefler:
  - Morbidite, mortalite, letalite, insidens ve prevalans kavramlarını ayırt edebilmek
  - Sörvey, screening, monitöring ve sörvelansı karşılaştırabilmek
  - Hastalık belirleyicilerini virüs, konakçı, çevre ve ekoloji başlıklarında sayabilmek
  - Horizontal ve vertikal bulaşma yollarını örneklendirebilmek
  - Virüsün organizmaya girişini, yayılışını ve saçılımını açıklayabilmek
  - Akut ve persiste enfeksiyon modellerini, virüs-tümör ilişkisini ve teratogenezisi anlatabilmek
---

Bu bölüm iki soruyu birlikte yanıtlıyor: bir viral hastalık popülasyonda nasıl davranır (epidemiyoloji) ve tek bir hayvanın vücudunda neler olur (patogenez)? İkisi aynı madalyonun iki yüzüdür: bir virüsün nasıl bulaştığı, vücutta nereye yerleştiğine bağlıdır.

## Temel epidemiyolojik kavramlar

Epidemiyolojide sık geçen terimler şunlardır: enfeksiyöz hastalıklar, **kontagiyözite** (kontagiyöz, yani bulaşıcı hastalıklar), salgın hastalık, enfeksiyon, hastalık, **morbidite**, **mortalite** ve **letalite**.

| Kavram | Anlamı |
|---|---|
| **İnsidens (atak oranı)** | Sağlık konumundan hastalık konumuna geçiş |
| **Prevalans** | Bir noktadaki toplam hasta durumu |
| **Bulaştırma oranı (transmissibility ratio)** | R₀ |

Tanıya nasıl varıldığı hastalığın seyrine bağlıdır: **akut vakalarda klinik gözlem**, **subakut ve latent enfeksiyonlarda laboratuvar tanısı** gerekir.

Yayılım açısından hastalıklar **sporadik**, **endemik**, **epidemik** ve **pandemik** olarak ayrılır.

### İzleme yöntemleri

```karsilastir
baslik: Sörvey, screening, monitöring, sörvelans
sutunlar: [Tanımı, Amacı]
satirlar:
  - { ozellik: Sörvey, degerler: ["Sınırlı popülasyonda, belli bir zaman diliminde gözleme dayalı çalışma", Prevalansın saptanması] }
  - { ozellik: Screening, degerler: [Diagnostik sörvey, "Gözlem veya klinikle saptanamayan hastalıkların laboratuvar tanısıyla prevalansının belirlenmesi"] }
  - { ozellik: Monitöring, degerler: ["Sağlık, verim, çevre gibi parametrelerin kayıt altına alınması", Sürekli izleme] }
  - { ozellik: Sörvelans, degerler: [Detaylı monitöring, Ayrıntılı ve sürekli izleme] }
```

Ayrıca **seroepidemiyoloji** ve **moleküler epidemiyoloji** çalışma alanları vardır.

### İhbarı mecburi hastalıklar

Ders notlarında ihbarı mecburi hastalıklar, bazılarının yanında ihbar süresiyle birlikte verilir:

| Hastalık | Süre | Hastalık | Süre |
|---|---|---|---|
| Sığır vebası | 30 gün | Kuduz | 6 ay, 3 ay |
| Şap | 15 gün | FSE | - |
| BSE | - | Avian influenza (Aİ) | - |
| Scrapie | - | Newcastle hastalığı (NCD) | 21-30 gün |
| Koyun-keçi çiçeği | 60 gün | IHN | - |
| PPR | 30 gün | SVCV | - |
| Mavi dil (BT) | 40 gün | VHS | - |
| Veziküler stomatitis | - | Afrika domuz vebası | - |
| Bulaşıcı beyin iltihabı (EE) | - | Klasik domuz vebası | - |
| At vebası | - | Domuzların veziküler hastalığı | - |
| Equine infeksiyöz anemi (EİA) | - | Rift Valley fever | - |
| EHD | - | Enzootik bovine löykozis (EBL) | - |
| Koi herpesvirus | - | Lumpy skin disease | - |

## Viral enfeksiyonlarda hastalık belirleyiciler

Bir enfeksiyonun hastalığa dönüşüp dönüşmeyeceğini dört grup etken belirler.

```agac
baslik: Hastalık belirleyiciler
kok:
  ad: Belirleyiciler
  alt:
    - ad: Virüse ait özellikler
      not: "Patojenite, virülans, enfeksiyözite gücü (titre), genetik ve antijenik değişimler, farklı serotipler, doku tropizmi, viral gen aktivatörleri ve transkripsiyon faktörleri (retro, herpes, hepadna), virokinler (poks)"
    - ad: Konakçıya ait özellikler
      not: "Hayvan türü, ırk, yaş, cinsiyet, hücre bölünmesi ve farklılaşması, immün yanıt (Ir) genleri, aktif veya pasif bağışıklık düzeyi, sürü bağışıklığı, fizyolojik durum, genetik özellikler, duyarlı konakçı sayısı, rezervuar türlerin bulunması, çoklu enfeksiyonlar"
    - ad: Çevresel faktörler
      not: "Barınma koşulları, vektörler, nakil, ilaç uygulamaları"
    - ad: Ekolojik faktörler
      not: "Coğrafi konum, iklim değişiklikleri, meteorolojik etkenler"
```

:::bilgi Virokin nedir?
Virüs tarafından kodlanan, ancak çoğalma için zorunlu olmayan proteinlerdir. Poksvirüslerde görülür.
:::

## Virüslerin bulaşma yolları

**A. Horizontal (yatay) bulaşma:** Bireyden bireye geçiştir.

1. Direkt temasla bulaşma
2. İndirekt temasla bulaşma
3. Kontamine gıdalar
4. Aerosollerle bulaşma (damlacık enfeksiyonu)
5. Arthropodlarla bulaşma
6. İatrojenik bulaşma

**B. Vertikal (dikey) bulaşma:** Ebeveynden yavruya geçiştir.

- **Herediter bulaşma:** retrovirüsler
- **Kongenital bulaşma:** **germinal** ve **transplasental** yolla. BVD, Border hastalığı, mavi dil, Akabane, IBR, EHV-4, EVA ve panlökopeni virüsleri bu yolla geçer.
- **Suni tohumlama ve embriyo nakli** de vertikal bulaşmada sayılır.

Vertikal bulaşmanın sonuçları: erken embriyonal ölüm, fötal mumifikasyon, kongenital anomali oluşumu, yavru atma ve **persiste enfekte hayvan**.

```gruplandir
baslik: Bulaşma yolu hangisi?
gruplar:
  Horizontal: [Direkt temas, Aerosol (damlacık), Kontamine gıda, Arthropodlar, İatrojenik bulaşma]
  Vertikal: [Transplasental geçiş, Germinal geçiş, Herediter bulaşma, Embriyo nakli]
```

## Arbovirüsler

Arthropodlarla taşınan virüslere **arbovirüs** denir. Tanımlı **500 arbovirüs** vardır; bunların **100'ü insanlarda**, **40'ı hayvanlarda** hastalık yapar.

Arbovirüs içeren aileler: *Flaviviridae*, *Bunyaviridae*, *Togaviridae*, *Rhabdoviridae*, *Reoviridae* ve *Retroviridae*.

![Arbovirüsleri taşıyan bir vektör](ikon/vir-sivrisinek.svg)

```grafik
tur: cubuk
baslik: Tanımlı arbovirüslerin dağılımı
birim: virüs sayısı
x: [Tanımlı toplam, İnsanlarda, Hayvanlarda]
seriler:
  - { ad: Sayı, veri: [500, 100, 40] }
```

## Virüslerin doğadaki devamlılığı

Bir virüs, konak öldükten ya da iyileştikten sonra nasıl var olmayı sürdürür? Yedi yol sayılır:

1. Persiste enfeksiyon oluşturması
2. Rezervuar konakçıların bulunması
3. Birden fazla konakçı türünde enfeksiyon oluşturma
4. Vektörlerle nakledilebilme
5. Vertikal yolla nakledilebilme
6. Genetik ve antijenik değişim
7. Çevre şartlarına dayanıklılık

## Patogenezin temel kavramları

| Kavram | Tanımı |
|---|---|
| **Patojenite** | Bir virüsün konakçıda hastalık oluşturabilme yeteneği |
| **Virülans** | Patojenitenin derecesi; hastalığın şiddetinin ölçüsü |
| **Apatojen - avirulent** | Hastalık oluşturmayan suşlar |
| **İmmünokompetens** | Konakçının etkene karşı bağışık yanıt oluşturabilme yeteneği |
| **İmmünotolerans** | Etkenin yabancı olarak tanınmaması, bağışık yanıt gelişmemesi |

### Patogenezin basamakları

```adimlar
baslik: Viral enfeksiyonun patogenezi
adimlar:
  - { ad: Giriş ve primer çoğalma, metin: Virüs konakçı organizmaya girer ve giriş yerinde çoğalır. }
  - { ad: Yayılma, metin: Lokal ya da sistemik yayılma olur. }
  - { ad: Savunmayı aşma, metin: Virüs immün sistemi ve yangısal reaksiyonu aşar. }
  - { ad: Sekonder çoğalma, metin: Doku tropizmine göre hedef dokuda yeniden çoğalır. }
  - { ad: Hastalık tablosu, metin: Doku hasarı oluşur ve klinik tablo ortaya çıkar. }
  - { ad: Saçılım, metin: Virüs konakçı organizmadan dışarı saçılır. }
```

## Virüslerin organizmaya girişi

Giriş dönemi üç başlıkta incelenir:

| Dönem | Zaman | Yol | Örnek |
|---|---|---|---|
| **Prenatal** | Doğum öncesi | Gamet hücresi ve plasenta | Mavi dil, Akabane, BVD: transplasental enfeksiyon. Sonuç: abort, kongenital anomali, immünotolere yavru doğumu |
| **Perinatal** | Doğum sırasında | Doğum kanalı ve kan teması | HIV |
| **Postnatal** | Doğum sonrası, horizontal | Neonatal dönem özellikle duyarlıdır | Rotavirus, coronavirus, herpesvirus |

### Giriş yolları

| Giriş yolu | Virüsler |
|---|---|
| **Solunum kanalı** | Şap hastalığı, sığır vebası ve köpek gençlik hastalığı virüsleri |
| **Sindirim kanalı** | Parvovirüsler, rotavirüsler, enterovirüsler |
| **Deri** | Papillomavirüsler, poksvirüsler |
| **Genital kanal** | Bovine herpesvirus-1, bovine viral diarrhea virüsü |
| **Konjunktiva** | Alfaherpesvirüsler, enterovirüsler |

Giriş yolu, virüsün **ilk çoğalma bölgesini** ve çoğu zaman **hedef dokusunu** belirler.

```esles
baslik: Giriş yolunu virüsle eşleştir
ciftler:
  - [Solunum kanalı, Köpek gençlik hastalığı virüsü]
  - [Sindirim kanalı, Rotavirüsler]
  - [Deri, Papillomavirüsler]
  - [Genital kanal, Bovine herpesvirus-1]
  - [Konjunktiva, Alfaherpesvirüsler]
```

## Virüslerin organizmada yayılışı

**1. Lokal enfeksiyonlar:** Virüs giriş kapısındaki dokuda çoğalır, kana geçmez. Örnek: papillomatozis.

**2. Sistemik enfeksiyonlar:** Virüs giriş yerinden uzaktaki hedef dokulara taşınır. İki yol vardır:

- **Kan yolu:** **Pasif viremide** virüs kanda çoğalmadan taşınır, **aktif viremide** kan hücrelerinde çoğalır. Önce **primer viremi**, ardından **sekonder viremi** görülür.
- **Sinirler yolu:** Periferik sinirlerde **aksonal taşınma** olur. Örnek: kuduz, herpesvirüsler.

```svg
baslik: Lokal ve sistemik yayılış
aciklama: Lokal enfeksiyonda virüs giriş kapısında kalır; sistemik enfeksiyonda kan ya da sinir yoluyla hedef dokuya ulaşır.
kod: |
  <svg viewBox="0 0 520 300">
    <rect x="10" y="40" width="130" height="80" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>
    <text x="75" y="70" text-anchor="middle" font-size="16" fill="var(--ink)">Giriş kapısı</text>
    <text x="75" y="94" text-anchor="middle" font-size="15" fill="var(--ink-2)">Primer çoğalma</text>
    <rect x="10" y="170" width="130" height="76" rx="10" fill="var(--surface-2)" stroke="var(--line)" stroke-width="2"/>
    <text x="75" y="198" text-anchor="middle" font-size="16" fill="var(--ink)">Lokal</text>
    <text x="75" y="222" text-anchor="middle" font-size="15" fill="var(--ink-2)">Papillomatozis</text>
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="none" class="anim-akis"><path d="M75 124 V164"/><path d="M144 80 H196"/></g>
    <g fill="var(--ink-2)"><path d="M75 170 l-6 -11 h12z"/><path d="M202 80 l-11 -6 v12z"/></g>
    <rect x="206" y="24" width="140" height="52" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>
    <text x="276" y="46" text-anchor="middle" font-size="16" fill="var(--ink)">Kan yolu</text>
    <text x="276" y="66" text-anchor="middle" font-size="15" fill="var(--ink-2)">Pasif ve aktif viremi</text>
    <rect x="206" y="88" width="140" height="52" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5"/>
    <text x="276" y="110" text-anchor="middle" font-size="16" fill="var(--ink)">Sinir yolu</text>
    <text x="276" y="130" text-anchor="middle" font-size="15" fill="var(--ink-2)">Aksonal taşınma</text>
    <rect x="206" y="166" width="140" height="74" rx="10" fill="var(--surface-2)" stroke="var(--line)" stroke-width="2"/>
    <text x="276" y="194" text-anchor="middle" font-size="15" fill="var(--ink-2)">Primer viremi</text>
    <text x="276" y="222" text-anchor="middle" font-size="15" fill="var(--ink-2)">Sekonder viremi</text>
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="none" class="anim-akis"><path d="M276 144 V160"/><path d="M350 50 H386"/><path d="M350 114 C378 114 376 74 386 66"/></g>
    <g fill="var(--ink-2)"><path d="M276 166 l-6 -11 h12z"/><path d="M392 56 l-11 -6 v12z"/></g>
    <rect x="392" y="16" width="122" height="84" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
    <text x="453" y="42" text-anchor="middle" font-size="16" fill="var(--ink)">Hedef doku</text>
    <text x="453" y="64" text-anchor="middle" font-size="15" fill="var(--ink-2)">Sekonder</text>
    <text x="453" y="84" text-anchor="middle" font-size="15" fill="var(--ink-2)">çoğalma</text>
    <text x="276" y="268" text-anchor="middle" font-size="15" fill="var(--ink-2)">Sistemik enfeksiyon: kuduz ve herpesvirüsler sinir yolunu kullanır.</text>
  </svg>
```

### Tropizmi etkileyen faktörler

Virüsün belirli doku ya da hücre tipinde çoğalma eğilimine **tropizm**, birçok farklı dokuda çoğalabilmesine **pantropizm** denir. Tropizmi altı etken belirler:

1. Hücre yüzey reseptörleri
2. Ko-reseptörler
3. Hücresel transkripsiyon faktörleri
4. Virionun sıcaklık duyarlılığı
5. Virionun pH duyarlılığı
6. Anatomik bariyerler

## Hastalık belirtilerinin oluşması

| Mekanizma | Açıklaması |
|---|---|
| **Direkt doku hasarı** | Litik enfeksiyon sonucu hücre ölümü |
| **Kronik doku hasarı** | Uzun süreli enfeksiyonda ilerleyici yıkım |
| **Pato-fizyolojik değişiklikler** | Doku hasarı olmadan şekillenen fonksiyon bozukluğu |
| **Sekonder enfeksiyonların teşviki** | Hasarlı doku bakteriyel etkenlere zemin hazırlar |
| **İmmünopatolojik değişiklikler** | Bağışık yanıtın kendisinin yol açtığı hasar |

### Sistemlere göre patogenez

**Enterik enfeksiyonlar:** Oral girişin ardından enterositler enfekte olur ve villus epitelinde dökülme başlar. Enzimatik aktivite azalır (enzimatik çöküş). Disakkaritler parçalanamaz, glikoz emilimi durur, Na-K pompası çöker (metabolik blok). Laktoz birikir (biyokimyasal yük). Sonuçta ozmotik denge bozulur, sıvı geçişi olur, ishal gelişir ve dehidrasyon ile asidoz tablosu ortaya çıkar.

**Solunum sistemi enfeksiyonları:** Enfeksiyon odağı üst solunum yollarından başlar, mukus tabakası yıkılır. Alt katmanda enfeksiyon epitel yüzeyden aşağı genişler ve virionlar alveollere ulaşır.

**MSS enfeksiyonları:** İki yol vardır: **periferal yol** ve **kan-beyin bariyeri**. Bariyerin aşılmasında üç mekanizma gösterilir: endotel hücreleri (damar sonlanmalarından direkt giriş), meninksler (meninkslerdeki kan damarlarına yerleşerek) ve koroid pleksus ile ependim (serebrospinal sıvı aracılığıyla beyin parankimine sızma). MSS içinde ilerleme hücreler arası boşlukta ya da nöronlar arası sinaptik yolla olur.

**Deri enfeksiyonları:** Etken dış ortamdan alınabilir ya da viremi yoluyla gelebilir. Lezyonlar sırayla şöyle tanımlanır:

| Lezyon | Tanımı |
|---|---|
| **Makül** | Sınırları belli kızarıklıklarla karakterize |
| **Papül** | Yangıya bağlı eksudat sızması ve kabuklaşma |
| **Vezikül** | Epidermis katmanında ödem sıvısı birikimiyle karakterize, içi sıvı dolu keseler |
| **Püstül** | İçi irin dolu keseler |

```sirala
baslik: Deri lezyonlarının sırası
ogeler: [Makül, Papül, Vezikül, Püstül]
```

## Virüslerin organizma dışına saçılımı

Saçılım sekiz yolla olur: **gaita**, **öksürük**, **burun akıntısı**, **salya ve göz yaşı**, **genital akıntılar**, **süt**, **idrar** ve **kan**.

## Viral enfeksiyon modelleri

**Akut seyirli enfeksiyonlar:** Viral yük hızla yükselir, tepe yapar ve virüs elimine edilir.

**Persiste seyirli enfeksiyonlar:** Virüs elimine edilmez; viral yük başlangıçtaki tepeden sonra düşer, ama haftalar, aylar ve yıllar boyunca dalgalanarak sürer. Dört alt tipi vardır:

| Tip | Örnek |
|---|---|
| **Latent persiste** | - |
| **Kronik persiste** | Şap hastalığının kronik formu |
| **Slow (yavaş) persiste** | Yaşlı köpek ensefaliti |
| **İmmünotolere persiste** | Lenfositik koriomeningitis |

```grafik
tur: cizgi
baslik: Akut ve persiste enfeksiyonda viral yük
birim: viral yük
x: [Başlangıç, Erken, Tepe, Sonra, İlerleyen dönem, Geç dönem]
seriler:
  - { ad: Akut seyirli, veri: [0, 3, 10, 4, 0, 0] }
  - { ad: Persiste seyirli, veri: [0, 3, 9, 2, 3, 2.5] }
sematik: true
not: Akut enfeksiyonda virüs elimine edilir; persiste enfeksiyonda edilmez ve dalgalanarak sürer.
```

### Persiste enfeksiyonların önemi

- Hastalığın uzak bölgelere nakledilmesi
- Hastalıktan ari bölgelere hastalık girişleri
- Enfeksiyonun doğadaki devamlılığı
- Enfekte bireylerde **re-aktivasyon**
- Enfekte bireylerde **tümör oluşumu**
- **İmmünopatolojik** hastalık kompleksleri

## Virüs ve tümör ilişkisi

Tümör oluşturan virüsler, in vitro şartlarda kültüre edilen hücrelerde **hücre transformasyonuna** neden olur.

| DNA virüsleri | RNA virüsleri |
|---|---|
| Poks, herpes, adeno, polyoma, papilloma, hepadna | Retrovirus, *Hepaciviridae* |

**Retrovirüslerin tümör oluşturma mekanizmaları:**

1. **Viral onkojen (v-onc) taşıyan retrovirüsler:** Proviral DNA oluşturmak üzere integre olurken hücresel kromozoma onkojen eklemiş olurlar.
2. **Viral onkojen taşımayan retrovirüsler:** Viral genom, hücre genomuna **c-onc genine yakın** bir bölgeden entegre olur ve bu genin normal hücresel regülasyonunu kontrol altına alır.
3. **Düzenleyici protein sentezleyen retrovirüsler:** Viral genomda, belli hücresel genlerin transkripsiyonunu bozan düzenleyici proteinler kodlanır.

**DNA virüslerinin tümör oluşturma mekanizmaları:**

- Transforme edici proteinlerin sentezlenmesi
- Tümör baskılayıcılarının inaktive edilmesi
- X proteini sentezi
- Hücresel DNA tamirinin engellenmesi
- Transkripsiyonun aktive edilmesi
- Hücrelerin ölümsüzleştirilmesi

```karsilastir
baslik: Tümör oluşturma mekanizmaları
sutunlar: [Retrovirüsler, DNA virüsleri]
satirlar:
  - { ozellik: Temel yol, degerler: ["Genoma entegrasyon ve onkojen etkisi", Protein sentezi üzerinden hücre kontrolünü ele geçirme] }
  - { ozellik: Örnek mekanizma, degerler: ["v-onc taşıma, c-onc yakınına entegrasyon, düzenleyici protein", "Transforme edici protein, X proteini, tümör baskılayıcı inaktivasyonu"] }
  - { ozellik: Hücre üzerindeki sonuç, degerler: [Hücresel regülasyonun bozulması, Hücrelerin ölümsüzleştirilmesi] }
```

## Virüs nedenli teratogenezis

**Teratogenezis**, yavruda fötal gelişim sırasında meydana gelen gelişim bozukluklarıdır; bunlara neden olan etkenlere **teratojen** denir. Teratojenik etkilerin görülme riski, fötusta **organogenezisin şekillendiği dönemde** gerçekleşen enfeksiyonlarda en yüksektir.

**Teratojenik etkilerin muhtemel sebepleri:**

| Sebep | Açıklaması |
|---|---|
| **Hücre nekrozu** | Fötal dokularda litik virüs üremesine bağlı hücre nekrozu |
| **Bölünme kapasitesinde azalma** | Virüs çoğalmasına bağlı olarak hücrelerde bölünme kapasitesinin azalması ve fötal dokularda gelişme bozukluklarının oluşması |
| **Kromozom hasarı** | Virüs enfeksiyonuna bağlı kromozom hasarları |
| **Generalize vaskülitis** | Dokularda hipoksi gelişmesi ve hücrelerin bölünme kapasitesinin azalması |

**Teratojenik etkili virüsler:**

| RNA virüsleri | | DNA virüsleri | |
|---|---|---|---|
| *Bunyaviridae* | Akabane, Schmallenberg | *Parvoviridae* | Feline panlökopeni |
| *Flaviviridae* | BVD, Border | *Herpesviridae* | Herpes simplex virus |
| *Reoviridae* | Mavi dil, EHD | | |
| *Togaviridae* | Kızamıkçık | | |
| *Retroviridae* | HIV, AIDS | | |
| *Arenaviridae* | Lenfositik koriomeningitis | | |

```gruplandir
baslik: Teratojenik virüsü genomuna göre ayır
gruplar:
  RNA virüsü: [Akabane, BVD, Mavi dil, Kızamıkçık, Lenfositik koriomeningitis]
  DNA virüsü: [Feline panlökopeni, Herpes simplex virus]
```

:::onemli Vertikal bulaşma, teratogenezis ve persiste enfeksiyon
Üçü de aynı virüslerde buluşur: BVD, Border, mavi dil ve Akabane hem transplasental geçer, hem teratojeniktir, hem de persiste enfekte hayvan bırakabilir.
:::

:::ozet Bölümün özeti
- İnsidens sağlıktan hastalığa geçişi, prevalans o andaki durumu gösterir; sörvelans detaylı monitöringdir.
- Hastalık belirleyiciler virüs, konakçı, çevre ve ekoloji başlıklarında toplanır.
- Horizontal bulaşma altı, vertikal bulaşma herediter ve kongenital yollarla olur.
- 500 arbovirüsten 100'ü insanlarda, 40'ı hayvanlarda hastalık yapar.
- Sistemik yayılma kan (pasif ve aktif viremi) ya da sinir yoluyla olur.
- Persiste enfeksiyon latent, kronik, slow ve immünotolere olarak dörde ayrılır.
- Teratojenik etki en çok organogenezis döneminde görülür.
:::
