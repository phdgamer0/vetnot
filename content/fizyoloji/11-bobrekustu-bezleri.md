---
baslik: Böbreküstü bezleri
ozet: Adrenal korteksin üç katmanı, kortizol ve aldosteron, adrenal medullanın katekolaminleri ve salgı bozuklukları.
grup: Endokrin sistem
sure: 32
slaytlar: "279-303"
hedefler:
  - Korteks katmanlarını ürettikleri hormonlarla eşleştirebilmek
  - Kolesterolden kortizol, aldosteron ve androjenlere giden yolu izleyebilmek
  - CRH, ACTH ve kortizol arasındaki ekseni ve stres yanıtını açıklayabilmek
  - Kortizolün metabolik ve antiinflamatuvar etkilerini sıralayabilmek
  - Aldosteronun düzenlenmesini, fazlasının ve eksikliğinin sonuçlarını yorumlayabilmek
  - Epinefrin ile norepinefrinin etki farklarını tablodan okuyabilmek
---

## Bir bezde iki ayrı organ

Böbreküstü bezi dışta **korteks**, içte **medulladan** oluşur. Korteks kolesterolden **steroit** hormon yapar. Medulla ise sempatik sinir sisteminin bir uzantısı gibi çalışır ve amino asit türevi **katekolaminleri** salgılar.

```svg
baslik: Bezin katmanları ve hormonları
aciklama: Dıştan içe zona glomeruloza, zona fasikülata, zona retikülaris ve medulla sıralanır. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 370">
    <rect x="8" y="10" width="180" height="76" rx="10" fill="var(--c5)"/>
    <rect x="8" y="90" width="180" height="96" rx="10" fill="var(--c3)"/>
    <rect x="8" y="190" width="180" height="76" rx="10" fill="var(--c2)"/>
    <rect x="8" y="276" width="180" height="84" rx="10" fill="var(--c4)"/>
    <g fill="var(--surface)" font-size="16" font-weight="700" text-anchor="middle">
      <text x="98" y="44">Zona</text><text x="98" y="65">glomeruloza</text>
      <text x="98" y="134">Zona</text><text x="98" y="155">fasikülata</text>
      <text x="98" y="224">Zona</text><text x="98" y="245">retikülaris</text>
      <text x="98" y="324">Medulla</text>
    </g>
    <path d="M196 14 h8 v248 h-8" fill="none" stroke="var(--ink-2)" stroke-width="2"/>
    <g font-size="16" fill="var(--ink)">
      <text x="216" y="40" font-weight="700">Mineralokortikoitler</text><text x="216" y="62" fill="var(--ink-2)">aldosteron</text>
      <text x="216" y="130" font-weight="700">Glikokortikoitler</text><text x="216" y="152" fill="var(--ink-2)">kortizol, ayrıca androjenler</text>
      <text x="216" y="220" font-weight="700">Androjenler</text><text x="216" y="242" fill="var(--ink-2)">ve seks hormonları</text>
      <text x="216" y="310" font-weight="700">Katekolaminler</text><text x="216" y="332" fill="var(--ink-2)">epinefrin, norepinefrin, dopamin</text>
      <text x="512" y="180" text-anchor="end" font-size="15" fill="var(--ink-2)">Korteks</text>
    </g>
  </svg>
```

Zona retikülaristen androjenlerin yanında progesteron, testosteron ve östradiol gibi seks hormonları da gelir.

## Kolesterolden üç yol

Bütün korteks hormonları **kolesterolden** başlar. **Kolesterol desmolaz** kolesterolü **pregnenolona** çevirir. Bundan sonra yol, katmandaki enzimlere göre ayrılır.

| Katman ve yön | Ara basamaklar | Son ürün |
|---|---|---|
| **Zona glomeruloza** | Pregnenolon → progesteron → 11-deoksikortikosteron → kortikosteron | **Aldosteron** |
| **Zona fasikülata** | 17α-hidroksipregnenolon → 17-hidroksiprogesteron → 11-deoksikortizol | **Kortizol** |
| **Zona retikülaris** | Dehidroepiandrosteron | **Androstenedion** |

