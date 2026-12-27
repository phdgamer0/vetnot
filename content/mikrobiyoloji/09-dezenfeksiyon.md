---
baslik: Dezenfeksiyon ve antisepsi
ozet: Fiziksel ve kimyasal dezenfeksiyon yöntemleri, dezenfektanların etki yolları ve sınıfları, el antisepsisi, malzemeye göre doğru düzeyin seçimi.
grup: Üreme ve mikrop kontrolü
sure: 28
slaytlar: "322-352"
hedefler:
  - Fiziksel dezenfeksiyon yöntemlerini koşullarıyla sayabilmek
  - Dezenfektanların dört etki yolunu örneklerle açıklayabilmek
  - Dezenfektanları kimyasal yapılarına göre sınıflandırabilmek
  - Kritik, yarı kritik ve kritik olmayan malzemeyi ayırıp uygun işlemi seçebilmek
  - Dezenfeksiyonu etkileyen etkenleri ve iyi bir dezenfektanın özelliklerini sayabilmek
---

## Fiziksel yöntemlerle dezenfeksiyon

Dezenfeksiyon fiziksel ya da kimyasal yolla yapılır. Fiziksel yöntemlerin çoğu ısıya, bir bölümü temizlemeye ve ışına dayanır.

| Yöntem | Uygulama | Not |
|---|---|---|
| Kaynatma | Katı maddeler doğrudan kaynayan suya atılır, **3-5 dakika** tutulur | Sterilizasyon değil, dezenfeksiyon sağlar |
| Pastörizasyon | **60-65 °C'de 30 dakika** ya da **72-75 °C'de 15-20 saniye**, ardından ani soğutma | Süt ve meyve suyu |
| Temizleme | Sabun ve deterjanla yıkama | Güvenilir değil, önemli işlerde kullanılmaz |
| Ultraviyole | Yüzeyde kısa süreli uygulama | Uzun sürerse sterilizasyon sağlar |

### Pastörizasyon

Süt ya da meyve suyu iki yoldan biriyle ısıtılır. Sıcaklık düşükse süre uzun, yüksekse çok kısadır; ikisinde de sonunda **aniden soğutulur**.

```grafik
tur: cubuk
baslik: Pastörizasyonun iki yolu
birim: "°C"
x: ["30 dakika", "15-20 saniye"]
seriler:
  - { ad: En düşük ısı, veri: [60, 72] }
  - { ad: En yüksek ısı, veri: [65, 75] }
```

Böylece gıdanın besin değeri korunurken hastalık yapan mikroplar öldürülür. Sütte asıl hedef **tüberküloz** ve **bruselloz** bakterileridir.

:::klinik Pastörize süt neden buzdolabında durur?
Pastörizasyon sterilizasyon değildir, hastalık yapmayan bazı mikroplar canlı kalabilir. Bu yüzden pastörize süt **buzdolabında** saklanır ve **48 saat** içinde tüketilir.
:::

### Temizleme

Sabun ve deterjan yüzeydeki **yağlı tabakayı çözer**, mikroplar suyla akıp gider. Bu, mikrobu öldürmekten çok uzaklaştırmaktır; bu nedenle ancak bir dereceye kadar dezenfeksiyon sağlar ve tek başına güvenilir değildir. Yine de kimyasal dezenfeksiyondan önce mutlaka yapılması gereken ilk adımdır (aşağıda göreceksin).

### Ultraviyole

Yüzeydeki mikropları öldürür. Sonucu **süre** belirler: kısa uygulama dezenfeksiyon, uzun uygulama sterilizasyon sağlar.

## Kimyasal dezenfeksiyon

Dezenfeksiyon için kullanılan kimyasallara **dezenfektan** denir. Çoğu insan için **toksiktir**. Canlı dokuya uygulanabilenlere **antiseptik** denir.

:::dikkat Her antiseptik dezenfektandır, tersi doğru değildir
Bütün antiseptikler dezenfektan özelliği taşır. Ama dezenfektanların hepsi antiseptik olarak kullanılamaz, çünkü çoğu insan için toksiktir.
:::

