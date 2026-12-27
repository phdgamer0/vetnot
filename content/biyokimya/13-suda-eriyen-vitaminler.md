---
baslik: Suda eriyen vitaminler
ozet: B grubu vitaminlerin ve C vitamininin yapısı, kaynakları, koenzim görevleri ve eksikliklerinde görülen tablolar.
grup: Vitaminler
sure: 40
slaytlar: "497-555"
hedefler:
  - Her B vitaminini koenzim biçimi ve çalıştığı enzimlerle eşleştirebilmek
  - Beriberi, pellegra, megaloblastik anemi ve skorbüt tablolarını nedenleriyle açıklayabilmek
  - Folik asit ile kobalaminin metabolizmadaki ortak noktasını gösterebilmek
  - Kobalaminin emilim basamaklarını sıralayabilmek
  - C vitamininin hidroksilasyondaki rolünü ve hangi türlerin onu sentezleyemediğini belirtebilmek
---

## B vitaminlerine genel bakış

B vitaminlerinin ortak yanı koenzim olarak çalışmalarıdır. Enzim proteini tek başına yeterli değildir; tepkimede hidrojeni, karboksil grubunu, açil grubunu ya da tek karbonlu birimi taşıyacak yardımcıya gereksinim duyar. Aşağıdaki harita, önceki bölümlerde gördüğün yolların hangi noktalarda vitamine dayandığını gösterir.

