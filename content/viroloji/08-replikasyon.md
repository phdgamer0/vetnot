---
baslik: Viral replikasyon ve antiviral ilaçlar
ozet: Virüsün hücreye tutunmasından yeni virionların çıkışına kadar bütün basamakları, yedi replikasyon grubunu ve bu basamakları durduran ilaçları öğreneceksin.
grup: Çoğalma ve genetik
sure: 45
slaytlar: "160-214"
hedefler:
  - Üreme siklusunun altı basamağını sırasıyla açıklayabilmek
  - Penetrasyonun üç yolunu ve kılıftan sıyrılmanın nasıl gerçekleştiğini anlatabilmek
  - Yedi genom grubunun mRNA'ya hangi yoldan ve hangi enzimle ulaştığını gösterebilmek
  - Zarflı ve zarfsız virüslerin hücreden çıkışını karşılaştırabilmek
  - Antiviral ilaçları etkiledikleri basamağa göre sınıflandırabilmek
---

Virüsün organeli yok, hücre dışında çoğalamıyor. O hâlde bir virüs partikülünden yeni virüsler nasıl doğuyor? Bu bölümde virüsü hücre yüzeyinden çekirdeğe, oradan tekrar dışarıya kadar izleyeceğiz. Son kesitte de aynı yolu tersinden okuyacağız: hangi ilaç, bu yolu hangi noktada kesiyor?

## Üreme siklusu ve temel kavramlar

Virüsün hücreye girişi, çoğalması ve tekrar hücre dışına salınması arasında geçen süreye **virüs üreme siklusu** denir. Virüsler zorunlu hücre içi (*obligat intraselüler*) ajanlar olduğu için bu siklus ancak canlı hücrede tamamlanır.

### Nerede çoğalır?

Genel kural kolaydır: **RNA virüsleri sitoplazmada, DNA virüsleri çekirdekte** çoğalır. Kuralın istisnaları da az sayıdadır.

| Genom | Genel kural | İstisnalar |
|---|---|---|
| RNA | Sitoplazma | Orthomyxovirüsler ve retrovirüsler |
| DNA | Çekirdek | Poksvirüsler, iridovirüsler ve asfavirüsler |

Enfekte hücrede virüsün çoğaldığı yerde **inklüzyon cisimcikleri** görülebilir. Aşağıda bir deri lezyonunun histolojik kesiti ve bir sinir hücresinin sitoplazmasındaki inklüzyon cisimciği var.

![Deri lezyonunun histolojik kesiti](viroloji/koyun-cicegi-deri.webp)
![Sinir hücresinin sitoplazmasında inklüzyon cisimciği](viroloji/negri-cisimcigi.webp)

### Tropizm ve interferens

**Tropizm**, virüsün belli bir doku veya hücreyi enfekte edebilme yeteneğidir. Virüs pek çok farklı dokuda çoğalabiliyorsa **pantropizmden** söz edilir.

Bir viral enfeksiyonda klinik belirtilerin çıkması için virüsün giriş yerindeki hücrelerden sonra **hedef hücreleri** de enfekte etmesi gerekir. Bazı enfeksiyonlarda ise giriş yerindeki hücreler zaten hedef hücrelerdir. Solunum sistemi enfeksiyonları böyledir.

**İnterferens**, bir hücrenin ikinci bir virüsle enfekte olmasının, yani **süperenfeksiyonun** engellenmesidir. Laboratuvarda işe yarar: hücrede gözle görülür hasar (CPE) oluşturmayan virüslerin teşhisinde interferens fenomeninden yararlanılır.

### Eklips: virüsün gözden kaybolduğu dönem

Enfeksiyonun hemen başında, hücreye verilen virüsün miktarı hızla azalır. Bir süre enfekte hücrede virüs gösterilemez. Bu kaybolma, ilk yeni nesil (*progeny*) virüs ortaya çıkana kadar sürer; ardından enfektif virüs sayısı hızla artar. Virüsün gösterilemediği bu döneme **eklips (gölge) periyodu** denir.

```grafik
tur: cizgi
baslik: Üreme siklusunda virüs miktarı
birim: göreli miktar
x: [Tutunma, Penetrasyon, Eklips, Olgunlaşma, Saçılma]
seriler:
  - { ad: Virüs miktarı, veri: [1.2, 0.7, 0.7, 4, 5] }
sematik: true
not: Penetrasyondan sonra virüs miktarı düşer, eklipsin ardından yeni virionlarla hızla yükselir.
```