### Dezenfektanlar nasıl etki eder?

Bazı dezenfektanlar tek yolla, bazıları birden çok yolla etki eder. Dört ana hedef vardır:

```svg
baslik: Dezenfektanların dört hedefi
aciklama: Bakteri hücresinde zar, protein, enzim ve nükleik asit hedefleri ve bunlara etki eden madde grupları.
kod: |
  <svg viewBox="0 0 520 420">
    <rect x="130" y="140" width="260" height="140" rx="70" fill="var(--surface-2)" stroke="var(--c2)" stroke-width="9"/>
    <path d="M176 218 q12 -26 24 0 t24 0 q-8 24 -24 12 t-24 -12Z" fill="none" stroke="var(--c4)" stroke-width="5"/>
    <g fill="var(--c3)"><circle cx="292" cy="182" r="9"/><circle cx="306" cy="190" r="9"/><circle cx="296" cy="198" r="9"/><circle cx="310" cy="176" r="9"/></g>
    <path d="M318 236 a16 16 0 1 1 -8 -14 l-8 14Z" fill="var(--c5)"/>
    <g stroke="var(--ink-2)" stroke-width="2" fill="none"><path d="M150 100L172 142"/><path d="M372 100L312 170"/><path d="M130 320L194 238"/><path d="M382 320L314 248"/></g>
    <g stroke-width="2.5"><rect x="8" y="12" width="236" height="88" rx="12" fill="var(--c2-soft)" stroke="var(--c2)"/><rect x="276" y="12" width="236" height="88" rx="12" fill="var(--c3-soft)" stroke="var(--c3)"/><rect x="8" y="320" width="212" height="88" rx="12" fill="var(--c4-soft)" stroke="var(--c4)"/><rect x="240" y="320" width="272" height="88" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/></g>
    <g fill="var(--ink)" font-size="17" font-weight="700"><text x="20" y="36">Hücre zarını bozar</text><text x="288" y="36">Proteini denatüre eder</text><text x="20" y="346">Nükleik asidi bozar</text><text x="252" y="346">Enzim etkinliğini bozar</text></g>
    <g fill="var(--ink)" font-size="15"><text x="20" y="60">Fenoller, deterjanlar,</text><text x="20" y="80">organik çözücüler</text><text x="288" y="60">Asitler ve alkaliler</text><text x="252" y="370">Ağır metal, tuz, oksidan,</text><text x="252" y="390">alkilen madde, deterjan</text></g>
  </svg>
```

Deterjanların iki yerde birden geçmesi tesadüf değildir: hem zarın işlevini hem enzimleri bozar, yani birden çok yolla etkili olan dezenfektanlara örnektir.

### Durduran mı, öldüren mi?

Bu etkilerin sonunda mikroorganizma ya ölür ya da üremesi durur. Adlandırma bunu gösterir: **-statik** eki üremeyi durduranı, **-sid** eki öldüreni anlatır.

```kartlar
baslik: Eklerin anlamı
kartlar:
  - { on: Germisid, arka: Mikropları öldüren kimyasalların genel adı }
  - { on: Bakterisid, arka: Bakterileri öldüren }
  - { on: Virüsid, arka: Virüsleri öldüren }
  - { on: Fungusid, arka: Mantarları öldüren }
  - { on: Sporosid, arka: Bakteri sporlarını öldüren }
  - { on: Bakteriyostatik, arka: Bakterilerin üremesini durduran }
  - { on: Fungistatik, arka: Mantarların üremesini durduran }
```

## Dezenfektanların sınıflandırılması

```agac
baslik: Kimyasal yapısına göre dezenfektanlar
kok:
  ad: Dezenfektanlar
  alt:
    - ad: Anorganik bileşikler
      alt:
        - ad: Asitler ve alkaliler
        - ad: Ağır metaller ve tuzlar
        - ad: Oksidan maddeler
          alt:
            - ad: Klor
            - ad: İyot
            - ad: Hidrojen peroksit
            - ad: Kireçli bileşikler
    - ad: Organik bileşikler
      alt:
        - ad: Organik metal bileşikleri
        - ad: Fenol ve bileşikleri
        - ad: Deterjanlar
          alt:
            - ad: Katyonik
            - ad: Anyonik
            - ad: Noniyonik
        - ad: Organik çözücüler
        - ad: Alkilen maddeler
          alt:
            - ad: Formaldehit
            - ad: Gluteraldehit
            - ad: Etilen oksit
            - ad: Beta-propiolakton
        - ad: Boyalar
```

