---
baslik: Rumen hareketleri, bozukluklar ve buzağıda sindirim
ozet: Rumen kasılmaları, geviş getirme, asidoz ve ketozis gibi bozukluklar, buzağıda ön midenin gelişmesi.
grup: Sindirim sistemi
sure: 32
slaytlar: "103-128"
hedefler:
  - Primer ve sekonder rumen hareketlerini sırası ve göreviyle ayırt edebilmek
  - Geviş getirmenin basamaklarını sıralayabilmek
  - Ruminal asidozun pH basamaklarını ve sonuçlarını açıklayabilmek
  - Akut pulmoner ödem, ketozis ve timpaninin oluşumunu anlatabilmek
  - Yenidoğan buzağının sindirimini yetişkin ruminantla karşılaştırabilmek
  - Rumenin gelişmesi için yemin rolünü yorumlayabilmek
---

## Rumen hareketleri

Fermentasyonun sürmesi iki şeye bağlıdır: içerik karıştırılmalı, oluşan gaz dışarı çıkarılmalıdır. Karıştırma yeni substratı mikroorganizmalara ulaştırır, fermentasyonu frenleyen son ürünlerin bir köşede birikmesini önler. Rumen bu iki işi iki ayrı kasılma tipiyle yapar.

```karsilastir
baslik: İki tip kasılma
sutunlar: [Primer (A dalgası), Sekonder (B dalgası)]
satirlar:
  - { ozellik: Başladığı yer, degerler: ["Retikulum, sonra rumene yayılır", Yalnızca rumende oluşur] }
  - { ozellik: Sıklık ve süre, degerler: ["1 dakika aralıklarla gelir, 20 saniye sürer", "Ayrı bir sayı verilmez"] }
  - { ozellik: Sonucu, degerler: [Ön mide içeriği karışır, Erüktasyon gerçekleşir] }
```

Otlama sırasında ve sonrasında bu hareketler **%50-100 oranında artar**. Yani rumen, yeni yem gelirken daha çok çalışır.

### Primer hareketin sırası

Primer hareket retikulumda doğar ve arkaya doğru yayılır:

1. Retikulum **iki fazlı (bifazik)** kasılır.
2. Rumenin **dorsal kesesi** tek fazlı kasılır, bu kasılma **kaudale doğru** ilerler.
3. Rumenin **ventral kesesi** kasılır.

Burada türler arasında küçük bir fark var. Retikulumun iki kasılması arasında **ineklerde** retikulum tamamen gevşer, **koyunlarda** gevşemez.

### Sekonder hareketin sırası

Sekonder hareket retikuluma uğramaz, rumenin arka bölümünden başlar:

1. **Kaudoventral kese** kasılır.
2. **Kaudodorsal kese** kasılır, kasılma **kraniyale doğru** ilerler. Onu **middorsal kese** izler.
3. **Ventral kese** kasılır.

Primer dalga arkaya, sekonder dalga öne ilerler. Öne yönelen bu dalga üstte toplanan gazın dışarı atılmasını, yani erüktasyonu sağlar.

