---
baslik: Enerji üretimi ve katabolizma
ozet: Bakterinin glikoz, lipid ve proteinden enerji elde etme yolları; glikoliz, Krebs döngüsü, solunum zinciri ve fermantasyon.
grup: Metabolizma
sure: 30
slaytlar: "384-412, 429-434"
hedefler:
  - Oksidasyon, redüksiyon ve fosforilasyonu tanımlayıp ATP'nin nasıl oluştuğunu anlatabilmek
  - Glikoliz, Krebs döngüsü ve elektron taşıma zincirinin girdi ve çıktılarını sayabilmek
  - Aerobik solunum, anaerobik solunum ve fermantasyonu son elektron alıcısına göre ayırt edebilmek
  - Fermantasyon tiplerini ürünleriyle eşleştirebilmek
  - Lipid, protein ve polisakkaritlerin merkezî metabolizmaya nereden katıldığını gösterebilmek
---

## Redoks reaksiyonları ve ATP

Karbonhidratlar, proteinler ve lipidler enerjice zengindir. Hücre bu enerjiyi elektron alışverişiyle açığa çıkarır. **Oksidasyon** elektron kaybı, **redüksiyon** elektron kazanımıdır. Biri olmadan öteki olmaz: bir molekül elektron verirken bir başkası alır. Bu yüzden ikisine birlikte **redoks reaksiyonu** denir. Elektronlardan sağlanan enerji en sonunda **ATP**'de toplanır.

Kuralı ezberlemenin kolay yolu, adı elektronu verene göre koymaktır: elektronunu **kaybeden** molekül oksitlenir, **kazanan** molekül indirgenir. Glikoz gibi yüksek enerjili bir molekül oksidatif reaksiyonlara girdikçe elektronları serbest kalır. Bakteri bu elektronları hemen harcamaz, önce **NAD⁺** gibi bir taşıyıcıya yükler. NAD⁺ elektronu alınca NADH olur ve onu enerjinin toplanacağı yere götürür.

```svg
baslik: Redoks reaksiyonu
aciklama: A molekülü elektronunu B'ye verir. A oksitlenir, B indirgenir.
kod: |
  <svg viewBox="0 0 510 210">
    <g stroke-width="2">
      <rect x="14" y="70" width="82" height="60" rx="8" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="140" y="64" width="72" height="72" rx="30" fill="var(--c2-soft)" stroke="var(--c2)"/>
      <rect x="298" y="70" width="82" height="60" rx="8" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="424" y="64" width="72" height="72" rx="30" fill="var(--c2-soft)" stroke="var(--c2)"/>
    </g>
    <g text-anchor="middle" font-size="19" font-weight="700" fill="var(--ink)"><text x="46" y="116">A</text><text x="176" y="107">B</text><text x="339" y="107">A</text><text x="450" y="107">B</text><text x="118" y="107">+</text><text x="402" y="107">+</text></g>
    <circle cx="74" cy="72" r="15" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/><text x="74" y="77" text-anchor="middle" font-size="15" fill="var(--ink)">e⁻</text>
    <path d="M80 52C100 18 150 18 168 54" fill="none" stroke="var(--c3)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/>
    <text x="124" y="20" text-anchor="middle" font-size="15" fill="var(--ink)">elektron geçişi</text>
    <path d="M226 100H278M268 91L280 100L268 109" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <circle cx="488" cy="84" r="15" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/><text x="488" y="89" text-anchor="middle" font-size="15" fill="var(--ink)">e⁻</text>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="339" y="160">oksitlenmiş</text><text x="460" y="160">indirgenmiş</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="339" y="181">elektron verdi</text><text x="460" y="181">elektron aldı</text></g>
  </svg>
```

**Fosforilasyon**, bir moleküle fosfat eklenmesidir. İki yönde de çalışır: glikoz + ATP → glikoz 6-fosfat + ADP tepkimesinde ATP harcanır, ADP + Pi → ATP tepkimesinde ATP kazanılır. İlk tepkimede glikoz fosfatlanarak yola hazırlanır, ikincisinde enerji ATP'nin fosfat bağında saklanır. Bakteri ATP'yi üç yolla üretir:

