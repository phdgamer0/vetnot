---
baslik: Salgın kavramları, eradikasyon ve pandemiler
ozet: Endemi, epidemi ve pandemi ayrımını, R₀ değerinin ne anlattığını, hangi hastalıkların yeryüzünden silindiğini ve büyük pandemilerin rakamlarını öğreneceksin.
grup: Virolojiye giriş
sure: 25
slaytlar: "4-35"
hedefler:
  - Endemi, epidemi ve pandemiyi yayılım alanı ve seyir bakımından ayırt edebilmek
  - R₀ değerini yorumlayabilmek ve R₀ ile etkin üreme sayısı (Rₑ) arasındaki farkı açıklayabilmek
  - Bulaşıcılığı yüksek her virüsün neden pandemi oluşturmadığını gerekçelendirebilmek
  - Çiçek, sığır vebası ve çocuk felcinde eradikasyonun hangi aşamada olduğunu söyleyebilmek
  - Büyük pandemileri tarihleri, vaka ve ölüm sayılarıyla karşılaştırabilmek
---

Virolojiye hücrenin içinden değil, haritadan başlıyoruz. Bir virüs bir köyde mi kalır, bir ülkeye mi yayılır, yoksa bütün dünyayı mı dolaşır? Bu soruların yanıtı birkaç temel kavramda saklı. Kavramları oturttuktan sonra yeryüzünden silinen hastalıklara ve son yüzyılın büyük pandemilerine bakacağız.

## Sağlık alarmını veren kuruluşlar

Bulaşıcı hastalıklarda dünya ölçeğinde iki kuruluşun adı geçer: biri insan sağlığından, diğeri hayvan sağlığından sorumludur.

| Kısaltma | Açılımı | Türkçesi | Alanı |
|---|---|---|---|
| **WHO** | World Health Organization | Dünya Sağlık Örgütü (DSÖ), Birleşmiş Milletler kuruluşu | İnsan sağlığı |
| **WOAH** (eski kısaltmasıyla OIE) | World Organization for Animal Health | Dünya Hayvan Sağlığı Örgütü | Hayvan sağlığı |

Bir salgın sınırları aşıp başka ülkeleri de tehdit etmeye başladığında **PHEIC** ilan edilir. Açılımı *Public Health Emergency of International Concern*, yani **uluslararası öneme sahip halk sağlığı acil durumu**.

## Endemi, epidemi, pandemi

Üç terimin de kökünde *demos* (halk) var. Farkı önek yaratır: *en* içinde, *epi* üzerinde, *pan* bütün demek.

**Endemi**, bir hastalığın belirli bir bölgede ya da toplulukta sürekli ve öngörülebilir bir düzeyde bulunmasıdır. Vaka sayısı beklenen aralıkta kalır, hastalık kontrol altındadır ve ani patlama yapmaz. Hepatit A virüsü (HAV) ve kuduz bu gruba örnektir.

**Epidemi**, bir bölgede kısa süre içinde beklenenden çok daha fazla kişide görülen ani artıştır. Kontrolden çıkma eğilimi yüksektir; vakalar bir anda normalin üzerine fırlar. İnfluenza, RSV, Ebola ve kızamık epidemi yapabilen etkenlerdir.

**Pandemi**, bir kıtayı, hatta bütün dünya yüzeyini kaplayacak kadar geniş bir alana yayılan ve etkisini gösteren salgın hastalıklara (epidemilere) verilen genel addır. Yani pandemi, epidemiden ayrı bir hastalık türü değil, epideminin coğrafi olarak büyümüş hâlidir.

Üç terimi ayıran ölçüt **yayılım alanı** ile **durumdur**: hastalığın sürekli mi olduğu, ani artış mı gösterdiği ve kaç bölgeyi kapsadığı.

