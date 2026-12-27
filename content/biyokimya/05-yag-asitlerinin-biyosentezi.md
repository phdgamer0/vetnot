---
baslik: Yağ asitlerinin biyosentezi
ozet: Asetil-KoA'dan palmitata giden yol; sitrat mekiği, yağ asidi sentaz, NADPH kaynakları, düzenleme, uzama ve desatürasyon.
grup: Lipid metabolizması
sure: 40
slaytlar: "137-181"
hedefler:
  - De novo sentezin yerini ve gereksinimlerini sayabilmek
  - Asetil-KoA karboksilaz tepkimesini ve denetimini açıklayabilmek
  - Yağ asidi sentazın bir turundaki basamakları enzimleriyle sıralayabilmek
  - Sitrat mekiğinin neden gerekli olduğunu anlatabilmek
  - Esansiyel yağ asitlerini ve araşidonatın önemini belirtebilmek
---

## Yağ asitleri nereden gelir?

Vücuttaki yağ asitlerinin iki kaynağı vardır. Birincisi besindir: yağ asitleri, trigliserid ve fosfolipid gibi lipidlerin yapısında **esterleşmiş** hâlde alınır. İkincisi vücudun kendi üretimidir. Asetil-KoA'ya dönüşebilen her madde, yani karbonhidrat, amino asit ve etil alkol, gerektiğinde yağ asidine çevrilebilir. Sıfırdan yapılan bu senteze ***de novo* yağ asidi biyosentezi** denir.

Asetil-KoA burada bir kavşaktır. Sitrik asit döngüsünde yakılabilir, fazlası keton cismine gidebilir, NADPH varsa yağ asidine, izopentenil pirofosfat üzerinden de kolesterole çevrilebilir.

Sentez tek bir organa özgü değildir. Karaciğer, böbrek, beyin, akciğer, meme bezi ve yağ dokusu gibi birçok organ ve doku yağ asidi yapar.

### Sentez hücrenin neresinde?

| Yer | Ne yapılır? | İki karbonu veren |
|---|---|---|
| Sitoplazma | *De novo* sentez (palmitata kadar) | Malonil-KoA |
| Mikrozomlar | Zincir uzaması | Malonil-KoA |
| Mitokondri | Zincir uzaması | Asetil-KoA |

*De novo* sentez için asetil-KoA'nın yanında **NADPH, ATP, Mn²⁺, CO₂ kaynağı olarak HCO₃⁻ ve biotin** gerekir. Her birinin görevi bellidir: NADPH indirger, ATP enerji verir, bikarbonat karboksil grubunu sağlar, biotin bu grubu taşır.

## İlk basamak: malonil-KoA oluşması

Sentezin ilk basamağı, asetil-KoA'nın **geri dönüşsüz** bir tepkimeyle malonil-KoA'ya karboksillenmesidir. Enzim **asetil-KoA karboksilazdır** ve prostetik grubu **biotindir**.

```svg
baslik: "Asetil-KoA karboksilaz tepkimesi"
aciklama: "Biotin CO₂ taşır; iki karbonlu asetil-KoA üç karbonlu malonil-KoA olur."
kod: |
  <svg viewBox="0 0 430 186"><rect x="112.0" y="6" width="200" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">2 karbon</text>
  <line x1="212" y1="62" x2="212.0" y2="115.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,124.0 206.5,115.0 217.5,115.0" fill="var(--accent)"/>
  <text x="198" y="88" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">asetil-KoA karboksilaz</tspan><tspan x="198" dy="19">(biotin)</tspan></text>
  <path d="M 262 74 C 198 76, 198 110, 254 112" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,112.5 253.0,118.0 253.0,107.0" fill="var(--c4)"/>
  <text x="268" y="78" text-anchor="start" font-size="16" fill="var(--ink)">HCO₃⁻ + ATP</text>
  <text x="268" y="118" text-anchor="start" font-size="16" fill="var(--ink)">ADP + Pᵢ</text>
  <rect x="112.0" y="126" width="200" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Malonil-KoA</text><text x="212.0" y="170" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">3 karbon</text></svg>
```