- **Substrat düzeyinde fosforilasyon:** glikolizde görülür. Glikoliz sırasında oluşan 4 ATP bu yolla yapılır.
- **Oksidatif fosforilasyon:** ADP'nin fosforilasyonu ile NADH'nin oksidasyonu birleşir. Oksidasyon ve redüksiyon reaksiyonları art arda dizilir, elektronlar bir taşıyıcı molekülden ötekine geçer. Bu zincir prokaryotlarda **sitoplazmik membranda**, ökaryotlarda **mitokondri membranındadır**.
- **Fotofosforilasyon:** ışık enerjisi kimyasal enerjiye (ATP) dönüşür. Siyanobakteriler gibi fotosentetik bakterilerde, alglerde ve yeşil bitkilerde görülür. **Siklik** ve **nonsiklik** olmak üzere iki tipi vardır.

### Elektronu son alan kim?

Enerji veren molekülden çıkan elektronların bir yere bırakılması gerekir. Bakterinin enerji üretim biçimini bu son alıcı belirler. Slaytlarda üç olasılık sayılır: elektron taşıma zinciri üzerinden **oksijen** (solunum), oksijen dışında bir **inorganik molekül** (anaerobik solunum) ya da bir **organik molekül** (fermantasyon).

```karsilastir
baslik: Son elektron alıcısına göre enerji üretimi
sutunlar: [Aerobik solunum, Anaerobik solunum, Fermantasyon]
satirlar:
  - { ozellik: Son elektron alıcısı, degerler: [Oksijen, "Oksijen dışında inorganik molekül: nitrat, sülfat, karbonat", "Organik molekül: pirüvik asit veya türevleri"] }
  - { ozellik: Örnek tepkime, degerler: ["NADH + O₂ → NAD⁺ + H₂O", "NADH + NO₃⁻ → NAD⁺ + NO₂⁻", "NADH + asetaldehit → NAD⁺ + etanol"] }
  - { ozellik: ATP, degerler: [Oksidatif fosforilasyonla en çok, Oksidatif fosforilasyondan daha az, "Ürün hâlâ enerjiden zengindir"] }
```

:::onemli Üç yolun ortak yanı
Her üç yolda da NADH elektronlarını bırakıp **NAD⁺'ye** döner. Farkı yaratan elektronun kime verildiğidir: oksijen, inorganik molekül ya da organik molekül.
:::

## Glikoliz

**Glikoliz**, glikozun pirüvik aside oksitlenmesidir. **Embden-Meyerhof yolu** adıyla da bilinir. Enerji metabolizmasının kalbi sayılır, çünkü prokaryot ve ökaryot hücrelerin çoğunda bulunur. Katabolik bir yoldur ve enerji üretimiyle sonuçlanır.

Yolun mantığı "önce yatır, sonra kazan" biçimindedir. Başlangıçta glikoz 2 ATP harcanarak iki kez fosfatlanır; böylece molekül **aktive** edilir. Aktive olan 6 karbonlu molekül 3 karbonlu iki parçaya ayrılır. Bundan sonraki her basamak iki parça için de ayrı ayrı yürür, bu yüzden ürünler iki katına çıkar. Oksidasyon basamağında NAD⁺, NADH'ye indirgenir. Son basamaklarda fosfat grupları doğrudan ADP'ye aktarılır ve 4 ATP oluşur. Geriye 2 molekül pirüvik asit kalır.

```adimlar
baslik: Glikolizin aşamaları
adimlar:
  - ad: Glikozun aktive edilmesi
    metin: "Glikoz → glikoz 6-fosfat → fruktoz 6-fosfat → fruktoz 1,6-difosfat. Bu aşamada **2 ATP harcanır**."
  - ad: İkiye bölünme
    metin: "6 karbonlu molekül, **3 karbonlu iki parçaya** ayrılır: gliseraldehit 3-fosfat ve dihidroksiaseton fosfat."
  - ad: Oksidasyon
    metin: "Gliseraldehit 3-fosfat oksitlenirken NAD⁺ indirgenir. Glikoz başına **2 NADH** oluşur. Ürün 1,3-difosfogliserik asittir."
  - ad: ATP üretimi
    metin: "3-fosfogliserik asit → 2-fosfogliserik asit → fosfoenolpirüvik asit → pirüvik asit. Substrat düzeyinde fosforilasyonla **4 ATP** oluşur."
  - ad: Bilanço
    metin: "Bir glikozdan **2 pirüvik asit, 2 NADH ve net 2 ATP** elde edilir. Pirüvik asit hâlâ enerjiden zengindir."
```