```karsilastir
baslik: Üç kavram yan yana
sutunlar: [Endemi, Epidemi, Pandemi]
satirlar:
  - { ozellik: Önekin anlamı, degerler: ["en: içinde", "epi: üzerinde", "pan: bütün"] }
  - { ozellik: Yayılım alanı, degerler: [Belirli bir bölge, Yerel veya bölgesel, Kıtalararası ya da küresel] }
  - { ozellik: Durum, degerler: [Sürekli ve sabit, "Ani, bekleneni aşan artış", Çok geniş alana yayılan kriz] }
  - { ozellik: Kontrol, degerler: [Kontrol altında, Kontrolden çıkma eğilimi yüksek, Birden çok ülke ve kıta etkilenir] }
  - { ozellik: Örnek, degerler: ["Hepatit A virüsü, kuduz", "İnfluenza, RSV, Ebola, kızamık", "İspanyol gribi, HIV/AIDS, COVID-19"] }
```

```svg
baslik: Vaka sayısının zaman içindeki seyri (şematik)
aciklama: Endemide vaka sayısı beklenen düzeyde dalgalanır, epidemide bir bölgede hızla yükselir, pandemide artış kıtalara yayılır.
kod: |
  <svg viewBox="0 0 520 330">
    <line x1="50" y1="20" x2="50" y2="270" stroke="var(--line)" stroke-width="2"/>
    <line x1="50" y1="270" x2="505" y2="270" stroke="var(--line)" stroke-width="2"/>
    <text x="278" y="296" text-anchor="middle" font-size="15" fill="var(--ink-2)">Zaman</text>
    <text x="24" y="150" text-anchor="middle" font-size="15" fill="var(--ink-2)" transform="rotate(-90 24 150)">Vaka sayısı</text>
    <path d="M50 236 Q80 226 110 236 T170 236 T230 236 T290 236 T350 236 T410 236 T470 236 T505 236" fill="none" stroke="var(--c2)" stroke-width="3"/>
    <path d="M50 262 C130 262 150 256 180 180 C195 142 215 142 230 180 C258 252 280 262 340 262" fill="none" stroke="var(--c4)" stroke-width="3"/>
    <path d="M200 264 C280 262 310 220 345 110 C365 52 395 40 420 70 C445 105 465 170 505 190" fill="none" stroke="var(--c1)" stroke-width="3.5" stroke-dasharray="10 7" class="anim-akis"/>
    <text x="66" y="218" font-size="16" fill="var(--ink)">Endemi</text>
    <text x="205" y="134" text-anchor="middle" font-size="16" fill="var(--ink)">Epidemi</text>
    <text x="395" y="32" text-anchor="middle" font-size="16" fill="var(--ink)">Pandemi</text>
    <text x="278" y="320" text-anchor="middle" font-size="15" fill="var(--ink-2)">Eğriler yalnız eğilimi gösterir, sayı içermez.</text>
  </svg>
```

### Bir patojenin pandemi yapması için ne gerekir?

Her salgın pandemiye dönmez; çoğu bölgesel kalır ve söner. Dört koşulun bir araya gelmesi gerekir:

1. Patojen **yeni** olmalı, yani toplum onu tanımamalı.
2. Kökeni **hayvan** olmalı.
3. **İnsandan insana** geçmeli ve bu geçiş hızlı olmalı.
4. Birden fazla ülke ve kıtada görülmeli; kısacası hem Kuzey hem Güney Yarımküre'ye yayılmalı.

Dört koşul birlikte aranır: biri eksikse salgın büyüse bile pandemi tanımına girmez.

```esles
baslik: Terimi tanımıyla eşleştir
ciftler:
  - [Endemi, "Beklenen düzeyde, sürekli görülür"]
  - [Epidemi, "Bir bölgede ani ve beklenmedik artış"]
  - [Pandemi, "Kıtalararası, küresel yayılım"]
  - [PHEIC, "Uluslararası halk sağlığı acil durumu"]
  - [WOAH, "Dünya Hayvan Sağlığı Örgütü"]
```

## Bulaşıcılık katsayısı: R₀

**R₀** (temel üreme sayısı, *basic reproduction number*), enfekte olmuş bir bireyin hastalığı ortalama kaç kişiye bulaştıracağını gösteren matematiksel ölçüttür. Hesabın önemli bir varsayımı var: toplumdaki herkes **duyarlıdır**, yani virüse ya da bakteriye karşı hiç kimsenin bağışıklığı yoktur. Bu varsayım R₀'ı gerçek hayattan çok bir laboratuvar değeri gibi yapar; virüsün biyolojik bulaştırma gücünü ölçer, o günkü salgının hızını değil.

