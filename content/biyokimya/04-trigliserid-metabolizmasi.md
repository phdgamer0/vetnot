---
baslik: Trigliserid metabolizması ve ruminantlarda uçucu yağ asitleri
ozet: Trigliseridin yapımı, depodan salınması ve hormonal denetimi; ruminantlarda asetik, propiyonik ve bütirik asidin yolları.
grup: Lipid metabolizması
sure: 34
slaytlar: "112-136, 405-407"
hedefler:
  - Gliserol-3-fosfatın iki kaynağını ve yağ dokunun neden gliserolü kullanamadığını açıklayabilmek
  - Trigliserid sentezinin basamaklarını enzimleriyle yazabilmek
  - Lipolizin hormonal denetimini cAMP, perilipin ve hormona duyarlı lipaz üzerinden anlatabilmek
  - Uçucu yağ asitlerini kullanım yerleri ve ürünleriyle eşleştirebilmek
---

## Trigliseridin yapı taşları

Trigliseridler memelilerde adipoz hücrelerin sitoplazmasında birikir. Hücre bu molekülü yapmak için iki ön maddeye gereksinim duyar: iskeleti verecek **gliserol-3-fosfat** ve yağ asidi kollarını verecek **yağ açil-KoA**. Fosfatidiletanolamin gibi gliserofosfolipidler de aynı iki ön maddeden yapılır. Bu nedenle trigliserid ve gliserofosfolipid sentezinin ilk enzim basamakları ortaktır; yollar daha sonra ayrılır.

### Gliserol-3-fosfat iki yoldan gelir

Birinci yolun kaynağı glikolizdir. Glikoz yıkılırken oluşan dihidroksiaseton fosfat (DHAP), sitozoldeki **gliserol-3-fosfat dehidrojenaz** ile indirgenir. İndirgeyici NADH'dir; tepkime sonunda NAD⁺ oluşur. İkinci yolda serbest gliserol doğrudan fosforlanır. Bu tepkimeyi **gliserol kinaz** katalizler, fosfatı ATP verir ve ADP kalır.

```karsilastir
baslik: Gliserol-3-fosfatın kaynakları
sutunlar: [Glikolizden, Serbest gliserolden]
satirlar:
  - { ozellik: Başlangıç maddesi, degerler: ["Dihidroksiaseton fosfat (DHAP)", Gliserol] }
  - { ozellik: Enzim, degerler: ["Sitozolik gliserol-3-fosfat dehidrojenaz", "Gliserol kinaz"] }
  - { ozellik: Harcanan, degerler: ["NADH + H⁺", ATP] }
  - { ozellik: Yağ dokuda, degerler: ["Çalışır", "Etkinliği düşüktür, kullanılamaz"] }
  - { ozellik: Karaciğerde, degerler: ["Çalışır", "Çalışır"] }
```

:::onemli Yağ dokusu gliserolü geri kullanamaz
Gliserol kinaz etkinliği yağ dokuda düşüktür. Bu yüzden lipolizle açığa çıkan gliserol yağ hücresinde yeniden trigliseride giremez; kana geçer ve **karaciğerde** kullanılır. Yağ dokusu gliserol-3-fosfatı glikozdan elde etmek zorundadır.
:::

Bunun pratik sonucu şudur: yağ hücresinin trigliserid depolayabilmesi için hücreye glikoz girmelidir. Glikoz girmezse DHAP, DHAP olmazsa da yağ asitlerini bağlayacak iskelet oluşmaz.

### Yağ asidi önce etkinleşir

Serbest yağ asidi bu hâliyle gliserol iskeletine bağlanamaz. Önce **açil-KoA sentetaz**, yağ asidinin karboksil ucunu KoA-SH ile birleştirir. Enerji, ATP'nin **AMP ve PPᵢ**'ye (pirofosfat) hidrolizinden gelir:

> Yağ asidi + KoA-SH + ATP → yağ açil-KoA + AMP + PPᵢ

ATP burada ADP'ye değil AMP'ye kadar yıkılır. Bağlanan her yağ asidi için bu etkinleşme ayrı ayrı yapılır; bir trigliserid üç yağ açil-KoA ister.

## Trigliserid sentezi