```svg
baslik: "B vitaminleri enerji yolunun neresinde çalışır?"
aciklama: "Her vitamin belirli bir enzimin koenzimi olarak glikozdan TCA döngüsüne uzanan yolda yer alır."
kod: |
  <svg viewBox="0 0 450 482"><rect x="150" y="6" width="150" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <line x1="225" y1="48" x2="225.0" y2="73.0" stroke="var(--ink-2)" stroke-width="2.4"/><polygon points="225.0,82.0 219.5,73.0 230.5,73.0" fill="var(--ink-2)"/>
  <rect x="150" y="84" width="150" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="110" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Piruvat</text>
  <line x1="225" y1="126" x2="225.0" y2="187.0" stroke="var(--ink-2)" stroke-width="2.4"/><polygon points="225.0,196.0 219.5,187.0 230.5,187.0" fill="var(--ink-2)"/>
  <rect x="150" y="198" width="150" height="40" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><text x="225.0" y="224" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text>
  <line x1="225" y1="240" x2="225.0" y2="291.0" stroke="var(--ink-2)" stroke-width="2.4"/><polygon points="225.0,300.0 219.5,291.0 230.5,291.0" fill="var(--ink-2)"/>
  <circle cx="225" cy="380" r="78" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="2.5"/>
  <text x="225" y="376" text-anchor="middle" font-size="18" fill="var(--ink)" font-weight="700"><tspan x="225" dy="0">TCA</tspan><tspan x="225" dy="22">döngüsü</tspan></text>
  <rect x="312" y="48" width="134" height="48" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="379.0" y="68" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Niasin (B₃)</text><text x="379.0" y="88" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">NAD⁺</text>
  <rect x="4" y="134" width="134" height="48" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="71.0" y="154" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Tiyamin (B₁)</text><text x="71.0" y="174" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">TPP</text>
  <rect x="312" y="134" width="134" height="48" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="379.0" y="154" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Pantotenat (B₅)</text><text x="379.0" y="174" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">KoA</text>
  <rect x="4" y="66" width="134" height="48" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="71.0" y="86" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Biyotin</text><text x="71.0" y="106" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">piruvat → OAA</text>
  <rect x="312" y="206" width="134" height="48" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="379.0" y="226" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Yağ asidi sentezi</text><text x="379.0" y="246" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">biyotin, KoA</text>
  <rect x="4" y="318" width="134" height="48" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="71.0" y="338" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Riboflavin (B₂)</text><text x="71.0" y="358" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">FAD: süksinat DH</text>
  <rect x="312" y="318" width="134" height="48" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="379.0" y="338" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Tiyamin (B₁)</text><text x="379.0" y="358" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">α-KG DH</text>
  <rect x="312" y="400" width="134" height="48" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="379.0" y="420" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">B₁₂</text><text x="379.0" y="440" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">süksinil-KoA</text>
  <rect x="4" y="400" width="134" height="66" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="71.0" y="420" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">B₆</text><text x="71.0" y="440" text-anchor="middle" font-size="15.5" fill="var(--ink-2)"><tspan x="71.0" dy="0">amino asit</tspan><tspan x="71.0" dy="18">transaminasyonu</tspan></text>
  <line x1="140" y1="158" x2="213.0" y2="161.6" stroke="var(--c4)" stroke-width="2"/><polygon points="222.0,162.0 212.7,167.1 213.3,156.1" fill="var(--c4)"/>
  <line x1="310" y1="158" x2="237.0" y2="165.1" stroke="var(--c5)" stroke-width="2"/><polygon points="228.0,166.0 236.4,159.7 237.5,170.6" fill="var(--c5)"/>
  <line x1="140" y1="90" x2="141.6" y2="91.6" stroke="var(--c3)" stroke-width="2"/><polygon points="148.0,98.0 137.7,95.5 145.5,87.7" fill="var(--c3)"/>
  <line x1="302" y1="222" x2="302.2" y2="222.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="311.0,224.0 301.0,227.4 303.4,216.7" fill="var(--ink-2)"/>
  <line x1="140" y1="342" x2="146.7" y2="346.8" stroke="var(--c2)" stroke-width="2"/><polygon points="154.0,352.0 143.5,351.2 149.9,342.3" fill="var(--c2)"/>
  <line x1="310" y1="342" x2="303.3" y2="346.8" stroke="var(--c4)" stroke-width="2"/><polygon points="296.0,352.0 300.1,342.3 306.5,351.2" fill="var(--c4)"/>
  <line x1="310" y1="420" x2="304.4" y2="414.4" stroke="var(--c5)" stroke-width="2"/><polygon points="298.0,408.0 308.3,410.5 300.5,418.3" fill="var(--c5)"/>
  <line x1="140" y1="424" x2="146.6" y2="415.2" stroke="var(--c3)" stroke-width="2"/><polygon points="152.0,408.0 151.0,418.5 142.2,411.9" fill="var(--c3)"/>
  <line x1="310" y1="72" x2="237.0" y2="66.7" stroke="var(--c2)" stroke-width="2"/><polygon points="228.0,66.0 237.4,61.2 236.6,72.1" fill="var(--c2)"/></svg>
```

| Vitamin | Koenzim biçimi | Başlıca işi |
|---|---|---|
| Tiyamin (B₁) | Tiyamin pirofosfat (TPP) | α-keto asitlerin oksidatif dekarboksilasyonu, transketolaz |
| Riboflavin (B₂) | FMN, FAD | Elektron taşıma |
| Niasin (B₃) | NAD⁺, NADP⁺ | Dehidrojenazlarda hidrojen taşıma |
| Pantotenik asit (B₅) | Koenzim A | Açil grubu taşıma |
| Piridoksin (B₆) | Piridoksal fosfat | Transaminasyon, dekarboksilasyon, glikojen fosforilaz |
| Biyotin (B₇, H) | Enzime bağlı prostetik grup | Karboksilasyon |
| Folik asit (B₉) | Tetrahidrofolat (THF) | Tek karbonlu birim taşıma |
| Kobalamin (B₁₂) | 5-deoksiadenozil kobalamin, metil kobalamin | Metiyonin sentezi, metilmalonil-KoA dönüşümü |

## Tiyamin (B₁)

### Yapı ve kaynak