:::dikkat Eklips boş bir bekleme değildir
Virüs bu dönemde görünmez, çünkü parçalarına ayrılmıştır. Oysa genom kopyalama ve protein sentezi tam bu sırada yapılır. "Sentez" aşamasının öbür adı bu yüzden eklipstir.
:::

## Tutunma, penetrasyon ve kılıftan sıyrılma

Replikasyon altı basamakta ilerler:

```adimlar
baslik: Bir virüsün hücredeki yolculuğu
adimlar:
  - ad: Tutunma (attachment)
    metin: "Virüs, hücre yüzeyindeki **spesifik reseptöre** bağlanır. Uygun ısı, pH ve iyon (Mg<sup>+2</sup>) ister, **geri dönüşümlüdür**."
  - ad: İçeri alınma (penetrasyon)
    metin: "Virüs tutunduğu hücrenin içine girer. Üç yolu vardır: **translokasyon**, **pinositoz** (reseptör aracılı endositoz) ve **füzyon**."
  - ad: Kılıftan sıyrılma (uncoating)
    metin: "Nükleokapsid parçalanır, **nükleik asit** serbest kalır."
  - ad: Sentez (eklips)
    metin: "Genom kopyalanır (**replikasyon**), mRNA yapılır (**transkripsiyon**), proteinler üretilir (**translasyon**)."
  - ad: Olgunlaşma (matürasyon)
    metin: "Viral genom kapsidin içine alınır, **nükleokapsid** oluşur."
  - ad: Dışarı dökülme
    metin: "Yeni virionlar **hücre lizisi** veya **tomurcuklanma** ile hücreden çıkar."
```

### Tutunma

Virüsün hücreye tutunabilmesi için üç koşul gerekir: hücrede **spesifik reseptör**, **uygun ısı ve pH**, yeterli **iyon konsantrasyonu** (Mg<sup>+2</sup>). Tutunma geri dönüşümlüdür. Antijene bağlanmış antikorlar bazen bu bağlanmayı engelleyebilir.

| Virüs | Tutunduğu yapı |
|---|---|
| Newcastle hastalığı virüsü ve influenza A | Siyalik asit |
| HIV | CD4<sup>+</sup> T yardımcı (helper) hücresi |
| Kuduz virüsü | Asetilkolin reseptörü |

### Penetrasyon

Penetrasyon, bağlanmayı izleyen ve virüsün hücreye girdiği evredir.

- **Translokasyon:** Partikül hücresel reseptöre bağlanır, reseptör aracılığıyla hücre zarını geçer ve sitoplazmada serbest kalır. Reseptör hücre tarafından yeniden kullanılmak üzere yüzeye döner.
- **Pinositoz (reseptör aracılı endositoz):** Hücre zarı içeri çöker, virüsü bir kesecik içinde alır. Kesecik içeriği asitleşir ve membranlar kaynaşır.
- **Füzyon:** Viral zarf hücre zarıyla birleşir, nükleokapsid doğrudan sitoplazmaya geçer.

