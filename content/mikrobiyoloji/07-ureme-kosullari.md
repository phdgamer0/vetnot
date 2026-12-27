---
baslik: Üremeyi etkileyen koşullar
ozet: Isı, oksijen, pH, besin, su, ozmotik basınç, hidrostatik basınç ve radyasyonun mikroorganizmaların üremesini nasıl belirlediği.
grup: Üreme ve mikrop kontrolü
sure: 26
slaytlar: "253-276"
hedefler:
  - Mikroorganizmaları üreme ısısı, oksijen ve pH isteğine göre sınıflandırabilmek
  - Oksijen gruplarını tüpteki üreme yerinden ve enzimlerinden tanıyabilmek
  - Enerji ve karbon kaynağına göre dört beslenme grubunu açıklayabilmek
  - Mineral, iz element ve üreme faktörlerinin görevlerini söyleyebilmek
  - Radyasyonun DNA'ya etkisini ve onarım yollarını anlatabilmek
---

Bir bakterinin nerede yaşayabileceğini çevresi belirler. Sekiz etken öne çıkar: **ısı, oksijen, pH, besin, su, ozmotik basınç, basınç ve radyasyon**. Her mikroorganizmanın bu etkenler için bir alt sınırı, bir üst sınırı ve en iyi ürediği bir aralığı (**optimum**) vardır. Laboratuvarda bir bakteriyi üretmek, bu aralığı ona sağlamak demektir. Üremesini engellemek de aralığın dışına çıkmakla olur.

## Isı

Üreme eğrisi ısı eksenine çizilirse bütün gruplarda benzer bir biçim çıkar: Isı yükseldikçe üreme hızı artar, optimumda en yükseğe ulaşır, sonra kısa sürede düşer.

| Grup | En düşük (°C) | Optimum (°C) | En yüksek (°C) | Açıklama |
|---|---|---|---|---|
| **Psikrofil** | 0'ın altında | 10-15 | 20'nin altında | En iyi düşük ısıda ürer |
| **Psikrotrof** | 0 | 15-30 | 25'in üstünde | Düşük ısıda üreyebilir, ılımlı ısıyı yeğler |
| **Mezofil** | 10-15 | 30-40 | 45'in üstünde | Bakterilerin çoğu, özellikle sıcakkanlı hayvanlarla yaşayanlar |
| **Termofil** | 45 | 50-85 | 100'ün üstünde (kaynama) | Grup içinde optimum ve üst sınır çok değişir |

Tabloyu okurken üç noktaya dikkat et:

- **Gruplar birbirine karışır.** Örneğin 20 °C'de hem psikrotroflar hem mezofiller üreyebilir. Bu yüzden bir bakterinin grubunu tek bir ısıda üremesi değil, optimumu belirler.
- **Psikrofil ile psikrotrof farklıdır.** İkisi de soğukta ürer; ama psikrofil soğuğu **yeğler** ve üst sınırı 20 °C'nin altındadır. Psikrotrof soğukta üreyebilir, ama ılımlı ısıyı yeğler.
- **Termofil için alt sınır 45 °C'dir.** Mezofilin üst sınırına yaklaştığı bu ısıda termofil üremeye yeni başlar.

Termofillerin de üstünde, 80-100 °C dolayında üreyen **hipertermofiller** vardır.