```svg
baslik: "Trigliserid sentez yolu"
aciklama: "Gliserol-3-fosfata sırayla üç yağ asidi eklenir; üçüncüden önce fosfat ayrılır."
kod: |
  <svg viewBox="0 0 430 510"><rect x="97.0" y="6" width="230" height="36" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Gliserol-3-fosfat</text>
  <line x1="212" y1="44" x2="212.0" y2="97.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,106.0 206.5,97.0 217.5,97.0" fill="var(--accent)"/>
  <text x="198" y="80" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">açil transferaz</text>
  <path d="M 262 56 C 198 58, 198 92, 254 94" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,94.5 253.0,100.0 253.0,89.0" fill="var(--c4)"/>
  <text x="268" y="60" text-anchor="start" font-size="16" fill="var(--ink)">Yağ açil-KoA</text>
  <text x="268" y="100" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <rect x="97.0" y="108" width="230" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="132" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Lizofosfatidat</text>
  <line x1="212" y1="146" x2="212.0" y2="199.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,208.0 206.5,199.0 217.5,199.0" fill="var(--accent)"/>
  <text x="198" y="182" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">açil transferaz</text>
  <path d="M 262 158 C 198 160, 198 194, 254 196" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,196.5 253.0,202.0 253.0,191.0" fill="var(--c4)"/>
  <text x="268" y="162" text-anchor="start" font-size="16" fill="var(--ink)">Yağ açil-KoA</text>
  <text x="268" y="202" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <rect x="97.0" y="210" width="230" height="54" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="212.0" y="234" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fosfatidat</text><text x="212.0" y="254" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">1,2-diaçilgliserol-3-fosfat</text>
  <line x1="212" y1="266" x2="212.0" y2="319.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,328.0 206.5,319.0 217.5,319.0" fill="var(--accent)"/>
  <text x="198" y="302" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">fosfatidat fosfataz</text>
  <path d="M 262 278 C 198 280, 198 314, 254 316" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,316.5 253.0,322.0 253.0,311.0" fill="var(--c4)"/>
  <text x="268" y="282" text-anchor="start" font-size="16" fill="var(--ink)">H₂O</text>
  <text x="268" y="322" text-anchor="start" font-size="16" fill="var(--ink)">Pᵢ</text>
  <rect x="97.0" y="330" width="230" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="354" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">1,2-diaçilgliserol</text><text x="212.0" y="374" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">digliserid</text>
  <line x1="212" y1="386" x2="212.0" y2="439.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,448.0 206.5,439.0 217.5,439.0" fill="var(--accent)"/>
  <text x="198" y="412" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">digliserid açil</tspan><tspan x="198" dy="19">transferaz</tspan></text>
  <path d="M 262 398 C 198 400, 198 434, 254 436" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,436.5 253.0,442.0 253.0,431.0" fill="var(--c4)"/>
  <text x="268" y="402" text-anchor="start" font-size="16" fill="var(--ink)">Yağ açil-KoA</text>
  <text x="268" y="442" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <rect x="97.0" y="450" width="230" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="474" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Trigliserid</text><text x="212.0" y="494" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">triaçilgliserol</text></svg>
```

**İlk iki yağ asidi.** Gliserol-3-fosfat ile 2 molekül yağ açil-KoA, açil transferazların katalizlediği iki kademeli bir tepkimeyle birleşir. Birinci yağ asidi bağlanınca lizofosfatidat, ikincisi bağlanınca **1,2-diaçilgliserol-3-fosfat** oluşur. Bu bileşiğin kısa adı **fosfatidat** ya da fosfatidik asittir. Her bağlanmada KoA-SH serbestleşir ve yeniden kullanılabilir.

**Fosfatın ayrılması.** Fosfatidatın üçüncü karbonunda hâlâ fosfat vardır, üçüncü yağ asidi buraya bağlanamaz. **Fosfatidat fosfataz** su kullanarak fosfatı koparır. Geriye 1,2-diaçilgliserol, yani digliserid kalır.

**Üçüncü yağ asidi.** Boşalan yere üçüncü yağ açil-KoA bağlanır. Tepkimeyi **digliserid açil transferaz** katalizler; ürün trigliseriddir. Bütün işlem bir esterleşmedir: üç ester bağı kurulurken toplamda üç su molekülü ayrılmış olur.

