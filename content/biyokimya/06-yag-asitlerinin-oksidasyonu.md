---
baslik: Yağ asitlerinin oksidasyonu
ozet: Karnitin mekiği, β-oksidasyonun dört basamağı ve ATP hesabı; doymamış ve tek karbonlu yağ asitleri, peroksizom, α ve ω oksidasyon.
grup: Lipid metabolizması
sure: 40
slaytlar: "182-227"
hedefler:
  - Karnitin mekiğinin basamaklarını ve denetimini anlatabilmek
  - β-oksidasyonun dört basamağını enzim ve koenzimleriyle yazabilmek
  - Palmitoil-KoA'dan kazanılan ATP'yi hesaplayabilmek
  - Doymamış ve tek karbon sayılı yağ asitlerinin farkını açıklayabilmek
  - Sentez ile yıkımı, α, β ve ω oksidasyonu karşılaştırabilmek
---

## Yağın yıkım ürünleri nereye gider?

Yağ parçalandığında elde yağ asitleri ve gliserol kalır. İkisinin yolu ayrıdır.

**Gliserol**, ATP ile fosforlanır, sonra NAD⁺'ye hidrojen vererek gliseraldehit fosfata uzanan yola girer. Buradan glikoza çevrilebilir ya da glikolizle Krebs döngüsüne ulaşabilir.

**Yağ asitleri** ya yeniden trigliserid ve fosfogliserid yapımında kullanılır ya da yıkılıp Krebs döngüsünde CO₂, H₂O ve ATP'ye çevrilir.

Yağın enerji değeri 9 kcal/g'dır. **Karaciğer, kalp ve dinlenme hâlindeki iskelet kası** enerji gereksiniminin yarısından fazlasını yağlardan karşılar. Bu organlar için yağ asidi oksidasyonu yedek değil, günlük yakıttır.

Yağ asitleri üç yoldan oksitlenir. Adları, oksitlenen karbonun yerini gösterir:

| Yol | Hedef karbon |
|---|---|
| α-oksidasyon | Karboksile komşu 2. karbon |
| β-oksidasyon | 3. karbon |
| ω-oksidasyon | Karboksile en uzak uçtaki metil karbonu |

## Mitokondriye giriş: karnitin mekiği

Hayvan hücresinde yağ asidi oksidasyonu mitokondride olur; enzimleri **matrikstedir**. Kandan sitozole giren yağ asitleri mitokondri zarlarını doğrudan geçemez. Önce etkinleştirilmeleri, sonra taşınmaları gerekir.

![Mitokondri: β-oksidasyon enzimleri iç zarla çevrili matrikste bulunur](ikon/biyo-mitokondri.svg)