Enzimleri de basamaklarına yerleştirelim:

- **3β-hidroksisteroit dehidrogenaz:** pregnenolonu progesterona, 17α-hidroksipregnenolonu 17-hidroksiprogesterona çevirir.
- **17α-hidroksilaz:** pregnenolon ve progesteronu kortizol yoluna aktarır.
- **21β-hidroksilaz:** progesterondan 11-deoksikortikosteron yapar.
- **11β-hidroksilaz:** hem kortikosteronun hem kortizolün oluşumunda çalışır.
- **Aldosteron sentaz:** kortikosteronu aldosterona çevirir.
- **17,20-liyaz:** androjen yoluna geçişi sağlar.

```sirala
baslik: Aldosteron yapımını sırala
ogeler: [Kolesterol, Pregnenolon, Progesteron, Deoksikortikosteron, Kortikosteron, Aldosteron]
```

## ACTH ve kortizol ekseni

**ACTH** (kortikotropin, adrenokortikotrop hormon) korteksten kortikosteroitlerin salınımını uyarır. Onu hipotalamustan gelen **CRH** çalıştırır. Salınım günlük bir ritim izler ve **pulsatildir**.

**Stres** bu eksenin asıl uyaranıdır. Burada stres, organizmanın bütünlüğünü tehdit eden **her türlü iç ve dış etkene** verilen yanıttır. Etken fiziksel, metabolik ya da psikolojik olabilir: travma, enfeksiyon, açlık, sıcak ve soğuk, cerrahi girişim, hareket kısıtlılığı, uykusuzluk. Ateş ve hipoglisemi de CRH salgısını tetikler.

```karsilastir
baslik: CRH ve ACTH'yi ne değiştirir?
sutunlar: [Artıran, Azaltan]
satirlar:
  - { ozellik: Uyaran, degerler: ["Ağrı, ısıl stres, ateş, hipoglisemi, norepinefrin ve diğer sempatomimetikler, nekroz yapan ilaçlar", Kandaki kortizolün yükselmesi] }
  - { ozellik: Sonuç, degerler: ["CRH artar, ACTH artar", "CRH azalır, ACTH azalır"] }
```

Kortizol yükselince hem hipotalamusu hem hipofizi baskılar. ACTH'nin kendisi de hipotalamusu frenler. Eksen böylece kendini sınırlar.

## Kortizol ne yapar?

Glikokortikoitler **kortizol, kortizon ve kortikosterondur**. Zona fasikülatada kolesterolden oluşur, günlük ritimle salınırlar.

Kortizolün metabolik amacı açıktır: stres sırasında **kanda bol yakıt** bulundurmak. Bunun için protein ve yağ depolarını harcar, glikozu yükseltir.

**Karbonhidrat.** Glikoneogenezi uyarır: karaciğerde bu yolun enzimlerini artırır, kas gibi karaciğer dışı dokulardan amino asit salınmasını sağlar. **Glikojen deposunu** artırır. Tüm hücrelerde glikozun **kullanım hızını azaltır**, NADH'nin NAD⁺'ya oksitlenmesini yavaşlatır. Sonuçta kan glikozu yükselir. Kas ve yağ dokusunun insüline duyarlılığı azalır, bu tabloya **adrenal diyabet** denir.

**Protein.** Karaciğer dışındaki hücrelerde protein **azalır**, karaciğer ve plazma proteinleri **artar**. Kanda amino asit yükselir, karaciğer dışı dokulara amino asit taşınması azalır. Özellikle kas ve lenfoit dokuda RNA oluşumu düşer.

**Yağ.** Yağ dokusundan yağ asidi salınması, plazma yağ asidi düzeyi ve hücrelerde yağ asidi oksidasyonu artar. Aşırı salgıda yağ **göğüs ve baş bölgesinde** toplanır: **aydede yüz, bufalo hörgücü, bizon gövde**.