```svg
baslik: Primer ve sekonder dalganın yönü
aciklama: Primer dalga retikulumdan başlayıp dorsal kesede kaudale ilerler. Sekonder dalga kaudalden başlayıp kraniyale döner. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 420">
    <defs>
      <marker id="p4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c1)"/></marker>
      <marker id="p4b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c2)"/></marker>
    </defs>
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2">
      <path d="M130 105 C140 45 230 32 330 38 C430 45 505 80 500 115 C495 150 430 168 300 166 C180 164 125 145 130 105Z"/>
      <circle cx="70" cy="112" r="56"/>
      <path d="M130 310 C140 250 230 237 330 243 C430 250 505 285 500 320 C495 355 430 373 300 371 C180 369 125 350 130 310Z"/>
      <circle cx="70" cy="317" r="56"/>
    </g>
    <g fill="none" stroke-width="4" stroke-linecap="round">
      <path d="M170 74 C240 54 360 54 450 82" stroke="var(--c1)" stroke-dasharray="11 9" class="anim-akis" marker-end="url(#p4a)"/>
      <path d="M455 134 C380 152 250 152 180 136" stroke="var(--c1)" stroke-dasharray="11 9" class="anim-akis" marker-end="url(#p4a)"/>
      <path d="M476 330 C482 306 474 292 450 280 C360 256 250 258 170 284" stroke="var(--c2)" stroke-dasharray="11 9" class="anim-akis" marker-end="url(#p4b)"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="300" y="22" font-weight="700">Primer hareket: karıştırma</text>
      <text x="300" y="226" font-weight="700">Sekonder hareket: erüktasyon</text>
      <text x="70" y="108">Retikulum</text><text x="70" y="130" font-size="15">1. başlar</text>
      <text x="70" y="322">Retikulum</text>
      <text x="312" y="90">2. dorsal kese</text><text x="312" y="122">3. ventral kese</text>
      <text x="390" y="350">1. kaudoventral</text><text x="300" y="306">2. kaudodorsal, middorsal</text><text x="220" y="350">3. ventral</text>
      <text x="70" y="406" fill="var(--ink-2)">Kraniyal</text><text x="460" y="406" fill="var(--ink-2)">Kaudal</text>
    </g>
  </svg>
```

```sirala
baslik: Sekonder hareketi sırala
ogeler: [Kaudoventral kese kasılır, Kaudodorsal kese kraniyale doğru kasılır, Middorsal kese onu izler, Ventral kese kasılır]
```

### Hareketleri ne yavaşlatır?

Rumen hareketlerini yöneten bir **motilite merkezi** vardır. Ateş, stres, ağrı, anestezik maddeler ve sedatifler bu merkezi baskılar. Etki güçlüyse hareketler tümüyle durabilir, bu duruma **ruminal stazis** denir. Bazı etkenler ise doğrudan rumenin durumuyla ilgilidir.

| Etken | Sonuç |
|---|---|
| Ateş, stres, ağrı, anestezik madde, sedatif | Motilite merkezi baskılanır, stazise kadar gidebilir |
| İştahın azalması | Motilite azalır |
| pH'nın 5,8'in altına inmesi | Motilite azalır, ardından **şişkinlik** gelişir |
| Rumenin aşırı gerilmesi | Motilite azalır |
| Abomazum deplasmanı | Rumen aşırı gerilir, **ruminal stazis** gelişir |
| Hipokalsemi | Motilite azalır |
| Atropin | Motiliteyi bozan etkenler arasında sayılır |

Tablodaki maddeler birbirinden bağımsız değildir. Abomazum yer değiştirince rumen aşırı gerilir, aşırı gerilen rumenin motilitesi azalır ve sonunda hareketler durur. Aynı biçimde pH düşüşü önce motiliteyi yavaşlatır, içeriğini karıştıramayan rumende gaz atılamaz ve hayvan şişer. Yani neden sonuç zincirini kurarsan tabloyu ezberlemen gerekmez.

## Geviş getirme

Geviş getirme yem alındıktan **30-90 dakika sonra** başlar. Yutulan yem ağza geri gelir, yeniden tükürüklenir ve çiğnenir. Bu sayede fermentasyon için gerekli küçük parça boyutuna (2-4 mm) yaklaşılır, tükürükle birlikte rumene tampon da taşınır.

```adimlar
baslik: Geviş getirmenin beş basamağı
adimlar:
  - ad: Regürgitasyon
    metin: "Rumen içeriği **ağza geri gelir**."
  - ad: Sıvının yutulması
    metin: "Lokmayla gelen **sıvı kısım** yutulur, katı kısım ağızda kalır."
  - ad: Reinsalivasyon
    metin: "Lokma yeniden **tükürükle** karıştırılır."
  - ad: Remastikasyon
    metin: "Lokma **yeniden çiğnenir**, parçacıklar küçülür."
  - ad: Redeglütisyon
    metin: "Lokma **yeniden yutulur**."
```

Otlama ile geviş getirme gün içinde nöbetleşir. Aşağıdaki örnekte otlama sabah saatlerinde ve akşamüstü yoğunlaşır. Geviş getirme gündüz otlamanın aralarına sıkışır, gece ise uzun süreli ve kesintisiz olur.