```svg
baslik: "Karnitin mekiği"
aciklama: "Açil grubu iç zarı karnitine bağlı geçer, matrikste yeniden KoA alır."
kod: |
  <svg viewBox="0 0 450 524"><rect x="0" y="92" width="450" height="46" fill="var(--c3-soft)" stroke="var(--c3)"/>
  <rect x="0" y="312" width="450" height="46" fill="var(--c3-soft)" stroke="var(--c3)"/>
  <text x="8" y="20" text-anchor="start" font-size="16" fill="var(--ink)" font-weight="700">Sitozol</text>
  <text x="442" y="300" text-anchor="end" font-size="16" fill="var(--ink)" font-weight="700">Zarlar arası boşluk</text>
  <text x="8" y="500" text-anchor="start" font-size="16" fill="var(--ink)" font-weight="700">Matriks</text>
  <text x="8" y="110" text-anchor="start" font-size="15" fill="var(--ink-2)">dış</text>
  <text x="8" y="128" text-anchor="start" font-size="15" fill="var(--ink-2)">zar</text>
  <text x="8" y="330" text-anchor="start" font-size="15" fill="var(--ink-2)">iç</text>
  <text x="8" y="348" text-anchor="start" font-size="15" fill="var(--ink-2)">zar</text>
  <rect x="48" y="34" width="130" height="38" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="113.0" y="58" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ asidi</text>
  <rect x="44" y="96" width="138" height="38" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="113.0" y="120" text-anchor="middle" font-size="15.5" fill="var(--ink)">Açil-KoA sentetaz</text>
  <line x1="113" y1="74" x2="113.0" y2="85.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="113.0,94.0 107.5,85.0 118.5,85.0" fill="var(--ink-2)"/>
  <text x="186" y="48" text-anchor="start" font-size="15.5" fill="var(--ink)">+ KoA + ATP</text>
  <text x="186" y="68" text-anchor="start" font-size="15.5" fill="var(--ink)">→ AMP + PPᵢ</text>
  <rect x="48" y="176" width="130" height="38" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="113.0" y="200" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ açil-KoA</text>
  <line x1="113" y1="140" x2="113.0" y2="165.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="113.0,174.0 107.5,165.0 118.5,165.0" fill="var(--c1)"/>
  <rect x="262" y="96" width="120" height="38" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="322.0" y="120" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">CPT-I</text>
  <rect x="250" y="176" width="160" height="38" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="330.0" y="200" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Açil-karnitin</text>
  <line x1="180" y1="195" x2="239.0" y2="195.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="248.0,195.0 239.0,200.5 239.0,189.5" fill="var(--c1)"/>
  <line x1="322" y1="140" x2="322.0" y2="163.0" stroke="var(--c2)" stroke-width="2"/><polygon points="322.0,172.0 316.5,163.0 327.5,163.0" fill="var(--c2)"/>
  <rect x="60" y="248" width="110" height="36" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="115.0" y="272" text-anchor="middle" font-size="17" fill="var(--ink)">Karnitin</text>
  <path d="M 172 262 C 215 262, 215 232, 216 206" fill="none" stroke="var(--c6)" stroke-width="2"/><polygon points="216.0,202.0 221.5,211.0 210.5,211.0" fill="var(--c6)"/>
  <rect x="140" y="316" width="176" height="38" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="228.0" y="340" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Translokaz</text>
  <path d="M 330 216 C 330 270, 268 270, 262 304" fill="none" stroke="var(--c5)" stroke-width="2.5" class="anim-akis"/><polygon points="261.0,314.0 257.1,304.2 268.0,306.1" fill="var(--c5)"/>
  <line x1="254" y1="356" x2="254.0" y2="389.0" stroke="var(--c5)" stroke-width="2.5" class="anim-akis"/><polygon points="254.0,398.0 248.5,389.0 259.5,389.0" fill="var(--c5)"/>
  <rect x="196" y="400" width="150" height="38" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="271.0" y="424" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Açil-karnitin</text>
  <line x1="186" y1="398" x2="186.0" y2="367.0" stroke="var(--c6)" stroke-width="2.2"/><polygon points="186.0,358.0 191.5,367.0 180.5,367.0" fill="var(--c6)"/>
  <line x1="186" y1="314" x2="147.8" y2="292.4" stroke="var(--c6)" stroke-width="2.2"/><polygon points="140.0,288.0 150.5,287.6 145.1,297.2" fill="var(--c6)"/>
  <rect x="44" y="400" width="110" height="36" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="99.0" y="424" text-anchor="middle" font-size="17" fill="var(--ink)">Karnitin</text>
  <path d="M 154 412 C 176 412, 186 408, 186 396" fill="none" stroke="var(--c6)" stroke-width="2.2"/>
  <line x1="271" y1="440" x2="271.0" y2="467.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="271.0,476.0 265.5,467.0 276.5,467.0" fill="var(--c1)"/>
  <text x="282" y="464" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">CPT-II + KoA</text>
  <rect x="186" y="478" width="170" height="38" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="271.0" y="502" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ açil-KoA</text>
  <line x1="358" y1="497" x2="375.0" y2="497.0" stroke="var(--c1)" stroke-width="2"/><polygon points="384.0,497.0 375.0,502.5 375.0,491.5" fill="var(--c1)"/>
  <text x="388" y="494" text-anchor="start" font-size="15" fill="var(--ink)">β-oksi-</text>
  <text x="388" y="511" text-anchor="start" font-size="15" fill="var(--ink)">dasyon</text>
  <path d="M 200 458 C 160 462, 120 460, 104 444" fill="none" stroke="var(--c6)" stroke-width="2"/><polygon points="100.0,438.0 109.7,442.2 100.7,448.5" fill="var(--c6)"/></svg>
```