Tepkime iki yarıdan oluşur. Önce bikarbonattan gelen CO₂, ATP harcanarak enzime bağlı biotine tutunur. Biotin, enzimin bir lizin kalıntısına bağlıdır ve hareketli bir kol gibi davranır. Sonra transkarboksilaz bölümü bu karboksil grubunu asetil-KoA'ya aktarır. İki karbonlu asetil-KoA böylece üç karbonlu malonil-KoA olur.

:::onemli Malonil-KoA iki işi birden yapar
Malonil-KoA hem sentezin yapı taşıdır hem de yıkımın frenidir. Yağ asitlerini mitokondriye sokan **karnitin açiltransferaz I**'i inhibe eder. Hücre yağ asidi yaparken aynı anda β-oksidasyonla yıkmamış olur.
:::

## Yağ asidi sentaz kompleksi

Malonil-KoA'dan sonraki bütün basamakları tek bir enzim kompleksi yürütür. **Yağ asidi sentaz**, birbirinin aynı iki polipeptid zincirinden oluşan bir **homodimerdir**; her zincir **altı enzim etkinliği** ile bir taşıyıcı bölüm içerir:

- Malonil/asetil transaçilaz
- Ketoaçil sentaz (KS)
- Ketoaçil redüktaz
- Hidrataz (dehidrasyon basamağını yürütür)
- Enoil redüktaz
- Tioesteraz
- **Açil taşıyıcı protein (ACP)**: enzim değil, taşıyıcıdır

Büyüyen zincir kompleksten ayrılmaz; iki tutunma noktası arasında gidip gelir. Biri ACP'nin **fosfopantetein** kolundaki -SH grubu, öteki ketoaçil sentazdaki **sisteinin** -SH grubudur.

## Bir uzama turunda ne olur?

```svg
baslik: "Yağ asidi sentazda bir uzama turu"
aciklama: "Her turda zincir iki karbon uzar; iki NADPH harcanır, bir CO₂ ve bir su ayrılır."
kod: |
  <svg viewBox="0 0 430 492"><rect x="100.0" y="6" width="224" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil + malonil</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">enzime bağlı</text>
  <line x1="212" y1="62" x2="212.0" y2="91.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,100.0 206.5,91.0 217.5,91.0" fill="var(--accent)"/>
  <text x="198" y="86" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">3-ketoaçil-ACP sentaz</text>
  <line x1="215" y1="75" x2="253.0" y2="78.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,79.0 252.6,83.7 253.5,72.8" fill="var(--c4)"/>
  <text x="268" y="84" text-anchor="start" font-size="16" fill="var(--ink)">CO₂</text>
  <rect x="100.0" y="102" width="224" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="126" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetoasetil-ACP</text><text x="212.0" y="146" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">β-keto grubu</text>
  <line x1="212" y1="158" x2="212.0" y2="211.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,220.0 206.5,211.0 217.5,211.0" fill="var(--accent)"/>
  <text x="198" y="194" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">3-ketoaçil-ACP redüktaz</text>
  <path d="M 262 170 C 198 172, 198 206, 254 208" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,208.5 253.0,214.0 253.0,203.0" fill="var(--c4)"/>
  <text x="268" y="174" text-anchor="start" font-size="16" fill="var(--ink)">NADPH + H⁺</text>
  <text x="268" y="214" text-anchor="start" font-size="16" fill="var(--ink)">NADP⁺</text>
  <rect x="100.0" y="222" width="224" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="246" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">D-3-hidroksibutiril-ACP</text>
  <line x1="212" y1="260" x2="212.0" y2="301.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,310.0 206.5,301.0 217.5,301.0" fill="var(--accent)"/>
  <text x="198" y="280" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">3-hidroksiaçil-ACP</tspan><tspan x="198" dy="19">dehidrataz</tspan></text>
  <line x1="215" y1="279" x2="253.0" y2="282.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,283.0 252.6,287.7 253.5,276.8" fill="var(--c4)"/>
  <text x="268" y="288" text-anchor="start" font-size="16" fill="var(--ink)">H₂O</text>
  <rect x="100.0" y="312" width="224" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="336" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">trans-2-butenoil-ACP</text><text x="212.0" y="356" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">çift bağ</text>
  <line x1="212" y1="368" x2="212.0" y2="421.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,430.0 206.5,421.0 217.5,421.0" fill="var(--accent)"/>
  <text x="198" y="404" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">enoil-ACP redüktaz</text>
  <path d="M 262 380 C 198 382, 198 416, 254 418" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,418.5 253.0,424.0 253.0,413.0" fill="var(--c4)"/>
  <text x="268" y="384" text-anchor="start" font-size="16" fill="var(--ink)">NADPH + H⁺</text>
  <text x="268" y="424" text-anchor="start" font-size="16" fill="var(--ink)">NADP⁺</text>
  <rect x="100.0" y="432" width="224" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="456" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Butiril-ACP</text><text x="212.0" y="476" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">4 karbon, doymuş</text></svg>
```