```sirala
baslik: Sentez basamaklarını sırala
ogeler: [Gliserol-3-fosfat, Lizofosfatidat, Fosfatidat, "1,2-diaçilgliserol", Trigliserid]
```

### Liponeojenez: şeker ve protein fazlasından yağ

Yağ yemeden de yağlanılabilir. Karbonhidrat ya da protein fazla alınırsa glikoz ve amino asitlerden trigliserid oluşur; buna **liponeojenez** denir. İki koldan yürür:

- **Doğrudan kol:** DHAP ve gliserol-3-fosfat üzerinden trigliserid sentezi yapılır.
- **Yağ asidi üzerinden giden kol:** Mitokondride piruvattan oluşan asetil-KoA önce yağ asidine çevrilir, bu yağ asidi sonra trigliseride girer.

```akis
baslik: Besin fazlasının yağa dönüşmesi
yon: dikey
dugumler:
  - ad: Karbonhidrat ve protein fazlası
    not: Glikoz ve amino asitlere ayrılır
    ok: insülin uyarır
  - ad: Asetil-KoA
    not: Diyabette keton cisimlerine kayar
    ok: insülin uyarır
  - ad: Yağ asitleri
    ok: esterleşme
  - ad: Trigliserid
```

Hayvanlarda trigliserid sentezini hormonlar düzenler. **İnsülin** glikozun trigliseride dönüşmesini uyarır; etkisi hem besinlerin asetil-KoA'ya hem de asetil-KoA'nın yağ asidine dönüşmesi üzerinedir. Diyabette ise asetil-KoA'nın keton cisimlerine (asetoasetat ve D-β-hidroksibütirat) giden yolu artar.

**Fruktoz** da bu yola malzeme sağlar. Karaciğerde fruktokinaz ATP harcayarak fruktozu **fruktoz-1-fosfata** çevirir. Aldolaz B bunu DHAP ve gliseraldehite ayırır. Bu parçalar glikolize fosfofruktokinaz basamağından *sonra* katılır, piruvata ve oradan yağ asitlerine gidebilir.

## Lipoliz: depodan yakıta

Yağ dokusundaki trigliseridin hidrolizine **lipoliz** denir. Depo yağları durağan bir ambar değildir; sürekli mobilize olur ve yerlerine yenileri konur. Depo lipidin yarı ömrü farede **5 gün**, ratta **8 gün** bulunmuştur. Yağlar, oksitlenmek üzere karaciğere ve diğer dokulara yağ asidi biçiminde gönderilir.

Beslenme sırasında ve toklukta depolanan trigliserid, açlıkta **hormona duyarlı lipaz** (LHS) ve diğer lipazlarla yıkılır. Bir trigliseridden üç yağ asidi ve bir gliserol çıkar. Belirleyici koşul **düşük insülin ve yüksek glukagondur**.