Tiyamin, bir **pirimidin** ile bir **tiyazol** halkasının metilen köprüsüyle birleşmesinden oluşur. Doğada serbest vitamin ya da tiyamin pirofosfat hâlinde bulunur. Beyinde ve karaciğerde, **tiyamin difosfokinaz** (pirofosfokinaz) onu etkin biçimi olan **tiyamin pirofosfata (TPP)** çevirir. TPP'ye bir fosfat daha eklenirse tiyamin trifosfat oluşur; fosfatazlar ise fosfatları tek tek koparıp tiyamini geri verir.

Kaynakları hububat embriyosu, yenebilen bitkilerin kök, sap ve yaprakları, bütün yemler, bira mayası, süt ve tereyağıdır. **Körpe bitkide çok, kart bitkide azdır.**

### Ne yapar?

TPP iki tür tepkimede koenzimdir:

- **α-keto asitlerin oksidatif dekarboksilasyonu:** piruvat dehidrojenaz (piruvat → asetil-KoA), α-ketoglutarat dehidrojenaz (α-ketoglutarat → süksinil-KoA) ve lösin, izolösin, valin gibi amino asitlerden gelen α-keto asitler.
- **Transketolaz:** pentoz fosfat yolunda α-ketollerin metabolizması.

Valin sentezi için de gereklidir. İlk iki enzimin yerine dikkat et: biri glikozu TCA döngüsüne bağlayan kapıda, öteki döngünün içindedir. Tiyamin eksilince **iki dehidrojenaz birden yavaşlar, ATP üretimi azalır** ve hücre işlevi bozulur. Bundan en çok etkilenen dokuların başında, enerji metabolizması tiyamine sıkı bağlı olan **sinir sistemi** gelir. Güvercinde yapılan çalışma bunu gösterir: ağır eksiklikte beyin dokusunun O₂ alımı düşer, dokuya tiyamin verilince yükselir.

### Gereksinim

Tiyamin gereksinimi **karbonhidrat alımıyla** birlikte değişir, çünkü TPP karbonhidrat metabolizmasında kullanılır. Slaytta her 1 kg karbonhidrat için **1 mg** tiyamin verilir. Yaş, etkinlik, gebelik ve laktasyon da gereksinimi belirler. **Geviş getirenler dışında** bütün hayvan türleri tiyamine gereksinim duyar.

### Yetersizlik

Hayvanda nörit (sinir iltihabı), mide-bağırsak bozukluğu ve kaslarda felç görülür; buzağıda **lakrimasyon** (gözyaşı akması) dikkat çeker. Büyüme geriler, ağırlık ve iştah azalır; sinir dejenerasyonuna bağlı paraliz ve kramplar, kaslarda zayıflama ve ödem gelişir. Bozukluk yalnız karbonhidratla sınırlı kalmaz: amino asit transaminasyonu aksar, karaciğer lipazının etkinliği azalır, su metabolizması bozulur.

İnsandaki eksiklik hastalığı **beriberidir**. Kabuğu soyulmuş pirinçle beslenen Uzakdoğu ülkelerinde ve açlığa zorlanan toplumlarda görülür.

```karsilastir
baslik: Beriberinin üç biçimi
sutunlar: [Kuru (atrofik), Yaş, Çocuk]
satirlar:
  - { ozellik: Öne çıkan, degerler: ["Sinir sistemi tutulumu", "Kalp yetmezliği ve yaygın ödem", "Havale, kusma, ödem ve kalp yetmezliği"] }
```

## Riboflavin (B₂)

Riboflavin, **ribitole** bağlı bir **izoalloksazin** halkasından oluşur; turuncu-sarı, kristalli bir maddedir. Hemen hemen bütün bitkisel ve hayvansal ürünlerde bulunur: et, karaciğer, balık, yumurta, süt ürünleri, kurutulmuş maya. Serbest pigment hâlinde ya da **flavoproteinlerin** yapısındadır.

:::dikkat Işık riboflavini bozar
Sütün pastörizasyonunda, şişelenmesinde ve D vitaminiyle zenginleştirilmesinde kullanılan ışık riboflavini oksitler.
:::

