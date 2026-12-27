---
baslik: Üremenin ölçülmesi ve sayım yöntemleri
ozet: Bakteri üremesinin neden ve nasıl ölçüldüğü, direkt, indirekt ve kültür yöntemleri, türbidometri ve koloni sayımı ile kob/mL hesabı.
grup: Laboratuvar
sure: 24
slaytlar: "117-131"
hedefler:
  - Bakteri sayımının yapıldığı durumları sayabilmek
  - Direkt, indirekt ve kültür yöntemlerini örnekleriyle sınıflandırabilmek
  - Türbidometrik ölçümün ilkesini açıklayabilmek
  - Koloni sayımı kurallarını uygulayıp kob/mL hesabı yapabilmek
---

Bir kültürde kaç bakteri olduğunu bilmek, mikrobiyolojide hem rutin hem araştırma işlerinin temelidir. Bu bölümde üremenin neden ölçüldüğünü, hangi yöntemlerle ölçülebildiğini ve laboratuvarda en çok kullanılan canlı sayım yöntemi olan koloni sayımının hesabını göreceksin.

## Üreme neden ölçülür?

Bakterilerde üreme şu amaçlarla ölçülür:

- Gıda ürünleri, süt ürünleri ve su örneklerinde mikrobiyolojik analiz yapmak.
- Tanı testlerinde kullanmak için antijen hazırlamak.
- Klinik laboratuvarlarda antibiyotik duyarlılık testleri yapmak.
- Deneysel çalışmalarda deney hayvanlarını bağışıklamak için antijen hazırlamak.
- İnsan ve hayvan inaktif bakterin aşıları hazırlamak.

Bu listedeki işlerin ortak yanı, sonucun bir sayıya bağlı olmasıdır. Gıda, süt ve su örneklerinde analiz, örnekteki mikroorganizma yükünün belirlenmesine dayanır. Antijen ve inaktif bakterin aşısı hazırlanırken belirli yoğunlukta bakteri gerekir. Antibiyotik duyarlılık testlerinde ise standart bir inokulum kullanılmazsa sonuç karşılaştırılabilir olmaz.

Mikrobiyal popülasyonda iki şey ölçülebilir: **hücre sayısındaki değişiklikler** ve **kütle artışındaki değişiklikler**. Bu ayrım yöntem seçimini belirler: hücre sayısını veren yöntemlerle kütleyi veren yöntemler birbirinin yerine geçmez.

## Sayım yöntemlerinin sınıflandırılması

Bakterilerin sayım yöntemleri üç ana başlıkta toplanır: direkt metodlar, indirekt metodlar ve kültür yöntemi.

```agac
baslik: Bakterilerin sayım yöntemleri
kok:
  ad: Sayım yöntemleri
  alt:
    - ad: A. Direkt metodlar
      not: "Canlı ve ölü bakteri ayırt edilmez"
      alt:
        - { ad: Bakteri sayımı }
        - { ad: Froti sayımı, not: "Breed metodu" }
        - { ad: Karşılaştırma usulü }
        - { ad: Elektronik sayım }
    - ad: B. İndirekt metodlar
      alt:
        - { ad: Total hacim tayini }
        - { ad: Türbidometrik metod }
        - { ad: McFarland standart tüpleri ile tayin }
        - { ad: Kimyasal metod }
        - { ad: Biyokimyasal metod }
        - { ad: Kuru ağırlık tayini }
    - ad: C. Kültür metodu
      alt:
        - { ad: Dilüsyonla sayma }
        - { ad: Roller tüp metodu }
        - { ad: Frost'un lam metodu }
        - { ad: Selüloz filtreleri ile sayım }
        - { ad: Koloni sayımı }
```

:::dikkat Direkt ölçümün sınırı
Direkt ölçümlerde canlı ve ölü bakteriler ayırt edilmez. Elinde yalnız toplam sayı olur; bunların kaçının üreyebileceğini bilemezsin. Canlı sayı gerekiyorsa kültür yöntemine, yani koloni sayımına geçilir.
:::

## Türbidometrik (spektrofotometrik) yöntem