```grafik
tur: cubuk
baslik: Gün boyunca otlama ve geviş getirme
birim: dakika/saat
x: ["06-08", "08-10", "10-12", "12-14", "14-16", "16-18", "18-20", "20-22", "22-24", "00-02", "02-04", "04-06"]
seriler:
  - { ad: Otlama, veri: [19, 25, 36, 21, 0, 36, 41, 17, 8, 0, 0, 0] }
  - { ad: Geviş getirme, veri: [14, 8, 3, 3, 13, 5, 0, 8, 13, 19, 22, 21] }
not: Slayttaki grafikten okunan eğilimdir.
sematik: true
```

## Ruminal asidoz

Asidozun klasik öyküsü **kaba yemden konsantre yeme** (ve silaja) hızlı geçiştir. Konsantre yem nişastadan zengindir, amilolitik bakteriler nişastayı hızla parçalar ve laktik asit üretir. Normalde bu az miktardaki asidi propiyonat üreten bakteriler tüketir. Sorun, pH düşünce ilk devre dışı kalanın tam da bu tüketiciler olmasıdır. Kaydırıcıyla sırayı kendin gör.

```widget
ad: fizyoloji/RumenPh
```

```akis
baslik: Asidozda pH merdiveni
yon: dikey
dugumler:
  - ad: "pH < 6,2"
    not: propiyonat bakterileri etkisizleşir, laktik asidi tüketen azalır
    ok: pH düşer
  - ad: "pH < 5,2"
    not: amilolitik bakteriler de etkisizleşir
    ok: laktobasiller hayatta kalır
  - ad: "pH 4,6'ya kadar"
    not: laktik asit bakterileri asit yapmayı sürdürür
    ok: motilite azalır
  - ad: Ruminal stazis
    not: rumen hareketleri durur
```

Dikkat et: pH düştükçe asit yapımı kendiliğinden durmaz. Amilolitikler de etkisizleşince sahne aside dayanan **laktobasillere** kalır, onlar pH'yı **4,6'ya** kadar indirir.

### Stazisten sonra iki yol

**Kendini düzelten yol:** Hareketler durunca içerik karışmaz, fermentasyon yavaşlar, asit üretimi azalır ve pH normale döner.

**Ağırlaşan yol:** Yemdeki büyük moleküller küçük moleküllere parçalanmıştır. Çok sayıda küçük molekül rumende **ozmotik basıncı** yükseltir. Rumen duvarından fazla miktarda su çekilir ve sonuçlar zincirleme gelir:

- Dokular susuz kalır (**dehidrasyon**).
- **İshal** ve **metabolik asidoz** gelişir.
- Rumen duvarı yangılanır (**rumenitis**).
- Anaerobik bakteriler işe karışır, **karaciğerde apse** oluşur.
- Tablo **ölümcül toksemiyle** sonuçlanabilir.

:::klinik Konsantre yem tamamen yasak mı?
Hayır. İneğe **dört haftadan uzun** bir uyum süresi tanınırsa konsantre yemden zengin, hatta tümüyle konsantre yemden oluşan bir rasyon verilebilir. Bu sürede laktat **üreten** bakterilerle birlikte laktat **tüketen** bakteriler de çoğalır, laktat birikmez. Nişastayla beslenen protozoonların sayısı da artar.
:::

## Rumenle ilişkili diğer bozukluklar

### Akut pulmoner ödem

Bir rumen bozukluğunun akciğeri vurması şaşırtıcı gelebilir. Hayvan **kötü meradan iyi meraya** geçince rumen florası değişir. Yeni flora bir amino asit olan **triptofanı 3-metilindole** çevirir. Bu madde **alveol ve bronş hücrelerini öldürür**, akciğerde ödem oluşur. Hastalananların **1/3'ü** ölür.

```akis
baslik: Meradan akciğere
yon: yatay
dugumler:
  - ad: Mera değişimi
    not: kötü meradan iyi meraya
    ok: flora değişir
  - ad: Triptofan
    ok: dönüşüm
  - ad: 3-metilindol
    ok: hücre ölümü
  - ad: Akciğer ödemi
    not: "olguların 1/3'ü ölür"
```