```svg
baslik: Hücreye girişin üç yolu
aciklama: Translokasyonda partikül zarı reseptörle geçer; füzyonda viral zarf hücre zarına karışır; endositozda virüs bir kesecik içinde alınır.
kod: |
  <svg viewBox="0 0 520 430">
    <g text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="600"><text x="88" y="22">Translokasyon</text><text x="260" y="22">Füzyon</text><text x="432" y="22">Endositoz</text></g>
    <rect x="4" y="150" width="512" height="272" rx="8" fill="var(--surface-2)"/>
    <g stroke="var(--c5)" stroke-width="7" fill="none"><path d="M4 150 H174"/><path d="M176 150 H228 M292 150 H344"/><path d="M346 150 H382 C382 226 482 226 482 150 H516"/></g>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5">
      <path d="M88 50 l24 14 v28 l-24 14 l-24 -14 v-28z"/><path d="M88 122 l24 14 v28 l-24 14 l-24 -14 v-28z"/><path d="M88 262 l24 14 v28 l-24 14 l-24 -14 v-28z"/></g>
    <g fill="none" stroke="var(--c4)" stroke-width="3"><path d="M78 78 q5 -9 10 0 t10 0"/><path d="M78 150 q5 -9 10 0 t10 0"/><path d="M78 290 q5 -9 10 0 t10 0"/></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"><circle cx="260" cy="76" r="28"/><path d="M228 150 C222 108 298 108 292 150"/><circle cx="432" cy="76" r="28"/><circle cx="432" cy="166" r="28"/></g>
    <circle cx="432" cy="292" r="42" fill="none" stroke="var(--c5)" stroke-width="6"/><circle cx="432" cy="292" r="26" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <g fill="none" stroke="var(--c4)" stroke-width="4"><path d="M246 78 q7 -12 14 0 t14 0"/><path d="M246 142 q7 -12 14 0 t14 0"/><path d="M246 292 q7 -12 14 0 t14 0"/><path d="M418 78 q7 -12 14 0 t14 0"/><path d="M418 168 q7 -12 14 0 t14 0"/><path d="M418 294 q7 -12 14 0 t14 0"/></g>
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="none" class="anim-akis"><path d="M88 190 V250"/><path d="M260 170 V270"/><path d="M432 222 V242"/></g>
    <g fill="var(--ink-2)"><path d="M88 258 l-6 -11 h12z"/><path d="M260 280 l-6 -11 h12z"/></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="88" y="350">Kapsid</text><text x="88" y="370">sitoplazmada</text><text x="260" y="350">Nükleokapsid</text><text x="260" y="370">sitoplazmada</text><text x="432" y="360">Endozomda</text><text x="432" y="380">asitleşme</text></g>
    <text x="260" y="410" text-anchor="middle" font-size="15" fill="var(--ink)">Sitoplazma</text>
  </svg>
```

### Kılıftan sıyrılma

Nükleik asidin serbest kalma yolu virüse göre değişir:

- Bazı virüslerde **füzyon proteini** sayesinde viral zarf hücre membranıyla birleşir ve nükleokapsid sitoplazmaya salınır.
- Endozomla alınan virüslerde endozom içinde **H<sup>+</sup> iyonu artar**. Kesecik içeriğinin **asit** yöne kayması, nükleik asidin sitoplazmaya bırakılmasını sağlar.
- **Zarfsız** virüslerde nükleokapsid bazı enzimlerle parçalanır ve nükleik asit serbest kalır.

Endozomdaki asitleşmeyi aklında tut: amantadin tam burada etki eder.

## Sentez: replikasyon, transkripsiyon, translasyon

Eklips döneminde hücrede üç ayrı iş yürür. İlk ikisi sık karıştırılır, çünkü ikisinde de nükleik asit yapılır; ama amaçları farklıdır.

```karsilastir
baslik: Genom kopyalamak mı, mRNA yapmak mı?
sutunlar: [Replikasyon, Transkripsiyon]
satirlar:
  - { ozellik: Amaç, degerler: [Yeni viral genomlar oluşturmak, Viral protein sentezi için mRNA oluşturmak] }
  - { ozellik: Ürün, degerler: [Genomun yeni kopyası, "Genellikle belirli genlerin RNA'sı"] }
  - { ozellik: Ürünün gideceği yer, degerler: [Yeni virionlara aktarılır, Viral proteinlerin sentezinde kullanılır] }
```

**Translasyon** ise mRNA'ya aktarılmış genetik bilginin **ribozomlarda** çözümlenerek proteine çevrilmesidir. Ribozomda mRNA'daki her üçlü şifreyi bir **tRNA** karşılar ve amino asitler sırayla birbirine eklenir.

### Transkripsiyon sonrası işlemler

mRNA translasyona girmeden önce bazı işlemlerden geçer: **5' ucuna başlık eklenmesi (capping)**, **poliadenilasyon**, **metilasyon** ve çekirdekte çoğalan virüslerde **birleşme**. Ribavirinin etkilerinden biri de 5' capping oluşumunu engellemektir.

### Erken ve geç dönem proteinleri

| Dönem | Proteinlerin görevi |
|---|---|
| **Erken** | Viral protein sentezini yönetmek, viral nükleik asit sentezini yönetmek, konak hücre fonksiyonlarını bozmak |
| **Geç** | Virüs yapısına katılacak yüzey glikoproteinlerini oluşturmak |

Sıra mantıklıdır: virüs önce hücrenin yönetimini ele alır, sonra yeni partiküllerin parçalarını ürettirir. Adenovirüs bu düzenin örneğidir. Çekirdeğe giren genomdan önce erken proteinler (E1A) yapılır. Ardından DNA polimeraz gibi replikasyon proteinleri gelir, viral DNA kopyalanır. En son yapısal proteinler üretilir; bunlar çekirdekte genomla birleşip yeni virionu kurar.