Değerin yorumu eşik değer olan 1 etrafında döner. Bir hasta tam olarak bir kişiye bulaştırıyorsa zincirin uzunluğu değişmez; birden azına bulaştırıyorsa zincir her kuşakta kısalır ve sonunda kopar; birden fazlasına bulaştırıyorsa her kuşakta katlanarak büyür.

| Değer | Ne olur? | Salgının gidişi |
|---|---|---|
| **R₀ < 1** | Bir hasta birden az kişiye bulaştırır | Zayıflar, zamanla söner |
| **R₀ = 1** | Bir hasta ortalama bir kişiye bulaştırır | Sabit seyreder, ne büyür ne küçülür |
| **R₀ > 1** | Bir hasta birden fazla kişiye bulaştırır | Hızla yayılır, epidemi çıkar, pandemiye dönebilir |

```grafik
tur: cubuk
baslik: Bazı virüslerin R₀ aralıkları
birim: kişi
x: [Kızamık, Suçiçeği, COVID-19, HIV, Ebola, Mevsimsel grip]
seriler:
  - { ad: Alt sınır, veri: [12, 12, 2, 2, 1.5, 1.2] }
  - { ad: Üst sınır, veri: [18, 18, 5, 5, 2, 1.6] }
not: Suçiçeğinin etkeni varisella zoster virüsü, COVID-19'un etkeni SARS-CoV-2'dir.
```

Aşağıdaki araçta R₀ değerini ve toplumdaki bağışıklık oranını değiştir. Zincirin ne zaman büyüdüğünü, ne zaman söndüğünü izle.

```widget
ad: viroloji/BulasmaZinciri
```

### Kızamık çok bulaşıcı, peki neden pandemi yapmıyor?

Kızamık ve suçiçeğinin R₀ değeri 12-18. Mevsimsel gribin yaklaşık on katı. Yine de bu iki hastalık bugün pandemi listesinde yok, oysa COVID-19 çok daha düşük bir R₀ ile (2-5) pandemi yaptı. Buna rağmen bu iki hastalık bugün pandemi oluşturmuyor. Dört nedeni var:

- **Yeterince duyarlı kişi yok.** Aşılama ve geçirilmiş enfeksiyonlar yüzünden toplumun bağışıklığı yüksek.
- **Toplum bağışıklığı** (sürü bağışıklığı, *herd immunity*) bulaşma zincirini keser. Gerçek hayattaki bulaşmayı gösteren **etkin üreme sayısı (Rₑ)** bu yüzden 1'in altına inebilir.
- **R₀ sabit bir yayılma hızı değildir.** Virüsün ideal koşullardaki biyolojik bulaşıcılığını tanımlar. Temas sıklığı, bağışıklık, izolasyon ve mevsim Rₑ'yi değiştirir.
- **İkisi de esas olarak insanlarda dolaşır.** Yeni bir hayvan rezervuarından topluma tekrar tekrar dönüp küresel yayılım başlatmaları söz konusu değildir.

:::onemli R₀ ile pandemi aynı şey değildir
Yüksek R₀ yalnızca hastalığın çok bulaşıcı olduğunu söyler. Pandemi için yüksek bulaşıcılığın yanında **yeterli sayıda duyarlı insan** ve **sürekli yayılım** gerekir.
:::

## Eradikasyon: bir hastalığı yeryüzünden silmek

**Eradikasyon**, bir hastalığın ortadan kaldırılması, yani enfeksiyonların tanımlanmış bir coğrafi alanda sıfıra indirilmesidir. Bu noktaya gelindiğinde iki şey birden doğrudur: hastalığa neden olan etken artık mevcut değildir ve müdahale önlemleri (aşılama, karantina, kesim) artık gerekli değildir. İkinci koşul birincisi kadar önemlidir; önlemler sürdüğü sürece hastalık baskılanmış sayılır, eradike edilmiş sayılmaz.