```svg
baslik: "Lipolizin hormonal denetimi"
aciklama: "Hormon sinyali cAMP üzerinden lipazı etkinleştirir ve yağ damlasını lipaza açar; insülin bu gidişi baskılar."
kod: |
  <svg viewBox="0 0 520 522"><rect x="8" y="8" width="166" height="50" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="91.0" y="28" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="91.0" dy="0">Glukagon,</tspan><tspan x="91.0" dy="20">adrenalin</tspan></text>
  <rect x="346" y="8" width="166" height="50" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="429.0" y="38" text-anchor="middle" font-size="17" fill="var(--ink)">İnsülin</text>
  <rect x="170" y="96" width="180" height="40" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="260.0" y="122" text-anchor="middle" font-size="17" fill="var(--ink)">Adenilil siklaz</text>
  <line x1="120" y1="60" x2="187.8" y2="90.3" stroke="var(--c4)" stroke-width="2.5"/><polygon points="196.0,94.0 185.5,95.3 190.0,85.3" fill="var(--c4)"/>
  <text x="138" y="90" text-anchor="middle" font-size="20" fill="var(--c4)" font-weight="700">+</text>
  <rect x="150" y="176" width="220" height="40" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="260.0" y="202" text-anchor="middle" font-size="17" fill="var(--ink)">cAMP → protein kinaz A</text>
  <line x1="260" y1="138" x2="260.0" y2="165.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="260.0,174.0 254.5,165.0 265.5,165.0" fill="var(--ink-2)"/>
  <rect x="8" y="262" width="220" height="58" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="118.0" y="288" text-anchor="middle" font-size="17" fill="var(--ink)">Perilipin fosforlanır</text><text x="118.0" y="308" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">yağ damlası açılır</text>
  <rect x="292" y="262" width="220" height="58" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="402.0" y="288" text-anchor="middle" font-size="17" fill="var(--ink)">Hormona duyarlı lipaz</text><text x="402.0" y="308" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">fosforlanınca etkin</text>
  <line x1="210" y1="218" x2="138.0" y2="255.8" stroke="var(--ink-2)" stroke-width="2"/><polygon points="130.0,260.0 135.4,250.9 140.5,260.7" fill="var(--ink-2)"/>
  <line x1="310" y1="218" x2="382.0" y2="255.8" stroke="var(--ink-2)" stroke-width="2"/><polygon points="390.0,260.0 379.5,260.7 384.6,250.9" fill="var(--ink-2)"/>
  <path d="M 440 60 L 440 250" stroke="var(--c1)" stroke-width="2.5" fill="none"/><line x1="426" y1="252" x2="454" y2="252" stroke="var(--c1)" stroke-width="4"/>
  <text x="450" y="150" text-anchor="start" font-size="17" fill="var(--ink-2)">baskılar</text>
  <rect x="130" y="366" width="260" height="42" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="260.0" y="392" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Trigliserid hidrolizi</text>
  <line x1="118" y1="322" x2="192.0" y2="359.9" stroke="var(--ink-2)" stroke-width="2"/><polygon points="200.0,364.0 189.5,364.8 194.5,355.0" fill="var(--ink-2)"/>
  <line x1="402" y1="322" x2="328.0" y2="359.9" stroke="var(--ink-2)" stroke-width="2"/><polygon points="320.0,364.0 325.5,355.0 330.5,364.8" fill="var(--ink-2)"/>
  <rect x="8" y="456" width="240" height="58" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="128.0" y="482" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Yağ asitleri</text><text x="128.0" y="502" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">albüminle dokulara</text>
  <rect x="272" y="456" width="240" height="58" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="392.0" y="482" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Gliserol</text><text x="392.0" y="502" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">karaciğere ve böbreğe</text>
  <line x1="200" y1="410" x2="147.3" y2="448.7" stroke="var(--ink-2)" stroke-width="2"/><polygon points="140.0,454.0 144.0,444.2 150.5,453.1" fill="var(--ink-2)"/>
  <line x1="320" y1="410" x2="372.7" y2="448.7" stroke="var(--ink-2)" stroke-width="2"/><polygon points="380.0,454.0 369.5,453.1 376.0,444.2" fill="var(--ink-2)"/></svg>
```

### Basamak basamak mobilizasyon

Kan glikozunun düşmesi glukagon salgısını tetikler. Bundan sonra gelen sekiz basamak, sinyali yağ hücresinin yüzeyinden alıp kas hücresinde ATP'ye kadar götürür.

```adimlar
baslik: Glukagondan kas hücresine
adimlar:
  - ad: Hormon bağlanır
    metin: "Hormon yağ hücresindeki reseptörüne bağlanır, sinyal **Gₛ** proteinine geçer."
  - ad: cAMP yapılır
    metin: "**Adenilil siklaz**, ATP'den cAMP üretir. cAMP, **protein kinaz A**'yı (PKA) etkinleştirir."
  - ad: Lipaz etkinleşir
    metin: "PKA, hormona duyarlı lipazı fosforlar. İnaktif lipaz etkin hâle geçer."
  - ad: Kalkan açılır
    metin: "PKA, yağ damlasını saran **perilipini** de fosforlar. Perilipinin yapısı değişir, damlanın yüzeyi açılır."
  - ad: Hidroliz
    metin: "Lipaz damlaya bağlanır, trigliseridi yağ asitleri ve gliserole ayırır."
  - ad: Kana geçiş
    metin: "Yağ asitleri dolaşıma verilir ve **serum albüminine** bağlanır."
  - ad: Kas hücresine giriş
    metin: "Yağ asidi taşıyıcısı onları kas hücresine alır."
  - ad: Yakılma
    metin: "β-oksidasyon, sitrik asit döngüsü ve solunum zinciriyle CO₂ ve **ATP** oluşur."
```