```svg
baslik: Isı gruplarının üreme aralıkları
aciklama: Psikrofil, psikrotrof, mezofil, termofil ve hipertermofil mikroorganizmaların ısıya göre üreme hızı eğrileri.
kod: |
  <svg viewBox="0 0 520 330">
    <path d="M30 262H505" stroke="var(--ink-2)" stroke-width="2.5"/>
    <g fill="none" stroke-width="3.5" stroke-linejoin="round">
      <path d="M46 262 L78 190 Q84 180 92 190 L104 262" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <path d="M54 262 L132 170 Q142 160 150 172 L172 262" fill="var(--c2-soft)" fill-opacity=".6" stroke="var(--c2)"/>
      <path d="M112 262 L178 138 Q188 126 196 140 L208 262" fill="var(--c6-soft)" fill-opacity=".6" stroke="var(--c6)"/>
      <path d="M208 262 L294 108 Q306 94 316 110 L344 262" fill="var(--c3-soft)" fill-opacity=".6" stroke="var(--c3)"/>
      <path d="M300 262 L402 80 Q414 64 424 84 L446 262" fill="var(--c4-soft)" fill-opacity=".6" stroke="var(--c4)"/>
    </g>
    <g fill="var(--ink)" font-size="15" font-weight="600" text-anchor="middle"><text x="66" y="168">Psikrofil</text><text x="118" y="146">Psikrotrof</text><text x="180" y="114">Mezofil</text><text x="296" y="82">Termofil</text><text x="414" y="50">Hipertermofil</text></g>
    <g fill="var(--ink-2)" font-size="15" text-anchor="middle"><text x="60" y="284">0</text><text x="136" y="284">20</text><text x="212" y="284">40</text><text x="288" y="284">60</text><text x="364" y="284">80</text><text x="440" y="284">100</text><text x="260" y="314">Isı (°C)</text></g>
    <g stroke="var(--ink-2)" stroke-width="2"><path d="M60 262v6M136 262v6M212 262v6M288 262v6M364 262v6M440 262v6"/></g>
  </svg>
```

:::klinik Vücut ısısında kim ürer?
Sıcakkanlı hayvanlarda yaşayan bakterilerin çoğu **mezofildir**; optimumları 30-40 °C'dir. Kültürlerin üremeye 37 °C'de alınması bununla uyumludur. Psikrotroflar ise 0 °C'ye kadar üreyebilir; ısının düşük olması onların çoğalmasını tek başına engellemez.
:::

## Oksijen

Oksijen kimi mikroorganizma için zorunlu, kimi için öldürücüdür. Farkı iki şey belirler: enerjiyi nasıl elde ettikleri ve oksijenin zararlı ürünlerine karşı enzimlerinin olup olmadığı.

- **Obligat aeroblar:** Fermentasyon yapamaz, enerjiyi aerobik solunumdan alır. Oksijensiz yaşayamaz.
- **Obligat anaeroblar:** Oksidatif fosforilasyon yapamaz, oksijenli ortamda ölür. **Katalaz, peroksidaz** ve **süperoksit dismutaz (SOD)** gibi koruyucu enzimleri yoktur.
- **Fakültatif anaeroblar:** Hem fermentasyon hem aerobik solunum yapabilir. Oksijenli ortamda da oksijensiz ortamda da ürer.
- **Aerotolerantlar:** Anaerobik solunum yapar, ama oksijen varlığında da canlı kalabilir; oksijeni tolere eder.
- **Mikroaerofiller:** Enerjiyi aerobik solunumdan alır, ama yalnızca düşük oksijende (**%2-10**) iyi ürer; daha yükseğinde ölür.

### Tüpte kim nerede ürer?

Derin bir besiyeri tüpünde oksijen en çok üsttedir, dibe doğru azalır. Bakterinin toplandığı yer oksijenle ilişkisini gösterir:

```svg
baslik: Oksijen gruplarının tüpteki yeri
aciklama: Obligat aerob üstte, fakültatif anaerob her yerde ama üstte yoğun, aerotolerant eşit dağılmış, obligat anaerob dipte, mikroaerofil yüzeyin biraz altında ürer.
kod: |
  <svg viewBox="0 0 520 350">
    <g fill="var(--c5-soft)" stroke="var(--ink-2)" stroke-width="3">
      <path d="M22 40V216a26 26 0 0 0 52 0V40Z"/><path d="M126 40V216a26 26 0 0 0 52 0V40Z"/><path d="M230 40V216a26 26 0 0 0 52 0V40Z"/><path d="M334 40V216a26 26 0 0 0 52 0V40Z"/><path d="M438 40V216a26 26 0 0 0 52 0V40Z"/>
    </g>
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="3"><rect x="18" y="16" width="60" height="26" rx="5"/><rect x="122" y="16" width="60" height="26" rx="5"/><rect x="226" y="16" width="60" height="26" rx="5"/><rect x="330" y="16" width="60" height="26" rx="5"/><rect x="434" y="16" width="60" height="26" rx="5"/></g>
    <g fill="var(--c6)">
      <rect x="26" y="50" width="44" height="20" rx="6"/><circle cx="36" cy="80" r="4"/><circle cx="50" cy="84" r="4"/><circle cx="62" cy="78" r="4"/>
      <rect x="130" y="50" width="44" height="20" rx="6"/><circle cx="140" cy="84" r="4"/><circle cx="156" cy="80" r="4"/><circle cx="168" cy="90" r="4"/><circle cx="146" cy="104" r="4"/><circle cx="162" cy="112" r="4"/><circle cx="138" cy="126" r="4"/><circle cx="154" cy="136" r="4"/><circle cx="168" cy="150" r="4"/><circle cx="140" cy="158" r="4"/><circle cx="156" cy="172" r="4"/><circle cx="142" cy="190" r="4"/><circle cx="164" cy="196" r="4"/><circle cx="152" cy="216" r="4"/>
      <circle cx="242" cy="58" r="4"/><circle cx="262" cy="66" r="4"/><circle cx="274" cy="54" r="4"/><circle cx="250" cy="84" r="4"/><circle cx="270" cy="92" r="4"/><circle cx="242" cy="108" r="4"/><circle cx="260" cy="118" r="4"/><circle cx="274" cy="134" r="4"/><circle cx="246" cy="142" r="4"/><circle cx="262" cy="156" r="4"/><circle cx="244" cy="172" r="4"/><circle cx="272" cy="178" r="4"/><circle cx="256" cy="194" r="4"/><circle cx="246" cy="214" r="4"/><circle cx="268" cy="212" r="4"/>
      <path d="M338 204V216a22 22 0 0 0 44 0V204Z"/><circle cx="350" cy="192" r="4"/><circle cx="368" cy="188" r="4"/><circle cx="358" cy="174" r="4"/><circle cx="374" cy="170" r="4"/><circle cx="348" cy="160" r="4"/>
      <rect x="442" y="80" width="44" height="24" rx="6"/><circle cx="452" cy="114" r="4"/><circle cx="474" cy="112" r="4"/><circle cx="462" cy="72" r="4"/>
    </g>
    <g fill="var(--ink)" font-size="15" font-weight="600" text-anchor="middle"><text x="48" y="270">Obligat</text><text x="48" y="289">aerob</text><text x="152" y="270">Fakültatif</text><text x="152" y="289">anaerob</text><text x="256" y="270">Aero-</text><text x="256" y="289">tolerant</text><text x="360" y="270">Obligat</text><text x="360" y="289">anaerob</text><text x="464" y="270">Mikro-</text><text x="464" y="289">aerofil</text></g>
    <g fill="var(--ink-2)" font-size="15" text-anchor="middle"><text x="48" y="318">SOD +</text><text x="48" y="338">Kat +</text><text x="152" y="318">SOD +</text><text x="152" y="338">Kat +</text><text x="256" y="318">SOD +</text><text x="256" y="338">Kat -</text><text x="360" y="318">SOD -</text><text x="360" y="338">Kat -</text><text x="464" y="318">SOD +</text><text x="464" y="338">Kat ±</text></g>
  </svg>
```

Enzimler tabloyu tamamlar. Süperoksit dismutaz yalnızca obligat anaeroblarda yoktur. Katalaz obligat aeroblarda ve fakültatif anaeroblarda vardır, aerotolerantlarda ve obligat anaeroblarda yoktur, mikroaerofillerde ise düşük düzeydedir ya da bulunmaz. Fakültatif anaerobun üstte daha yoğun üremesi de anlamlıdır: Oksijen varken aerobik solunum yapabilir.