```adimlar
baslik: Sentezin beş safhası
adimlar:
  - ad: Başlama
    metin: "Asetil ve malonil grupları KoA'dan enzime aktarılır. Asetil grubu **sisteinin**, malonil grubu ACP'deki **fosfopanteteinin** -SH grubuna oturur."
  - ad: Kondenzasyon
    metin: "Asetil grubu malonil grubuna aktarılır, malonilin serbest karboksili **CO₂** olarak ayrılır. Ürün **asetoasetil-ACP**'dir (3-ketoaçil-ACP). Enzim: 3-ketoaçil-ACP sentaz."
  - ad: İndirgenme
    metin: "3. karbondaki keto grubu **NADPH + H⁺** ile indirgenir. Ürün **D-3-hidroksibutiril-ACP**'dir. Enzim: 3-ketoaçil-ACP redüktaz."
  - ad: Dehidrasyon
    metin: "Bir su ayrılır, 2. ve 3. karbon arasında çift bağ oluşur. Ürün **trans-2-butenoil-ACP**'dir. Enzim: 3-hidroksiaçil-ACP dehidrataz."
  - ad: İkinci indirgenme
    metin: "Çift bağ yine **NADPH + H⁺** ile doyurulur. Ürün **butiril-ACP**'dir. Enzim: enoil-ACP redüktaz."
  - ad: Yer değiştirme
    metin: "Butiril grubu fosfopanteteinden **sisteine** geçer, yani başlangıçta asetilin oturduğu yere. Fosfopantetein boşalır, yeni malonil gelir."
```

### CO₂ neden eklenip geri çıkarılıyor?

Kondenzasyonda ayrılan CO₂, bir önceki basamakta asetil-KoA'ya bikarbonattan eklenen CO₂'nin ta kendisidir. Yani karboksil grubu zincire kalıcı olarak girmez. Malonil-KoA asetil-KoA'nın karboksillenmesiyle oluştuğu ve bu CO₂ sonra çıktığı için "palmitat asetil-KoA'dan sentezlenir" demek doğrudur.

### İkinci tur ve sonrası

Fosfopanteteine ikinci bir malonil bağlanır. Bu malonilin karboksil grubu CO₂ olarak ayrılırken sisteindeki dört karbonlu butiril, malonilin aktif metilen karbonuna aktarılır; altı karbonlu bir açil oluşur. Keto grubu sonraki üç basamakta doyurulur ve **heksanoil** (6C) ortaya çıkar. Heksanoil de sisteine geçer, döngü böyle sürer. Her tur zincire iki karbon ekler.

```grafik
tur: cubuk
baslik: Turlar ilerledikçe zincir uzunluğu
birim: karbon
x: [Başlangıç, 1. tur, 2. tur, 3. tur, 4. tur, 5. tur, 6. tur, 7. tur]
seriler:
  - { ad: Zincir, veri: [2, 4, 6, 8, 10, 12, 14, 16] }
not: Yedi malonil-KoA'nın girmesiyle 16 karbonlu palmitoil grubu tamamlanır.
```

:::dikkat Stereoizomere dikkat
Sentezde oluşan ara ürün **D**-3-hidroksiaçil, β-oksidasyonda oluşan ise **L**-3-hidroksiaçildir. İki yol birbirinin tersi gibi görünür, ama ara ürünleri de enzimleri de aynı değildir.
:::

## Palmitatın ayrılması ve hesabı

Yedi malonil-KoA'nın girişi sonunda ACP'ye bağlı, 16 karbonlu doymuş **palmitoil** grubu oluşur. Tam anlaşılmayan nedenlerle uzama burada durur. Kompleksteki hidrolitik etkinlik (tioesteraz) su kullanarak **palmitatı** ACP'den serbest bırakır.

