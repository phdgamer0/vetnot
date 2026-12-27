---
baslik: Virionun yapısı ve simetri
ozet: Virion, nükleokapsid, kapsid, özyapı ve zarf kavramlarını, zarflı ile zarfsız virüslerin farklarını ve dört yapı prensibini öğreneceksin.
grup: Virüsün yapısı
sure: 30
slaytlar: "57-78"
hedefler:
  - Virion, nükleokapsid, kapsid, kapsomer, protomer ve özyapı kavramlarını yerli yerinde kullanabilmek
  - Basit ve kompleks virionu ayırt edebilmek
  - Zarflı ve zarfsız virüsleri dayanıklılık, salınım, bulaşma ve virülans bakımından karşılaştırabilmek
  - Zarflı ve zarfsız virüs ailelerini sayabilmek
  - Dört yapı prensibini tanıyıp her birine örnek verebilmek
---

Bir önceki bölümde virüsün ne olmadığını gördük. Şimdi ne olduğuna bakıyoruz: virüs partikülünün dışında ne var, içinde ne var, parçalar nasıl diziliyor? Virüsün çevreye dayanıklılığından bulaşma yoluna kadar pek çok özelliği bu yapıya bağlıdır.

## Virion: enfektif partikül

**Virion**, virüs partikülünün enfektif özellik kazandığı bölümüdür. Yapısal olarak **olgun** ve **hücre dışı** (ekstrasellüler) virüs partikülü kabul edilir. Yani hücrenin içinde dağılmış hâlde duran viral parçalara virion demeyiz; virion, paketlenmiş, dışarı çıkmış ve yeni bir hücreyi enfekte etmeye hazır olan yapıdır.

Virüslere göre değişen iki tür virion vardır:

1. **Basit (simple) virion:** Nükleik asit + kapsid. Genel olarak **çıplak (naked)** virüsler için geçerlidir.
2. **Kompleks (complex) virion:** Nükleik asit + kapsid + **zarf**.

```akis
baslik: Virionun yapı taşları
yon: yatay
dugumler:
  - ad: Nükleik asit
    not: Genom; DNA veya RNA
    ok: kapsidle sarılır
  - ad: Nükleokapsid
    not: Nükleik asit + kapsid; temel yapı
    ok: bazı ailelerde
  - ad: Zarf
    not: Lipid çift tabaka ve glikoprotein peplomerler
```

## Nükleokapsid, kapsid ve özyapı

Virüsün yapısında **nükleik asit** ve **kapsid** önemlidir. Bu temel yapıya **nükleokapsid** denir:

> Nükleokapsid = Nükleik asit + Kapsid

**Kapsid**, virüs nükleik asidini saran protein kılıftır. Kapsidin kendi içinde de bir hiyerarşi vardır:

| Birim | Tanımı |
|---|---|
| **Kapsid** | Nükleik asidi saran protein kılıfın tamamı |
| **Kapsomer** | Kapsidin alt yapı üniteleri |
| **Protomer** | Kapsomerlerin alt birimleri |

Yani en küçük parça protomerdir; protomerler birleşip kapsomeri, kapsomerler birleşip kapsidi oluşturur. Virüs partikülünün "önceden şekillenmiş komponentlerin birleşmesiyle" oluşması tam olarak budur: hücre önce bu protein birimlerini üretir, sonra bunlar kendiliğinden bir araya gelerek kabuğu kurar.

### Kapsidin görevleri

1. **Nükleik asidi korumak**
2. **Viral enfeksiyona katılmak**
3. **Antijeniteyi paylaşmak**

Üç görev birbirini tamamlar: kapsid nükleik asidi dış ortamdan korur, enfeksiyon sürecine katılır ve antijenik yapının bir parçasıdır; kapsid proteinlerine karşı antikor oluşur.

### Özyapı (core)

Kapsid içinde yer alan bölgeye **özyapı** (*core*) denir. Genom olarak nükleik asit (RNA ya da DNA) tam bu bölgenin ortasında bulunur. Nükleik asit **viral kalıtımı ve genetik varyasyonu kontrol eder** ve **enfektiviteden sorumludur**.