Bir tüpe bakarak grubu bulmak için sırayla sor: Üreme yalnız dipte mi? Obligat anaerobdur. Yalnız yüzeyde mi? Obligat aerobdur. Yüzeyin hemen altında dar bir bant mı? Mikroaerofildir. Tüpün her yerinde mi? O zaman yoğunluğa bak: üstte belirgin artış varsa fakültatif anaerob, dağılım eşitse aerotoleranttır.

Anaerob bakteriler, oksijensiz ortam sağlayan kapalı bir kapta, **anaerobik jar** içinde üretilir.

```esles
baslik: Grubu üreme yeriyle eşleştir
ciftler:
  - [Obligat aerob, Yalnız yüzeyde]
  - [Obligat anaerob, Yalnız dipte]
  - [Mikroaerofil, Yüzeyin biraz altında]
  - [Aerotolerant, Her yerde eşit]
  - [Fakültatif anaerob, "Her yerde, üstte daha yoğun"]
```

## pH

Mikroorganizmalar en iyi ürediği pH'a göre üçe ayrılır:

- **Asidofiller:** pH 0 ile 5,5 arası
- **Nötrofiller:** pH 5,5 ile 7 arası
- **Alkalofiller:** pH 8,5 ile 11,5 arası

Bu sayılar grubun genel çerçevesidir. Tek tek türlere bakınca her birinin kendi aralığı olduğu görülür:

| Mikroorganizma | En düşük pH | Optimum pH | En yüksek pH |
|---|---|---|---|
| *Thiobacillus thiooxidans* | 0,5 | 2,0-2,8 | 4,0-6,0 |
| *Sulfolobus acidocaldarius* | 1,0 | 2,0-3,0 | 5,0 |
| *Bacillus acidocaldarius* | 2,0 | 4,0 | 6,0 |
| *Zymomonas lindneri* | 3,5 | 5,5-6,0 | 7,5 |
| *Lactobacillus acidophilus* | 4,0-4,6 | 5,8-6,6 | 6,8 |
| *Staphylococcus aureus* | 4,2 | 7,0-7,5 | 9,3 |
| *Escherichia coli* | 4,4 | 6,0-7,0 | 9,0 |
| *Clostridium sporogenes* | 5,0-5,8 | 6,0-7,6 | 8,5-9,0 |
| *Erwinia caratovora* | 5,6 | 7,1 | 9,3 |
| *Pseudomonas aeruginosa* | 5,6 | 6,6-7,0 | 8,0 |
| *Thiobacillus novellus* | 5,7 | 7,0 | 9,0 |
| *Streptococcus pneumoniae* | 6,5 | 7,8 | 8,3 |
| *Nitrobacter* türleri | 6,6 | 7,6-8,6 | 10,0 |

```grafik
tur: cubuk
baslik: Üreyebildikleri pH aralığının sınırları
birim: pH
x: [T. thiooxidans, L. acidophilus, E. coli, S. aureus, S. pneumoniae]
seriler:
  - { ad: En düşük, veri: [0.5, 4, 4.4, 4.2, 6.5] }
  - { ad: En yüksek, veri: [6, 6.8, 9, 9.3, 8.3] }
```

Optimum değerler gruplarla uyumludur: *Thiobacillus thiooxidans* ve *Sulfolobus acidocaldarius* pH 2-3 dolayında en iyi ürer, asidofildir. *E. coli* ve *P. aeruginosa* nötre yakın ortamı yeğler. *Nitrobacter*'in optimumu 8,6'ya, üst sınırı 10'a çıkar.

Tabloda dikkat çeken iki şey daha var. *S. aureus* ile *E. coli* geniş bir pH aralığına dayanır. *S. pneumoniae*'nin aralığı ise dardır (6,5-8,3), asitli ortamda üreyemez.