Plazmada proteine bağlı taşınır. Başta ince bağırsak, karaciğer ve böbrek olmak üzere birçok hücrenin sitoplazmasında iki etkin biçime çevrilir: **flavin mononükleotid (FMN)** ve **flavin adenin dinükleotid (FAD)**. Bunlar yükseltgenme-indirgenme tepkimelerinde ve solunum zincirinde **elektron taşır**. Riboflavine bağlı enzimlerin bir kısmını tanıyorsun:

- **Süksinat dehidrojenaz:** TCA döngüsünde FADH₂ üretir.
- **Yağ açil-KoA dehidrojenaz:** β-oksidasyonun ilk basamağıdır.
- Gliserol-3-fosfat dehidrojenaz
- Ksantin oksidaz
- Amino asit oksidaz

**Antidermatitis faktör** diye de anılır. Eksikliği genellikle suda eriyen diğer vitaminlerin eksikliğiyle birlikte bulunur: dermatit, dilde yangı, ağız çevresinde yarıklar, ağız mukozasında kanama ve ödem, eritrosit aplazisine bağlı **normokromik normositik anemi**.

## Niasin (B₃)

Niasin adı **nikotinik asit** ve **nikotinamidi** kapsar. Vücut onu **triptofandan** da sentezler. Et, karaciğer, balık eti ve unu, maya, yapraklı bitkiler, pirinç kepeği, yer fıstığı ve ayçiçeği küspesi başlıca kaynaklarıdır.

Niasin, hidrojen taşıyan **NAD⁺ ve NADP⁺** koenzimlerinin aktif grubunu oluşturur. Dehidrojenazlarla birlikte şu dönüşümlerde çalışır:

| Başlangıç | Ürün |
|---|---|
| Aldehit | Asit |
| Alkol | Aldehit ve keton |
| Bazı amino asitler | Keto asit |
| Hemiasetal | Lakton |

Etil alkolün asetaldehide, onun da asetik aside çevrilmesi ilk iki satırın örneğidir.

:::klinik Pellegra
Niasin eksikliği **pellegraya** yol açar; vitaminin "antipellagral faktör" adı buradan gelir. Üç bulgusu D ile başlar: **dermatit, diyare, demans**. Mısır ağırlıklı beslenen toplumlarda görülür, çünkü mısır hem niasinden hem de niasinin öncülü olan triptofandan fakirdir. Sinir ve sindirim sistemi bozulur, sindirim mukozasında yangı, deride şekil bozuklukları oluşur.
:::

## Pantotenik asit (B₅)

Pantotenik asit, **β-alanin** ile **pantoik asitten** oluşur. Sarı renklidir ve ısıya dirençlidir. Karaciğer, yumurta, et, süt, lahana, bezelye ve yer fıstığında bulunur. Rasyondaki protein, özellikle metiyonin, gereksinimini azaltır.

Önemi **koenzim A**'nın yapısına girmesinden gelir. KoA, açil gruplarını taşır; bu yüzden adını bu derste her yerde gördün:

- Piruvat ve asetaldehitin oksidasyonu
- Krebs döngüsü
- Yağ asidi sentezi ve β-oksidasyon
- Kolesterol sentezi
- İlaçların asetillenmesi

```karsilastir
baslik: Pantotenik asit eksikliği
sutunlar: [Genel bulgular, Kanatlıda]
satirlar:
  - { ozellik: Deri, degerler: ["Dermatit", "Civcivde ağız kenarı ve parmak arasında kabuklu dermatit"] }
  - { ozellik: Göz, degerler: ["Korneada damarlanma ve kalınlaşma", "Göz kapaklarında ödem ve yapışma"] }
  - { ozellik: Üreme, degerler: ["Üreme bozuklukları", "Tavukta kuluçka veriminde azalma"] }
  - { ozellik: Diğer, degerler: ["Sinirsel bulgular; adrenal kortekste atrofi, nekroz ve kanama; iştahın ve yemden yararlanmanın azalması, büyümede gerileme", "-"] }
```

## Piridoksin (B₆)