### Ketozis

Ruminantın kan glikozu zaten düşüktür. **Laktasyon, ikiz gebelik ve açlık** enerji ihtiyacını artırınca hayvan açığı **yağ depolarından** kapatır. Yağın yoğun kullanımı kanda **keton cisimlerinin** görülmesine yol açar.

### Rumen timpanisi

Rumende biriken gazın yarattığı şişkinliktir. İki tipi vardır: **basit timpani** ve **köpüklü timpani**. Köpüklü tipte bir köpük yapıcı madde rol oynar. Bu maddenin tipik örneği **saponindir** ve özellikle **baklagillerde** boldur. Taneli yemle beslenmede de köpük oluşabilir.

```esles
baslik: Bozukluğu tetikleyicisiyle eşleştir
ciftler:
  - [Ruminal asidoz, Konsantre yeme ani geçiş]
  - [Akut pulmoner ödem, Kötü meradan iyi meraya geçiş]
  - [Ketozis, "Laktasyon, ikiz gebelik, açlık"]
  - [Köpüklü timpani, Saponinden zengin baklagil]
```

## Buzağı: henüz ruminant gibi sindirmeyen ruminant

Yenidoğan buzağıda sindirim ve emilim, yetişkin ruminanttan çok **monogastriklere** (tek mideliler) benzer. Farkların tümü aynı yere çıkar: ön mide henüz çalışmıyor.

- Rumen **steril, küçük ve papillasızdır**, yani işlevsel değildir.
- Rumen mikroflorası oluşmamıştır.
- Mide ve ince bağırsaktaki enzim etkinliği yetişkin ruminanttan farklıdır.
- Etkin bir ön mide işlevinin kazanılması, **alınan yemle** yakından ilişkilidir.

Süt içerken retikulumda bir **oluk** şekillenir (özefagus oluğu). Süt bu oluktan geçerek özefagustan **doğrudan omazuma** ulaşır. Böylece süt rumende fermente olmadan, kendi enzimleriyle sindirileceği yere varır.

| Bölme | Yetişkin (%) | Yenidoğan (%) |
|---|---|---|
| Rumen | 55 | 29 |
| Retikulum | 7 | 6 |
| Omazum | 24 | 14 |
| Abomazum | 14 | **51** |

Tablonun söylediği şey nettir: yenidoğanda hacmin yarısı **abomazumdadır**, erişkinde yarıdan fazlası **rumendedir**. Büyüdükçe bu ikisi yer değiştirir.

```grafik
tur: cubuk
baslik: Mide bölmelerinin hacim payı
birim: "%"
x: [Rumen, Retikulum, Omazum, Abomazum]
seriler:
  - { ad: Yenidoğan, veri: [29, 6, 14, 51] }
  - { ad: Yetişkin, veri: [55, 7, 24, 14] }
```