```grafik
tur: cubuk
baslik: Glikolizin ATP bilançosu (bir glikoz için)
birim: molekül
x: [Harcanan ATP, Üretilen ATP, Net ATP, NADH, Pirüvik asit]
seriler:
  - { ad: Molekül sayısı, veri: [2, 4, 2, 2, 2] }
```

### Glikolize seçenek yollar

Glikozu parçalayan tek yol glikoliz değildir. Bakterilerin fermantasyon yolları üç başlıkta toplanır: glikoliz (Embden-Meyerhof yolu), **Entner-Doudoroff yolu** ve **heterolaktik fermantasyon**. Üçü de glikozun ATP harcanarak glikoz 6-fosfata çevrilmesiyle başlar, sonra ayrılır.

- **Entner-Doudoroff yolunda** glikoz 6-fosfat oksitlenip 6-fosfoglukonata dönüşür (NADH oluşur). Bu molekülden su çıkar ve yol ikiye ayrılır: bir parça doğrudan **pirüvat**, öteki **trioz fosfattır**. Trioz fosfat, glikolizin alt basamaklarındaki gibi ATP üreterek pirüvata ulaşır. Pirüvatlar NADH'den elektron alıp laktata indirgenir.
- **Heterolaktik yolda** glikoz 6-fosfat iki kez oksitlenir, bir **CO₂** çıkar ve **pentoz 5-fosfat** kalır. Pentoz 5-fosfat, **asetil fosfat** ile trioz fosfata bölünür. Asetil fosfat iki kez indirgenip **etanole**, trioz fosfat ise pirüvat üzerinden **laktata** dönüşür. Tek yoldan üç farklı ürün çıkması (laktat, etanol, CO₂) bu yolun ayırt edici yanıdır.

```karsilastir
baslik: Glikozu parçalayan üç yol
sutunlar: [Embden-Meyerhof, Entner-Doudoroff, Heterolaktik]
satirlar:
  - { ozellik: Ayırt edici ara ürün, degerler: ["Fruktoz 1,6-difosfat", "6-fosfoglukonat", "Pentoz 5-fosfat (CO₂ çıkışıyla)"] }
  - { ozellik: Bölünme ürünleri, degerler: ["İki trioz fosfat", "Pirüvat + trioz fosfat", "Asetil fosfat + trioz fosfat"] }
  - { ozellik: Son ürünler, degerler: ["2 pirüvat", "2 laktat", "Laktat + etanol + CO₂"] }
```

## Krebs döngüsü

Krebs döngüsü (TCA döngüsü) glikolizin bıraktığı yerden başlar. Pirüvik asit bir CO₂ kaybeder, NADH oluşur ve geriye kalan parça koenzim A ile birleşip **asetil CoA** olur. Asetil CoA **okzaloasetatla** birleşerek **Krebs döngüsüne** girer ve sitrik asidi oluşturur. Glikozun karbonları sonunda tümüyle **CO₂**'ye oksitlenir. Oksidasyon basamaklarında NADH, FADH₂ ve ATP oluşur. Döngünün ara ürünleri ayrıca biyosenteze malzeme sağlar. Tur bittiğinde okzaloasetat yeniden oluşur ve döngü baştan başlar. Yola "döngü" denmesinin nedeni budur: başlangıçtaki alıcı molekül tüketilmez, yenilenir.

Bir turda şunlar olur: iki yerde CO₂ ayrılır, üç yerde NADH, bir yerde FADH₂, bir yerde de ADP'den ATP oluşur. Aşağıdaki düğümlere tıklayarak hangisinin nerede olduğunu izleyebilirsin.