:::bilgi Perilipin neden var?
Yağ dokusunda nötral lipid damlası **perilipin** adlı proteinle sarılıdır. Perilipin damlayı lipazdan korur; böylece yağ, gereksinim yokken yıkılmaz. PKA perilipini fosforlayınca protein artık damlayı örtmez, lipaz yüzeye bağlanıp hidrolize başlar. Yani PKA aynı anda hem makası bileyip hem paketi açar.
:::

### Hormonlar iki tarafa ayrılır

Lipoliz hormonal denetim altındadır. İnsülin tek başına bir tarafta, onun karşısında ise uzun bir liste vardır:

| Lipolizi uyaranlar | Lipolizi baskılayan |
|---|---|
| Glukagon | İnsülin |
| Adrenalin ve noradrenalin | |
| Tiroid hormonları | |
| ACTH | |
| Glikokortikoidler | |
| Büyüme hormonu (GH) | |
| Prolaktin | |

```gruplandir
baslik: Hormon lipolizi hangi yöne çeker?
gruplar:
  Lipolizi artırır: [Glukagon, Adrenalin, ACTH, Büyüme hormonu, Prolaktin]
  Lipolizi azaltır: [İnsülin]
```

### Ürünler nereye gider?

**Yağ asitleri** albümine bağlı olarak periferik dokulara ve karaciğere dağılır. Karaciğerde önce açil-KoA'ya çevrilir. Buradan iki yol açılır: β-oksidasyonla yakılır ya da gliserol fosfatla birleşip trigliserid olur ve **VLDL** içinde yeniden kana verilir.

**Gliserol** karaciğerde gliserol fosfata çevrilir; oradan glikoza ya da trigliseride gider. **Böbrek** de gliserolden glikoz yapabilir. Böylece yağın gliserol kısmı açlıkta kan şekerine katkı verir.

:::klinik Diyabette yağ yıkımı neden artar?
Lipolizi baskılayan hormon insülindir. İnsülin azalınca fren kalkar; yağ dokusundan yağ asidi çıkışı artar. Karaciğere ulaşan yağ asitlerinden bol asetil-KoA oluşur ve keton cismi yapımı hızlanır.
:::

## Ruminantta lipid sindirimi neden farklı?

Ruminantın midesi dört bölmelidir. İlk üç bölmede (rumen, retikulum, omasum) mikrobiyal etkinlik vardır. Dördüncü bölme olan **abomasum** (şirden) ise tek midelilerdeki gibi enzimle çalışır. Besin bu yüzden önce mikroorganizmalarla, sonra hayvanın kendi enzimleriyle karşılaşır.

Ruminant rasyonunda yağ oranı çok düşüktür, bağırsakta az trigliserid bulunur. Bu trigliseridler mikroflora tarafından hidrolize edilir, çıkan yağ asitleri de **hidrojenle doyurulur**. Sonuçta ruminantın bağırsağında daha çok **doymuş serbest yağ asidine** rastlanır.

Slaytlara göre yağların hidrolizinde gliserol ve galaktoz da açığa çıkar (slaytta "doymamış yağ asitleri hidrolize olduğunda" yazıyor; bu iki madde yağ asidinden değil lipidden ayrıldığı için "lipidler" olması beklenir, hocana sor). Bunlar rumende uçucu yağ asitlerine çevrilir:

- Gliserolden daha çok **propiyonik asit** oluşur.
- Galaktozdan **asetik, propiyonik ve bütirik asitler** oluşur.

Bu farklı sindirim depoya da yansır. Ruminantın depo yağı, diğer hayvanlarınkinden yüksek oranda **stearik asit**, **dallı yağ asitleri** ve kompleks doymamış yağ asitleri taşımasıyla ayrılır.

## Uçucu yağ asitlerinin (UYA) oluşumu

Ruminant, tek midelinin sindiremediği besinleri **retikulorumendeki mikroorganizma popülasyonu** sayesinde kullanır. Aldığı bütün karbonhidratlar, özellikle selüloz, rumende mikrobiyal fermentasyona uğrar. Fermentasyonun başlıca ürünleri **uçucu yağ asitleridir**; ruminantın lipid metabolizmasında asıl yeri bu grup tutar. Yanlarında **CO₂ ve metan** gazı da oluşur.