B₆'nın üç biçimi vardır: **piridoksin, piridoksamin ve piridoksal**. Et, balık, buğday kepeği ve bazı tohumlarda bulunur; ışık ve ultraviyole yapısını bozar. Bağırsakta enzimlerle hidrolize edilip emilir. Mukoza hücresinin sitoplazmasındaki **piridoksal kinaz** onu ATP harcayarak fosforlar.

Karbonhidrat, protein ve lipid metabolizmasında koenzimdir. **Piridoksal fosfat**:

- amino asit sentez ve yıkımında **transaminasyon** ve **dekarboksilasyon** tepkimelerinin kofaktörüdür;
- glikojenolizde **glikojen fosforilazın** kofaktörüdür.

## Biyotin (B₇, H vitamini)

Biyotin mikroorganizmaların gelişiminde görev alır; karaciğer, böbrek, süt ve yumurta iyi kaynaklarıdır. Biyotin taşıyan besin proteinleri sindirilince **biositin** oluşur.

Biyotin karboksilasyon tepkimelerinin **prostetik grubudur**: CO₂'yi taşır. Dört karboksilaz ona bağlıdır:

| Enzim | Yolu |
|---|---|
| Asetil-KoA karboksilaz | Yağ asidi sentezinin ilk basamağı |
| Piruvat karboksilaz | Piruvat → oksaloasetat, glikoneojenez |
| Propiyonil-KoA karboksilaz | Tek karbonlu yağ asitlerinin yıkımı |
| β-metilkrotonil-KoA karboksilaz | - |

Bağırsak mikroflorası biyotin sentezler. Bu nedenle idrarla atılan miktar diyetle alınandan fazladır; dışkıyla atılan ise alınanın **3-6 katıdır**. Diyete bağlı eksiklik erişkinde nadirdir. **Aşırı yumurta akı** tüketimine bağlı eksiklikte dermatit ve deride solukluk görülür.

## Folik asit (B₉)

Folik asitin yapısında bir **pteridin** çekirdeği, bir **p-aminobenzoik asit** ve bir **glutamik asit** bulunur. Sarı kristallidir, suda az çözünür. Adı Latince *folium*'dan (yaprak) gelir; yeşil yapraklarda boldur. Birçok mikroorganizma sentezleyebilir. Yüksek ısı yapısını bozar.

Hücrede **dihidrofolat redüktaz** onu **tetrahidrofolata (THF)** indirger. THF **tek karbonlu birimlerin** taşıyıcısıdır: metil, metilen, metenil, formil ve formimino. Bu birimler şu tepkimelerde kullanılır:

- Homosistein transmetilaz (5-metil-THF)
- Timidilat sentetaz
- Serin transhidroksimetilaz
- Glutamat-THF formimino transferaz
- Fosforibozil-glisinamid formil transferaz
- Glisin dehidrojenaz

Sonuçta folik asit **DNA sentezi**, glisin, serin ve pürin gibi bileşiklerin yapımı, hücre bölünmesi ve **eritrosit yapımı** için gereklidir. Gebeliğin erken döneminde embriyonun merkezi sinir sisteminin gelişmesine katılır. Eksikliğinde iki tablo bu görevleri yansıtır: **megaloblastik anemi** ve fetusta **nöral tüp defektleri**.

## Kobalamin (B₁₂)

Kobalamin, karmaşık bir tetrapirol halkası olan **korin halkası** ile merkezindeki **kobalt (Co)** iyonundan oluşur. Etkin biçimleri **5-deoksiadenozil kobalamin** ve **metil kobalamindir**. Et, süt ve yumurtada bulunur; bağırsakta mikroorganizmalar çok az miktarda sentezler.

### Emilim ve depolanma