Palmitatın C-16 ve C-15 atomları başlangıçtaki **asetil** grubundan, öteki 14 karbonu **malonil-KoA**'dan gelir.

| Bölüm | Denklem |
|---|---|
| Malonil-KoA yapımı | 7 asetil-KoA + 7 CO₂ + 7 ATP → 7 malonil-KoA + 7 ADP + 7 Pᵢ + 7 H⁺ |
| Zincirin kurulması | Asetil-KoA + 7 malonil-KoA + 14 NADPH + 7 H⁺ → palmitat + 7 CO₂ + 14 NADP⁺ + 8 KoA-SH + 6 H₂O |
| **Toplam** | 8 asetil-KoA + 14 NADPH + 7 H⁺ + 7 ATP → palmitat + 14 NADP⁺ + 8 KoA-SH + 6 H₂O + 7 ADP + 7 Pᵢ |

Sayıları ezberlemek yerine kurabilirsin. Palmitat için yedi tur gerekir. Her turda iki indirgenme vardır, öyleyse 7 × 2 = **14 NADPH** harcanır. Her tur bir malonil-KoA ister, her malonil-KoA bir ATP'ye mal olur; toplam **7 ATP** gider.

## Asetil-KoA sitozole nasıl çıkar?

Yağ asidi sentezinde kullanılan asetil-KoA glikozdan, bazı amino asitlerden ve yağ asitlerinden **mitokondride** oluşur. Sentez enzimleri ise **sitozoldedir**. Asetil-KoA mitokondri zarını doğrudan geçemez; bir mekikle taşınır.

```svg
baslik: "Asetil-KoA sitozole nasıl çıkar?"
aciklama: "Asetil-KoA sitrat biçiminde zarı geçer; piruvat geri döner, yolda NADPH kazanılır."
kod: |
  <svg viewBox="0 0 450 416"><rect x="4" y="4" width="196" height="408" rx="14" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/>
  <rect x="250" y="4" width="196" height="408" rx="14" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="102" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Mitokondri</text>
  <text x="348" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Sitozol</text>
  <rect x="26" y="60" width="152" height="40" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="102.0" y="86" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Sitrat</text>
  <rect x="272" y="60" width="152" height="40" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="348.0" y="86" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Sitrat</text>
  <line x1="180" y1="80" x2="261.0" y2="80.0" stroke="var(--c3)" stroke-width="3" class="anim-akis"/><polygon points="270.0,80.0 261.0,85.5 261.0,74.5" fill="var(--c3)"/>
  <line x1="348" y1="102" x2="348.0" y2="149.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="348.0,158.0 342.5,149.0 353.5,149.0" fill="var(--accent)"/>
  <text x="338" y="126" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">ATP-sitrat</text>
  <text x="338" y="144" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">liyaz</text>
  <line x1="352" y1="130" x2="383.0" y2="130.0" stroke="var(--c4)" stroke-width="2"/><polygon points="392.0,130.0 383.0,135.5 383.0,124.5" fill="var(--c4)"/>
  <text x="396" y="126" text-anchor="start" font-size="15.5" fill="var(--ink)" font-weight="700">asetil-</text>
  <text x="396" y="143" text-anchor="start" font-size="15.5" fill="var(--ink)" font-weight="700">KoA</text>
  <rect x="272" y="160" width="152" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="348.0" y="186" text-anchor="middle" font-size="17" fill="var(--ink)">Oksaloasetat</text>
  <line x1="348" y1="202" x2="348.0" y2="239.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="348.0,248.0 342.5,239.0 353.5,239.0" fill="var(--accent)"/>
  <text x="338" y="230" text-anchor="end" font-size="15.5" fill="var(--ink)">NADH</text>
  <text x="358" y="230" text-anchor="start" font-size="15.5" fill="var(--ink)">NAD⁺</text>
  <rect x="272" y="250" width="152" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="348.0" y="276" text-anchor="middle" font-size="17" fill="var(--ink)">Malat</text>
  <line x1="348" y1="292" x2="348.0" y2="349.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="348.0,358.0 342.5,349.0 353.5,349.0" fill="var(--accent)"/>
  <text x="338" y="318" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">malik</text>
  <text x="338" y="336" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">enzim</text>
  <text x="358" y="318" text-anchor="start" font-size="15.5" fill="var(--ink)" font-weight="700">NADPH</text>
  <text x="358" y="336" text-anchor="start" font-size="15.5" fill="var(--ink)">+ CO₂</text>
  <rect x="272" y="360" width="152" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="348.0" y="386" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Piruvat</text>
  <rect x="26" y="360" width="152" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="102.0" y="386" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Piruvat</text>
  <line x1="270" y1="380" x2="189.0" y2="380.0" stroke="var(--c1)" stroke-width="3" class="anim-akis"/><polygon points="180.0,380.0 189.0,374.5 189.0,385.5" fill="var(--c1)"/>
  <line x1="102" y1="358" x2="102.0" y2="241.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="102.0,232.0 107.5,241.0 96.5,241.0" fill="var(--accent)"/>
  <text x="112" y="288" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">piruvat</text>
  <text x="112" y="306" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">karboksilaz</text>
  <text x="92" y="288" text-anchor="end" font-size="15.5" fill="var(--ink)">CO₂</text>
  <text x="92" y="306" text-anchor="end" font-size="15.5" fill="var(--ink)">+ ATP</text>
  <rect x="26" y="190" width="152" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="102.0" y="216" text-anchor="middle" font-size="17" fill="var(--ink)">Oksaloasetat</text>
  <line x1="102" y1="188" x2="102.0" y2="111.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="102.0,102.0 107.5,111.0 96.5,111.0" fill="var(--accent)"/>
  <text x="112" y="140" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">sitrat</text>
  <text x="112" y="158" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">sentaz</text>
  <text x="92" y="140" text-anchor="end" font-size="15.5" fill="var(--ink)" font-weight="700">asetil-</text>
  <text x="92" y="158" text-anchor="end" font-size="15.5" fill="var(--ink)" font-weight="700">KoA</text></svg>
```