```dongu
baslik: Krebs döngüsü
merkez: "Asetil CoA girer, CO₂ çıkar"
dugumler:
  - { ad: Sitrik asit, not: "Asetil CoA ile okzaloasetik asit birleşir, CoA ayrılır." }
  - { ad: İzositrik asit, not: "Sitrik asit yeniden düzenlenir." }
  - { ad: Alfa-ketoglutarik asit, not: "NADH oluşur, bir CO₂ çıkar." }
  - { ad: Süksinil CoA, not: "NADH oluşur, bir CO₂ daha çıkar, yapıya CoA katılır." }
  - { ad: Süksinik asit, not: "CoA ayrılır, ADP'den ATP oluşur." }
  - { ad: Fumarik asit, not: "FAD indirgenir, FADH₂ oluşur." }
  - { ad: Malik asit, not: "Fumarik asitten oluşur." }
  - { ad: Okzaloasetik asit, not: "NADH oluşur. Molekül yenilenmiştir, döngü yeniden başlar." }
```

## Solunum zinciri

Krebs döngüsünde indirgenen NADH ve FADH₂ molekülleri **solunum zincirine (elektron taşıma zincirine)** girer. Zincirin işi ikidir: elektronu vericiden alıp alıcıya aktarmak ve bu sırada açığa çıkan enerjinin bir bölümünü ATP olarak saklamak. Bakteride tüm bu olaylar hücre membranında geçer. Bakteride mitokondri bulunmadığı için zincirin yeri hücre membranıdır.

NADH zincirin başında yüksek enerjilidir. Elektronlar bir taşıyıcıdan ötekine geçtikçe basamak basamak enerji kaybeder; bırakılan enerjinin bir bölümü ATP'ye aktarılır. Elektronlar en sonunda oksijene ulaşır, oksijen hidrojenle birleşir ve **su** oluşur. Slaytlardaki ayrıntılı şemada zincirin taşıyıcıları FMN, FeS, koenzim Q, sitokrom b/c₁, sitokrom c ve sitokrom a/a₃ olarak sıralanır; FADH₂ elektronlarını zincire NADH'den daha sonraki bir noktada verir.

Zincirin taşıyıcıları arasında **sitokromlar** (solunum enzimleri) öne çıkar. Yapılarında **porfirin halkası** ve ortasında **demir** bulunur. Sitokrom elektron alınca indirgenir, elektronu sonraki sitokroma verince oksitlenir. Bu gidiş gelişte demirin değerliği değişir: elektron alan demir **ferro (Fe²⁺)**, elektron veren demir **ferri (Fe³⁺)** hâline geçer.

```svg
baslik: Elektron taşıma zinciri ve üç ATP noktası
aciklama: Elektronlar NADH'den flavoproteine, sitokrom b ve c1'e, sitokrom c'ye, sitokrom a ve a3'e, son olarak oksijene geçer. Üç noktada ATP sentezlenir.
kod: |
  <svg viewBox="0 0 520 400">
    <text x="16" y="28" font-size="15" fill="var(--ink-2)">yüksek enerji</text>
    <text x="16" y="388" font-size="15" fill="var(--ink-2)">düşük enerji</text>
    <path d="M28 40V366M20 354L28 368L36 354" fill="none" stroke="var(--line)" stroke-width="3"/>
    <path d="M112 62L186 116L262 172L334 230L404 290L466 348" fill="none" stroke="var(--c4)" stroke-width="4" class="anim-akis" stroke-dasharray="7 5"/>
    <g stroke-width="2">
      <rect x="66" y="40" width="92" height="42" rx="21" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="126" y="96" width="126" height="42" rx="21" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="206" y="152" width="120" height="42" rx="21" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="284" y="210" width="106" height="42" rx="21" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="346" y="268" width="120" height="42" rx="21" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="406" y="334" width="104" height="42" rx="21" fill="var(--c5-soft)" stroke="var(--c5)"/>
    </g>
    <g text-anchor="middle" font-size="16" fill="var(--ink)">
      <text x="112" y="66">NADH</text><text x="189" y="122">flavoprotein</text><text x="266" y="178">sit. b, c₁</text><text x="337" y="236">sit. c</text><text x="406" y="294">sit. a, a₃</text><text x="458" y="360">O₂ → H₂O</text>
    </g>
    <g fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"><rect x="216" y="44" width="88" height="34" rx="8"/><rect x="386" y="164" width="88" height="34" rx="8"/><rect x="238" y="310" width="88" height="34" rx="8"/></g>
    <g text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)"><text x="260" y="66">1. ATP</text><text x="430" y="186">2. ATP</text><text x="282" y="332">3. ATP</text></g>
    <g fill="none" stroke="var(--c3)" stroke-width="2"><path d="M214 62L160 88"/><path d="M384 186L336 204"/><path d="M328 328L404 328"/></g>
  </svg>
```