```sirala
baslik: Adenovirüsün çoğalma sırası
ogeler: [Hücreye giriş ve endozom, Genomun çekirdeğe geçişi, Erken proteinlerin yapımı, Viral DNA'nın kopyalanması, Yapısal proteinlerin yapımı, Çekirdekte montaj]
```

## Yedi grup, tek hedef: mRNA

Virüslerin genomu ne kadar farklı olursa olsun hepsinin ulaşması gereken yer aynıdır: **mRNA**. **Baltimore sınıflandırması** virüsleri genomdan mRNA'ya giden yola göre yedi gruba ayırır.

```svg
baslik: Genomdan mRNA'ya giden yollar
aciklama: Tek iplikçikli DNA, kısmi çift iplikçikli DNA ve retrovirüs RNA'sı önce dsDNA'ya çevrilir. Pozitif, negatif ve çift iplikçikli RNA ise dsDNA'ya uğramadan mRNA'ya ulaşır.
kod: |
  <svg viewBox="0 0 520 470">
    <g fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"><rect x="8" y="20" width="150" height="50" rx="8"/><rect x="8" y="90" width="150" height="50" rx="8"/><rect x="8" y="160" width="150" height="50" rx="8"/></g>
    <rect x="222" y="82" width="110" height="66" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5"/>
    <rect x="402" y="82" width="110" height="66" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <g fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"><rect x="196" y="270" width="150" height="50" rx="8"/><rect x="196" y="335" width="150" height="50" rx="8"/><rect x="196" y="400" width="150" height="50" rx="8"/></g>
    <g text-anchor="middle" fill="var(--ink)" font-size="16"><text x="83" y="51">Grup 2: ssDNA</text><text x="83" y="111">Grup 7: kısmi</text><text x="83" y="130">dsDNA</text><text x="83" y="181">Grup 6: ssRNA</text><text x="83" y="200">(retrovirüs)</text>
    <text x="277" y="111" font-weight="600">dsDNA</text><text x="277" y="131" font-size="15">Grup 1</text><text x="457" y="121" font-size="19" font-weight="600">mRNA</text>
    <text x="271" y="301">Grup 4: ssRNA (+)</text><text x="271" y="366">Grup 5: ssRNA (−)</text><text x="271" y="431">Grup 3: dsRNA</text></g>
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="none" class="anim-akis"><path d="M158 45 C200 45 200 92 218 98"/><path d="M158 115 H218"/><path d="M158 185 C200 185 200 138 218 132"/><path d="M332 115 H398"/><path d="M346 295 C430 295 440 220 442 154"/><path d="M346 360 C452 360 457 240 457 154"/><path d="M346 425 C478 425 474 250 472 154"/></g>
    <g fill="var(--ink-2)"><path d="M222 100 l-10 -7 l1 11z"/><path d="M222 115 l-10 -5 v10z"/><path d="M222 130 l-10 -3 l3 9z"/><path d="M402 115 l-10 -5 v10z"/><path d="M442 149 l-5 10 h10z"/><path d="M457 149 l-5 10 h10z"/><path d="M472 149 l-5 10 h10z"/></g>
  </svg>
```

| Grup | Genom | Örnek aileler |
|---|---|---|
| 1 | dsDNA | *Herpesviridae*, *Adenoviridae*, *Papillomaviridae*, *Poxviridae*, *Iridoviridae* |
| 2 | ssDNA | *Parvoviridae*, *Circoviridae* |
| 3 | dsRNA | *Reoviridae*, *Birnaviridae*, *Picobirnaviridae* |
| 4 | ssRNA (+) | *Picornaviridae*, *Caliciviridae*, *Astroviridae*, *Flaviviridae*, *Togaviridae*, *Coronaviridae*, *Arteriviridae* |
| 5 | ssRNA (−) | *Paramyxoviridae*, *Rhabdoviridae*, *Filoviridae*, *Bornaviridae*, *Arenaviridae*, *Bunyaviridae*, *Orthomyxoviridae* |
| 6 | ssRNA, revers transkriptazlı | *Retroviridae* |
| 7 | Kısmi dsDNA | *Hepadnaviridae* |

### Grup 1: dsDNA virüsleri