```gruplandir
baslik: Anorganik mi, organik mi?
gruplar:
  Anorganik: [Klor, İyot, Hidrojen peroksit, Ağır metaller]
  Organik: [Fenol, Formaldehit, Gluteraldehit, Etilen oksit, Deterjan]
```

### Nerede hangisi kullanılır?

| Madde | Kullanım alanı |
|---|---|
| Fenol | Laboratuvar bençleri, kullanılmış pipet ve svaplar, operasyon salonları |
| Formalin | Eşya ve oda dezenfeksiyonu; doku ve kadavraların saklanması |
| Alkol | Deri ve yara antisepsisi, bazı malzemeler |
| Hidrojen peroksit | Deri ve yara antisepsisi, bazı malzemeler |
| Gluteraldehit | Eşya, oda ve cerrahi malzeme |
| Heksaklorofen | Deri antisepsisi |
| Sodyum hipoklorit | Eşya, çamaşır, ortam ve su |
| İyot bileşikleri | Deri antisepsisi, çeşitli malzemeler |
| Sülfürik asit | Su boruları |
| Borik asit | Göz antisepsisi |
| Kloroform | Sıvı ortamda bakteri ve mantar kontrolü |
| Kreozol | Yüzeyler |
| Lizol | Deri antisepsisi, hastane ortamı |
| Lugol | Deri ve mukoza antisepsisi |
| Klor | Kirli sular |
| Potasyum permanganat | Deri antisepsisi |
| Sönmemiş kireç, kireç sütü | Kadavra, septik çukur, hasta çıkartıları |
| Etilen oksit | Kimyasal sterilizasyon ve dezenfeksiyon |
| Sabun ve deterjanlar | Mekanik temizlik |
| Süblime | Kürk, lastik, deri, eşya, duvar, mobilya, hasta atıkları |
| Mertiolat | Yara ve deri antisepsisi, koruyucu ve saklayıcı |
| Gümüş nitrat | Göz antisepsisi |

```esles
baslik: Maddeyi kullanım yeriyle eşleştir
ciftler:
  - [Borik asit, Göz antisepsisi]
  - [Sülfürik asit, Su boruları]
  - [Kireç sütü, Kadavra ve septik çukur]
  - [Klor, Kirli sular]
  - [Lugol, Deri ve mukoza antisepsisi]
  - [Formalin, Doku ve kadavra saklama]
```

### Hangi mikroba ne kadar etkili?

| Dezenfektan | Gram pozitif | Gram negatif | Spor | Virüs | Mantar |
|---|---|---|---|---|---|
| Alkoller | +++ | +++ | - | ++ | - |
| Aldehitler | +++ | +++ | ++ | +++ | +++ |
| Fenoller | +++ | +++ | ++ | + | +++ |
| Halojenler | +++ | +++ | + | +++ | +++ |
| İyot türevleri | +++ | +++ | ++ | - | +++ |
| Amonyum bileşikleri | +++ | + | - | - | - |
| Amonyum bileşikleri ve diguanidler | +++ | ++ | - | - | + |
| Diguanidler | +++ | ++ | - | - | + |
| Diguanid ve deterjan | +++ | ++ | - | - | + |

*+ az etkili, ++ etkili, +++ çok etkili, - etkisiz*

Tablo üç şey söyler. Gram pozitif bakterilere bütün gruplar çok etkilidir. En zor hedef **spordur**; alkoller, amonyum bileşikleri ve diguanidler sporlara etkisizdir. En geniş etki alanı ise **aldehitlerdedir**: beş hedefin hiçbirinde "etkili" düzeyinin altına düşmezler.

## El antisepsisi