Sitokromlar elektronları üç kademede taşır: önce b ve c₁, sonra c, en sonda a ve a₃. Oksidatif fosforilasyon, yani ATP sentezi de üç noktada gerçekleşir. Elektronun yolu sırayla şöyledir:

1. NADH elektronlarını oksitlenmiş **flavoproteine** verir. Flavoprotein indirgenir (FPH₂). **Birinci ATP noktası.**
2. FPH₂ elektronlarını sitokromlara verir. Sitokrom b ve c₁'den sitokrom c'ye geçiş **ikinci ATP noktasıdır.**
3. Sitokrom a ve a₃ elektronları oksijene taşır. Burası **üçüncü ATP noktasıdır.**

```sirala
baslik: Elektronun yolunu sırala
ogeler: [NADH, Flavoprotein, "Sitokrom b, c₁", Sitokrom c, "Sitokrom a, a₃", Oksijen]
```

### Anaerobik solunum

Bazı hücrelerde elektronları oksijen yerine başka bir inorganik molekül alır: **nitrat, sülfat ya da karbonat**. Buna **anaerobik respirasyon** denir. NADH, FADH₂ ve ATP yine üretilir, ama ATP miktarı oksidatif fosforilasyondakinden azdır. Örneğin nitrat elektron alınca nitrite indirgenir. Bu işi yapan enzim, molibden içeren nitrat redüktazdır.

:::dikkat Anaerobik solunum fermantasyon değildir
İkisi de oksijensiz yürür. Anaerobik solunumda elektronu **inorganik** molekül, fermantasyonda **organik** molekül alır.
:::

## Fermantasyon

Fermantasyonda NADH'nin (ya da NADPH'nin) elektronları **pirüvik aside veya türevlerine** aktarılır. Böylece **NAD⁺ yenilenir**. Bu, fermantasyonun asıl işlevidir: glikolizin oksidasyon basamağı NAD⁺ ister; NADH'nin elektronları bir yere bırakılmazsa NAD⁺ tükenir ve ATP üretimi durur. Oluşan ürün hâlâ enerjiden zengindir.

Pirüvik asit bir yol ayrımıdır. Hangi ürünün oluşacağını bakterinin enzimleri belirler. En çok bilinen üç yol şunlardır:

- **Homolaktik asit fermantasyonu:** pirüvik asidin redüksiyonuyla yalnızca laktik asit oluşur. Streptokoklarda görülür; laktik asit sütün bozulmasına yol açar.
- **Heterolaktik asit fermantasyonu:** laktik asit, asetik asit ve CO₂ karışımı oluşur.
- **Alkol fermantasyonu:** pirüvik asit CO₂ kaybedip asetaldehite dönüşür, asetaldehit de NADH'nin elektronlarıyla indirgenip etanol olur. *Saccharomyces* bu yolu kullanır.

Bunların yanında propionik asit, bütirik asit, butilen glikol ve karışık asit fermantasyonları da vardır. Ürünlerini aşağıdaki şemadan izle. Asetik asit (sirke), aseton, sitrik asit ve etanol bilinen fermantasyon ürünleridir.

![Maya hücreleri (temsilî çizim). Saccharomyces alkol fermantasyonu yapar.](ikon/b-maya.svg)