## Besin gereksinimleri

Mikroorganizmalar **karbon, azot, fosfor, kükürt** ve demir gibi **metal iyonlarına** gereksinim duyar. Beslenme biçimleri iki soruya göre sınıflandırılır: Enerji nereden geliyor? Karbon nereden geliyor?

| Soru | Yanıt | Ad |
|---|---|---|
| Enerji kaynağı | Işık | **Fototrof** |
| Enerji kaynağı | Kimyasal bileşiklerin yükseltgenmesi ve indirgenmesi | **Kemotrof** |
| Karbon kaynağı | Yalnızca karbondioksit | **Ototrof** |
| Karbon kaynağı | Organik karbon | **Heterotrof** |

İki yanıt birleşince doğadaki bütün canlılar dört gruptan birine yerleşir:

```karsilastir
baslik: Dört beslenme grubu
sutunlar: [Fotoototrof, Fotoheterotrof, Kemolitotrof, Kemoorgano­heterotrof]
satirlar:
  - { ozellik: Enerji, degerler: ["Işık", "Işık", "İnorganik bileşikler: hidrojen sülfür, kükürt, amonyak, nitrit, hidrojen gazı, demir", "Organik bileşikler"] }
  - { ozellik: Karbon, degerler: ["Karbondioksit", "Organik bileşikler", "Karbondioksit", "Organik bileşikler"] }
  - { ozellik: Örnek, degerler: ["Yeşil ve mor sülfür bakterileri, siyanobakteriler, algler, yeşil bitkiler", "Yeşil ve mor sülfür dışı (nonsülfür) bakteriler", "İnorganik maddeyi yükseltgeyen bakteriler", "Bakterilerin çoğu, tüm protozoonlar, mantarlar, hayvanlar"] }
```

Fotosentez yapan canlılar karbondioksit ve suyu karbonhidrata ve oksijene çevirir. Fotoheterotroflar ışığı kullanır ama karbonu karbondioksitten alamaz, organik bileşik ister.

Bakterilerin çoğu **kemoorganoheterotroftur**: Hem enerjiyi hem karbonu organik maddeden alır. Bu grubun üyeleri organik maddeyi iki ayrı yerden bulur. **Saprofitler** ölü organik madde üzerinde yaşar, **parazitler** besinini canlı konaktan alır.

:::onemli Adı çözmek
Adın ilk parçası enerjiyi (*foto* ışık, *kemo* kimyasal), ortadaki parça verici maddeyi (*lito* inorganik, *organo* organik), sondaki parça karbonu (*oto* karbondioksit, *hetero* organik) söyler.
:::

### Azot, mineraller ve iz elementler

Karbon ve enerji tek başına yetmez. Hücre protein, nükleik asit ve zar yapabilmek için başka elementlere de gereksinim duyar. Örneğin fosfor yoksa ne zarın fosfolipidi ne de DNA, RNA ve ATP kurulabilir.

| Element | Ne için gerekir? | Kaynağı |
|---|---|---|
| Azot | Amino asit, DNA, RNA, ATP | Azot gazı, nitrat, amonyak, organik azotlu bileşikler (türe göre) |
| Kükürt | Kükürtlü amino asitler, bazı vitaminler | Sülfat, hidrojen sülfür, kükürtlü amino asitler |
| Fosfor | Fosfolipid, DNA, RNA, ATP | Fosfat iyonları |
| Potasyum, magnezyum, kalsiyum | Bazı enzimlerin çalışması ve başka işlevler | |
| Demir | Bazı enzimlerin yapısına girer | |

**İz elementler** çok az miktarda gerekir: sodyum, çinko, bakır, molibden, manganez, kobalt. Genellikle enzim tepkimelerinde **kofaktör** olarak çalışırlar; tepkime sırasında çoğu zaman elektron verir ya da alırlar.

### Üreme faktörleri