Viral dsDNA iki işe birden kalıp olur. **DNA bağımlı DNA polimeraz** yeni viral DNA'yı, **DNA bağımlı RNA polimeraz** ise mRNA'yı yapar. mRNA ribozomlarda viral proteine çevrilir. RNA polimerazın nereden geldiği, virüsün çoğaldığı yere bağlıdır:

- **Sitoplazmada çoğalanlar** (*Poxviridae*, *Asfarviridae*) **kendi yapılarındaki** DNA bağımlı RNA polimerazı kullanır ve doğrudan **monosistronik** RNA transkriptleri çıkarır.
- **Çekirdekte çoğalanlar** **hücresel** DNA bağımlı RNA polimeraz II'yi kullanır. Önce **polisistronik** mRNA transkriptleri çıkar, bunlardan monosistronik RNA yapılır.

### Grup 2: ssDNA virüsleri

Bir basamak fazladır. Tek iplikçikli DNA önce DNA bağımlı DNA polimerazla **çift iplikçikli** hâle gelir. Sonrası grup 1 ile aynıdır: çekirdekte hücresel RNA polimeraz II transkripsiyonu yapar, monosistronik RNA'lardan proteinler elde edilir.

```akis
baslik: Tek iplikçikli DNA'dan proteine
yon: dikey
dugumler:
  - { ad: Viral ssDNA, ok: DNA bağımlı DNA polimeraz }
  - { ad: Viral dsDNA, not: Yeni viral DNA da buradan kopyalanır, ok: "DNA bağımlı RNA polimeraz (transkripsiyon)" }
  - { ad: Viral mRNA, ok: "ribozom (translasyon)" }
  - { ad: Viral proteinler }
```

### Grup 3: dsRNA virüsleri

Sitoplazmada çoğalırlar ve **her segment ayrı ayrı** replike olur. Virionda bulunan **transkriptaz**, her segmentin (−) polariteli iplikçiğinden (+) polariteli bir iplikçik yapar. Bu (+) iplikçiğin iki görevi vardır: bir yandan **mRNA** olarak protein sentezine girer, öbür yandan yeni virionlara konacak **dsRNA'nın** yapımına katılır.

### Grup 4: pozitif polariteli ssRNA virüsleri

Viral RNA doğrudan **mRNA görevi** görür ve ribozomda translasyona girer. Bu virüsler yapılarında RNA polimeraz taşımaz. İki alt gruba ayrılırlar:

- **A. Polisistronik RNA'lılar:** *Picornavirales*, *Caliciviridae*, *Astroviridae*, *Togaviridae*, *Flaviviridae*. Ürün, translasyon sonrası **kesimle** ayrı proteinlere bölünür. Bir pikornavirüste genom önce tek uzun protein olarak okunur; bu protein P1, P2 ve P3 parçalarına kesilir. P1'den kapsid proteinleri çıkar. Genom kopyalanırken önce (−) iplikçik, ondan da yeni (+) genomlar yapılır.
- **B. Nested set mRNA yapanlar:** *Coronaviridae* ve *Arteriviridae*. **5' ucu farklı, 3' ucu aynı** olan bir mRNA takımı sentezlerler.

### Grup 5: negatif polariteli ssRNA virüsleri

Yapılarında **RNA bağımlı RNA polimeraz** taşırlar, çünkü genomları doğrudan okunamaz. RNA bu enzimle eşlenir ve mRNA sentezlenir. **Erken dönemde** daha çok yapısal olmayan (NS), **geç dönemde** daha çok yapısal (S) proteinler yapılır. Segmentli olanlarda hem monosistronik hem polisistronik mRNA görülür.

Zarflı bir negatif polariteli virüste süreç şöyle tamamlanır: virüs endozomla girer, genom sitoplazmada mRNA'lara yazılır. Zar proteini endoplazmik retikulum ve Golgi üzerinden hücre zarına taşınır. Diğer proteinler yeni kopyalanan (−) genomla birleşir ve virion hücre zarından tomurcuklanarak çıkar.

### Grup 6: retrovirüsler

Genomları pozitif polaritelidir ve aynı iplikçiğin **bir kopyasını daha** taşırlar. Buna rağmen genom doğrudan ribozoma gitmez, önce DNA'ya çevrilir.