1. Mitokondride asetil-KoA, oksaloasetatla birleşip **sitrat** olur (sitrat sentaz).
2. Sitrat trikarboksilat taşıyıcısıyla sitozole çıkar.
3. **ATP-sitrat liyaz**, ATP ve KoA kullanarak sitratı asetil-KoA ve oksaloasetata ayırır. Asetil-KoA artık senteze hazırdır.
4. Oksaloasetat NADH ile **malata** indirgenir (malat dehidrojenaz).
5. **Malik enzim** malatı piruvata çevirir. Bu oksidatif dekarboksilasyonda **NADPH** kazanılır, CO₂ ayrılır.
6. Piruvat mitokondriye döner; **piruvat karboksilaz** ATP ve CO₂ ile yeniden oksaloasetat yapar.

Sitratın mitokondriden sitoplazmaya geçmesi ve oksaloasetatın mitokondride yeniden oluşması **BALL döngüsü** olarak tanımlanır.

## NADPH nereden gelir?

Sentez 14 NADPH ister. İki başlıca kaynak vardır.

**1. Pentoz fosfat yolu.** Birinci ve en önemli kaynaktır. Oksidatif evrede iki ayrı basamakta NADPH oluşur:

```akis
baslik: Pentoz fosfat yolunun oksidatif evresi
yon: dikey
dugumler:
  - ad: Glikoz-6-fosfat
    ok: "glikoz-6-fosfat dehidrojenaz: NADPH"
  - ad: 6-fosfoglukonolakton
    ok: "glukonolaktonaz: H₂O"
  - ad: 6-fosfoglukonat
    ok: "6-fosfoglukonat dehidrojenaz: NADPH + CO₂"
  - ad: Ribuloz-5-fosfat
    not: Oksidatif olmayan tepkimelere girer
```

**2. Malik enzim.** Sitoplazmada oksaloasetattan gelen malatın piruvata çevrilmesi sırasında oluşur. Demek ki sitrat mekiği hem asetil-KoA'yı taşır hem de NADPH'nin bir bölümünü sağlar.

## Sentez nasıl denetlenir?

Sentez iki enzimin etkinliği üzerinden düzenlenir: **asetil-KoA karboksilaz** ve **yağ asidi sentaz**.