```agac
baslik: Rumen fermentasyonunun ürünleri
kok:
  ad: Karbonhidrat fermentasyonu
  alt:
    - ad: Uçucu yağ asitleri
      alt:
        - { ad: Asetik asit, not: 2 karbonlu }
        - { ad: Propiyonik asit, not: 3 karbonlu }
        - { ad: Bütirik asit, not: 4 karbonlu }
        - { ad: Formik ve valerik asit, not: çok az }
    - ad: Gazlar
      alt:
        - { ad: Karbondioksit }
        - { ad: Metan }
```

Asetik, propiyonik ve bütirik asit emildikten sonra portal dolaşımla karaciğere gider. Karaciğer bunlardan propiyonik asidi en çok karbonhidrat metabolizmasında, asetik ve bütirik asidi yağ asidi sentezinde kullanır.

## Her uçucu yağ asidinin ayrı görevi var

```svg
baslik: "Üç uçucu yağ asidinin izlediği yol"
aciklama: "Asetik asit dokularda, propiyonik asit karaciğerde, bütirik asit rumen duvarında işlenir."
kod: |
  <svg viewBox="0 0 520 384"><rect x="8" y="8" width="156" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="86.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700"><tspan x="86.0" dy="0">Asetik asit</tspan><tspan x="86.0" dy="20">2C</tspan></text>
  <line x1="86" y1="64" x2="86.0" y2="113.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="86.0,122.0 80.5,113.0 91.5,113.0" fill="var(--c1)"/>
  <text x="94.0" y="96" text-anchor="start" font-size="17" fill="var(--ink-2)" font-style="italic">doku</text>
  <rect x="8" y="126" width="156" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="86.0" y="158" text-anchor="middle" font-size="17" fill="var(--ink)">Asetat</text>
  <line x1="86" y1="182" x2="86.0" y2="207.0" stroke="var(--c1)" stroke-width="2.5"/><polygon points="86.0,216.0 80.5,207.0 91.5,207.0" fill="var(--c1)"/>
  <rect x="22" y="220" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="86.0" y="244" text-anchor="middle" font-size="17" fill="var(--ink)">ATP</text>
  <rect x="22" y="266" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="86.0" y="290" text-anchor="middle" font-size="17" fill="var(--ink)">Yağ asidi</text>
  <line x1="86" y1="303" x2="86.0" y2="315.0" stroke="var(--c1)" stroke-width="2"/><polygon points="86.0,324.0 80.5,315.0 91.5,315.0" fill="var(--c1)"/>
  <rect x="22" y="326" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="86.0" y="350" text-anchor="middle" font-size="17" fill="var(--ink)">Trigliserid</text>
  <rect x="182" y="8" width="156" height="54" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="260.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700"><tspan x="260.0" dy="0">Propiyonik asit</tspan><tspan x="260.0" dy="20">3C</tspan></text>
  <line x1="260" y1="64" x2="260.0" y2="113.0" stroke="var(--c3)" stroke-width="2.5" class="anim-akis"/><polygon points="260.0,122.0 254.5,113.0 265.5,113.0" fill="var(--c3)"/>
  <text x="268.0" y="96" text-anchor="start" font-size="17" fill="var(--ink-2)" font-style="italic">karaciğer</text>
  <rect x="182" y="126" width="156" height="54" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="260.0" y="158" text-anchor="middle" font-size="17" fill="var(--ink)">Glikoz</text>
  <line x1="260" y1="182" x2="260.0" y2="207.0" stroke="var(--c3)" stroke-width="2.5"/><polygon points="260.0,216.0 254.5,207.0 265.5,207.0" fill="var(--c3)"/>
  <rect x="196" y="220" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="260.0" y="244" text-anchor="middle" font-size="17" fill="var(--ink)">Glikojen</text>
  <rect x="196" y="266" width="128" height="50" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="260.0" y="286" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="260.0" dy="0">ATP (beyin</tspan><tspan x="260.0" dy="20">ve fötus)</tspan></text>
  <rect x="196" y="326" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="260.0" y="350" text-anchor="middle" font-size="17" fill="var(--ink)">Laktoz</text>
  <rect x="356" y="8" width="156" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="434.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700"><tspan x="434.0" dy="0">Bütirik asit</tspan><tspan x="434.0" dy="20">4C</tspan></text>
  <line x1="434" y1="64" x2="434.0" y2="113.0" stroke="var(--c2)" stroke-width="2.5" class="anim-akis"/><polygon points="434.0,122.0 428.5,113.0 439.5,113.0" fill="var(--c2)"/>
  <text x="442.0" y="86" text-anchor="start" font-size="17" fill="var(--ink-2)" font-style="italic"><tspan x="442.0" dy="0">rumen</tspan><tspan x="442.0" dy="20">duvarı</tspan></text>
  <rect x="356" y="126" width="156" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="434.0" y="148" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="434.0" dy="0">β-hidroksi-</tspan><tspan x="434.0" dy="20">bütirik asit</tspan></text>
  <line x1="434" y1="182" x2="434.0" y2="207.0" stroke="var(--c2)" stroke-width="2.5"/><polygon points="434.0,216.0 428.5,207.0 439.5,207.0" fill="var(--c2)"/>
  <rect x="370" y="220" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="434.0" y="244" text-anchor="middle" font-size="17" fill="var(--ink)">ATP</text>
  <rect x="370" y="266" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="434.0" y="290" text-anchor="middle" font-size="17" fill="var(--ink)">Yağ asidi</text>
  <line x1="434" y1="303" x2="434.0" y2="315.0" stroke="var(--c2)" stroke-width="2"/><polygon points="434.0,324.0 428.5,315.0 439.5,315.0" fill="var(--c2)"/>
  <rect x="370" y="326" width="128" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="434.0" y="350" text-anchor="middle" font-size="17" fill="var(--ink)">Trigliserid</text></svg>
```