```svg
baslik: Zarflı bir virionun bölümleri
aciklama: Dıştan içe doğru glikoprotein peplomerler, lipid zarf, kapsid ve özyapı bölgesinde nükleik asit yer alır.
kod: |
  <svg viewBox="0 0 520 330">
    <g>
      <circle cx="175" cy="165" r="138" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>
      <g stroke="var(--c4)" stroke-width="3" fill="var(--c4)">
        <g class="anim-nabiz">
          <line x1="175" y1="27" x2="175" y2="8"/><circle cx="175" cy="7" r="6"/>
          <line x1="273" y1="67" x2="286" y2="54"/><circle cx="289" cy="51" r="6"/>
          <line x1="313" y1="165" x2="332" y2="165"/><circle cx="335" cy="165" r="6"/>
          <line x1="273" y1="263" x2="286" y2="276"/><circle cx="289" cy="279" r="6"/>
          <line x1="175" y1="303" x2="175" y2="322"/><circle cx="175" cy="323" r="6"/>
          <line x1="77" y1="263" x2="64" y2="276"/><circle cx="61" cy="279" r="6"/>
          <line x1="37" y1="165" x2="18" y2="165"/><circle cx="15" cy="165" r="6"/>
          <line x1="77" y1="67" x2="64" y2="54"/><circle cx="61" cy="51" r="6"/>
        </g>
      </g>
      <circle cx="175" cy="165" r="100" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5"/>
      <circle cx="175" cy="165" r="62" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
      <path d="M140 165 q11 -22 22 0 t22 0 t22 0" fill="none" stroke="var(--c5)" stroke-width="4"/>
      <path d="M140 183 q11 -22 22 0 t22 0 t22 0" fill="none" stroke="var(--c5)" stroke-width="4"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <line x1="340" y1="60" x2="298" y2="53" stroke="var(--line)" stroke-width="2"/>
      <text x="346" y="65">Glikoprotein</text>
      <line x1="340" y1="105" x2="280" y2="105" stroke="var(--line)" stroke-width="2"/>
      <text x="346" y="110">Zarf</text>
      <line x1="340" y1="150" x2="245" y2="150" stroke="var(--line)" stroke-width="2"/>
      <text x="346" y="155">Kapsid</text>
      <line x1="340" y1="215" x2="220" y2="200" stroke="var(--line)" stroke-width="2"/>
      <text x="346" y="220">Özyapı ve</text>
      <text x="346" y="240">nükleik asit</text>
    </g>
  </svg>
```

```etiketli
baslik: Yapıyı tıklayarak tanı
svg: |
  <svg viewBox="0 0 520 300">
    <rect x="0" y="0" width="520" height="300" fill="var(--surface-2)"/>
    <circle cx="260" cy="150" r="124" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>
    <circle cx="260" cy="150" r="88" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5"/>
    <circle cx="260" cy="150" r="48" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>
    <path d="M232 150 q9 -18 18 0 t18 0 t18 0" fill="none" stroke="var(--c5)" stroke-width="4"/>
    <g stroke="var(--c4)" stroke-width="3" fill="var(--c4)">
      <line x1="260" y1="26" x2="260" y2="10"/><circle cx="260" cy="9" r="5"/>
      <line x1="384" y1="150" x2="400" y2="150"/><circle cx="403" cy="150" r="5"/>
      <line x1="260" y1="274" x2="260" y2="290"/><circle cx="260" cy="291" r="5"/>
      <line x1="136" y1="150" x2="120" y2="150"/><circle cx="117" cy="150" r="5"/>
    </g>
  </svg>
noktalar:
  - { x: 50, y: 50, ad: Nükleik asit, not: "Özyapı bölgesinin tam ortasındadır. Viral kalıtımı ve genetik varyasyonu kontrol eder, enfektiviteden sorumludur." }
  - { x: 50, y: 28, ad: Kapsid, not: "Nükleik asidi saran protein kılıf. Alt üniteleri kapsomer, onların alt birimleri protomerdir." }
  - { x: 50, y: 12, ad: Zarf, not: "Lipid çift tabaka. Antijeniteden, dirençten ve enfektiviteden sorumludur." }
  - { x: 78, y: 50, ad: Glikoprotein peplomer, not: "Zarf üzerindeki çıkıntılar; yapısında karbonhidrat taşır." }
```

## Zarfsız (çıplak) virüsler

Bazı virüs aileleri zarf taşımaz. Zarfsızlık, partikülün dış ortamla ilişkisini baştan sona değiştirir.

**Zarfsız virüslerin özellikleri:**

- Dış çevre şartlarına **dayanıklıdır (stabil)**. Özellikle toprakta ve kuru çevrede dayanıklıdırlar, enfektif özelliklerini sürdürürler.
- Zarflı virüslerle karşılaştırıldıklarında **daha virülenttir** ve konak hücreyi **lize ederler**.
- **Asit, deterjan ve ısı** karşısında tahrip olmazlar.
- Hücreden **lizis** yoluyla salınırlar.
- **Gastrointestinal sistemi** enfekte edebilirler; bu nedenle asit ve safraya dayanıklıdırlar.
- Oluşturdukları enfeksiyonların kontrolü için sistemik antikorların yanı sıra **lokal immüniteden sorumlu antikorlara** da ihtiyaç vardır.
- Bulaşmalarında **fekal-oral yol, tozlar, araç ve gereç** önemli rol oynar.