El ağza, buruna, göze sürüldüğünde üzerindeki mikroorganizmalar **mukozalara** taşınır. Mukozalar vücuda giriş kapısıdır, bu yolla hastalık başlayabilir. Hekim için el antisepsisi iki kat önemlidir: hem kendi sağlığını korur hem bir hastadan aldığı etkeni öbürüne taşımaz.

![El yıkama](mikrobiyoloji/a-el-yikama.webp)

- **Hijyenik el yıkama:** Ellerin sabunla yıkanmasıdır. Hastane ortamında çalışanlar sürekli patojenle karşılaştığı için ellerini daha uzun, **2-3 dakika** yıkamalı ve tırnaklarını kısa tutmalıdır.
- **Cerrahi el yıkama:** Hijyenik yıkamadan **sonra** ellerin **antiseptik** maddeyle yıkanmasıdır. Amaç mikroorganizmaları öldürmek ya da üremelerini durdurmaktır.

```akis
baslik: Cerrahi el yıkamanın sırası
yon: yatay
dugumler:
  - ad: Tırnaklar kısa
    ok: önce
  - ad: Sabunla yıkama
    not: 2-3 dakika, hijyenik
    ok: sonra
  - ad: Antiseptikle yıkama
    not: Öldürür ya da üremeyi durdurur
```

## Malzemeye göre işlem seçmek

Hasta bakımında kullanılan aletler, vücudun **neresine değdiğine** göre üç gruba ayrılır. Normalde steril bir dokuya değen malzemenin enfeksiyon oluşturma riski çok yüksektir; yalnızca sağlam deriye değende ise temizlik ya da düşük düzey dezenfeksiyon yeter.

```karsilastir
baslik: Malzemenin risk grupları
sutunlar: [Kritik, Yarı kritik, Kritik olmayan]
satirlar:
  - { ozellik: Neye temas eder?, degerler: ["Normalde steril doku, vücut boşluğu ya da sıvısı", "Dışa açık mukoza; normal flora bulunabilen bölge", "Kişiye değmez ya da yalnız sağlam deriye değer"] }
  - { ozellik: Örnek, degerler: ["Cerrahi aletler, anjiyografi kateterleri", "Fiberoptik endoskop, solunum ve anestezi tüpü, sistoskop, üriner kateter", "EKG elektrodu, tansiyon aleti, yatak, karyola, duvar, döşeme"] }
  - { ozellik: İşlem, degerler: ["Sterilizasyon", "Steril olması yeğlenir; güçlü dezenfektan da yeterli olabilir", "Sıcak sabunlu su ya da düşük düzey dezenfektan"] }
```

Yarı kritik malzemelerde genellikle **gluteraldehit, hidrojen peroksit, etil alkol** ve **klor** çözeltileri kullanılır.

```gruplandir
baslik: Malzemeyi risk grubuna yerleştir
gruplar:
  Kritik: [Cerrahi alet, Anjiyografi kateteri]
  Yarı kritik: [Endoskop, Anestezi tüpü, Üriner kateter]
  Kritik olmayan: [Tansiyon aleti, EKG elektrodu, Karyola]
```

### Dezenfeksiyon düzeyleri

Dezenfektanlar gücüne göre üç düzeye ayrılır. Düzeyi maddenin türü kadar **derişimi ve süresi** de belirler:

| Düzey | Madde | Süre |
|---|---|---|
| **Yüksek** | Etilen oksit | Prospektüsüne uygun |
| | %2 gluteraldehit | 10 saat |
| | %70 alkolde %8 formalin | 18 saat |
| | %6-10 stabilize hidrojen peroksit | 6 saat |
| **Orta** | %70 alkolde %8 formalin | 10-30 dakika |
| | %6 stabilize hidrojen peroksit | 10-30 dakika |
| | 1.000 ppm serbest klor veren hipoklorit | 10-30 dakika |
| | %3 fenol | 10-30 dakika |
| | Litrede 30-50 mg serbest iyot veren iyodofor | 10-30 dakika |
| | %70-90 etil alkol | 10-30 dakika |
| | %70 alkolde %0,5 iyot | 10-30 dakika |
| **Düşük** | %70-90 etil alkol | 10 dakika |
| | %70-90 izopropil alkol | 10 dakika |
| | %0,5-3 fenol | 10 dakika |
| | Litrede 1-2 mg serbest iyot içeren iyodofor | 10 dakika |
| | Suda %0,1-0,2 kuaterner amonyum | 10 dakika |