```svg
baslik: "Kobalaminin emilimi"
aciklama: "B₁₂ taşıyıcıdan taşıyıcıya aktarılarak karaciğere ulaşır."
kod: |
  <svg viewBox="0 0 430 452"><rect x="92.0" y="6" width="240" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Kobalamin + haptokorrin</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">tükürükte bağlanır</text>
  <line x1="212" y1="62" x2="212.0" y2="91.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,100.0 206.5,91.0 217.5,91.0" fill="var(--accent)"/>
  <text x="198" y="86" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">pankreas enzimleri</text>
  <line x1="215" y1="75" x2="253.0" y2="78.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,79.0 252.6,83.7 253.5,72.8" fill="var(--c4)"/>
  <text x="268" y="84" text-anchor="start" font-size="16" fill="var(--ink)">haptokorrin</text>
  <rect x="92.0" y="102" width="240" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="126" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Serbest kobalamin</text><text x="212.0" y="146" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">bağırsakta</text>
  <line x1="212" y1="158" x2="212.0" y2="187.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,196.0 206.5,187.0 217.5,187.0" fill="var(--accent)"/>
  <line x1="262" y1="173" x2="226.9" y2="177.8" stroke="var(--c4)" stroke-width="2"/><polygon points="218.0,179.0 226.2,172.3 227.7,183.2" fill="var(--c4)"/>
  <text x="268" y="178" text-anchor="start" font-size="16" fill="var(--ink)">intrinsik faktör</text>
  <rect x="92.0" y="198" width="240" height="56" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="222" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700"><tspan x="212.0" dy="0">Kobalamin + intrinsik</tspan><tspan x="212.0" dy="20">faktör</tspan></text>
  <line x1="212" y1="256" x2="212.0" y2="285.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,294.0 206.5,285.0 217.5,285.0" fill="var(--accent)"/>
  <text x="198" y="280" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">mukoza reseptörü</text>
  <rect x="92.0" y="296" width="240" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="320" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Mukoza hücresi</text><text x="212.0" y="340" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">kobalamin serbest kalır</text>
  <line x1="212" y1="352" x2="212.0" y2="381.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,390.0 206.5,381.0 217.5,381.0" fill="var(--accent)"/>
  <text x="198" y="376" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">kapiller, portal ven</text>
  <rect x="92.0" y="392" width="240" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="416" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text><text x="212.0" y="436" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">depolanır</text></svg>
```

Emilim iki taşıyıcının sırayla görev almasına dayanır. Tükürükteki **haptokorrine** bağlanan kobalamini bağırsakta pankreas enzimleri serbest bırakır. Serbest kobalamin **intrinsik faktörle** birleşir, mukoza hücresinin reseptörüne bağlanır ve içeri girer. Hücrede yeniden serbest kalır; mukoza kapilleri ve portal ven yoluyla karaciğere gelip depolanır.

Slayta göre karaciğer 200 günlük gereksinimi karşılayacak kadar kobalamin depolar; beslenmeyle sağlanamadığında ya da metabolik bozukluklarda eksiklik 5 yılda ortaya çıkar.

:::dikkat İki sayı birbirini tutmuyor
200 günlük depo bir yıl bile yetmez, oysa aynı slaytta eksikliğin 5 yılda görüldüğü yazıyor. Eksiklik 5 yılda çıkıyorsa deponun yıllarca yetecek büyüklükte olması beklenir; hangi sayının esas alınacağını hocana sor.
:::

### Görevi

Kobalamin, hidrojen atomu ile bir grubun yer değiştirdiği molekül içi düzenlemelerde çalışır. İki tepkime öne çıkar:

1. **Homosistein transmetilaz (metiyonin sentaz):** 5-metil-tetrahidrofolattan gelen metil grubunu alarak homosisteini **metiyonine** çevirir. Folik asit ile kobalamin bu tepkimede buluşur.
2. **Metilmalonil-KoA izomeraz (mutaz):** propiyonil-KoA'dan, izolösin ve valin yıkımından gelen metilmalonil-KoA'yı süksinil-KoA'ya çevirir.

Eksikliğin nedeni **intrinsik faktör eksikliği** ya da bağırsaktan emilimin bozulmasıdır.