```svg
baslik: "Yağ asidi sentezinin denetimi"
aciklama: "Asıl denetim noktası asetil-KoA karboksilazdır: sitrat ve insülin yolu açar, palmitoil-KoA, glukagon ve epinefrin kısar."
kod: |
  <svg viewBox="0 0 450 412"><rect x="135" y="6" width="180" height="42" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="225.0" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Sitrat</text>
  <line x1="225" y1="50" x2="225.0" y2="103.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="225.0,112.0 219.5,103.0 230.5,103.0" fill="var(--accent)"/>
  <text x="215" y="86" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">sitrat liyaz</text>
  <text x="300" y="86" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">+ insülin</text>
  <line x1="296" y1="81" x2="241.0" y2="81.0" stroke="var(--c2)" stroke-width="2"/><polygon points="232.0,81.0 241.0,75.5 241.0,86.5" fill="var(--c2)"/>
  <rect x="135" y="114" width="180" height="42" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="140" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text>
  <line x1="225" y1="158" x2="225.0" y2="241.0" stroke="var(--accent)" stroke-width="3"/><polygon points="225.0,250.0 219.5,241.0 230.5,241.0" fill="var(--accent)"/>
  <text x="215" y="196" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">asetil-KoA</text>
  <text x="215" y="215" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">karboksilaz</text>
  <line x1="296" y1="190" x2="240.9" y2="196.9" stroke="var(--c4)" stroke-width="2"/><polygon points="232.0,198.0 240.2,191.4 241.6,202.3" fill="var(--c4)"/>
  <text x="300" y="186" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">− glukagon,</text>
  <text x="300" y="205" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">epinefrin,</text>
  <text x="300" y="224" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">AMP-kinaz</text>
  <rect x="135" y="252" width="180" height="42" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="278" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Malonil-KoA</text>
  <line x1="225" y1="296" x2="225.0" y2="351.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="225.0,360.0 219.5,351.0 230.5,351.0" fill="var(--accent)"/>
  <text x="215" y="334" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">yağ asidi sentaz</text>
  <rect x="135" y="362" width="180" height="42" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="225.0" y="388" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Palmitoil-KoA</text>
  <path d="M 133 27 C 20 40, 20 170, 112 188" fill="none" stroke="var(--c2)" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="120.0,190.0 110.1,193.5 112.3,182.7" fill="var(--c2)"/>
  <text x="4" y="24" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">uyarır</text>
  <path d="M 133 383 C 14 370, 14 240, 112 224" fill="none" stroke="var(--c4)" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="120.0,222.0 112.3,229.3 110.1,218.5" fill="var(--c4)"/>
  <text x="4" y="398" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">baskılar</text></svg>
```

**Sitrat uyarır.** Sitrat, TCA döngüsünün ilk ürünüdür. Sitozolde birikmesi elde fazla asetil-KoA olduğunu gösterir; asetil-KoA karboksilazı uyarır.

**Palmitoil-KoA baskılar.** Sentezin son ürünüdür ve üç ayrı yerden daha fren yapar:

- **Sitrat sentazı** inhibe eder, sitrat derişimi düşer.
- Mitokondrinin **trikarboksilat taşıyıcısını** inhibe eder, sitrat sitozole çıkamaz.
- **Glikoz-6-fosfat dehidrojenazı** inhibe eder, NADPH azalır.

**Hormonlar.** İnsülin, sitrat liyazı ve piruvat dehidrojenaz kompleksini uyarır. Glukagon ve epinefrin asetil-KoA karboksilazı fosforlayarak baskılar. **AMP-bağımlı kinaz** da aynı enzimi fosforlayıp inaktif hâle getirir. Sonuç olarak **insülin/glukagon oranı yükselince** yağ asidi sentezi artar.

**Beslenme.** Karbonhidrattan zengin ve yağsız diyet sentezi artırır; açlık ve yağdan zengin diyet azaltır.

```gruplandir
baslik: Yağ asidi sentezini hangi yöne iter?
gruplar:
  Artırır: [Sitrat, İnsülin, Karbonhidrattan zengin diyet, Yağsız diyet]
  Azaltır: [Palmitoil-KoA, Glukagon, Epinefrin, Açlık, Yağdan zengin diyet]
```