Türbidometri, kültürün **bulanıklığına** dayalı bir ölçümdür. Bir kültürde artan bulanıklık, bakteri üremesine bağlı hücre sayısı artışıdır. Bu yöntemde hem canlı hem cansız mikroorganizmaların konsantrasyonu ölçülür ve kültürdeki bakteri miktarı hakkında kantitatif bilgi verir.

Ölçüm spektrofotometre cihazında yapılır. UV spektrofotometrede **A630**, yani 630 nm dalga boyunda okuma yapılır. Akılda tutulacak ilişki şudur: ortam berrak ise fazla ışık, ortam bulanık ise az ışık geçer.

:::dikkat Absorbansın tanımı
Slaytta absorbans (A), kültürün içinden **geçebilen** ultraviyole ışığın yoğunluğu diye yazıyor. Absorbansın kültürün **geçirmediği** ışığı göstermesi, yani bulanıklık arttıkça yükselmesi beklenir; 630 nm de ultraviyole değil, görünür ışıktır. Hocana sor.
:::

```svg
baslik: Bulanıklık ve geçen ışık
aciklama: Berrak tüpten çok, bulanık tüpten az ışık geçtiğini gösteren şema.
kod: |
  <svg viewBox="0 0 520 190">
    <text x="26" y="24" font-size="15" fill="var(--ink-2)">Işık kaynağı</text>
    <text x="300" y="24" font-size="15" fill="var(--ink-2)">Geçen ışık</text>
    <rect x="150" y="44" width="110" height="52" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text x="205" y="76" text-anchor="middle" font-size="15" fill="var(--ink)">Berrak</text>
    <path d="M40 70 h104" stroke="var(--c3)" stroke-width="6"/>
    <path d="M266 70 h150" stroke="var(--c3)" stroke-width="6"/>
    <text x="424" y="76" font-size="15" fill="var(--ink-2)">çok</text>
    <rect x="150" y="124" width="110" height="52" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <text x="205" y="156" text-anchor="middle" font-size="15" fill="var(--ink)">Bulanık</text>
    <path d="M40 150 h104" stroke="var(--c3)" stroke-width="6"/>
    <path d="M266 150 h60" stroke="var(--c3)" stroke-width="6"/>
    <text x="336" y="156" font-size="15" fill="var(--ink-2)">az</text>
  </svg>
```

:::bilgi McFarland'ın yeri
McFarland standart tüpleri ile tayin de indirekt yöntemler arasındadır. Antibiyotik duyarlılık testlerinde kullanılan 0,5 McFarland bulanıklık standardı bu mantığın pratikteki karşılığıdır.
:::

Türbidometrinin üstünlüğü hızıdır: kültür tüpü cihaza konur ve sonuç okunur, inkübasyon beklenmez. Karşılığında canlı-ölü ayrımı yapılamaz: ölçüm hem canlı hem cansız mikroorganizmaların konsantrasyonunu birlikte gösterir. Bu nedenle türbidometri, bakteri miktarını izlemek ve standart yoğunluk ayarlamak için uygundur; canlı sayıyı bildirmek için değil.

## Koloni sayımı

Koloni sayımı bir **canlı hücre sayımıdır**. Katı besiyerlerinde koloni sayımı **kob/mL** olarak ifade edilir. **kob (cfu)**, koloni oluşturan birim anlamına gelir (colony forming unit).

### Uygulama kuralları