**Diğer.** Kemik oluşumunu baskılar, glukagon salgısını uyarır, kanda **eozinofil ve lenfosit** sayısını azaltır, bağışıklığı baskılar.

```gruplandir
baslik: Kortizol artırır mı, azaltır mı?
gruplar:
  Artırır: [Kan glikozu, Plazma yağ asitleri, Karaciğer proteinleri, Glukagon salgısı]
  Azaltır: [Kas proteini, Eozinofil sayısı, Hücrelerin glikoz kullanımı, Kemik oluşumu]
```

### Yangıyı nasıl durdurur?

Travma ya da enfeksiyon yangı başlatır. Kortizol üç aşamada araya girer: yangıyı **başlamadan önce erken evrede** engeller, **başlamış yangıyı** durdurup iyileşmeyi hızlandırır, **alerjik** reaksiyonlardaki yangı yanıtını keser. Bunu şu yollarla yapar:

1. **Lizozom zarlarını sağlamlaştırır**, içerik dışarı sızmaz.
2. **Kılcal damar geçirgenliğini azaltır**.
3. Lökositlerin **kemotaksisini ve fagositozunu azaltır**.
4. Bağışıklık sistemini baskılar, lenfosit yapımını düşürür.
5. **IL-1'i azaltarak ateşi düşürür**.

## Aldosteron: tuzu ve suyu tutan hormon

Mineralokortikoitlerin başlıcası **aldosterondur**. Görevi Na⁺'u tutmak, K⁺ ve H⁺'yi idrarla atmaktır. Tutulan Na⁺'la birlikte su da kalır. Bu yüzden aldosteron hem iyon dengesini hem **kan hacmini** yönetir.

### Ne zaman salınır?

- **Kanda K⁺ artarsa** aldosteron artar, idrarla K⁺ atılımı yükselir.
- **Kan hacmi azalırsa** anjiyotensin II artar, aldosteron artar, Na⁺ ve su tutulur, kan hacmi yükselir.
- **Na⁺ azalırsa** aldosteron artar, Na⁺ tutulur.
- **Bradikinin ve atriyal natriüretik peptit** artınca aldosteron **azalır**.

### Renin-anjiyotensin-aldosteron döngüsü

```svg
baslik: Kan hacmini koruyan döngü
aciklama: Böbrekten renin salınmasıyla başlayan zincir aldosteronu artırır, su ve sodyum tutulur, hacim ve basınç yükselince renin baskılanır.
kod: |
  <svg viewBox="0 0 520 430">
    <defs>
      <marker id="p11a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker>
      <marker id="p11b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker>
    </defs>
    <g stroke-width="2">
      <rect x="10" y="14" width="220" height="56" rx="12" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="10" y="120" width="220" height="44" rx="12" fill="var(--surface-2)" stroke="var(--line)"/>
      <rect x="10" y="222" width="220" height="44" rx="12" fill="var(--surface-2)" stroke="var(--line)"/>
      <rect x="10" y="324" width="220" height="56" rx="12" fill="var(--c3-soft)" stroke="var(--c3)"/>
      <rect x="300" y="324" width="210" height="56" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <rect x="300" y="200" width="210" height="56" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <rect x="300" y="84" width="210" height="56" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="2.8">
      <path d="M120 70 V112" marker-end="url(#p11a)"/><path d="M120 164 V214" marker-end="url(#p11a)"/><path d="M120 266 V316" marker-end="url(#p11a)"/>
      <path d="M230 352 H292" marker-end="url(#p11a)"/><path d="M405 324 V264" marker-end="url(#p11a)"/><path d="M405 200 V148" marker-end="url(#p11a)"/>
    </g>
    <path d="M405 84 V42 H238" fill="none" stroke="var(--c4)" stroke-width="2.8" stroke-dasharray="8 7" class="anim-akis" marker-end="url(#p11b)"/>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="120" y="38" font-weight="700">Jukstaglomerüler aygıt</text><text x="120" y="59" font-size="15">renin salgılar</text>
      <text x="120" y="148">Anjiyotensin I</text><text x="120" y="250">Anjiyotensin II</text>
      <text x="120" y="348" font-weight="700">Adrenal korteks</text><text x="120" y="369" font-size="15">aldosteron salgılar</text>
      <text x="405" y="348">Na⁺ ve su atılımı</text><text x="405" y="369">azalır</text>
      <text x="405" y="224">Hücre dışı sıvı</text><text x="405" y="245">hacmi artar</text>
      <text x="405" y="108">Böbrek arter</text><text x="405" y="129">basıncı artar</text>
      <text x="325" y="30" font-weight="700" fill="var(--c4)">renini baskılar</text>
    </g>
    <g font-size="15" fill="var(--ink-2)"><text x="130" y="98">anjiyotensinojenden</text><text x="130" y="186">anjiyotensin</text><text x="130" y="204">dönüştürücü enzim</text></g>
  </svg>
```