## Palmitattan sonra: uzama ve desatürasyon

Yağ asidi sentazın yapabildiği en uzun zincir palmitattır (16:0). Daha uzun ya da doymamış yağ asitleri başka enzimlerle yapılır.

```karsilastir
baslik: Zincir uzamasının iki yeri
sutunlar: [Mikrozom, Mitokondri]
satirlar:
  - { ozellik: İki karbonu veren, degerler: [Malonil-KoA, Asetil-KoA] }
  - { ozellik: Enzimler, degerler: ["Sırayla sentaz, redüktaz, dehidrataz, redüktaz", "Kondenzasyonu tiyolaz katalizler"] }
  - { ozellik: Not, degerler: ["İndirgeyici NADPH'dir; sıra de novo senteze benzer", "ACP gerekmez, malonil-KoA kullanılmaz"] }
```

### Çift bağ eklenmesi

Desatürasyon memelilerde **karaciğerin mikrozomal enzimleriyle** olur. Tepkime moleküler oksijen ister; elektronlar NADH'den sitokrom b₅ redüktaz, sitokrom b₅ ve desatürazın demiri üzerinden akar, oksijen suya indirgenir.

- Palmitat (16:0) → **palmitoleat** 16:1(Δ⁹)
- Stearat (18:0) → **oleat** 18:1(Δ⁹)

:::bilgi Gösterimi okumak
18:2(Δ⁹,¹²) yazımında 18 karbon sayısı, 2 çift bağ sayısı, Δ'dan sonraki sayılar çift bağların başladığı karbonlardır.
:::

### Esansiyel yağ asitleri

Memeliler **linoleat** 18:2(Δ⁹,¹²) ve **α-linolenat** 18:3(Δ⁹,¹²,¹⁵) yapamaz; oleattan linoleata geçiş yalnız bitkilerde vardır. Bu iki yağ asidi başka ürünlerin ön maddesi olduğu için **esansiyeldir** ve diyetteki bitkisel gıdalarla alınmalıdır.

```akis
baslik: Linoleattan araşidonata
yon: dikey
dugumler:
  - ad: "Linoleat 18:2(Δ⁹,¹²)"
    not: Diyetle alınır
    ok: Δ6-desatüraz
  - ad: "γ-linolenat 18:3(Δ⁶,⁹,¹²)"
    ok: "ER'de uzama"
  - ad: "Eikozatrienoat 20:3(Δ⁸,¹¹,¹⁴)"
    ok: Δ5-desatüraz
  - ad: "Araşidonat 20:4(Δ⁵,⁸,¹¹,¹⁴)"
    not: Eikozanoidlerin ön maddesi
```

Araşidonat, **eikozanoid** denen düzenleyici lipidlerin esansiyel ön maddesidir. Zar fosfolipidlerinden fosfolipaz A₂ ile ayrılır; bu enzimi steroidler baskılar. Ardından iki kola girer: **siklooksijenaz** kolundan prostaglandinler, prostasiklin (PGI₂) ve tromboksanlar, **5-lipooksijenaz** kolundan lökotrienler oluşur.

```kartlar
baslik: Enzim ve madde kartları
kartlar:
  - { on: Asetil-KoA karboksilaz, arka: "Biotinli enzim; asetil-KoA'yı malonil-KoA yapar. Başlıca denetim noktasıdır." }
  - { on: ACP, arka: "Açil taşıyıcı protein; zinciri fosfopantetein kolunda tutar" }
  - { on: ATP-sitrat liyaz, arka: "Sitozolde sitratı asetil-KoA ve oksaloasetata ayırır" }
  - { on: Malik enzim, arka: "Malat → piruvat + CO₂ + NADPH" }
  - { on: Tioesteraz, arka: "Palmitatı ACP'den hidrolizle ayırır" }
```

:::ozet Bölüm özeti
Asetil-KoA sitratla sitozole çıkar, asetil-KoA karboksilazla malonil-KoA olur. Yağ asidi sentaz yedi turda palmitat yapar; 14 NADPH ve 7 ATP harcanır. Sitrat ve insülin yolu açar, palmitoil-KoA, glukagon ve epinefrin kapatır. Linoleat ve α-linolenat diyetle alınmak zorundadır.
:::