Bazı bakteriler gereksindikleri her organik maddeyi kendileri yapamaz. Üreme için gerekli olduğu hâlde hücrenin sentezleyemediği organik bileşiklere **üreme faktörü** denir: amino asitler, pürinler, pirimidinler, vitaminler. Besin isteği bu yönden fazla olan, güç beğenen bakterilere **fastidious** denir; bunlara üreme faktörü eklenmiş besiyeri gerekir.

```kartlar
baslik: Beslenme terimleri
kartlar:
  - { on: Fototrof, arka: Enerjisini ışıktan alan }
  - { on: Ototrof, arka: Karbonu yalnızca karbondioksitten alan }
  - { on: Heterotrof, arka: Karbonu organik bileşikten alan }
  - { on: Saprofit, arka: Ölü organik maddede yaşayan }
  - { on: Kofaktör, arka: "Enzimin çalışmasına yardım eden madde, çoğu zaman iz element" }
  - { on: Fastidious, arka: Üreme faktörü isteyen güç beğenir bakteri }
```

## Su ve ozmotik basınç

Hücrenin işine yarayan, ortamdaki toplam su değil **kullanabildiği** sudur. Buna **su aktivitesi (a<sub>w</sub>)** denir. Ortama tuz ya da şeker gibi eriyen madde eklenince ozmotik etkiyle kullanılabilir su azalır:

```akis
baslik: Eriyik derişimi ve su aktivitesi
yon: yatay
dugumler:
  - ad: Eriyen madde artar
    ok: ozmotik etki
  - ad: Kullanılabilir su azalır
    not: Su aktivitesi düşer
    ok: bakteri su bulamaz
  - ad: Üreme zorlaşır
```

Kısacası **yüksek eriyik derişimi, düşük su aktivitesi** demektir. Ortamda su bulunduğu hâlde bakteri ondan yararlanamayabilir.

Tuza yanıtlarına göre iki grup ayrılır:

- **Ozmotolerant:** Yüksek tuzda (%10'un üzerinde) üreyebilir. Bazıları bu koşulda kararlı kalan ve çalışan özel proteinlere ve membranlara sahiptir.
- **Halofilik:** Üremek için yüksek tuza **gereksinim duyar**.

:::dikkat Dayanmak ve istemek
"-tolerant" eki **dayanabileni**, "-fil" eki **isteyeni** anlatır. Ozmotolerant tuza katlanır, halofil tuz olmadan üremez. Aynı ayrım basınçta da geçerlidir.
:::

## Basınç

- **Barotolerant** organizmalar basınç artışından olumsuz etkilenir, ama dayanıksız (nontolerant) olanlar kadar ağır etkilenmez.
- **Barofilik** organizmalar yüksek basınca gereksinim duyar ya da yüksek basınçta daha hızlı ürer. Okyanus, deniz ve göllerin dibinde yaşayan *Bacillus submarinus* gibi bakteriler buna örnektir.

## Radyasyon

Radyasyon üremeyi DNA'ya zarar vererek etkiler. Mutasyonlar birikince hücre ölür. İki tür radyasyonun etkisi farklıdır.

```karsilastir
baslik: İyonizan ve iyonizan olmayan radyasyon
sutunlar: [İyonizan, İyonizan olmayan]
satirlar:
  - { ozellik: Örnek, degerler: ["X ve gama ışınları; alfa ve beta parçacıkları", "Ultraviyole (UV) ışını"] }
  - { ozellik: Hedefi, degerler: ["DNA dahil pek çok molekülün kimyasal yapısı", "DNA"] }
  - { ozellik: Oluşan hasar, degerler: ["Moleküllerin yapısı bozulur, mutasyon", "Timin dimerleri, mutasyon"] }
  - { ozellik: Onarım, degerler: ["DNA tamir mekanizmaları", "Fotoreaktivasyon, karanlık reaktivasyonu"] }
```

Aynı başlık altında **kızıl altı (infrared)** ışınlar ve **ses ötesi (ultrasonik)** dalgalar da sayılır.

### UV hasarı ve onarımı

UV ışını DNA'da yan yana duran timinleri birbirine bağlar; oluşan yapıya **timin dimeri** denir. Hücre bu hasarı iki yolla onarabilir:

```svg
baslik: Timin dimeri ve iki onarım yolu
aciklama: UV ışını timin dimeri oluşturur; ışıkta dimer ayrılır, karanlıkta kesilip değiştirilir.
kod: |
  <svg viewBox="0 0 520 400">
    <g stroke="var(--c5)" stroke-width="5"><path d="M170 58H350M20 288H220M300 288H500"/></g>
    <g fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2.5"><rect x="180" y="62" width="34" height="34" rx="6"/><rect x="306" y="62" width="34" height="34" rx="6"/><rect x="32" y="292" width="34" height="34" rx="6"/><rect x="174" y="292" width="34" height="34" rx="6"/><rect x="312" y="292" width="34" height="34" rx="6"/><rect x="454" y="292" width="34" height="34" rx="6"/></g>
    <g fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"><rect x="222" y="62" width="34" height="34" rx="6"/><rect x="264" y="62" width="34" height="34" rx="6"/></g>
    <path d="M239 98 Q260 122 281 98" fill="none" stroke="var(--c4)" stroke-width="5"/>
    <g fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="3"><rect x="80" y="292" width="34" height="34" rx="6"/><rect x="126" y="292" width="34" height="34" rx="6"/><rect x="360" y="292" width="34" height="34" rx="6"/><rect x="406" y="292" width="34" height="34" rx="6"/></g>
    <g font-size="17" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="239" y="85">T</text><text x="281" y="85">T</text><text x="197" y="85">A</text><text x="323" y="85">G</text><text x="97" y="315">T</text><text x="143" y="315">T</text><text x="49" y="315">A</text><text x="191" y="315">G</text><text x="377" y="315">T</text><text x="423" y="315">T</text><text x="329" y="315">A</text><text x="471" y="315">G</text></g>
    <g stroke="var(--ink)" stroke-width="3" fill="none"><path d="M220 140L130 236"/><path d="M300 140L390 236"/></g>
    <g fill="var(--ink)"><path d="M122 244l4 -16l12 11z"/><path d="M398 244l-4 -16l-12 11z"/></g>
    <g fill="var(--ink)" font-size="16" font-weight="600" text-anchor="middle"><text x="260" y="32">UV ile oluşan timin dimeri</text><text x="104" y="262">Dimer ayrılır</text><text x="416" y="262">Kesilir, değiştirilir</text><text x="120" y="358">Fotoreaktivasyon</text><text x="400" y="358">Karanlık reaktivasyonu</text></g>
    <g fill="var(--ink-2)" font-size="15" text-anchor="middle"><text x="120" y="380">ışık varlığında</text><text x="400" y="380">ışık olmadan</text><text x="128" y="180">ışıkta</text><text x="398" y="180">karanlıkta</text></g>
  </svg>
```

- **Fotoreaktivasyon:** Işık varlığında dimer çözülür, timinler ayrılır.
- **Karanlık reaktivasyonu:** Işık gerekmez; dimer kesilip çıkarılır ve yerine yenisi konur.

İyonizan radyasyonun yaptığı hasar da DNA tamir mekanizmalarıyla onarılabilir. Onarılamayan hasar ise mutasyona, mutasyonlar da ölüme götürür.

:::ozet Bölümün özü
Isıda psikrofilden hipertermofile, oksijende aerobdan anaeroba, pH'ta asidofilden alkalofile her grubun bir optimumu vardır. Bakterilerin çoğu mezofil ve kemoorganoheterotroftur. Su aktivitesi düşünce üreme zorlaşır. UV timin dimeri yapar, hücre bunu ışıkta ya da karanlıkta onarabilir.
:::