Renin, **anjiyotensinojenden** anjiyotensin I oluşturur. **Anjiyotensin dönüştürücü enzim** bunu anjiyotensin II'ye çevirir. Anjiyotensin II korteksi uyarır, aldosteron salınır. Na⁺ ve su tutulunca hacim ve böbrek arter basıncı yükselir, renal sinir boşalımları azalır. Bu değişim renini baskılar ve döngü kapanır.

### Fazlası ve azı

```karsilastir
baslik: Aldosteron çok artarsa, çok azalırsa
sutunlar: [Çok artarsa, Çok azalırsa]
satirlar:
  - { ozellik: Na⁺, degerler: [Emilimi artar, "Atılımı artar, Cl⁻ ve su kaybı da eklenir"] }
  - { ozellik: K⁺, degerler: ["Atılımı artar: hipokalemi", "Emilimi artar: hiperkalemi"] }
  - { ozellik: H⁺ ve asit-baz, degerler: ["Atılımı artar, alkaloz eğilimi", "–"] }
  - { ozellik: Kas ve kalp, degerler: ["Kas uyarılamaz: zayıflık, güçsüzlük, paraliz", "Kalpte iletim yavaşlar, atım gücü azalır, aritmi oluşur"] }
  - { ozellik: En ağır sonuç, degerler: [Paraliz, "K⁺ iki katına çıkarsa atriyoventriküler blok ve fibrilasyon; sıvı kaybıyla şok ve ölüm"] }
```

Tabloyu iki iyon üzerinden kurabilirsin: aldosteron çoksa **K⁺ az**, kas çalışmaz. Aldosteron azsa **K⁺ çok**, kalp bozulur, Na⁺ ve su kaybı da dolaşımı çökertir.

## Korteks bozuklukları

| Durum | Hastalık |
|---|---|
| Aldosteron fazlalığı | **Hiperaldosteronizm** |
| Glikokortikoit fazlalığı | **Cushing sendromu** |
| Androjen fazlalığı | **Androgenital sendrom** |
| Korteksin yetersiz çalışması | **Addison hastalığı** |

```esles
baslik: Bozukluğu nedeniyle eşleştir
ciftler:
  - [Cushing sendromu, Glikokortikoit fazlalığı]
  - [Addison hastalığı, Korteksin yetersiz çalışması]
  - [Androgenital sendrom, Androjen fazlalığı]
  - [Hiperaldosteronizm, Aldosteron fazlalığı]
```

## Adrenal medulla ve katekolaminler

Medulla ile sempatik sistem birlikte **sempatiko-adrenal sistem** adını alır. Katekolaminler **tirozinden** başlayan bir zincirle yapılır:

```akis
baslik: Tirozinden epinefrine
yon: dikey
dugumler:
  - ad: Tirozin
    ok: tirozin hidroksilaz
  - ad: DOPA
    ok: DOPA dekarboksilaz
  - ad: Dopamin
    ok: dopamin β-hidroksilaz
  - ad: Norepinefrin
    ok: feniletanolamin-N-metiltransferaz
  - ad: Epinefrin
```