- Kültürün **10 katlı dilüsyonları** tüplerde hazırlanır.
- Petrilere genelde **0,1 cc** ekilir. İnokulum, drigalski spatülü ya da L şeklinde bagetlerle yüzeye iyice yayılır.
- Ekimlerde mümkünse **en son 3 sulandırma** kullanılmalıdır. Her bir dilüsyondan **en az 3 petri kutusuna** ekim yapılmalıdır.
- Sayımı yapılacak bakterinin fizyolojik özelliklerine uygun ısıda ve sürede etüvde inkübe edilmelidir.
- Değerlendirmede her dilüsyondan hazırlanan 3 petri kutusundaki koloni sayılarının **aritmetik ortalaması** alınmalıdır.
- Koloni sayısı **350'den fazla ve 10'dan az (duruma göre 5'ten az) olmamalıdır**.

![Farklı dilüsyonlardan yapılan ekimlerde koloni yoğunluğunun azalması](mikrobiyoloji/c-dilusyon-petrileri.webp)

:::onemli Sayılabilir plak aralığı
Değerlendirmeye alınacak plakta koloni sayısı 350'den fazla ve 10'dan az (duruma göre 5'ten az) olmamalıdır. Bu aralığın dışında kalan plaklar hesaba katılmaz; onun yerine komşu dilüsyonun plaklarına bakılır.
:::

```svg
baslik: On katlı seri dilüsyon ve ekim
aciklama: Kültürden art arda on katlı sulandırmalar yapılıp son üç tüpten petriye 0,1 mL ekildiğini gösteren şema.
kod: |
  <svg viewBox="0 0 520 220">
    <text x="34" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">Kültür</text>
    <rect x="10" y="34" width="48" height="74" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <path d="M61 70 h40" stroke="var(--accent)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/>
    <text x="128" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">10⁻¹</text>
    <rect x="104" y="34" width="48" height="74" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <path d="M155 70 h40" stroke="var(--accent)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/>
    <text x="222" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">10⁻²</text>
    <rect x="198" y="34" width="48" height="74" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <path d="M249 70 h40" stroke="var(--accent)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/>
    <path d="M222 112 v28" stroke="var(--line)" stroke-width="2"/>
    <circle cx="222" cy="172" r="30" fill="var(--surface-2)" stroke="var(--line)"/>
    <text x="222" y="178" text-anchor="middle" font-size="15" fill="var(--ink-2)">yoğun</text>
    <text x="316" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">10⁻³</text>
    <rect x="292" y="34" width="48" height="74" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <path d="M343 70 h40" stroke="var(--accent)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/>
    <path d="M316 112 v28" stroke="var(--line)" stroke-width="2"/>
    <circle cx="316" cy="172" r="30" fill="var(--surface-2)" stroke="var(--line)"/>
    <text x="316" y="178" text-anchor="middle" font-size="15" fill="var(--ink-2)">orta</text>
    <text x="410" y="24" text-anchor="middle" font-size="15" fill="var(--ink)">10⁻⁴</text>
    <rect x="386" y="34" width="48" height="74" rx="8" fill="var(--c3-soft)" stroke="var(--line)"/>
    <path d="M410 112 v28" stroke="var(--line)" stroke-width="2"/>
    <circle cx="410" cy="172" r="30" fill="var(--surface-2)" stroke="var(--line)"/>
    <text x="410" y="178" text-anchor="middle" font-size="15" fill="var(--ink-2)">seyrek</text>
    <text x="14" y="168" font-size="15" fill="var(--ink-2)">Her tüpten</text>
    <text x="14" y="188" font-size="15" fill="var(--ink-2)">petriye 0,1 mL ekim</text>
  </svg>
```

### Hesaplama

Örnekteki canlı bakteri sayısı şu formülle hesaplanır:

**N = 1/V · X · D**

| Simge | Anlamı |
| --- | --- |
| N | Orijinal süspansiyondaki mikrop sayısı |
| V | Petri kutularına ekilen inokulum miktarı (0,1 mL) |
| X | Ortalama mikrop sayısı |
| D | Dilüsyonun ters logaritması |

Değerlendirme sırası şudur: son 3 dilüsyondan 3'er petri kutusuna yapılan ekimlerde üreyen koloniler sayılır, her dilüsyon için aritmetik ortalama bulunur ve formül uygulanır.

Formülün iki çarpanı, laboratuvarda yapılan iki işlemi geri alır. 1/V çarpanı, petriye 1 mL değil 0,1 mL ektiğin için sonucu 1 mL'ye çevirir; 0,1 mL ekildiğinde bu çarpan 10'dur. D çarpanı ise yaptığın sulandırmayı geri alır: 10⁻² dilüsyonda çalışıldıysa D = 10²'dir. Ortalama koloni sayısı önce 10 ile, sonra dilüsyon katsayısıyla çarpılınca orijinal süspansiyonun 1 mL'sindeki canlı bakteri sayısına ulaşılır.

:::klinik Örnek hesap
Her dilüsyondan 3 petri kutusuna ekim yapılmış; 10⁻² dilüsyonda 320, 340 ve 300 koloni elde edilmiştir. 10⁻² dilüsyonda 0,1 mL'de ortalama 320 koloni bulunursa, orijinal süspansiyonun 1 mL'sinde:

1/0,1 · 320 · 10² = 32 · 10⁴ (3,2 · 10⁵) kob/mL bakteri vardır.
:::

:::dikkat Örneğin öteki dilüsyonları tutmuyor
Slaytta 10⁻³ için 160, 170, 150; 10⁻⁴ için 16, 17, 15 koloni yazıyor. On katlı dilüsyonda koloni sayısının her basamakta onda birine inmesi beklenir. 10⁻³ ve 10⁻⁴ birbirini tutar, ikisi de 1,6 · 10⁶ kob/mL verir; 10⁻² ise 3,2 · 10⁵ verir. Hesap yolu doğru, sayıları hocana sor.
:::

```widget
ad: mikrobiyoloji/LabKoloniSayim
```

```sirala
baslik: Koloni sayımının basamaklarını sırala
ogeler: ["Kültürün 10 katlı dilüsyonlarını hazırla", "Her dilüsyondan en az 3 petriye 0,1 cc ek", "İnokulumu drigalski spatülüyle yüzeye yay", "Uygun ısı ve sürede inkübe et", "10-350 arası koloni taşıyan plakları say", "Her dilüsyon için aritmetik ortalamayı bul", "N = 1/V · X · D formülünü uygula"]
```

```karsilastir
baslik: Türbidometri ile koloni sayımı
sutunlar: [Türbidometrik yöntem, Koloni sayımı]
satirlar:
  - { ozellik: Yöntem grubu, degerler: ["İndirekt metod", "Kültür metodu"] }
  - { ozellik: Neyi ölçer, degerler: ["Kültürün bulanıklığı", "Üreyen koloni sayısı"] }
  - { ozellik: Canlı-ölü ayrımı, degerler: ["Yapmaz, ikisini birlikte ölçer", "Yalnız canlı hücreleri sayar"] }
  - { ozellik: Sonucun birimi, degerler: ["Absorbans (A630)", "kob/mL"] }
  - { ozellik: Süre, degerler: ["Anında okunur", "İnkübasyon süresi beklenir"] }
```

```esles
baslik: Yöntemi tanımıyla eşleştir
ciftler:
  - [Koloni sayımı, Katı besiyerinde kob/mL cinsinden canlı hücre sayımı]
  - [Türbidometrik metod, 630 nm'de bulanıklık okuması]
  - [McFarland standart tüpleri, Standart bulanıklığa göre yoğunluk ayarlama]
  - [Froti sayımı, Breed metodu olarak da bilinen direkt sayım]
  - [Kuru ağırlık tayini, Kütle üzerinden yapılan indirekt ölçüm]
  - [Drigalski spatülü, İnokulumu petri yüzeyine yayma aracı]
```

:::ozet Bölümün özeti
Üreme; gıda, süt ve su analizlerinde, antijen ve aşı hazırlamada ve antibiyotik duyarlılık testlerinde ölçülür. Ölçüm hücre sayısı ya da kütle üzerinden yapılır. Direkt metodlar canlı ile ölüyü ayırmaz; indirekt metodlar arasında türbidometri ve McFarland tüpleri; kültür metodu içinde ise koloni sayımı bulunur. Türbidometride 630 nm'de okuma yapılır; berrak ortam fazla, bulanık ortam az ışık geçirir. Koloni sayımı canlı hücre sayımıdır, kob/mL olarak verilir; 10 katlı dilüsyonlardan 0,1 cc ekilir, her dilüsyondan en az 3 petri kullanılır, 10-350 arası koloni taşıyan plaklar değerlendirilir ve N = 1/V · X · D formülü uygulanır.
:::