**1. Etkinleşme.** Dış zardaki **yağ açil-KoA sentetaz**, yağ asidini KoA'ya bağlar. ATP, AMP ve PPᵢ'ye ayrılır. Oluşan yağ açil-KoA iç zarı geçemez.

**2. Karnitine aktarma.** Zarlar arası boşlukta yağ açil-KoA, **karnitinle** tepkimeye girer. Açil grubu karnitinin hidroksil grubuna geçer, KoA-SH serbest kalır. Enzim **karnitin palmitoil transferaz I**'dir (CPT-I). Ürün yağ açil karnitindir.

**3. Değiş tokuş.** **Karnitin açil karnitin translokaz**, açil karnitini matrikse alırken matriksten bir karnitini dışarı çıkarır. Bire bir takas olduğu için karnitin tükenmez, mekikte dönüp durur.

**4. KoA'ya dönüş.** Matrikste **karnitin palmitoil transferaz II** (CPT-II) açil grubunu yeniden KoA'ya bağlar. Yağ açil-KoA β-oksidasyona hazırdır; serbest kalan karnitin geri döner.

```sirala
baslik: Yağ asidinin matrikse girişi
ogeler: [Yağ açil-KoA sentetazla etkinleşme, CPT-I ile karnitine bağlanma, Translokazla iç zarı geçme, CPT-II ile yeniden KoA'ya bağlanma, β-oksidasyon]
```

### Asıl denetim kapıdadır

Yağ açil-KoA'nın matrikse taşınması β-oksidasyonda **hız sınırlayıcıdır**; yolun hızı enzimlerin gücünden çok kapının açık olup olmamasına bağlıdır. Kapıyı **malonil-KoA** kapatır: yağ asidi sentezinin ilk ürünü CPT-I'i inhibe eder. Hücre yağ yaparken ürettiği yağ asidini aynı anda yakmaz.

Kapının açılması enerji durumuna bağlıdır. Zincir şöyle ilerler:

1. ATP derişimi azalır, **AMP** artar.
2. **AMP-bağımlı kinaz** etkinleşir.
3. Asetil-KoA karboksilaz fosforillenir ve inhibe olur.
4. Malonil-KoA düşer, CPT-I üzerindeki engel kalkar.
5. Yağ asidi sentezi yavaşlar, oksidasyon hızlanır.

```widget
ad: biyokimya/SentezYikimAnahtari
```

## β-oksidasyonun dört basamağı

Matriksteki yağ açil-KoA'dan, karboksil ucundan başlayarak iki karbonlu birimler **asetil-KoA** olarak art arda koparılır. Doymuş bir yağ asidinde her tur dört basamaktır.