Maddeler birbirine bağlıdır: asit ve deterjandan etkilenmeyen partikül asit ve safraya da dayanıklıdır, bu yüzden sindirim sistemini enfekte edebilir ve fekal-oral yolla bulaşır; çevrede enfektif kaldığı için toz, araç ve gereçle taşınır; hücreden lizisle çıktığı için konak hücreyi parçalar.

**Zarfsız virüs aileleri:** *Picornaviridae*, *Adenoviridae*, *Reoviridae*, *Birnaviridae*, *Astroviridae*, *Papillomaviridae*, *Polyomaviridae*, *Asfarviridae*.

:::dikkat İki ailenin zarfı tablolarda farklı
Bu listede yer alan *Astroviridae* ve *Asfarviridae*, sınıflandırma bölümündeki aile tablolarında zarflı (+) gösterilir. İki bilgi birbirini tutmuyor.
:::

## Zarf (envelope) ve zarflı virüsler

Virüs ailelerinin bazıları **zarf** içerir. Zarf genel olarak **lipid** içerir ve **çift tabaka (bilayer)** hâlinde bulunur. Bu virüslerde zarf üç şeyden sorumludur: **antijenite**, **direnç** ve **enfektivite**.

**Zarflı virüslerin özellikleri:**

- Dış çevre şartlarına **dayanıksızdırlar**.
- **Yüksek ısı, deterjan ve asit** karşısında tahrip olurlar.
- Çoğalma süresince **yeni bir hücre membranı edinirler**.
- Montajdan sonra yeni **virüs spesifik proteinler** edinirler.
- Hücreden **tomurcuklanma** ile salınırlar; bu nedenle hücrede lizis oluşturmazlar. Bu özellik, zarfsız virüslerle karşılaştırıldığında daha az virülent olduklarını gösterir.
- Gastrointestinal sistemde etkili olmayabilirler.
- **Kan, sekresyonlar ve organ transplantasyonu** en önemli bulaş yoludur.

Zarfın kaynağı virüsün kendisi değildir. Zarflı virüsler çoğalma sırasında konak hücrenin zarından yeni bir membran edinir; montajdan sonra bu membrana virüs spesifik proteinler yerleşir. Yani zarf, hücreden alınan lipid tabaka ile virüsün kendi proteinlerinden oluşur; antijeniteden, dirençten ve enfektiviteden sorumlu tutulmasının nedeni budur.

**Zarflı virüs aileleri:** *Herpesviridae*, *Poxviridae*, *Hepadnaviridae*, *Flaviviridae*, *Coronaviridae*, *Togaviridae*, *Orthomyxoviridae*, *Rhabdoviridae*, *Bunyaviridae*, *Retroviridae*.

```karsilastir
baslik: Zarfsız ve zarflı virüsler
sutunlar: [Zarfsız (çıplak), Zarflı]
satirlar:
  - { ozellik: Dış çevreye dayanıklılık, degerler: [Dayanıklı ve stabil, Dayanıksız] }
  - { ozellik: "Isı, deterjan, asit", degerler: [Tahrip olmaz, Tahrip olur] }
  - { ozellik: Hücreden salınım, degerler: [Lizis, Tomurcuklanma] }
  - { ozellik: Hücre lizisi, degerler: [Oluşturur, Oluşturmaz] }
  - { ozellik: Görece virülans, degerler: [Daha virülent, Daha az virülent] }
  - { ozellik: Sindirim sistemi, degerler: [Enfekte edebilir, Etkili olmayabilir] }
  - { ozellik: Başlıca bulaşma, degerler: ["Fekal-oral, tozlar, araç gereç", "Kan, sekresyonlar, organ nakli"] }
  - { ozellik: Bağışıklıkta önemli nokta, degerler: [Sistemik ve lokal antikor birlikte, Sistemik yanıt] }
```

```gruplandir
baslik: Zarfı var mı?
gruplar:
  Zarfsız: [Picornaviridae, Adenoviridae, Reoviridae, Papillomaviridae, Birnaviridae]
  Zarflı: [Herpesviridae, Coronaviridae, Orthomyxoviridae, Rhabdoviridae, Retroviridae]
```

:::klinik Dayanıklılıktan bulaşma yoluna
Zarflı virüsler yüksek ısı, deterjan ve asit karşısında tahrip olur. Zarfsız virüsler aynı koşullarda enfektif kalır, özellikle toprakta ve kuru çevrede dayanıklıdır. Bulaşma yolu da buna bağlıdır: zarfsızlarda fekal-oral yol, tozlar, araç ve gereç; zarflılarda kan, sekresyonlar ve organ transplantasyonu öne çıkar.
:::