Aynı madde iki düzeyde birden görülebilir. %70 alkolde %8 formalin **18 saatte** yüksek düzey, **10-30 dakikada** orta düzey dezenfeksiyon sağlar.

| Düzey | Vejetatif bakteri | *M. tuberculosis* | Spor | Mantar | Zarflı virüs | Zarfsız virüs |
|---|---|---|---|---|---|---|
| Yüksek | + | + | + | + | + | + |
| Orta | + | + | - | + | + | belirtilmemiş |
| Düşük | + | - | - | ± | + | - |

:::onemli Düzeyleri ayıran iki mikrop
**Spora** yalnızca yüksek düzey etkilidir. ***M. tuberculosis*'e** yüksek ve orta düzey etkilidir, düşük düzey etkisizdir. Bu iki bilgi üç düzeyi birbirinden ayırmaya yeter.
:::

## Etkiyi ne değiştirir?

1. **Dezenfektanın yoğunluğu**
2. **Etki süresi**
3. **pH:** Her dezenfektanın en iyi etki ettiği bir pH aralığı vardır. Ortamın pH'sı nötrden uzaklaştıkça etkinin arttığı kabul edilir.
4. **Isı:** Dezenfektan sıcak suda çözülürse etkisi artar, belirli bir ısının üzerinde bu etki değişmez.
5. **Organik madde:** Kan, mukus, serum, dışkı etkiyi **azaltır**. İki nedeni vardır: mikroorganizmanın çevresini sararak teması engeller, kimyasalın yapısını bozar.
6. **Mikroorganizmanın kendisi:** Üreme döneminde olup olmaması, sporlu olup olmaması ve sayısı.

```sirala
baslik: Kirli bir aletin dezenfeksiyonu
ogeler: [Eldiven giyilir, Kaba kir ve organik madde sabunlu suyla uzaklaştırılır, Malzemeye uygun dezenfektan seçilip uygulanır, Dezenfektanın kalıntısı giderilir]
```

### Uygulamada uyulacak kurallar

- Hangi yöntem seçilirse seçilsin **önce** kaba kir ve organik madde sabunlu suyla uzaklaştırılır. Kalırsa dezenfektanın etkisini azaltır ya da tümüyle yok eder.
- Bazı dezenfektanlar bazı malzemeleri bozar; malzemeye uygun olanı seçilir.
- Eller tahriş olmasın diye **eldiven** giyilir.
- İşlemden sonra malzemenin üzerindeki dezenfektanın etkisi ortadan kaldırılır.

## İyi bir dezenfektan nasıl olmalı?

| Beklenti | Özellikler |
|---|---|
| **Etkili** | Mikrobisid; kısa sürede etki eder; etkisi uzun sürer; dayanıklıdır; normal ısıda ve değişik derecelerde çalışır |
| **Kolay yayılan** | Suda kolay ve homojen erir; yüzey gerilimini düşürür, ozmotik basıncı yükseltir, iyi ıslatır |
| **Güvenli** | Toksik, irritan ve yakıcı değildir; kötü kokmaz |
| **Malzemeye zarar vermeyen** | Korozyon yapmaz; renk vermez, renk gidermez; dış maddelerle birleşmez |
| **Pratik** | Ucuzdur, kolay bulunur, kolay uygulanır |

:::ozet Bölümün özü
Dezenfeksiyon patojenleri hedefler; ısı, temizlik, UV ya da kimyasalla yapılır. Dezenfektan zarı, proteini, enzimi veya nükleik asidi bozar. Malzemenin temas ettiği yer gereken düzeyi belirler: kritik malzeme steril olmalı, yarı kritik güçlü dezenfekte edilmeli, kritik olmayan temizlenmelidir. Her işlemin ilk adımı organik kirin uzaklaştırılmasıdır.
:::