```svg
baslik: "β-oksidasyonun dört basamağı"
aciklama: "Bir turda bir FADH₂, bir NADH ve bir asetil-KoA oluşur; kalan açil-KoA iki karbon kısadır."
kod: |
  <svg viewBox="0 0 430 486"><rect x="102.0" y="6" width="220" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ açil-KoA</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">n karbon</text>
  <line x1="212" y1="62" x2="212.0" y2="115.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,124.0 206.5,115.0 217.5,115.0" fill="var(--accent)"/>
  <text x="198" y="98" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">açil-KoA dehidrojenaz</text>
  <path d="M 262 74 C 198 76, 198 110, 254 112" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,112.5 253.0,118.0 253.0,107.0" fill="var(--c4)"/>
  <text x="268" y="78" text-anchor="start" font-size="16" fill="var(--ink)">FAD</text>
  <text x="268" y="118" text-anchor="start" font-size="16" fill="var(--ink)">FADH₂</text>
  <rect x="102.0" y="126" width="220" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">trans-Δ²-enoil-KoA</text>
  <line x1="212" y1="164" x2="212.0" y2="193.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,202.0 206.5,193.0 217.5,193.0" fill="var(--accent)"/>
  <text x="198" y="188" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">enoil-KoA hidrataz</text>
  <line x1="262" y1="179" x2="226.9" y2="183.8" stroke="var(--c4)" stroke-width="2"/><polygon points="218.0,185.0 226.2,178.3 227.7,189.2" fill="var(--c4)"/>
  <text x="268" y="184" text-anchor="start" font-size="16" fill="var(--ink)">H₂O</text>
  <rect x="102.0" y="204" width="220" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="228" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">L-3-hidroksiaçil-KoA</text>
  <line x1="212" y1="242" x2="212.0" y2="295.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,304.0 206.5,295.0 217.5,295.0" fill="var(--accent)"/>
  <text x="198" y="268" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">L-3-hidroksiaçil-KoA</tspan><tspan x="198" dy="19">dehidrojenaz</tspan></text>
  <path d="M 262 254 C 198 256, 198 290, 254 292" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,292.5 253.0,298.0 253.0,287.0" fill="var(--c4)"/>
  <text x="268" y="258" text-anchor="start" font-size="16" fill="var(--ink)">NAD⁺</text>
  <text x="268" y="298" text-anchor="start" font-size="16" fill="var(--ink)">NADH + H⁺</text>
  <rect x="102.0" y="306" width="220" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="330" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">β-ketoaçil-KoA</text><text x="212.0" y="350" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">3-ketoaçil-KoA</text>
  <line x1="212" y1="362" x2="212.0" y2="415.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,424.0 206.5,415.0 217.5,415.0" fill="var(--accent)"/>
  <text x="198" y="398" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">tiyolaz</text>
  <path d="M 262 374 C 198 376, 198 410, 254 412" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,412.5 253.0,418.0 253.0,407.0" fill="var(--c4)"/>
  <text x="268" y="378" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <text x="268" y="418" text-anchor="start" font-size="16" fill="var(--ink)">asetil-KoA</text>
  <rect x="102.0" y="426" width="220" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="450" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ açil-KoA</text><text x="212.0" y="470" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">n − 2 karbon</text></svg>
```

**İlk oksidasyon.** Açil-KoA dehidrojenaz, 2. ve 3. karbonlardan birer hidrojen alır. Hidrojenleri FAD tutar, **FADH₂** oluşur. İki karbon arasında çift bağ kurulur: **trans-Δ²-enoil-KoA**.

**Hidrasyon.** Enoil-KoA hidrataz çift bağa su ekler. Hidroksil grubu 3. karbona oturur; ürün **L-3-hidroksiaçil-KoA**'dır.

**İkinci oksidasyon.** L-3-hidroksiaçil-KoA dehidrojenaz hidroksil grubunu ketoya yükseltger. Bu kez hidrojeni NAD⁺ alır, **NADH** oluşur. Ürün **β-ketoaçil-KoA**'dır.

**Tiyoliz.** Tiyolaz, yeni bir KoA-SH kullanarak zinciri keser. Karboksil ucundaki iki karbon **asetil-KoA** olarak ayrılır; geriye iki karbon eksik yağ açil-KoA kalır.

Kısalan açil-KoA aynı dört basamağa yeniden girer. Tur, zincir bütünüyle asetil-KoA olana kadar sürer.

```esles
baslik: Basamağı koenzim ve ürünle eşleştir
ciftler:
  - [Açil-KoA dehidrojenaz, FADH₂ ve trans çift bağ]
  - [Enoil-KoA hidrataz, Su eklenmesi]
  - [L-3-hidroksiaçil-KoA dehidrojenaz, NADH ve keto grubu]
  - [Tiyolaz, Asetil-KoA kopması]
```