```agac
baslik: Pirüvik asitten çıkan fermantasyon yolları
kok:
  ad: Pirüvik asit
  not: Glikoz veya başka bir şekerin glikolizinden gelir.
  alt:
    - ad: Homolaktik asit
      not: Laktik asit
    - ad: Alkol
      not: "Etil alkol ve CO₂"
    - ad: Karışık asit
      not: "Asetik asit, süksinik asit, etil alkol, CO₂ ve H₂"
    - ad: Propionik asit
      not: "Propionik asit, asetik asit ve CO₂"
    - ad: Butilen glikol
      not: "Butandiol ve CO₂"
    - ad: Bütirik asit ve bütil alkol
      not: "Bütirik asit, bütanol, izopropil alkol, aseton ve CO₂"
```

```esles
baslik: Fermantasyonu ürünüyle eşleştir
ciftler:
  - [Homolaktik, Yalnızca laktik asit]
  - [Alkol, Etil alkol ve CO₂]
  - [Butilen glikol, Butandiol ve CO₂]
  - [Propionik, "Propionik asit, asetik asit ve CO₂"]
  - [Karışık asit, "Asetik asit, süksinik asit, etil alkol, CO₂ ve H₂"]
```

## Öteki besinlerin katabolizması

Hücre yalnız glikozla beslenmez. Protein ve lipidler de parçalanır, ürünleri aynı merkezî yola farklı kapılardan girer. Bütün yollar sonunda Krebs döngüsünde ve elektron taşıma zincirinde birleşir. Bu düzen, bakterinin farklı besinleri aynı enzim takımının büyük bölümüyle kullanmasını sağlar.

```svg
baslik: Merkezî metabolizmaya giriş kapıları
aciklama: Proteinler amino asitler üzerinden, karbonhidratlar glikoz üzerinden, lipidler gliserol ve yağ asitleri üzerinden merkezî yola katılır. Akış Krebs döngüsü ve elektron taşıma zinciriyle sonlanır.
kod: |
  <svg viewBox="0 0 520 480">
    <g stroke-width="2">
      <rect x="10" y="10" width="130" height="38" rx="8" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <rect x="185" y="10" width="150" height="38" rx="8" fill="var(--c2-soft)" stroke="var(--c2)"/>
      <rect x="380" y="10" width="130" height="38" rx="8" fill="var(--c3-soft)" stroke="var(--c3)"/>
      <rect x="10" y="84" width="130" height="38" rx="8" fill="var(--surface)" stroke="var(--c5)"/>
      <rect x="185" y="84" width="150" height="38" rx="8" fill="var(--surface)" stroke="var(--c2)"/>
      <rect x="350" y="84" width="76" height="38" rx="8" fill="var(--surface)" stroke="var(--c3)"/>
      <rect x="434" y="84" width="80" height="38" rx="8" fill="var(--surface)" stroke="var(--c3)"/>
      <rect x="170" y="156" width="180" height="38" rx="8" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="185" y="228" width="150" height="38" rx="8" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="185" y="300" width="150" height="38" rx="8" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="185" y="372" width="150" height="38" rx="19" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="130" y="432" width="260" height="38" rx="8" fill="var(--c1-soft)" stroke="var(--c1)"/>
    </g>
    <g text-anchor="middle" font-size="16" fill="var(--ink)">
      <text x="75" y="34">Protein</text><text x="260" y="34">Karbonhidrat</text><text x="445" y="34">Lipid</text>
      <text x="75" y="108">Amino asit</text><text x="260" y="108">Glikoz</text><text x="388" y="108" font-size="15">Gliserol</text><text x="474" y="108" font-size="15">Yağ asidi</text>
      <text x="260" y="180" font-size="15">Gliseraldehit 3-fosfat</text><text x="260" y="252">Pirüvik asit</text><text x="260" y="324">Asetil CoA</text><text x="260" y="396">Krebs döngüsü</text><text x="260" y="456">Elektron taşıma zinciri, ATP</text>
    </g>
    <g fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"><path d="M260 122V154"/><path d="M260 194V226"/><path d="M260 266V298"/><path d="M260 338V370"/><path d="M260 410V430"/></g>
    <g fill="none" stroke="var(--c5)" stroke-width="2.5"><path d="M75 48V82"/><path d="M75 122V391H183"/><path d="M75 247H183"/><path d="M75 319H183"/></g>
    <g fill="var(--c5)"><path d="M174 385L184 391L174 397z"/><path d="M174 241L184 247L174 253z"/><path d="M174 313L184 319L174 325z"/></g>
    <path d="M260 48V82" stroke="var(--c2)" stroke-width="2.5"/>
    <g fill="none" stroke="var(--c3)" stroke-width="2.5"><path d="M430 48L392 82"/><path d="M458 48L474 82"/><path d="M388 122V175H352"/><path d="M474 122V319H337"/></g>
    <g fill="var(--c3)"><path d="M361 169L351 175L361 181z"/><path d="M346 313L336 319L346 325z"/></g>
  </svg>
```