```svg
baslik: Doğumdan erişkinliğe mide bölmeleri
aciklama: İlk haftada en büyük bölme abomazumdur, üç dört ayda rumen onu geçer, erişkinde rumen en büyük bölmedir. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 270">
    <g stroke-width="2.5">
      <g>
        <ellipse cx="78" cy="118" rx="42" ry="30" fill="var(--c3-soft)" stroke="var(--c3)"/>
        <path d="M20 135 C18 205 100 222 140 175 C120 150 60 160 20 135Z" fill="var(--c2-soft)" stroke="var(--c2)"/>
        <circle cx="100" cy="150" r="20" fill="var(--c4-soft)" stroke="var(--c4)"/><ellipse cx="134" cy="142" rx="13" ry="20" fill="var(--c5-soft)" stroke="var(--c5)"/>
      </g>
      <g>
        <ellipse cx="245" cy="122" rx="66" ry="52" fill="var(--c3-soft)" stroke="var(--c3)"/>
        <path d="M185 165 C190 215 275 222 308 185 C285 165 225 180 185 165Z" fill="var(--c2-soft)" stroke="var(--c2)"/>
        <circle cx="280" cy="156" r="20" fill="var(--c4-soft)" stroke="var(--c4)"/><ellipse cx="313" cy="148" rx="13" ry="22" fill="var(--c5-soft)" stroke="var(--c5)"/>
      </g>
      <g>
        <ellipse cx="418" cy="122" rx="82" ry="72" fill="var(--c3-soft)" stroke="var(--c3)"/>
        <path d="M352 186 C380 222 465 216 494 182 C460 180 400 198 352 186Z" fill="var(--c2-soft)" stroke="var(--c2)"/>
        <circle cx="462" cy="160" r="22" fill="var(--c4-soft)" stroke="var(--c4)"/><ellipse cx="499" cy="142" rx="13" ry="24" fill="var(--c5-soft)" stroke="var(--c5)"/>
      </g>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="80" y="28" font-weight="700">İlk hafta</text><text x="250" y="28" font-weight="700">3-4 ay</text><text x="420" y="28" font-weight="700">Erişkin</text>
    </g>
    <g font-size="16" fill="var(--ink)">
      <rect x="16" y="238" width="18" height="18" rx="4" fill="var(--c3)"/><text x="40" y="253">Rumen</text>
      <rect x="124" y="238" width="18" height="18" rx="4" fill="var(--c5)"/><text x="148" y="253">Retikulum</text>
      <rect x="258" y="238" width="18" height="18" rx="4" fill="var(--c4)"/><text x="282" y="253">Omazum</text>
      <rect x="376" y="238" width="18" height="18" rx="4" fill="var(--c2)"/><text x="400" y="253">Abomazum</text>
    </g>
  </svg>
```

## Buzağının enzimleri: süte ayarlı bir sistem

Doğan buzağının enzim takımı süte göre hazırlanmıştır. Süt şekerini ve süt yağını sindirenler baştan çalışır, nişasta ve proteinle uğraşacaklar sonradan güçlenir.

### Protein

Doğumdan hemen sonra **pepsinojen** salgısı ya yoktur ya çok azdır. Var olan pepsinojeni etkinleştirecek kadar **HCl** de salgılanmaz, çünkü **pariyetal hücre** sayısı çok azdır. Bu hücreler **31 gün** sonra yetişkindeki sayıya ulaşır. **Pankreatik proteazlar** da başlangıçta zayıftır. Etkinlikleri birkaç gün içinde artar, yetişkin düzeyi yaklaşık **2 aylıkken** yakalanır.

### Karbonhidrat

**İntestinal laktaz** yenidoğanda etkindir, çünkü asıl karbonhidrat laktozdur. Etkinliği verilen yeme göre azalabilir, **sütten kesme** bu azalmayı başlatır. **Pankreatik amilaz** ise doğumda az etkindir. 8 haftalıkken etkinliği **28 kat** artmış olur, yetişkin düzeyine **5-6 ayda** ulaşır.

### Yağ

**Pregastrik esteraz** 3 aylık yaşa kadar **tükürükte** bulunur ve süt yağını hidroliz eder. Etkisinin çoğu ağızda değil, abomazumdaki **süt pıhtısında** görülür. Trigliseritlerin **%50'sini ilk yarım saatte** sindirir. **Pankreatik lipazın** salgısı doğumda azdır, **8 günde** belirgin artar. Hem uzun hem kısa zincirli yağ asitlerine etki eder.

| Enzim | Doğumda | Yetişkin düzeyi ya da değişim |
|---|---|---|
| Pepsin | Yok ya da çok az | Pariyetal hücre sayısı 31 günde tamamlanır |
| Pankreatik proteazlar | Az | Yaklaşık 2 ay |
| İntestinal laktaz | **Etkin** | Sütten kesmeyle azalır |
| Pankreatik amilaz | Az | 8 haftada 28 kat artış, 5-6 ayda yetişkin düzeyi |
| Pregastrik esteraz | **Etkin** (tükürükte) | 3 aya kadar bulunur |
| Pankreatik lipaz | Az | 8 günde belirgin artış |

```gruplandir
baslik: Doğumda hazır mı, sonradan mı güçlenir?
gruplar:
  Doğumda etkin: [İntestinal laktaz, Pregastrik esteraz]
  Sonradan güçlenir: [Pepsin, Pankreatik proteaz, Pankreatik amilaz, Pankreatik lipaz]
```

