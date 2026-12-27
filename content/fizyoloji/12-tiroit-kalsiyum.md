---
baslik: Tiroit bezi ve kalsiyum dengesi
ozet: Tiroit hormonlarının yapımı, taşınması ve etkileri, tiroit bozuklukları, kalsiyum ve fosforu düzenleyen D vitamini, parathormon ve kalsitonin.
grup: Endokrin sistem
sure: 40
slaytlar: "304-324, 343-357"
hedefler:
  - TSH'nin tiroit bezi üzerindeki etkilerini ve eksenin frenlenmesini açıklayabilmek
  - T₃ ve T₄ yapımının basamaklarını yer, enzim ve inhibitörleriyle verebilmek
  - T₃ ile T₄'ü güç, miktar ve etki süresi bakımından karşılaştırabilmek
  - Hipertiroidi ile hipotiroidiyi neden, belirti, tanı ve tedavisiyle ayırt edebilmek
  - Kalsiyumun vücuttaki dağılımını ve hipokalsemi ile hiperkalseminin sonuçlarını anlatabilmek
  - D vitamini, PTH ve kalsitoninin kan kalsiyumuna etkisini karşılaştırabilmek
---

## Tiroit bezinin yapısı ve ekseni

Tiroit boynun önünde yer alır. Büyük bir endokrin organdır, iki lobu **istmus** denen köprüyle birbirine bağlanır. İçi **foliküllerden** oluşur. Folikülün duvarındaki epitel hücreleri **tiroglobülin** adlı glikoproteini yapar ve folikülün boşluğuna verir. Boşluğu dolduran bu **kolloit** (tiroglobülin + iyot), tiroit hormonlarının öncülüdür. Foliküllerin arasındaki **parafoliküler (C) hücreler** ise başka bir hormon, **kalsitonin** üretir.

```dongu
baslik: Hipotalamo-hipofizer-tiroit ekseni
merkez: Negatif geri bildirim
dugumler:
  - { ad: "Uyaran (soğuk)", not: "Düşük ısı hipotalamusu uyarır." }
  - { ad: Hipotalamus, not: "TRH salgılar." }
  - { ad: Hipofiz, not: "TRH etkisiyle TSH salgılar. Epinefrin de TSH salınımını uyarır." }
  - { ad: Tiroit, not: "TSH etkisiyle tiroit hormonu yapar ve salar." }
  - { ad: "T₃ ve T₄", not: "Kandaki düzeyleri artınca hipotalamusu ve hipofizi baskılar, TSH azalır." }
```

### TSH ne yapar?

**TSH** (tirotropin), 29 000 dalton ağırlığında bir glikoproteindir. Tiroidin normal gelişimini ve salgısını düzenleyen **trofik** hormondur. Tiroit hücresinin yüzeyindeki reseptörüne bağlanır, **cAMP** aracılığıyla protein kinazları etkinleştirir. Sonuç iki kümede toplanır:

- **Hormon yapımı hızlanır:** iyodür pompası, tirozinin iyotlanması, hormon sentezi ve salınımı artar.
- **Bez büyür:** hücrelerin büyüklüğü, sayısı, salgı keseciği sayısı ve salgı etkinliği artar.

İkinci küme önemli bir ipucudur: TSH uzun süre yüksek kalırsa bez büyür. Guatrın temelinde bu vardır.

## T₃ ve T₄ nasıl yapılır?