Epinefrin ve norepinefrin metabolizmayı, kalp ve damarları, kasları, akciğer ve solunumu etkiler. Slayt ikisinin ortak etkilerini şöyle özetler: solunum hızını, kalp hızını ve kalp debisini artırır, vazokonstriksiyon yapar, glikojenolizle kan glikozunu yükseltir, lipolizi uyarır, beyin, kalp ve iskelet kasının kan akımını artırır.

### İkisi aynı şeyi aynı güçte yapmaz

| Etki | Norepinefrin | Epinefrin |
|---|---|---|
| Çevresel direnci artırır | +++ | − |
| Kan basıncını yükseltir | ++++ | + |
| Kan damarlarını daraltır | ++++ | + |
| Böbrek ve deri damarlarını daraltır | ++ | ++ |
| Kas damarları | daraltır | **genişletir** |
| Kalp atım sayısını artırır | − | ++++ |
| Bronşları genişletir | − | ++++ |
| Solunum merkezini uyarır, derinliği artırır | + | +++ |
| Bağırsak hareketlerini azaltır | + | +++ |
| Kan glikozunu yükseltir | + | ++++ |
| Glikoliz | + | ++++ |
| Lipoliz, kan yağ asidi artışı | +++ | +++ |
| Bazal metabolizma hızını artırır | + | +++ |
| O₂ tüketimini artırır | − | ++ |
| Isı üretimini artırır | +++ | ++++ |
| Kas yorgunluğunu azaltır, kasılma gücünü artırır | +++ | +++ |
| Tiroidi uyarır | − | +++ |
| Pupillayı genişletir | + | +++ |
| Merkezi sinir sistemini uyarır | ++++ | − |
| Ter, gözyaşı ve tükürük salgısını artırır | +++ | +++ |

Tablo iki farklı kişilik çizer. **Norepinefrin damar hormonudur**: damarları daraltır, çevresel direnci ve basıncı yükseltir. **Epinefrin kalp, bronş ve metabolizma hormonudur**: kalbi hızlandırır, bronşları açar, glikozu yükseltir, kas damarlarını genişletir. Lipoliz, kas gücü ve salgı bezleri üzerinde ise ikisi eşit etki yapar.

:::dikkat Özet ile tablo arasındaki fark
Ortak etkiler özetinde kalp hızının artması iki hormona birden yazılmıştır. Ayrıntılı tabloda ise norepinefrinin kalp atım sayısına etkisi **−** ile gösterilir. İki hormonu karşılaştırırken tabloyu esas al.
:::

```grafik
tur: cubuk
baslik: Etki güçlerinin karşılaştırılması
birim: "+ sayısı"
x: [Damar daralması, Kan basıncı, Kalp hızı, Bronş genişlemesi, Kan glikozu, Lipoliz]
seriler:
  - { ad: Norepinefrin, veri: [4, 4, 0, 0, 1, 3] }
  - { ad: Epinefrin, veri: [1, 1, 4, 4, 4, 3] }
not: Tablodaki artı işaretlerinin sayısıdır, ölçülmüş değer değildir.
```

## Adrenal eşey hormonları

Korteks eşey hormonu da üretir. **Androjenler** arasında testosteron, **dehidroepiandrosteron**, 11β-hidroksiandrostenedion, 17-androstenedion, androsteron ve etiokolanolon bulunur. Bunlara **östrojenler** ve **progesteron** eklenir.

:::ozet Bölümün özü
Glomeruloza aldosteron, fasikülata kortizol, retikülaris androjen yapar, hepsi kolesterolden başlar. Kortizol glikozu yükseltir, proteini yıkar, yangıyı baskılar. Aldosteron Na⁺ ve suyu tutar, K⁺ ve H⁺'yi atar. Norepinefrin damarı daraltır, epinefrin kalbi hızlandırır ve bronşu açar.
:::