### Lipidler

Basit bir lipid, bir gliserol ile üç yağ asidinden oluşur. **Lipaz** aradaki ester bağlarını hidrolize eder. Gliserol, dihidroksiaseton fosfata çevrilip glikolitik yola katılır. Yağ asitleri **beta-oksidasyona** uğrar ve **asetil CoA** verir. Asetil CoA Krebs döngüsüne girer, enerji üretilir. Yani tek bir lipid molekülünün iki parçası merkezî yola iki ayrı kapıdan girer: gliserol glikolizden, yağ asitleri asetil CoA'dan.

### Proteinler

Proteolitik enzimler ve asitler peptid bağına su ekleyerek proteini amino asitlere parçalar. Amino asitler hücre duvarından ve sitoplazmik membrandan içeri girebilir. Bir bölümü Krebs döngüsüne katılır, diğerleri pirüvik aside dönüşür. Amino asitler üç yolla değişime uğrar:

| Yol | Ne olur? | Ürün |
|---|---|---|
| Dekarboksilasyon | Karboksil (COOH) grubu çıkar | Amin + CO₂ |
| Deaminasyon | Amin grubu çıkar | Amonyak + keto asit veya organik asit |
| Transaminasyon | Amin grubu başka bir moleküle aktarılır | Yeni amino grubu taşıyan molekül |

### Karbonhidratlar

Karbonhidratlar büyüklüklerine göre monosakkarit, disakkarit, trisakkarit ve polisakkarit olarak sıralanır. Polisakkaritler homo-, hetero- veya kompleks yapıda olabilir; bakteri kapsülünün yapısında da polisakkarit vardır. Polisakkaritler iki yolla ayrışır: **hidroliz** (laktoz, hiyalüronik asit, maltoz gibi) ve **fosforilasyon** (geri dönüşümlüdür). Açığa çıkan glikoz aerobik ya da anaerobik olarak yıkılır. Son ürünler organik asitler, gazlar ve nötral ürünlerdir.

```kartlar
baslik: Hızlı tekrar kartları
kartlar:
  - { on: Oksidasyon, arka: Elektron kaybı }
  - { on: Redüksiyon, arka: Elektron kazanımı }
  - { on: Glikolizin net kazancı, arka: "2 ATP, 2 NADH, 2 pirüvik asit" }
  - { on: Ferro demir, arka: "Fe²⁺, elektron almış (indirgenmiş)" }
  - { on: Ferri demir, arka: "Fe³⁺, elektron vermiş (oksitlenmiş)" }
  - { on: Yağ asitlerinin yıkım yolu, arka: "Beta-oksidasyon, ürünü asetil CoA" }
```

:::ozet Bölüm özeti
Besinler elektronlarını taşıyıcılara verir, enerji ATP'de toplanır. Glikoliz glikozu iki pirüvik aside çevirir ve net 2 ATP bırakır. Krebs döngüsü karbonları CO₂'ye kadar oksitler. Son elektron alıcısı oksijense aerobik solunum, inorganik bir molekülse anaerobik solunum, organik bir molekülse fermantasyon gerçekleşir.
:::