Her iki hormon da **tirozin** amino asidinden türer. Aralarındaki farkı bağlı iyotun **sayısı ve yeri** belirler. **Tiroksin (T₄)** dört iyot taşır (3,5,3',5'-tetraiyodotironin). **Triiyodotironin (T₃)** üç iyot taşır (3,5,3'-triiyodotironin). Aynı sayıda iyot farklı yerdeyse oluşan **ters T₃** etkisizdir.

Yapımın çoğu alışılmadık bir yerde, hücrenin **dışındaki** kolloitte olur.

```adimlar
baslik: Tiroit hormonunun yapımı ve salınması
adimlar:
  - ad: Tiroglobülin yapılır
    metin: "Folikül hücresi tiroglobülini sentezler, Golgi'den geçirip folikül boşluğuna verir."
  - ad: İyodür içeri pompalanır
    metin: "Kandaki **iyodür (I⁻)**, bazal zardan hücreye **aktif taşımayla** alınır."
  - ad: İyot oksitlenir
    metin: "**Peroksidaz**, apikal zarda I⁻'yi **I₂**'ye çevirir. İyot kolloide geçer."
  - ad: Tirozinler iyotlanır
    metin: "İyot, tiroglobülindeki tirozinlere bağlanır. Bir iyot **MIT**, iki iyot **DIT** oluşturur."
  - ad: Birleşme
    metin: "MIT ve DIT eşleşir: MIT + DIT **T₃**, DIT + DIT **T₄** verir."
  - ad: Geri alma
    metin: "Kolloit **endositozla** hücreye alınır ve **lizozomla** birleşir."
  - ad: Salınma
    metin: "Lizozom enzimleri T₃ ve T₄'ü tiroglobülinden ayırır. Hormonlar bazal yüzden **fenestralı kılcallara** geçer."
```

Basamakların yeri, enzimi ve ilaçla nerede durdurulabileceği tabloda bir arada:

| Olay | Yer | Enzim | İnhibitör |
|---|---|---|---|
| Tiroglobülin sentezi ve lümene verilmesi | Endoplazmik retikulum, Golgi | | |
| I⁻ pompası | Bazal membran | | **Perklorat, tiyosiyanat** |
| İyotun oksidasyonu (I⁻ → I₂) | Apikal membran | Peroksidaz | **Propiltiyourasil** |
| I₂'nin MIT ve DIT'e bağlanması | Apikal membran | Peroksidaz | Propiltiyourasil |
| MIT ve DIT'in eşleşmesi | Apikal membran | Peroksidaz | Propiltiyourasil |
| Tiroglobülinin endositozu | Apikal membran | | |
| T₃ ve T₄'ün ayrılıp dolaşıma girmesi | Lizozom | Proteinazlar | |
| Artan MIT ve DIT'in iyotunun geri kazanılması | Hücre içi | Deiyodinaz | |

(Tiroglobülin sentezi için slaytlardan birinde **düz**, ötekinde **taneli** endoplazmik retikulum yazıyor. Tiroglobülin bir glikoprotein olduğu için taneli olması beklenir; hocana sor.)

Tablodan çıkan sonuç nettir: **peroksidaz** üç basamakta birden çalışır, bu yüzden propiltiyourasil tek başına üç basamağı durdurur. Perklorat ve tiyosiyanat ise iyodun hücreye girişini keser. Kullanılmayan MIT ve DIT de israf edilmez, iyot ve tirozin yeniden kullanılır.

```esles
baslik: Olayı yerine yerleştir
ciftler:
  - [İyodür pompası, Bazal membran]
  - [Peroksidaz etkisi, Apikal membran]
  - [Hormonun tiroglobülinden ayrılması, Lizozom]
  - [Hormon öncülünün depolandığı yer, Kolloit]
```

## Hormonun kandaki yolculuğu

İnsan tiroidinde iyotlu bileşiklerin ortalama dağılımı MIT %23, DIT %33, **T₄ %35**, T₃ %7'dir. Dolaşımdaki hormonun ise **%93'ü T₄, %7'si T₃**'tür.

T₃ ve T₄ kanda **serbest** ve **bağlı** olarak taşınır. Başlıca taşıyıcı **tiroksin bağlayıcı globulindir**, bir miktar da transtiretin ve albümine bağlanır. **Biyolojik etkiyi yalnızca serbest biçim gösterir.**

```karsilastir
baslik: T₄ ve T₃
sutunlar: [T₄ (tiroksin), T₃ (triiyodotironin)]
satirlar:
  - { ozellik: İyot sayısı, degerler: ["4", "3"] }
  - { ozellik: Dolaşımdaki pay, degerler: ["%93", "%7"] }
  - { ozellik: Plazma düzeyi, degerler: ["8 µg/dL (80 ng/mL)", "0,15 µg/dL (1,5 ng/mL)"] }
  - { ozellik: Güç, degerler: ["1 kat", "T₄'ün 4 katı"] }
  - { ozellik: Kanda kalma süresi, degerler: [Daha uzun, Daha kısa] }
  - { ozellik: Reseptöre ilgi, degerler: [Daha az, En yüksek] }
```

Bez en çok T₄ üretir, dokuda asıl çalışan ise T₃'tür. Hedef dokuda **deiyodinaz** T₄'ten bir iyot koparır ve onu T₃'e çevirir. Tiroksinin hemen hemen tamamı bu yolla dönüşür. T₄'ü kanda dolaşan yedek, T₃'ü iş gören biçim olarak düşünebilirsin.

## Tiroit hormonları ne yapar?

### Hücrede

Reseptörleri çekirdektedir ve DNA'ya bağlı proteinlerdir. Hormon difüzyonla ya da taşınarak hücreye girer. Mitokondride ve çekirdekte bağlanır.

```akis
baslik: Reseptörden yanıta
yon: dikey
dugumler:
  - ad: Hormon hücreye girer
    not: difüzyon veya taşınma
    ok: bağlanır
  - ad: Mitokondri ve çekirdek reseptörü
    not: mitokondride ATP üretimi artar
    ok: çekirdekte
  - ad: HRE'ye bağlanma
    not: DNA'daki hormon yanıt bölgesi
    ok: gen etkinleşir
  - ad: mRNA yapımı
    ok: translasyon
  - ad: Enzim sentezi ve hücre yanıtı
```

Sonuç olarak pek çok genin transkripsiyonu artar ve tüm vücutta işlevsel etkinlik yükselir.

### Vücudun bütününde

**Bazal metabolizma hızı** artar. Mitokondrilerin sayısı, büyüklüğü, yüzey alanı ve etkinliği çoğalır. Hücre zarında iyonların aktif taşınması artar. Vücut ısısı ve ısı kaybı yükselir, beden ağırlığı azalabilir. Protein hem daha hızlı yapılır hem daha hızlı yıkılır. **Büyüme hızı** artar, tiroit hormonları büyüme hormonu ve somatomedinlerle sinerjik çalışır. Enzim etkinliği yükseldiği için **vitamin ihtiyacı** da artar.

| Alan | Etki |
|---|---|
| **Karbonhidrat** | Hücrelerin glikoz alımı, glikoliz, glikoneogenez, glikoz emilimi ve insülin salgısı artar |
| **Yağ** | Lipoliz artar, plazmada serbest yağ asidi yükselir, oksidasyonu artar. Plazma kolesterolü, fosfolipit ve trigliserit **azalır** |
| **Dolaşım** | Kan akımı, kalp debisi, kalp hızı ve atım gücü artar. Sistolik basınç artar, **diyastolik basınç azalır**, nabız basıncı büyür |
| **Solunum** | Derinlik ve hız artar |
| **Sindirim** | Salgı hızı ve motilite artar |
| **Kas** | Güçte artış ya da azalma, yüksek frekanslı titreme (tremor) |
| **Sinir sistemi** | Uyarılma, sinirlilik, anksiyete, yorgunluğa rağmen uykusuzluk. Fetal dönemde ve doğumdan sonraki birkaç yılda beynin gelişmesini sağlar |
| **Endokrin** | Bez etkinlikleri ve dokuların hormon ihtiyacı artar |

Hepsinin ortak paydası "hızlanma"dır. Yakıt daha hızlı yakılır, kalp daha hızlı atar, bağırsak daha hızlı çalışır.

## Tiroit bozuklukları

### Hipertiroidi ve hipotiroidi

Belirtileri ezberlemene gerek yok: **hipertiroidi hızlanmış**, **hipotiroidi yavaşlamış** bir metabolizmadır.

| | Hipertiroidi | Hipotiroidi |
|---|---|---|
| **Nedenler** | Otoimmünite (TSI, **Graves hastalığı**), tiroit adenomu, tiroit nodülü, hipofiz tümörü, tiroidit, T₃ ve T₄ verilmesi, ektopik tiroit dokusu | Otoimmünite, tiroidit, guatrojen ilaç ve besin, cerrahi çıkarım, radyasyon, **endemik iyot eksikliği**, idiyopatik, enzim yetersizliği, doğuştan yetmezlik ve antikorlar (**kretenizm**) |
| **Isı** | Isıya dayanıksızlık, terleme artışı | Üşüme |
| **Ağırlık** | Kilo kaybı | Kilo artışı |
| **Kalp** | Taşikardi | Bradikardi |
| **Bağırsak** | İshal | Kabızlık |
| **Kas** | Zayıflık, ellerde tremor | Güçsüzlük |
| **Sinir sistemi** | Uyarılabilirlik artışı, sinirlilik, aşırı yorgunluk, uykusuzluk | Zihinsel yavaşlık, yorgunluk, uyku hâli |
| **Tipik bulgu** | **Egzoftalmus** (gözlerin öne çıkması) | **Miksödem**; deride pullanma ve kalınlaşma, kalın ve kaba ses, saç uzamasında yavaşlama |
| **Tanı** | Plazma T₃, T₄, TSH, bazal metabolizma hızı | Aynıları ve **TRH yükleme testi** |
| **Tedavi** | Kısmi cerrahi çıkarım, radyoaktif iyot | **Tiroksin** |

```gruplandir
baslik: Hızlanan mı, yavaşlayan mı?
gruplar:
  Hipertiroidi: [Taşikardi, İshal, Terleme, Egzoftalmus]
  Hipotiroidi: [Bradikardi, Kabızlık, Üşüme, Miksödem]
```

### İyot eksikliğinde bez neden büyür?

İlk bakışta çelişkili görünür: hormon az, bez kocamandır. Yanıt geri bildirimdedir.

```akis
baslik: İyot eksikliğinden guatra
yon: dikey
dugumler:
  - ad: Yetersiz iyot
    ok: hormon yapılamaz
  - ad: T₃ ve T₄ düşer
    ok: negatif geri bildirim zayıflar
  - ad: Ön hipofiz aşırı TSH salgılar
    ok: bez sürekli uyarılır
  - ad: Tiroit hipertrofisi
    not: endemik guatr
```

TSH hücreleri büyütüp çoğaltır. Ama iyot olmadığı için bez ne kadar büyürse büyüsün yeterli hormon yapamaz ve TSH yüksek kalır. İyot yeterliyse T₃ ve T₄ hipofizi frenler, bez normal boyda kalır.

## Kalsiyum ve fosfat: nerede, ne kadar?

Kalsiyum **kas kasılmasına, pıhtılaşmaya, sinir uyarısının iletilmesine** ve başka pek çok hücresel yanıta katılır. Bu yüzden kandaki düzeyi dar sınırlar içinde tutulmalıdır.

| | Kemik | Diğer hücreler | Hücre dışı sıvı |
|---|---|---|---|
| **Kalsiyum** | %98,9 | %1 | %0,1 |
| **Fosfat** | %85 | %14-15 | %1'den az |

Plazmadaki kalsiyumun yalnızca yarısı **iyonize**, yani serbesttir. Kalanı proteine ya da anyonlara bağlıdır.

```grafik
tur: pasta
baslik: Plazma kalsiyumunun biçimleri
birim: "%"
x: ["İyonize (1,2 mmol/L)", "Proteine bağlı (1,0 mmol/L)", "Anyonlara bağlı (0,2 mmol/L)"]
seriler:
  - { ad: Pay, veri: [50, 41, 9] }
```

İnorganik fosfat hücre dışı sıvıda **HPO₄²⁻** (1,05 mmol/L) ve **H₂PO₄⁻** (0,26 mmol/L) biçimlerinde bulunur. Toplam derişim erişkinde 3-4 mg/dL, çocukta 4-5 mg/dL'dir.

:::dikkat pH artınca hangi fosfat artar?
Slaytta hücre dışı sıvının pH'sı artarsa **H₂PO₄⁻**'nin görece arttığı yazıyor. pH artınca H⁺ azaldığı için **HPO₄²⁻**'nin artması beklenir; hocana sor.
:::

### Kalsiyum düşerse, yükselirse

```karsilastir
baslik: Hipokalsemi ve hiperkalsemi
sutunlar: [Hipokalsemi, Hiperkalsemi]
satirlar:
  - { ozellik: Sinir sistemi, degerler: ["Nöron zarı Na⁺'a daha geçirgen olur, uyarılabilirlik artar", "Baskılanır, refleksler yavaşlar"] }
  - { ozellik: Kas, degerler: ["İskelet kasında tetanik kasılmalar (tetani)", "Sindirim kanalında kasılma azalır, kabızlık"] }
  - { ozellik: Diğer, degerler: ["–", "Kalpte Q-T aralığı kısalır, iştahsızlık"] }
  - { ozellik: Kritik düzeyler, degerler: ["6 mg/dL: tetani (%35 azalma); 4 mg/dL: yaşam tehlikede", "12 mg/dL üstü: hiperkalsemi; 15: bulgular belirgin; 17: CaPO₄ çökmeye başlar"] }
```

:::dikkat Sezgiye ters gelen sonuç
Kalsiyum kası kastırır, o hâlde azlığı gevşetir diye düşünebilirsin. Hücre **dışı** kalsiyum düştüğünde olan bunun tersidir: nöron zarı Na⁺'a daha geçirgen olur, sinirler kolay uyarılır ve iskelet kası **kasılı kalır**.
:::

## Kan kalsiyumunu kim yönetir?

Kalsiyum ve fosforu **D vitamini, parathormon (PTH), kalsitonin**, büyüme hormonu, glikokortikoitler ve östrojen düzenler. Asıl yükü ilk üçü taşır.

### D vitamini

D vitamini etkin hâle gelene kadar üç organdan geçer:

```akis
baslik: D vitamininin etkinleşmesi
yon: dikey
dugumler:
  - ad: Deri
    not: güneş ışığı (UVB) ile kolekalsiferol (vitamin D₃) oluşur, besinle de alınır
    ok: kana geçer
  - ad: Karaciğer
    not: 25-hidroksikolekalsiferol
    ok: kana geçer
  - ad: Böbrek
    not: 1,25-dihidroksikolekalsiferol, etkin biçim
    ok: PTH ve Ca²⁺ düzeyi denetler
  - ad: Bağırsak ve kemik
```

Son basamak böbrektedir. Hızını **PTH** ve Ca²⁺ düzeyi ayarlar, fosfor da etkilidir. Oluşan 1,25-(OH)₂D₃ hem böbrekteki enzimi hem de PTH salgısını baskılayarak kendi yapımını frenler. Karaciğerdeki basamak da ürünü tarafından baskılanır.

**Bağırsaktaki etkileri:** Epitel hücresinde Ca²⁺ bağlayan protein olan **kalbindin D** yapımını artırır. Fırça kenarda Ca²⁺ ile uyarılan **ATPaz** ve hücrede **alkalen fosfataz** oluşumunu sağlar. Fosfat emilimini de doğrudan ya da dolaylı artırır.

```svg
baslik: Bağırsak hücresinde kalsiyum emilimi
aciklama: D vitamini çekirdeği uyarıp kalbindin yaptırır. Kalsiyum kanaldan girer, kalbindinle taşınır, kan yüzünden sodyum değişimi ve ATPaz ile çıkar.
kod: |
  <svg viewBox="0 0 520 370">
    <defs><marker id="p12c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
    <rect x="0" y="0" width="110" height="370" fill="var(--c3-soft)"/><rect x="420" y="0" width="100" height="370" fill="var(--c4-soft)"/>
    <rect x="115" y="38" width="300" height="250" rx="16" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2.5"/>
    <ellipse cx="262" cy="98" rx="92" ry="42" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <rect x="102" y="212" width="26" height="36" rx="6" fill="var(--c5)"/>
    <rect x="402" y="170" width="26" height="34" rx="6" fill="var(--c2)"/><rect x="402" y="224" width="26" height="34" rx="6" fill="var(--c4)"/>
    <g fill="none" stroke="var(--ink)" stroke-width="2.4">
      <path d="M262 140 V196" marker-end="url(#p12c)" stroke-dasharray="6 5"/>
      <path d="M58 230 H98" marker-end="url(#p12c)"/><path d="M132 230 H186" marker-end="url(#p12c)"/>
      <path d="M340 222 L396 190" marker-end="url(#p12c)"/><path d="M340 236 L396 241" marker-end="url(#p12c)"/>
      <path d="M430 187 H458" marker-end="url(#p12c)"/><path d="M430 241 H458" marker-end="url(#p12c)"/>
      <path d="M58 322 H455" marker-end="url(#p12c)" class="anim-akis" stroke-dasharray="9 7"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="55" y="24" font-weight="700">Lümen</text><text x="265" y="24" font-weight="700">Epitel hücresi</text><text x="470" y="24" font-weight="700">Kan</text>
      <text x="262" y="92">1,25-(OH)₂D₃</text><text x="262" y="114" font-size="15">mRNA, protein yapımı</text>
      <text x="262" y="222" font-weight="700">kalbindin</text><text x="262" y="243">+ Ca²⁺</text>
      <text x="32" y="235">Ca²⁺</text><text x="480" y="193">Ca²⁺</text><text x="480" y="247">Ca²⁺</text>
      <text x="394" y="166" font-size="15" text-anchor="end">Na⁺ değişimi</text><text x="394" y="272" font-size="15" text-anchor="end">ATPaz</text>
      <text x="32" y="328">Ca²⁺</text><text x="265" y="312" font-size="15">hücrelerin arasından (paraselüler)</text>
      <text x="265" y="355" font-size="15" fill="var(--ink-2)">Hücre içinden geçen yol: transselüler</text>
    </g>
  </svg>
```

Hücre içindeki serbest Ca²⁺ yalnızca 100 nM'dir. Lümende yaklaşık 1 mM, kanda 1,2 mM bulunur. Kalsiyum hücreye kolay girer ama kana çıkarken derişim farkına karşı itilir. Bu yüzden çıkışta taşıyıcı ve enerji gerekir.

### Parathormon (PTH)

Paratiroit bezleri dört parçadır ve tiroidin **arka yüzünde** bulunur. PTH peptit yapıdadır, kemik oluşumunda önemli rol oynar ve kan kalsiyumunu sabit tutar. Salınımı iyonize kalsiyumla **ters** çalışır: iyonize Ca²⁺ düşerse PTH artar, yükselirse azalır.

### Kalsitonin (CT)

Başlıca tiroidin **C hücrelerinde** yapılan peptit hormondur. Kan kalsiyumu **yükselince** salınır ve onu normale çeker. Kemikten kalsiyum çözülmesini engeller, böbrekten Ca ve P atılımını artırır.

```karsilastir
baslik: PTH ve kalsitonin
sutunlar: [PTH, Kalsitonin]
satirlar:
  - { ozellik: Kan Ca düzeyi, degerler: [Artar, Azalır] }
  - { ozellik: Böbrekten Ca geri emilimi, degerler: [Artar, Azalır] }
  - { ozellik: İdrarla Ca atılması, degerler: [Azalır, Artar] }
  - { ozellik: Osteoklast etkinliği, degerler: [Artar, Azalır] }
  - { ozellik: Osteoblast etkinliği, degerler: [Azalır, Artar] }
  - { ozellik: D hormonu sentezi, degerler: [Artar, Azalır] }
```

### Üç hormon birlikte

| Hormon | Kan Ca'yı | Nasıl? |
|---|---|---|
| **PTH** | Yükseltir | Kemikten çözülmeyi ve böbrekten geri emilimi artırır |
| **D hormonu** | Yükseltir | Bağırsaktan emilimi artırır |
| **Kalsitonin** | Düşürür | Kemik yıkımını (rezorpsiyon) engeller |

```adimlar
baslik: Kan kalsiyumu dengelenirken
adimlar:
  - ad: Ca²⁺ düşer
    metin: "Paratiroit bezleri uyarılır, **PTH** salınır."
  - ad: PTH üç yerde etki eder
    metin: "Kemikten Ca²⁺ salınımı ve böbrekte Ca²⁺ tutulumu artar. Böbrekte **etkin D vitamini** yapılır, bağırsaktan Ca²⁺ tutulumu artar. Düzey yükselir."
  - ad: Ca²⁺ yükselir
    metin: "Tiroidin C hücreleri uyarılır, **kalsitonin** salınır."
  - ad: Kalsitonin tersini yapar
    metin: "Kemiğe Ca²⁺ çökmesi artar, bağırsak ve böbrekte tutulum azalır. Düzey normale döner."
```

:::ozet Bölümün özü
TSH bezi hem çalıştırır hem büyütür. Peroksidaz hormon yapımının üç basamağını yürütür. Dolaşımda T₄, dokuda T₃ öndedir. İyot eksikliğinde artan TSH guatr yapar. Kan kalsiyumunu PTH ve D hormonu yükseltir, kalsitonin düşürür. Hipokalsemi tetani, hiperkalsemi sinir sisteminde baskılanma yapar.
:::