:::bilgi Oksidasyonun iki ana evresi
Birinci evrede yağ asidi ikişer karbonluk asetil-KoA'lara bölünür. İkinci evrede asetil kısmı TCA döngüsünde CO₂ ve H₂O'ya oksitlenir. Palmitatta 8 asetil-KoA'dan 16 CO₂ çıkar. Toplanan NADH ve FADH₂ elektronlarını solunum zincirine verir, ATP burada yapılır.
:::

## Palmitattan kaç ATP kazanılır?

16 karbonlu palmitoil-KoA yedi turda bütünüyle yıkılır. Tur sayısı asetil-KoA sayısından bir eksiktir, çünkü son turda dört karbonlu parça bir kesimle iki asetil-KoA verir.

> Palmitoil-KoA + 7 FAD + 7 NAD⁺ + 7 KoA-SH + 7 H₂O → 8 asetil-KoA + 7 FADH₂ + 7 NADH + 7 H⁺

| Kaynak | Hesap | ATP |
|---|---|---|
| FADH₂ | 7 × 2 | 14 |
| NADH | 7 × 3 | 21 |
| Asetil-KoA (TCA) | 8 × 12 | 96 |
| Toplam | | 131 |
| Etkinleştirme | | − 2 |
| **Net** | | **129** |

Etkinleştirmede tek ATP harcanır, ama AMP'ye kadar yıkıldığı için iki yüksek enerjili bağ gider; hesaba 2 ATP olarak yazılır. Hesap, slaytlardaki eski katsayılarla (NADH 3 ATP, FADH₂ 2 ATP) yapılmıştır; güncel kaynaklarda daha düşük katsayılar görebilirsin.

```widget
ad: biyokimya/BetaOksidasyon
```

### β-oksidasyon ne işe yarar?

- Hücreye gerekli enerjiyi sağlar.
- Karaciğer ile yağ doku arasındaki dengenin sürmesine yardım eder.
- Yağ asitlerini, diğer dokuların da kullanabileceği **suda çözünür** maddelere çevirir.

Oluşan asetil-KoA altı işte kullanılır: yağ asidi sentezi, keton cismi yapımı, kolesterol sentezi, steroidlerin yapımı, N-asetilglukozamin gibi maddeler için asetillenme ve sitrik asit döngüsünde enerji üretimi.

## Doymamış yağ asitlerinin β-oksidasyonu

Doymamış yağ asitleri de aynı dört enzimle yıkılır, ama hazır çift bağlar sorun çıkarır. Bu yağ asitlerindeki çift bağ **cis** yapıdadır ve yanlış yerdedir; oysa enoil-KoA hidrataz **trans-Δ²** çift bağ ister. Bu yüzden β-oksidasyon enzimlerine **izomeraz** ve **epimeraz** adlı ek enzimler katılır. Bunlar çift bağın yerini ve yapısını düzelterek zincirin tümüyle asetil-KoA'ya parçalanmasını sağlar.

### Tek çift bağ: oleik asit

Oleil-KoA 18 karbonludur ve cis-Δ⁹ çift bağı taşır.

```akis
baslik: Oleil-KoA'nın yıkımı
yon: dikey
dugumler:
  - ad: "Oleil-KoA (18C, cis-Δ⁹)"
    ok: "3 tur: 3 asetil-KoA"
  - ad: "cis-Δ³-dodesenoil-KoA (12C)"
    not: Hidrataz bu bağı tanımaz
    ok: enoil-KoA izomeraz
  - ad: "trans-Δ²-dodesenoil-KoA (12C)"
    not: Artık olağan ara üründür
    ok: "5 tur"
  - ad: 6 asetil-KoA
    not: "Toplam 9 asetil-KoA"
```

### İki çift bağ: linoleik asit

Linoleoil-KoA'da cis-Δ⁹ ve cis-Δ¹² bağları vardır; bir izomeraz yetmez.