```akis
baslik: Retrovirüsün çoğalması
yon: dikey
dugumler:
  - { ad: Viral RNA, not: "Pozitif polariteli, iki kopya", ok: revers transkriptaz }
  - { ad: cDNA, not: Tek iplikçikli DNA, ok: revers transkriptaz }
  - { ad: dsDNA, ok: konak genomuna entegrasyon }
  - { ad: Provirus, not: Enfeksiyon persiste hâle geçer, ok: hücresel RNA polimeraz II }
  - { ad: mRNA, ok: translasyon }
  - { ad: Viral proteinler }
```

Konak genomuna yerleşmiş bu viral DNA'ya **provirus** denir.

### Grup 7: hepadnavirüsler

Viral genom **kısmi** çift iplikçikli DNA'dır; önce **tam dsDNA'ya** tamamlanır. Hücresel DNA bağımlı RNA polimeraz II bundan viral RNA yapar. **Revers transkriptaz** bu RNA'dan tek iplikçikli cDNA'yı, ardından yeni iplikçiği oluşturur. mRNA ve protein sentezi bunu izler.

:::onemli Revers transkriptaz kullanan iki aile
*Retroviridae* RNA genomla başlar, DNA'dan geçer. *Hepadnaviridae* DNA genomla başlar, RNA'dan geçer. Enzim aynıdır, yön terstir.
:::

```esles
baslik: Grubu ayırt edici özelliğiyle eşleştir
ciftler:
  - ["Poxviridae (grup 1)", Kendi DNA bağımlı RNA polimerazını taşır]
  - ["Parvoviridae (grup 2)", Önce dsDNA'ya tamamlanır]
  - ["Reoviridae (grup 3)", Her segment ayrı replike olur]
  - ["Coronaviridae (grup 4)", Nested set mRNA yapar]
  - ["Rhabdoviridae (grup 5)", RNA bağımlı RNA polimeraz taşır]
  - ["Retroviridae (grup 6)", Provirus oluşturur]
```

## Olgunlaşma ve hücreden çıkış

**Matürasyonda** kapsid proteinleri son hâlini alır, viral genom kapsidin içine girer ve nükleokapsid oluşur. Olgunlaşma sitoplazmada ya da çekirdekte gerçekleşebilir:

| Sitoplazmada | Çekirdekte |
|---|---|
| *Picornaviridae* | *Adenoviridae* |
| *Poxviridae* | *Papovaviridae* |
| *Reoviridae* | *Parvoviridae* |

Yeni virionlar iki yoldan çıkar:

- **Hücre lizisi:** Daha çok çıplak virüslerin yoludur. Virionlar yeterli yoğunluğa ulaşınca hücre apoptoza uğrayıp parçalanır, virüsler serbest kalır. Zarfsız virüsler, virüs dolu keseciklerle **ekzositozla** da çıkabilir.
- **Tomurcuklanma:** Zarflı virüslerin yoludur. Zarf; **plazma membranı, çekirdek zarı, endoplazmik retikulum** veya **Golgiden** köken alabilir. Zarf hücre içinden alınmışsa virion bir kesecikle dışarı atılır.

```svg
baslik: Zarfsız ve zarflı virüsün çıkışı
aciklama: Solda hücre parçalanır ve zarfsız virionlar serbest kalır. Sağda peplomerler zara yerleşir, nükleokapsid altına gelir ve virion zar alarak tomurcuklanır.
kod: |
  <svg viewBox="0 0 520 330">
    <g text-anchor="middle" font-size="17" font-weight="600" fill="var(--ink)"><text x="125" y="24">Lizis</text><text x="390" y="24">Tomurcuklanma</text></g>
    <path d="M225 120 L190 60 H60 L22 160 L60 262 H190 L225 200" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="80" cy="190" r="32" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5"><path d="M110 90 l12 7 v14 l-12 7 l-12 -7 v-14z"/><path d="M155 118 l12 7 v14 l-12 7 l-12 -7 v-14z"/><path d="M150 176 l12 7 v14 l-12 7 l-12 -7 v-14z"/><path d="M196 148 l12 7 v14 l-12 7 l-12 -7 v-14z" class="anim-nabiz"/><path d="M238 128 l12 7 v14 l-12 7 l-12 -7 v-14z" class="anim-nabiz"/><path d="M240 176 l12 7 v14 l-12 7 l-12 -7 v-14z" class="anim-nabiz"/></g>
    <g fill="none" stroke="var(--c5)" stroke-width="6"><path d="M276 175 H296 C300 128 350 128 354 175 H384"/><path d="M384 175 H424 C436 170 420 156 412 148"/><path d="M512 175 H462 C450 170 466 156 474 148"/></g>
    <circle cx="443" cy="112" r="42" fill="var(--c2-soft)" stroke="var(--c5)" stroke-width="6"/>
    <g stroke="var(--c4)" stroke-width="3"><path d="M325 138 V122 M306 146 L298 132 M344 146 L352 132 M443 68 V54 M481 88 L493 80 M405 88 L393 80 M487 122 H501 M399 122 H385"/></g>
    <g stroke="var(--c1)" stroke-width="4" fill="none"><path d="M308 162 q8 -14 17 0 t17 0"/><path d="M424 112 q9 -16 19 0 t19 0"/></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="80" y="195">Çekirdek</text><text x="125" y="292">Hücre parçalanır,</text><text x="125" y="312">virionlar serbest kalır</text><text x="325" y="205">Nükleokapsid</text><text x="325" y="224">zara yaklaşır</text><text x="450" y="205">Virion zarf</text><text x="450" y="224">alarak ayrılır</text><text x="390" y="292">Zara yerleşen peplomerler</text><text x="390" y="312">zarfla birlikte gelir</text></g>
  </svg>
```