## Yapı prensibi: kapsidin dizilişi

Kapsid proteinleri gelişigüzel yığılmaz; belirli bir düzene göre dizilir. Kapsid dizilişinin genel özelliklerine, yani kapsidin biçimine **simetri**, **yapı prensibi** ya da **virüs mimarisi** denir. Kapsid simetrisi, sınıflandırmada kullanılan ölçütlerden biridir. Dört yapı prensibi tanımlanır:

1. İkosahedral (kübik) simetri
2. Helikal simetri
3. Kompleks yapı prensibi
4. Kombine yapı prensibi (bakteriyofaj)

### 1. İkosahedral (kübik) simetri

İkosahedral simetrili virüslerin kapsidi **eşit olarak bölünmüş çok kenarlı** formdadır. Geometride **ikosahedron**, her biri üçgen şeklinde **20 yüzü**, **12 köşesi** ve **30 kenarı** bulunan hayalî bir şekildir.

İkosahedral simetri gösteren bazı virüsler:

| DNA virüsleri | RNA virüsleri |
|---|---|
| *Adenovirus* | *Reovirus* |
| *Herpesvirus* | *Togavirus* |
| | *Flavivirus* |

![İkosahedral simetrili bir virüs çizimi (adenovirüs)](ikon/vir-adenovirus.svg)

### 2. Helikal simetri

En basit yapı simetrisidir. Virion **silindirik** görünümdedir. Kapsomerler bir eksen çevresinde dönecek şekilde nükleik asidi çevreleyen kapsidi oluşturur.

Önemli bir genelleme: **helikal simetrili insan ve hayvan virüslerinin tamamı RNA genomu taşır ve zarflıdır.** Örnek olarak *Bunyavirus*, *Rhabdovirus*, *Orthomyxovirus* ve *Arenavirus* verilir.

Yani bir insan ya da hayvan virüsünün helikal simetrili olduğunu öğrendiğinde, genomunun RNA olduğunu ve zarf taşıdığını da öğrenmiş olursun.

![Helikal simetrili virion çizimi](ikon/vir-helikal.svg)

### 3. Kompleks simetri

Kapsidi oluşturan kapsomerler birbirleriyle **açı oluşturarak düzensiz** şekilde dizilmiştir. Slaytta örnek olarak *Poxviridae* gösterilir; kompleks simetrili DNA virüs ailesi olarak da *Poxviridae* verilir.

![Kompleks yapılı bir poksvirüs çizimi](ikon/vir-pox.svg)

### 4. Kombine simetri

Bakteriyofajlara özgüdür: aynı partikülde iki simetri bir arada bulunur. Başta **ikosahedral** kapsid, kuyrukta **helikal kılıf**, altta altı köşeli tutunma tabanı ve kuyruk tutunma uçları yer alır.

![Kombine simetrili bakteriyofaj çizimi](ikon/vir-bakteriyofaj.svg)

```esles
baslik: Yapı prensibini örneğiyle eşleştir
ciftler:
  - [İkosahedral simetri, Adenovirus]
  - [Helikal simetri, Rhabdovirus]
  - [Kompleks simetri, Poxviridae]
  - [Kombine simetri, Bakteriyofaj]
```

```sirala
baslik: Kapsid birimlerini küçükten büyüğe sırala
ogeler: [Protomer, Kapsomer, Kapsid, Nükleokapsid, Virion]
```

:::onemli Sayılarla ikosahedron
Her biri üçgen şeklinde 20 yüz, 12 köşe ve 30 kenar. Üçü birlikte ikosahedronu tanımlar.
:::

:::ozet Bölümün özeti
- Virion olgun, hücre dışı ve enfektif partiküldür; basit virionda nükleik asit ve kapsid, kompleks virionda ayrıca zarf bulunur.
- Nükleokapsid = nükleik asit + kapsid. Kapsid kapsomerlerden, kapsomerler protomerlerden oluşur.
- Kapsidin görevleri: nükleik asidi korumak, enfeksiyona katılmak, antijeniteyi paylaşmak.
- Zarfsız virüsler dayanıklı, daha virülent, lizisle çıkan ve fekal-oral bulaşan virüslerdir; zarflılar dayanıksız, tomurcuklanan ve kanla, sekresyonlarla bulaşanlardır.
- Dört yapı prensibi: ikosahedral, helikal, kompleks ve kombine. Helikal simetrili insan ve hayvan virüslerinin tamamı RNA taşır ve zarflıdır.
:::