1. Üç turda 3 asetil-KoA ayrılır, 12 karbonlu cis-Δ³, cis-Δ⁶ yapısı kalır.
2. **Enoil-KoA izomeraz** ilk bağı trans-Δ²'ye çevirir.
3. Bir tur daha döner, ardından ikinci turun ilk oksidasyonu yapılır. 1 asetil-KoA ayrılır; 10 karbonlu trans-Δ², cis-Δ⁴ yapısı oluşur.
4. **2,4-dienoil-KoA redüktaz**, NADPH harcayarak iki çift bağı tek bir trans-Δ³ bağına indirger.
5. Enoil-KoA izomeraz onu trans-Δ²'ye taşır.
6. Dört tur daha döner, 5 asetil-KoA oluşur.

Hesap tutar: 3 + 1 + 5 = 9 asetil-KoA, yani 18 karbon.

## Karbon sayısı tek olan yağ asitleri

Tek karbonlu zincir ikişer ikişer kesilince sonda iki değil **üç karbon** kalır: **propiyonil-KoA**. Asetil-KoA gibi doğrudan TCA'ya giremez; önce dört karbonlu **süksinil-KoA**'ya çevrilir.

```svg
baslik: "Propiyonil-KoA süksinil-KoA olur"
aciklama: "Tek karbon sayılı yağ asitlerinin son üç karbonu biotin ve B₁₂ gerektiren üç basamakla TCA döngüsüne girer."
kod: |
  <svg viewBox="0 0 430 366"><rect x="102.0" y="6" width="220" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Propiyonil-KoA</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">3 karbon</text>
  <line x1="212" y1="62" x2="212.0" y2="115.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,124.0 206.5,115.0 217.5,115.0" fill="var(--accent)"/>
  <text x="198" y="88" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">propiyonil-KoA</tspan><tspan x="198" dy="19">karboksilaz (biotin)</tspan></text>
  <path d="M 262 74 C 198 76, 198 110, 254 112" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,112.5 253.0,118.0 253.0,107.0" fill="var(--c4)"/>
  <text x="268" y="78" text-anchor="start" font-size="16" fill="var(--ink)">HCO₃⁻ + ATP</text>
  <text x="268" y="118" text-anchor="start" font-size="16" fill="var(--ink)">ADP + Pᵢ</text>
  <rect x="102.0" y="126" width="220" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">D-metilmalonil-KoA</text>
  <line x1="212" y1="164" x2="212.0" y2="205.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,214.0 206.5,205.0 217.5,205.0" fill="var(--accent)"/>
  <text x="198" y="184" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">metilmalonil-KoA</tspan><tspan x="198" dy="19">epimeraz</tspan></text>
  <rect x="102.0" y="216" width="220" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="240" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">L-metilmalonil-KoA</text>
  <line x1="212" y1="254" x2="212.0" y2="295.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,304.0 206.5,295.0 217.5,295.0" fill="var(--accent)"/>
  <text x="198" y="274" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">metilmalonil-KoA mutaz</tspan><tspan x="198" dy="19">(koenzim B₁₂)</tspan></text>
  <rect x="102.0" y="306" width="220" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="330" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Süksinil-KoA</text><text x="212.0" y="350" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">TCA döngüsüne girer</text></svg>
```

Karboksilaz, bikarbonattan bir karbon ekler; prostetik grubu **biotindir** ve ATP harcanır. Epimeraz D yapısını L yapısına çevirir. Mutaz, **koenzim B₁₂** yardımıyla molekülü yeniden düzenler. Süksinil-KoA bir TCA ara ürünü olduğundan döngüye katılır.

:::klinik Vitaminlerle bağlantı
Bu üç basamaktan ikisi vitamine dayanır: propiyonil-KoA karboksilaz biotine, metilmalonil-KoA mutaz B₁₂'ye. Vitaminler bölümünde bu enzimleri yeniden göreceksin.
:::

## Peroksizomlarda β-oksidasyon