## Çoğalmayı durdurmak: antiviral ilaçlar

Antiviral ilaçların etkilediği virüs türleri sınırlıdır; sistemik kullanımları pek çok sorunu beraberinde getirebildiği için özen ister. İyi bir antiviral ilaç:

1. Kanserojen olmamalı, mutasyonu olabildiğince az tetiklemelidir.
2. Geniş etki spektrumlu ve plazma yarı ömrü uzun olmalıdır.
3. Hücre fonksiyonunu etkilemeden viral çoğalmayı durdurmalıdır.
4. Bağışıklık sistemini baskılamamalıdır.

Replikasyon iki dönemde hedef alınır: **adsorbsiyon ve penetrasyon** sırasında ya da **eklips** döneminde.

### Adsorbsiyon ve penetrasyonu engelleyenler

Tutunma iki yolla engellenebilir. Birincisinde virüsün tutunma proteinini (**VAP**, *virus attachment protein*) **taklit eden** ajan hücre reseptörünü kapatır. İkincisinde **hücre reseptörünü taklit eden** bir madde VAP ile birleşir, virüs hücreye bağlanamaz. Sentetik peptitler, dekstran sülfat ve süramin sodyum bu gruptandır; endikasyonları HIV'dir.

Penetrasyonu engelleyen ilaçlar hücre membranındaki **iyon kanallarını** bloke eder, endozomun **pH'ını yükseltir**. Asitleşme olmayınca virüs içeri geçemez. Amantadin, somantidin ve tromantidin örnektir.

### Eklips döneminde etkileyenler

```agac
baslik: Eklips dönemi ilaçları
kok:
  ad: Eklipste etkili olanlar
  alt:
    - ad: Nükleotid analogları
      not: "DNA sentezinde normal nükleotidin yerine geçer, zincir uzamasını bitirir. Asiklovir, vidarabin, gansiklovir (antiherpetikler)"
    - ad: Asidifikasyonu engelleyenler
      not: "Nükleokapsidin asit veziküllerinde parçalanmasını önler. Paramyxo- ve orthomyxovirüs enfeksiyonları. Amantadin"
    - ad: Transkripsiyonu engelleyenler
      not: "Transkripsiyonu, revers transkripsiyonu ve mRNA ekspresyonunu önler. Çiçek grubu, retrovirüs enfeksiyonları, hepatitler. Azidovudin (AZT), interferon, ribavirin"
```

### Yakından bakılması gereken dört ilaç

**Asiklovir.** Guanozin benzeri bir **nükleosid baz analoğudur** ve viral DNA polimerazı inhibe eder. Bir **ön ilaçtır (pro-drug)**: onu etkin hâle getiren, virüsle enfekte hücredeki **viral timidin kinaz** enzimidir. Asiklovir monofosfat, trifosfat hâline kadar fosforile olur. Herpesvirüs enfeksiyonlarında kullanılır.

**Ribavirin.** Sentetik bir nükleosid analoğudur; bazı DNA ve RNA virüslerine etkilidir. Genetik materyalin kopyalanmasına müdahale eder, **5' capping** oluşumunu engeller ve RNA polimerazı inhibe eder. Endikasyonları hepatit B ve C'dir.

**Amantadin.** İnfluenza A'ya etkilidir. **Endozom pH'ını yükselterek** kılıftan sıyrılmayı engeller.