```karsilastir
baslik: Folik asit ve kobalamin eksikliği
sutunlar: [Folik asit, Kobalamin]
satirlar:
  - { ozellik: Anemi, degerler: [Megaloblastik, Megaloblastik] }
  - { ozellik: Sinir sistemi, degerler: ["Fetusta nöral tüp defekti", "Ekstremitelerde duyu kaybı, güçsüzlük, paraliz"] }
  - { ozellik: Slaytta verilen neden, degerler: ["-", "İntrinsik faktör eksikliği, malabsorpsiyon"] }
```

## C vitamini (askorbik asit)

### Kaynak ve sentez

C vitamini ısıya dayanıksızdır. Turunçgiller, yeşil biber, yeşil yapraklı sebzeler ve et kaynaklarıdır.

Bitkiler ve hayvanların çoğu onu **glikozdan, glukuronik asit üzerinden** kendisi yapar. **İnsan, primatlar ve kobay** yapamaz; çünkü **gulonolakton oksidaz** enzimi yoktur. Bu türler için C vitamini gerçek anlamda diyetle alınması gereken bir vitamindir.

### Görevleri

C vitamini, çeşitli **hidroksilasyon** tepkimelerinde **indirgen** olarak çalışır:

- **Kolajen sentezi:** bağ dokusu proteinindeki prolil ve lizil kalıntılarını hidroksilleyen prokolajen hidroksilazın kofaktörüdür.
- Safra asitlerinin ve steroid hormonların sentezi
- Tirozin yıkımı
- Adrenal bezde epinefrin ve antienflamatuar steroidlerin sentezi

Ayrıca **demir emiliminde** rol oynar.

### Eksiklik: skorbüt

Bulguların çoğu bağ dokusunun zayıflamasıyla uyumludur:

- **Diş eti:** kanama, şişme, kızarıklık, yangı, ülser ve gangrenleşme
- **Deri:** kuruluk, çatlama, morluk; yara iyileşmesinde gecikme
- **Eklem ve kemik:** eklemde ağrı ve şişme, kemik yapısında bozukluk, mineral metabolizmasında aksama
- **Diğer:** ağız ve sindirim kanalı mukozasında, kasta ve deride kanama; halsizlik, iştah azalması

Gebelikte, laktasyonda, bedensel ve ruhsal streste, ateşli hastalıkta gereksinim artar.

### Fazlalık

Yüksek doz demir emilimini artırır. Askorbik asidin yıkım ürünü olan **okzalik asit** ve **kalsiyum okzalat** oluşumu hızlanır.

```esles
baslik: Vitamini eksiklik tablosuyla eşleştir
ciftler:
  - [Tiyamin, Beriberi]
  - [Niasin, Pellegra]
  - [Folik asit, Fetusta nöral tüp defekti]
  - [Kobalamin, Ekstremitelerde duyu kaybı ve anemi]
  - [C vitamini, Skorbüt]
  - [Pantotenik asit, Civcivde kabuklu dermatit]
```

```kartlar
baslik: Hangi vitamin?
kartlar:
  - { on: "Koenzim A'nın yapısına girer", arka: Pantotenik asit }
  - { on: Merkezinde kobalt taşır, arka: "Kobalamin (B₁₂)" }
  - { on: Karboksilazların prostetik grubudur, arka: Biyotin }
  - { on: Triptofandan sentezlenebilir, arka: Niasin }
  - { on: Tek karbonlu birim taşır, arka: "Folik asit (THF)" }
  - { on: Gereksinimi karbonhidrat alımıyla değişir, arka: Tiyamin }
```

:::ozet Bölüm özeti
B vitaminleri koenzim olarak çalışır: TPP dekarboksilasyonda, FAD ve NAD⁺ elektron taşımada, KoA açil taşımada, biyotin karboksilasyonda, THF tek karbon taşımada, B₁₂ metiyonin ve süksinil-KoA oluşumunda görev alır. C vitamini hidroksilasyonların indirgenidir; insan, primat ve kobay onu sentezleyemez.
:::