## Rumen nasıl gelişir?

Rumenin çalışır hâle gelmesi için dört koşul bir araya gelmelidir:

1. **Flora ve faunanın yerleşmesi.** Buzağı mikroorganizmaları çevreden ve diğer ruminantlardan alır.
2. **Sulu ortam.** Fermentasyon susuz olmaz, süt ise oluktan geçip rumeni atlar. Bu yüzden hayvana ayrıca su verilmelidir.
3. **Dokunun emme yeteneğinin artması.** Bunu gelişen rumen papillaları sağlar.
4. **Substrat.** Mikroorganizmaların işleyeceği katı yem verilmelidir.

Yemin türü gelişimin yönünü belirler:

- **Konsantre yem** fermente olunca **bütirik asit** oluşur. Bütirik asit rumen epitelini ve papillaları büyütür.
- **Kaba yem** rumenin **hacmini** artırır.
- Yemin **fiziksel etkisi** papillaların birbirine yapışmasını ve epitelin üstünde **keratin tabakası** oluşmasını önler. Yüzey açık kaldığı için emilim artar.

```svg
baslik: Yem rumen papillalarını nasıl değiştirir?
aciklama: 6 haftalık buzağıda yalnızca süt ya da süt ve saman alanlarda iç yüzey düze yakın kalır, süt ve tane yem alanlarda papillalar belirginleşir. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 210">
    <g fill="none" stroke-linecap="round">
      <g stroke="var(--c4)" stroke-width="7"><path d="M25 146 v-6 M41 146 v-5 M57 146 v-7 M73 146 v-5 M89 146 v-6 M105 146 v-5 M121 146 v-7 M137 146 v-5"/></g>
      <g stroke="var(--c3)" stroke-width="9"><path d="M197 146 v-62 M213 146 v-70 M229 146 v-58 M245 146 v-74 M261 146 v-66 M277 146 v-72 M293 146 v-60 M309 146 v-68"/></g>
      <g stroke="var(--c5)" stroke-width="7"><path d="M371 146 v-10 M387 146 v-8 M403 146 v-12 M419 146 v-9 M435 146 v-11 M451 146 v-8 M467 146 v-12 M483 146 v-9"/></g>
    </g>
    <g fill="var(--c4-soft)"><rect x="12" y="146" width="140" height="18" rx="6"/><rect x="184" y="146" width="140" height="18" rx="6"/><rect x="358" y="146" width="140" height="18" rx="6"/></g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="82" y="192">Yalnızca süt</text><text x="254" y="192">Süt + tane yem</text><text x="428" y="192">Süt + saman</text>
      <text x="260" y="32" font-weight="700">6 haftalık buzağı, rumen iç yüzeyi</text>
    </g>
  </svg>
```

Aynı fark **12 haftalık** yaşta da görülür. Süt, saman ve tane yemi birlikte alan buzağıda papillalar sık ve uzundur. Yalnızca süt ve saman alan buzağıda iç yüzey düze yakın kalır.

### Bakterilerin yerleşmesi

```zaman
baslik: Buzağı rumeninin ilk günleri
olaylar:
  - { yil: Doğum, ad: Steril rumen, not: "Bakteri yoktur." }
  - { yil: İlk 24 saat, ad: Bakteriler yerleşmeye başlar, not: "Çoğu aerobiktir." }
  - { yil: 3. gün, ad: Regürgitasyon görülebilir, not: "Bu kadar erken yaşta bile gözlenir." }
  - { yil: Katı yem dönemi, ad: Tipik anaerobik bakteriler gelir, not: "Katı yem tüketimiyle başlar." }
```

:::onemli Papilla ile hacmi karıştırma
**Papilla** için bütirik asit, yani konsantre yem. **Hacim** için kaba yem.
:::

:::ozet Bölümün özü
Primer dalga karıştırır, sekonder dalga gaz attırır. Ani konsantre yem pH'yı 4,6'ya kadar indirebilir. Buzağı monogastrik gibi sindirir, en büyük bölmesi abomazumdur. Rumeni mikroorganizma, su ve katı yem geliştirir.
:::