**İnterferonlar.** Bakteri, virüs, parazit ve tümör hücrelerine karşı bağışıklık hücrelerinin yaptığı doğal proteinlerdir, sitokin ailesindendir. Vücudun diğer hücrelerinde viral replikasyonu inhibe ederek bağışık yanıta yardım ederler.

| İnterferon | Kaynağı |
|---|---|
| **IFN-alfa** | Çoğunlukla monositler ve transforme B hücreleri; bazı antijen ve virüslerin uyarısıyla |
| **IFN-beta** | Fibroblastlar |
| **IFN-gama** | Antijenle uyarılan T lenfositleri ve NK hücreleri; immünomodülatör etkisi daha fazla, antiviral etkisi alfa ve betadan az |
| **IFN-tau** | Trofoblastlar |

İnterferonların üç etkisi vardır:

- **Antiviral:** Virüsün hücreye girişini, viral RNA ve protein sentezini inhibe eder.
- **İmmünomodülatör:** Hücre yüzeyinde majör histokompatibilite antijenlerinin ekspresyonunu ve doğal öldürücü (NK) hücre aktivitesini artırır.
- **Antiproliferatif:** Normal hücrede geri dönüşümlü, neoplazik hücrede geri dönüşümsüz sitostaz yapar; onkojen virüslerin transforme edici etkisini inhibe eder.

### Toplu ilaç tablosu

| İlaç | Hedef virüs | Etki noktası |
|---|---|---|
| Asiklovir | Herpesvirüs | Viral DNA sentezini inhibe eder, zinciri sonlandırır |
| Gansiklovir | Herpesvirüs | Fosforilasyon sonrası viral DNA sentezini inhibe eder |
| Remdesivir | SARS-CoV-2 ve bazı RNA virüsleri | RNA sentezini inhibe ederek genom replikasyonunu baskılar |
| Favipiravir | RNA virüsleri | RNA bağımlı RNA polimeraz |
| Ribavirin | RNA virüsleri | Birden fazla mekanizmayla viral RNA sentezini baskılar |
| Oseltamivir | İnfluenza A/B | Yeni virionların hücreden salınmasını engeller |
| Zanamivir | İnfluenza A/B | Nöraminidazı inhibe eder, virionun hücreden ayrılmasını azaltır |
| Amantadin | İnfluenza A | Kılıftan sıyrılma için gereken proton akışını engeller |
| Rimantadin | İnfluenza A | M2 kanalını bloke ederek kılıftan sıyrılmayı önler |
| Zidovudin (AZT) | HIV | Nükleozid analoğu; viral DNA zincirinin uzamasını engeller |
| Enfuvirtid | HIV | Viral zarf ile hücre membranının füzyonunu engeller |
| Fostemsavir | HIV | HIV'in CD4<sup>+</sup> hücrelere bağlanmasını ve girişini engeller |

:::dikkat Amantadinin etki alanı
Slaytlarda penetrasyonu engelleyen ilaçlar grubunun endikasyonları arasında influenza A ve B, RSV ve herpes simplex enfeksiyonları sayılır. Amantadinin kendi anlatımında ve ilaç tablosunda ise yalnız **influenza A** yazar; hangisini esas alacağını hocana sor.
:::

```gruplandir
baslik: İlaç hangi basamağı keser?
gruplar:
  Tutunma ve giriş: [Enfuvirtid, Fostemsavir]
  Kılıftan sıyrılma: [Amantadin, Rimantadin]
  Genom sentezi: [Asiklovir, Remdesivir, Zidovudin]
  Hücreden çıkış: [Oseltamivir, Zanamivir]
```

:::ozet Bölümün özeti
- Sıra: tutunma, penetrasyon, kılıftan sıyrılma, sentez (eklips), olgunlaşma, dışarı dökülme.
- RNA virüsleri sitoplazmada, DNA virüsleri çekirdekte çoğalır. İstisnalar: orthomyxo ve retro; poks, irido ve asfa.
- Yedi grubun hepsi mRNA'ya ulaşmak zorundadır. (+) RNA doğrudan mRNA'dır; (−) RNA ve dsRNA virüsleri enzimini virionda taşır.
- Çıplak virüsler lizisle, zarflılar tomurcuklanmayla çıkar.
- Antiviraller ya girişi ya da eklips dönemini hedefler; oseltamivir ve zanamivir çıkışı engeller.
:::