Fikrin babası Edward Jenner'dir. İnsan çiçeğine karşı aşılamanın başarılı olduğunu görünce, 1801'de "Bu uygulama bu belayı yeryüzünden silecektir" demişti. Haklı çıktı, ama bunun için yaklaşık 180 yıl geçmesi gerekti.

```zaman
baslik: Eradikasyonun kilometre taşları
olaylar:
  - { yil: "1801", ad: Jenner'in öngörüsü, not: "Aşılamanın çiçeği yeryüzünden sileceğini söyledi; eradikasyon fikri doğdu." }
  - { yil: "Ekim 1977", ad: Son çiçek vakası, not: "Somali'de görüldü." }
  - { yil: "8 Mayıs 1980", ad: Çiçek eradike edildi, not: "DSÖ dünya genelinde ilan etti." }
  - { yil: "1988", ad: Küresel çocuk felci programı, not: "DSÖ başlattı, çalışmalar sürüyor." }
  - { yil: "1991", ad: Türkiye'de son sığır vebası salgını, not: "Sonraki süreçte hastalık ülkemizden eradike edildi." }
  - { yil: "21 Haziran 2002", ad: Türkiye çocuk felcinden ari, not: "1989'da başlayan mücadele tamamlandı." }
  - { yil: "25 Mayıs 2011", ad: Sığır vebası (WOAH), not: "WOAH/OIE hastalığın dünyadan silindiğini duyurdu." }
  - { yil: "28 Haziran 2011", ad: Sığır vebası (FAO), not: "FAO da aynı duyuruyu yaptı." }
```

### İnsan çiçeği (*Variola virus*)

Son vaka Ekim 1977'de Somali'de görüldü. DSÖ 8 Mayıs 1980'de çiçeğin dünya genelinde eradike edildiğini ilan etti. Virüs bugün doğada bulunmuyor. Bilinen tek örnekler, DSÖ denetiminde ve çok sıkı güvenlik önlemleriyle yalnız iki laboratuvarda saklanıyor:

- **CDC** (Hastalık Kontrol ve Önleme Merkezleri), Atlanta, ABD
- **VECTOR** (Devlet Viroloji ve Biyoteknoloji Araştırma Merkezi), Novosibirsk, Rusya

### Sığır vebası (*Rinderpest*, malkıran)

WOAH 25 Mayıs 2011'de, FAO ise 28 Haziran 2011'de hastalığın dünyadan tamamen silindiğini resmen duyurdu. Türkiye'deki son salgın 1991 yılındaydı.

### Çocuk felci (*Polio*)

Üçüncü örnek, eradikasyonun her zaman noktalanmadığını gösterir. DSÖ küresel eradikasyon programını 1988'de başlattı; çalışmalar **hâlâ sürüyor**. Türkiye 1989'da mücadeleye katıldı, 21 Haziran 2002'de ülkedeki eradikasyonu tamamladı ve bugün "Polio'dan Ari Ülke" sertifikasına sahip.

![Çocuk felci (polio) virüsünün yüzey modeli](viroloji/polio-virusu.webp)

:::klinik Veteriner hekim için anlamı
Dünyada eradike edilen iki hastalıktan biri insan, diğeri hayvan hastalığıdır. Çocuk felcinde ise ülke düzeyinde başarı var, küresel hedefe henüz ulaşılmadı.
:::

```gruplandir
baslik: Dünya genelinde eradike edildi mi?
gruplar:
  Eradike edildi: [İnsan çiçeği, Sığır vebası]
  Çalışma sürüyor: [Çocuk felci]
```

## Büyük pandemiler

Genel kabulle insanlık yakın tarihte **altı pandemi** yaşadı. Bunların dördü influenza kaynaklı:

1. İspanyol gribi (1918-1920)
2. Asya gribi (1957-1958)
3. Hong Kong gribi (1968-1970)
4. Domuz gribi (2009-2010)
5. HIV/AIDS (1981'den günümüze)
6. COVID-19 (2020-2023)

Listede iki nokta öne çıkar: altı pandeminin **dördü influenza** kaynaklıdır ve HIV/AIDS pandemisinin bitiş tarihi yoktur, 1981'de başlamış ve sürmektedir.

### Rakamlarla üç pandemi

| | İspanyol gribi | HIV/AIDS | COVID-19 |
|---|---|---|---|
| **Dönem** | 1918-1920 | 1981-günümüz | 2020-2023 |
| **Dünya nüfusu** | 1,8 milyar | 7,8 milyar | 7,8 milyar |
| **Enfekte sayısı** | 500 milyon | 93 milyon | 704 milyon |
| **Nüfusa oranı** | %27,77 | verilmemiş | yaklaşık %9 |
| **Ölüm** | 50 milyon | 44,2 milyon | 7 milyon |
| **Vaka-ölüm oranı (CFR)** | %10 | verilmemiş | yaklaşık %1 |

HIV/AIDS'te 47 milyon kişi bugün virüsle yaşıyor.

```grafik
tur: cubuk
baslik: Enfekte kişi ve ölüm sayıları
birim: milyon kişi
x: [İspanyol gribi, HIV/AIDS, COVID-19]
seriler:
  - { ad: Enfekte, veri: [500, 93, 704] }
  - { ad: Ölüm, veri: [50, 44.2, 7] }
```

### Ebola 2026 ve öldürücülük

Pandemiler çok kişiyi etkiler, ama en öldürücü salgınlar bunlar değildir. 2026 Ebola verileri bunu açıkça gösterir:

| | Vaka | Ölüm | CFR |
|---|---|---|---|
| **COVID-19 (2020-2023)** | 704.753.890 | 7.010.061 | %1 |
| **Ebola (2026)** | 5794 | 2786 | %48,1 |

COVID-19 yüz milyonlarca kişiyi enfekte etti ama yakalananların yaklaşık yüzde biri öldü. Ebola'da ise toplam vaka sayısı altı binin altındadır, buna karşılık yakalananların neredeyse yarısı hayatını kaybetmiştir. Bir salgını değerlendirirken "kaç kişi" ile "kaçta kaçı" sorularının ayrı ayrı sorulması gerekir.

:::bilgi Vaka-ölüm oranı (CFR) nasıl okunur?
CFR, tanı konan vakaların yüzde kaçının öldüğünü gösterir: ölüm sayısı ÷ vaka sayısı × 100. COVID-19'da 704.753.890 vakaya karşılık 7.010.061 ölüm var; oran yaklaşık %1. 2026 Ebola salgınında ise 5794 vakanın 2786'sı öldü; oran %48,1. Ebola'nın toplam kurbanı çok daha az, ama yakalanan için çok daha öldürücü.
:::

### 1918'den kalan bir afiş

ABD Halk Sağlığı Servisi'nin İspanyol gribi döneminde bastırdığı afiş, gribin burun ve boğazdan saçılan **damlacıklarla** yayıldığını anlatıyor. Öğütler tanıdık gelecek: öksürürken ve hapşırırken mendil kullan, kalabalıktan kaçın, mümkünse işe yürüyerek git, yere tükürme, ortak bardak ve havlu kullanma, aşırı yorulma, hastalanırsan yat ve hekim çağır.

![1918 influenza salgınında halkı uyaran ABD Halk Sağlığı Servisi afişi](viroloji/influenza-afisi.webp)

```sirala
baslik: Pandemileri başlangıç tarihine göre sırala
ogeler: [İspanyol gribi, Asya gribi, Hong Kong gribi, HIV/AIDS, Domuz gribi, COVID-19]
```

:::ozet Bölümün özeti
- Endemi sabit, epidemi ani ve yerel, pandemi küreseldir.
- R₀ < 1 ise salgın söner, R₀ = 1 ise sabit kalır, R₀ > 1 ise büyür.
- Yüksek R₀ tek başına pandemi yapmaz; duyarlı nüfus ve sürekli yayılım şarttır.
- Çiçek (1980) ve sığır vebası (2011) eradike edildi. Çocuk felcinde küresel çalışma sürüyor.
- Altı pandeminin dördü influenzadır. En çok kişiyi COVID-19 enfekte etti, en çok can kaybı İspanyol gribinde yaşandı.
:::