Mitokondrinin tek seçenek olmadığı durumlar vardır. **20-26 karbonlu**, **dallı zincirli** ya da **hidroksillenmiş** yağ asitleri peroksizomda oksitlenir.

```karsilastir
baslik: İki organelde β-oksidasyon
sutunlar: [Mitokondri, Peroksizom]
satirlar:
  - { ozellik: Giriş, degerler: [Karnitin gerekir, Karnitin gerekmez] }
  - { ozellik: Sonuç, degerler: ["Zincir tümüyle asetil-KoA olur", "Yalnız zincir kısalır"] }
  - { ozellik: Enerji, degerler: ["FADH₂ ve NADH ile ATP kazanılır", "Yüksek enerjili bağ elde edilmez"] }
  - { ozellik: Enzimler, degerler: [Mitokondriye özgü, Farklı enzimler] }
```

Peroksizomda elektronlar oksijene aktarılır ve H₂O₂ oluşur; katalaz onu suya ve oksijene ayırır.

## α ve ω oksidasyon

**α-oksidasyon** endoplazmik retikulumda (mikrozomlarda) olur. Trigliseridin hidrolizinden gelen yağ asidi, KoA ile **etkinleşmeden** doğrudan parçalanır. Karboksil ucundan her seferinde **tek karbon** ayrılır, 1 NADH kazanılır ve bir karbon eksik yağ asidi oluşur. Yüksek enerjili fosfat oluşmaz. Moleküler oksijen, demir ve **C vitamini** gerekir. Beyinde fosfolipidlerin yıkımında görülür, sfingolipid sentezi için gereklidir.

**ω-oksidasyon** birçok dokuda endoplazmik retikulumda, karaciğerde mikrozomlarda olur. Moleküler oksijen, NADPH ve **sitokrom P-450** ister. Önce uçtaki ω karbonu oksitlenir, iki ucunda karboksil bulunan **dikarboksilik asit** oluşur. Bu asit sonra β ya da α oksidasyonla yıkılır.

| | α-oksidasyon | β-oksidasyon | ω-oksidasyon |
|---|---|---|---|
| Yer | Mikrozom (ER) | Mitokondri, peroksizom | ER, karaciğerde mikrozom |
| Her adımda | 1 karbon ayrılır | 2 karbon (asetil-KoA) ayrılır | Karbon ayrılmaz, dikarboksilik asit oluşur |
| Gerekenler | O₂, demir, C vitamini | FAD, NAD⁺, KoA | O₂, NADPH, sitokrom P-450 |

## Sentez ile yıkım arasındaki farklar

İki yol ilk bakışta birbirinin tersine benzer; oysa her biri ayrı yerde, ayrı taşıyıcı ve koenzimle yürür. Hücre bu ayrım sayesinde birini açarken ötekini kapatabilir.

```karsilastir
baslik: Yağ asidi sentezi ve β-oksidasyon
sutunlar: [Biyosentez, β-oksidasyon]
satirlar:
  - { ozellik: Yer, degerler: [Sitoplazma, Mitokondri] }
  - { ozellik: Açil taşıyıcı, degerler: [ACP, Koenzim A] }
  - { ozellik: İki karbonlu birim, degerler: ["Malonil-KoA ile eklenir", "Asetil-KoA olarak ayrılır"] }
  - { ozellik: 3-hidroksiaçil yapısı, degerler: [D, L] }
  - { ozellik: Elektron taşıyıcı, degerler: ["NADPH + H⁺ (verici)", "FAD ve NAD⁺ (alıcı)"] }
  - { ozellik: CO₂, degerler: [Tepkimeye katılır, Kullanılmaz] }
```

:::ozet Bölüm özeti
Yağ asidi dış zarda KoA ile etkinleşir, karnitinle iç zarı geçer. Her β-oksidasyon turu bir FADH₂, bir NADH ve bir asetil-KoA verir. Palmitat net 129 ATP kazandırır. Kapıyı malonil-KoA tutar: sentez açıkken oksidasyon kapalıdır.
:::