### Üç ana asit

**Asetik asit** (2C) dokularda asetata çevrilip kullanılır. Bir bölümü ATP verir, bir bölümü yağ asidine ve trigliseride gider. Süt yağı sentezinin temel yapı taşıdır.

**Propiyonik asit** (3C) karaciğerde glikoneojenezle **glikoza** çevrilir ve ruminantın glikoz gereksinimini karşılar. Oluşan glikoz glikojene, laktoza ya da beyin ve fötusun ATP'sine gider. Propiyonik asit TCA döngüsüne katılarak enerji de verir.

**Bütirik asit** (4C) rumen duvarının gelişimi ve epitel sağlığı için önemlidir. Emilimi sırasında büyük kısmı rumen duvarında metabolize olur ve **β-hidroksibütirik aside** dönüşür. Bu madde ATP üretiminde ya da yağ asidi ve trigliserid yapımında kullanılır.

### Az bulunan iki asit

**Formik asit** piruvatın mikrobiyal parçalanmasıyla oluşan bir ara üründür. Birikmez; hızla H₂ ve CO₂'ye dönüşür, bunlardan **CH₄** (metan) sentezlenir.

**Valerik asit** karbonhidrat fermentasyonundan ve amino asitlerin mikroorganizmalarca deaminasyonundan gelir. 1 molü oksitlenince **1 mol asetik asit ve 1 mol propiyonik asit** verir. Propiyonik asit payı glikoza, asetik asit payı yağa gidebildiği için hem glikojenik hem lipojeniktir.

```esles
baslik: Uçucu yağ asidini özelliğiyle eşleştir
ciftler:
  - [Asetik asit, Süt yağının temel yapı taşı]
  - [Propiyonik asit, Karaciğerde glikoza çevrilir]
  - [Bütirik asit, Rumen duvarında metabolize olur]
  - [Formik asit, Metan yapımına girer]
  - [Valerik asit, Hem glikojenik hem lipojeniktir]
```

:::dikkat Glikoz yapan hangisi?
Üç ana asitten yalnız **propiyonik asit** glikoza çevrilir. Asetik ve bütirik asit yağ asidi sentezinde ve enerji üretiminde kullanılır.
:::

:::ozet Bölüm özeti
Trigliserid, gliserol-3-fosfat ve üç açil-KoA'dan yapılır. Açlıkta glukagon ve adrenalin cAMP-PKA yoluyla lipazı etkinleştirip perilipini açar; insülin bunu baskılar. Ruminantta asetat yağa ve enerjiye, propiyonat glikoza, bütirat β-hidroksibütirata gider.
:::
