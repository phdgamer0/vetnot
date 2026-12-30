---
baslik: Kas bilgisi ve baş kasları
ozet: Kas tipleri, kasların adlandırılması, kaslara yardımcı oluşumlar, türlere göre yüzeysel kaslar, yüz ve çiğneme kasları.
grup: Myologia
sure: 40
slaytlar: "425-462"
hedefler:
  - İskelet, organ ve kalp kasını renk, çizgi ve istem yönünden ayırabilmek
  - Bir kasın adından yerini, biçimini ya da görevini çıkarabilmek
  - Kaslara yardımcı altı oluşumu görevleriyle sayabilmek
  - Karnivor, Equidae ve ruminantta yüzeyden görülen kasları bölge bölge tanıyabilmek
  - Dudak, yanak ve göz kapağı kaslarının ne yönde çektiğini açıklayabilmek
  - Beş çiğneme kasını sinirleri ve görevleriyle yazabilmek
---

## Üç tip kas

Kas bilgisine **myologia** denir. Vücuttaki kaslar biçim, çalışma ve yapı yönünden üç gruba ayrılır: **iskelet kası**, **organ kası** ve **kalp kası**. Üçünü ayırmak için üç soru yeter: Rengi ne? Çizgili mi, düz mü? İsteğinle çalışıyor mu?

```svg
baslik: Üç kas tipi yan yana
aciklama: İskelet ve kalp kası çizgilidir, organ kası düzdür. İstemli çalışan yalnız iskelet kasıdır.
kod: |
  <svg viewBox="0 0 520 196">
    <defs>
      <pattern id="k15cizgi" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1.5 0V8" stroke="var(--c4)" stroke-width="2" opacity=".75"/></pattern>
    </defs>
    <g stroke="var(--c4)" stroke-width="2.5">
      <rect x="14" y="24" width="144" height="24" rx="6" fill="var(--c4-soft)"/><rect x="14" y="54" width="144" height="24" rx="6" fill="var(--c4-soft)"/><rect x="14" y="84" width="144" height="24" rx="6" fill="var(--c4-soft)"/>
      <rect x="14" y="24" width="144" height="24" rx="6" fill="url(#k15cizgi)"/><rect x="14" y="54" width="144" height="24" rx="6" fill="url(#k15cizgi)"/><rect x="14" y="84" width="144" height="24" rx="6" fill="url(#k15cizgi)"/>
    </g>
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M188 38 C222 20 262 20 296 36 C262 52 222 52 188 38Z"/><path d="M224 64 C258 46 298 46 332 62 C298 80 258 80 224 64Z"/><path d="M188 92 C222 74 262 74 296 90 C262 108 222 108 188 92Z"/>
    </g>
    <g stroke="var(--c4)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M364 26 H508 V50 H454 L474 86 H508 V110 H364 V86 H430 L410 50 H364Z" fill="var(--c4-soft)"/>
      <path d="M364 26 H508 V50 H454 L474 86 H508 V110 H364 V86 H430 L410 50 H364Z" fill="url(#k15cizgi)"/>
    </g>
    <g fill="var(--ink)" text-anchor="middle" font-size="16">
      <text x="86" y="140" font-weight="700">İskelet kası</text><text x="260" y="140" font-weight="700">Organ kası</text><text x="436" y="140" font-weight="700">Kalp kası</text>
      <text x="86" y="162">kırmızı, çizgili</text><text x="260" y="162">soluk, düz</text><text x="436" y="162">kırmızı, çizgili</text>
      <text x="86" y="184" fill="var(--ink-2)">istemli</text><text x="260" y="184" fill="var(--ink-2)">istemsiz</text><text x="436" y="184" fill="var(--ink-2)">istemsiz</text>
    </g>
  </svg>
```

```karsilastir
baslik: Kas tiplerini ayıran özellikler
sutunlar: [İskelet kası, Organ kası, Kalp kası]
satirlar:
  - { ozellik: Renk, degerler: [Kırmızı, Soluk, Kırmızı] }
  - { ozellik: Yapı, degerler: [Çizgili, Düz, Çizgili] }
  - { ozellik: Çalışma, degerler: [İstemli, İstemsiz, İstemsiz] }
  - { ozellik: Yeri, degerler: ["Genellikle iki kemik arasına gerilidir", "Boşluklu organlar, kan damarlarının duvarı, bazı salgı bezleri, göz yuvarlağı, kıl kökleri", "Kalp"] }
```

Kalp kası iki grubun karışımı gibidir: iskelet kası gibi kırmızı ve çizgilidir, organ kası gibi istemsiz çalışır.

Kuralların istisnası da var. Bazı iskelet kaslarının **iskeletle bağlantısı yoktur** ama yine istemli çalışırlar: m. orbicularis oris (dudakları çevreleyen kas), m. sphincter ani externus (anüsün dış büzücü kası) ve dilin iç kasları. Organ kaslarından m. rectococcygeus ise tersine, iskelete bağlanır.

:::dikkat M. retractor penis istemli mi?
Slaytta organ kaslarının altında m. retractor penis için "istemli" yazıyor. Düz kas istemsiz çalıştığına göre bu kasın da istemsiz olması beklenir; hocana sor.
:::

## İskelet kasının bölümleri ve biçimi

İskelet kasları hareketi sağlar ve istemli çalışır. Uzun bir kasta üç bölüm ayırt edilir:

| Bölüm | Türkçesi | Ne demek? |
|---|---|---|
| **Caput** | Baş | **Origo**: kasın başladığı nokta |
| **Venter** | Gövde | Kasın orta kısmı |
| **Cauda** | Kuyruk | **Insertio**: kasın sonlandığı nokta |

```svg
baslik: Bir iskelet kasının bölümleri
aciklama: Kas origo'dan başlar, venter'de genişler, eklemi aşar ve insertio'da sonlanır.
kod: |
  <svg viewBox="0 0 520 268">
    <g stroke="var(--ink-2)" stroke-width="2.5" fill="var(--surface-2)">
      <rect x="14" y="186" width="250" height="26" rx="13"/>
      <rect x="272" y="186" width="230" height="26" rx="13" transform="rotate(-24 284 199)"/>
      <circle cx="272" cy="198" r="19"/>
    </g>
    <path d="M46 186 C64 166 78 154 96 144 C150 108 232 92 290 112 C318 122 334 142 350 162" fill="none" stroke="var(--ink-2)" stroke-width="7" stroke-linecap="round"/>
    <path d="M88 150 C136 92 244 78 306 118 C268 150 156 168 88 150Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3" stroke-linejoin="round"/>
    <g fill="none" stroke="var(--c4)" stroke-width="1.8" opacity=".7"><path d="M104 148 C150 108 240 96 294 118"/><path d="M112 150 C164 126 240 114 288 122"/></g>
    <circle cx="46" cy="187" r="7" fill="var(--c5)"/><circle cx="351" cy="164" r="7" fill="var(--c2)"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M62 60 V128 L84 146"/><path d="M196 44 V88"/><path d="M366 60 V104 L320 122"/></g>
    <g fill="var(--ink)" font-size="16">
      <text x="62" y="34" text-anchor="middle" font-weight="700">Caput</text><text x="62" y="53" text-anchor="middle" fill="var(--ink-2)">baş</text>
      <text x="196" y="18" text-anchor="middle" font-weight="700">Venter</text><text x="196" y="37" text-anchor="middle" fill="var(--ink-2)">gövde</text>
      <text x="366" y="34" text-anchor="middle" font-weight="700">Cauda</text><text x="366" y="53" text-anchor="middle" fill="var(--ink-2)">kuyruk</text>
      <text x="16" y="236" font-weight="700">Origo</text><text x="16" y="256">kasın başladığı yer</text>
      <text x="504" y="206" text-anchor="end" font-weight="700">Insertio</text><text x="504" y="226" text-anchor="end">kasın sonlandığı yer</text>
      <text x="272" y="244" text-anchor="middle" fill="var(--ink-2)">eklem</text>
    </g>
  </svg>
```

Bundan sonra her kas için dört soru soracağız: Nereden başlar (**origo**)? Nerede biter (**insertio**)? Ne yapar (**fonksiyon**)? Hangi sinirle çalışır (**innervasyon**)?

Biçimlerine göre iskelet kasları üç gruptur:

- **Uzun kaslar (musculi longi):** İğ biçimlidir (fusiform). Ortası geniş, uçları dardır. Örnek: m. extensor carpi radialis.
- **Yassı kaslar (musculi plani):** Zar gibi incedir (membranöz) ve geniş yüzeylere tutunur. Örnek: üçgen (m. triangularis), dörtgen (m. quadratus) ve testere biçimli (m. serratus) kaslar.
- **Kısa kaslar (musculi breves):** Küçüktür, kısa mesafede hareket sağlar. Örnek: dairesel kas (m. orbicularis). Slaytta yassı kasların üç örneği burada da yinelenir.

## Kas adı nasıl okunur?

Latince kas adı bir etikettir: kasın yerini, biçimini ya da işini söyler. Etiketi okumayı öğrenirsen ezber yükün azalır. Adlandırmada **yedi ölçüt** kullanılır:

| Ölçüt | Adda geçen sözcük | Örnek |
|---|---|---|
| **Liflerin seyri** | rectus: düz, transversus: enine, obliquus: eğik | M. rectus abdominis, m. transversus abdominis, m. obliquus abdominis |
| **Yerleştiği yer** | temporalis: şakak, pectoralis: göğüs | M. temporalis, m. pectoralis |
| **Büyüklük** | major: büyük, minor: küçük | M. rectus capitis dorsalis major |
| **Uzunluk** | longus: uzun, brevis: kısa | M. extensor carpi radialis longus |
| **Baş (origo) sayısı** | quadriceps: dört başlı | M. quadriceps femoris |
| **Biçim** | trapezius: trapez biçimli | M. trapezius |
| **Başlama ve bitiş yeri** | sternohyoideus: sternum'dan os hyoideum'a | M. sternohyoideus |

Bir adda birkaç ölçüt birleşebilir. "M. rectus capitis dorsalis major" adını parçalayalım: lifleri düz (rectus), başa ait (capitis), sırt tarafında (dorsalis), büyük olanı (major).

```esles
baslik: Ad sana ne söylüyor?
ciftler:
  - [M. transversus abdominis, Lifleri enine uzanır]
  - [M. quadriceps femoris, Dört ayrı başla başlar]
  - [M. trapezius, Biçimi trapeze benzer]
  - [M. sternohyoideus, Sternum'dan başlar ve os hyoideum'a tutunur]
  - [M. temporalis, Şakak bölgesindedir]
  - [M. obliquus abdominis, Lifleri çapraz uzanır]
```

## Göreve göre adlar

Aynı hareketi destekleyen kaslar **sinerjist**, birbirine zıt hareket yapanlar **antagonisttir**. En bilinen antagonist çift m. biceps brachii ile m. triceps brachii'dir: biri büker, öteki açar.

```svg
baslik: Antagonist iki kas aynı eklemi zıt yönde çalıştırır
aciklama: Flexor eklem açısını küçültür, extensor büyütür. Soluk çizilen kas o sırada karşı taraftaki antagonisttir.
kod: |
  <svg viewBox="0 0 520 292">
    <defs><marker id="k15ok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round">
      <rect x="118" y="44" width="24" height="142" rx="12"/><path d="M150 174 C160 174 166 186 160 196 L134 214 L30 150 C20 142 26 126 40 130 L128 182Z"/>
      <rect x="376" y="44" width="24" height="142" rx="12"/><path d="M408 172 C418 174 420 188 412 196 L386 216 L300 258 C288 262 280 248 290 240 L382 186Z"/>
    </g>
    <path d="M154 54 C168 96 168 138 160 176" fill="none" stroke="var(--line)" stroke-width="12" stroke-linecap="round"/><path d="M368 54 C350 92 348 138 362 178" fill="none" stroke="var(--line)" stroke-width="12" stroke-linecap="round"/>
    <path d="M112 52 C78 84 74 130 96 168" fill="none" stroke="var(--c2)" stroke-width="22" stroke-linecap="round"/><path d="M408 54 C434 92 432 140 412 178" fill="none" stroke="var(--c4)" stroke-width="20" stroke-linecap="round"/>
    <g fill="none" stroke="var(--accent)" stroke-width="3"><path d="M26 206 C6 186 2 166 10 146" marker-end="url(#k15ok)"/><path d="M286 206 C270 220 262 238 264 256" marker-end="url(#k15ok)"/></g>
    <g fill="var(--ink)" font-size="16" text-anchor="middle">
      <text x="130" y="22" font-weight="700">Flexor kasılır</text><text x="388" y="22" font-weight="700">Extensor kasılır</text>
      <text x="38" y="78">M. biceps</text><text x="38" y="97">brachii</text>
      <text x="482" y="108">M. triceps</text><text x="482" y="127">brachii</text>
      <text x="130" y="280">açı küçülür: bükülme</text><text x="398" y="280">açı büyür: açılma</text>
    </g>
  </svg>
```

| Görev adı | Ne yapar? | Örnek |
|---|---|---|
| **Flexor** (bükücü) | Eklem açısını küçültür | M. flexor carpi radialis |
| **Extensor** (açıcı) | Eklem açısını büyütür | M. extensor digitorum |
| **Abductor** | Vücut ekseninden uzaklaştırır | M. abductor pollicis longus |
| **Adductor** | Vücut eksenine yaklaştırır | M. adductor magnus |
| **Pronator** | Avuç içini aşağı döndürür | M. pronator teres |
| **Supinator** | Avuç içini yukarı döndürür | M. supinator |
| **Constrictor** | Daraltır, sıkar | M. constrictor pharyngis |
| **Dilatator** | Genişletir | M. dilatator naris |
| **Levator** | Yukarı kaldırır | M. levator scapulae |
| **Depressor** | Aşağı indirir | M. depressor anguli oris |
| **Retractor** | Geri çeker | M. retractor bulbi |
| **Protractor** | İleri çeker | M. protractor pterygoideus |
| **Detrusor** | Yerinden atar, iter | M. detrusor vesicae |
| **Sphincter** | Büzer, daraltır | M. sphincter ani externus |
| **Compressor** | Sıkıştırır | M. compressor naris |
| **Cremaster** | Yukarı çeker, asar | M. cremaster |
| **Erector** | Kaldırır, dik tutar | M. erector spinae |
| **Corrugator** | Buruşturur, kırıştırır | M. corrugator supercilii |
| **Rotator** | Eksen etrafında döndürür | Mm. rotatores |

```esles
baslik: Her görevin tersini bul
ciftler:
  - [Flexor, Extensor]
  - [Abductor, Adductor]
  - [Pronator, Supinator]
  - [Constrictor, Dilatator]
  - [Levator, Depressor]
  - [Retractor, Protractor]
```

:::onemli Bu sözlük bütün bacak kaslarında işine yarar
Flexor ile extensor'u, abductor ile adductor'u karıştırmazsan bacak kaslarının çoğunun işini adından çıkarırsın. M. extensor carpi radialis, karpusu (carpi) açan (extensor), radius tarafındaki (radialis) kastır.
:::

## Kaslara yardımcı oluşumlar

Kas tek başına çalışmaz. Çevresindeki altı oluşum hem hareketi kolaylaştırır hem kası korur: **fascia**, **bursa synovialis**, **vagina synovialis tendinis**, **vagina fibrosa tendinis**, **tendo** ve **trochlea muscularis**.

### Fascia

**Fascia** (kas zarı) beyaz renklidir, damar ve sinir bakımından fakirdir. Kasları sarıp yerinde tutar, liflerin kopmasını engeller. Tendoları desteklemek için halka biçimli dar bağlar (**retinaculum**) ve lifli kiriş kılıfları (vagina fibrosa tendinis) oluşturur.

| Çeşidi | Konumu | Slayttaki örnekler |
|---|---|---|
| **Fascia superficialis** | Yüzeysel | Fascia masseterica, fascia temporalis |
| **Fascia profunda** | Derin | Fascia cervicalis, fascia thoracolumbalis, tunica flava abdominis |

Slayt fascia masseterica ile fascia temporalis'i yüzeysel fasyaya örnek veriyor. İkisinin derin fasyadan sayılması beklenir; hocana sor.

### Bursa ve kiriş kılıfları

**Bursa synovialis** (sıvı yastığı) kas ile kemik gibi sert bir yapının arasına yerleşir. İçindeki **synovia** sıvısı sürtünmeyi azaltır. Duvarı iki katlıdır: dışta membrana fibrosa, içte membrana synovialis. Yerine göre üç adı vardır: bursa synovialis **subcutanea** deri altında, **submuscularis** kas altında, **subligamentosa** bağ (ligamentum) altında bulunur.

Bursa yanlara ve uzunlamasına büyüyüp tendoyu sararsa **vagina synovialis tendinis** (kiriş kılıfı) olur. Kılıfın üst uçları birleşerek **mesotendineum**'u oluşturur; tendo buradan beslenir. Kiriş kılıfının iltihabına **tendovaginitis** denir.

**Vagina fibrosa tendinis** (lifli kiriş kılıfı) daha dıştadır. Fasyanın kemiğe tutunmasıyla oluşan bu kın, tendoyu yerinde tutar.

```svg
baslik: Bursa ile kiriş kılıfının enine kesiti
aciklama: Bursa tendo ile kemik arasında yastık gibi durur. Vagina synovialis tendoyu çepeçevre sarar, vagina fibrosa ikisini birden kemiğe bağlar.
kod: |
  <svg viewBox="0 0 520 318">
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5"><path d="M10 270 V226 C60 204 180 204 236 226 V270Z"/><path d="M284 270 V226 C330 208 460 208 510 226 V270Z"/></g>
    <ellipse cx="123" cy="194" rx="82" ry="17" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
    <ellipse cx="123" cy="154" rx="62" ry="22" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2.5"/>
    <path d="M312 216 V154 C312 84 482 84 482 154 V216" fill="none" stroke="var(--c3)" stroke-width="9"/>
    <ellipse cx="397" cy="157" rx="66" ry="45" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
    <path d="M397 201 V176" stroke="var(--c5)" stroke-width="9"/>
    <ellipse cx="397" cy="154" rx="42" ry="25" fill="var(--surface)" stroke="var(--c5)" stroke-width="3"/>
    <ellipse cx="397" cy="154" rx="37" ry="20" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2.5"/>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M58 104 L72 180"/><path d="M322 80 L340 102"/><path d="M462 80 L440 122"/><path d="M399 194 L436 288"/></g>
    <g fill="var(--ink)" font-size="16">
      <text x="123" y="22" text-anchor="middle" font-weight="700">Bursa synovialis</text><text x="123" y="43" text-anchor="middle" fill="var(--ink-2)">yastık gibi araya girer</text>
      <text x="397" y="22" text-anchor="middle" font-weight="700">Kiriş kılıfları</text>
      <text x="123" y="159" text-anchor="middle">tendo</text><text x="397" y="159" text-anchor="middle">tendo</text>
      <text x="58" y="97" text-anchor="middle">synovia</text>
      <text x="123" y="254" text-anchor="middle">kemik</text><text x="330" y="254" text-anchor="middle">kemik</text>
      <text x="314" y="54" text-anchor="middle">vagina</text><text x="314" y="73" text-anchor="middle">fibrosa</text><text x="468" y="54" text-anchor="middle">vagina</text><text x="468" y="73" text-anchor="middle">synovialis</text>
      <text x="436" y="306" text-anchor="middle">mesotendineum</text>
    </g>
  </svg>
```

### Tendo ve trochlea

**Tendo** (kiriş) kasın kuvvetini kemiğe iletir. **Trochlea muscularis** (kas makarası), kasın keskin biçimde yön değiştirdiği yerde bulunur ve kası kasılırken yerinde tutar. Örneği m. obliquus dorsalis'in geçtiği **foveola trochlearis** bölgesidir.

```gruplandir
baslik: Hangi yardımcı oluşum?
gruplar:
  Bursa synovialis: [Kas ile kemik arasında yastık, "Subcutanea, submuscularis ve subligamentosa çeşitleri"]
  Vagina synovialis tendinis: [Mesotendineum'u oluşturur, İltihabına tendovaginitis denir]
  Vagina fibrosa tendinis: [Fasyanın kemiğe tutunmasıyla oluşan kın]
  Trochlea muscularis: [Keskin yön değişiminde kası yerinde tutar, M. obliquus dorsalis'in makarası]
```

## Kas grupları ve çalışma yöntemi

Önce haritayı gör, sonra ayrıntıya in. İskelete bağlı kaslar şu gruplarda incelenir:

```agac
baslik: İskelet sistemine ait kas grupları
kok:
  ad: İskelet kasları
  alt:
    - ad: Baş kasları
      not: Musculi capitis
      alt:
        - { ad: Çiğneme kasları, not: Mm. masticatores }
        - { ad: Yüz kasları, not: Mm. faciales }
        - { ad: Göz kasları }
        - { ad: Dil ve ağız çevresi kasları }
    - ad: Boyun kasları
      not: Musculi colli
      alt: [ { ad: Yüzeysel kaslar }, { ad: Derin kaslar }, { ad: Hyoid kasları } ]
    - ad: Gövde kasları
      alt:
        - { ad: Sırt kasları, not: Mm. dorsi }
        - { ad: Göğüs kasları, not: Mm. thoracis }
        - { ad: Karın kasları, not: Mm. abdominis }
    - ad: Ön bacak kasları
      not: Mm. membri thoracici
      alt: [ { ad: Omuz kasları }, { ad: Kol kasları }, { ad: Ön kol kasları } ]
    - ad: Arka bacak kasları
      not: Mm. membri pelvini
      alt: [ { ad: Kalça kasları }, { ad: Uyluk kasları }, { ad: Bacak kasları } ]
    - ad: Solunum kasları
      not: Mm. respiratorii
      alt: [ { ad: İnspirasyon kasları }, { ad: Ekspirasyon kasları } ]
    - ad: Kuyruk kasları
      not: Mm. caudae
```

```adimlar
baslik: Kaslara nasıl çalışılır?
adimlar:
  - ad: Yüzeysel kasları tanı
    metin: "Önce dışarıdan görülen kasları resim, maket ya da model üzerinde incele. Temel yapı böyle oturur."
  - ad: Bölgelere ayır
    metin: "Kasları bulundukları bölgeye göre grupla. Liste yerine **bölge** ezberlenir."
  - ad: Origo ve insertio'yu gözünle öğren
    metin: "Bütün başlangıç ve bitiş noktalarını sözle ezberlemek zordur. Kasın genel biçimini sık sık tekrar et, görsel belleğin yer etsin."
  - ad: Özel gruplara ağırlık ver
    metin: "Karın kasları, **sulcus jugularis** kasları ve **tendo calcaneus communis** ayrıntılı çalışılmalı. Sorular ve klinik uygulama bu gruplarda yoğunlaşabilir."
  - ad: Her gün tekrar ve tahmin
    metin: "Kasın biçimine bakıp adını tahmin et. Unuttuklarını yeniden gözden geçir."
  - ad: Hedefini sınırla
    metin: "Yüzlerce kasın ayrıntısı yerine, ders ve genel hekimlik için **yaklaşık 90 kası** öğrenmek yeterlidir. Öğrendiğini başkasına anlatmak ya da birlikte çalışmak kalıcılığı artırır."
```

## Yüzeysel kaslar: karnivor, Equidae, ruminant

Deriyi ve yüzeysel fasyayı kaldırınca ne görürsün? Üç türün yüzeysel kaslarını bölge bölge yan yana koyalım. Tabloda "m. trapezius (iki parça)" yazan yerde pars cervicalis ve pars thoracica'yı düşün.

```karsilastir
baslik: Yüzeyden görülen kaslar
sutunlar: [Karnivor (köpek), Equidae (at), Ruminant (sığır)]
satirlar:
  - { ozellik: Baş, degerler: ["M. masseter", "M. caninus, m. masseter", "M. levator nasolabialis, m. malaris, m. masseter, m. parotidoauricularis"] }
  - { ozellik: Boynun altı ve yanı, degerler: ["M. sternooccipitalis, m. sternohyoideus, m. cleidocervicalis, m. cleidobrachialis, m. omotransversarius", "M. sternomandibularis, m. brachiocephalicus (m. cleidocephalicus), m. omotransversarius", "M. sternomandibularis, m. brachiocephalicus (m. cleidooccipitalis ve m. cleidomastoideus), m. omotransversarius"] }
  - { ozellik: Boynun üstü ve sırt, degerler: ["M. trapezius (iki parça), m. serratus ventralis cervicis, m. latissimus dorsi", "M. trapezius (iki parça), m. rhomboideus cervicis, m. splenius capitis, m. serratus ventralis cervicis, m. latissimus dorsi", "M. trapezius (iki parça), m. latissimus dorsi"] }
  - { ozellik: Omuz ve kol, degerler: ["M. supraspinatus, m. infraspinatus, m. deltoideus (pars scapularis ve pars acromialis), m. triceps brachii (caput longum ve laterale), m. brachialis", "M. subclavius, m. supraspinatus, m. deltoideus, m. triceps brachii (caput longum ve laterale), m. brachialis", "M. deltoideus, m. triceps brachii, m. brachialis"] }
  - { ozellik: Ön kol, degerler: ["M. extensor carpi radialis, m. extensor digitorum communis", "M. extensor carpi radialis, m. extensor digitorum communis, m. extensor carpi ulnaris", "M. extensor carpi radialis, m. extensor digitorum communis, m. extensor digitorum lateralis, m. extensor carpi ulnaris, m. flexor carpi ulnaris"] }
  - { ozellik: Göğüs ve karın, degerler: ["M. pectoralis profundus, m. obliquus externus abdominis, m. obliquus internus abdominis, m. rectus abdominis", "M. pectoralis profundus, m. serratus ventralis thoracis, m. serratus dorsalis caudalis, mm. intercostales externi, m. obliquus externus abdominis", "M. pectoralis profundus, m. serratus ventralis thoracis, m. serratus dorsalis caudalis, mm. intercostales externi, m. obliquus externus abdominis, m. obliquus internus abdominis"] }
  - { ozellik: Kalça ve uyluk, degerler: ["M. gluteus medius, m. gluteus superficialis, m. tensor fasciae latae, m. sartorius, m. biceps femoris, m. semitendinosus", "M. gluteus medius, m. gluteus superficialis, m. tensor fasciae latae, m. biceps femoris, m. semitendinosus, fascia lata", "M. gluteus medius, m. gluteobiceps, m. tensor fasciae latae, m. semitendinosus, fascia lata"] }
  - { ozellik: Bacak, degerler: ["Slaytta işaretlenmemiş", "M. extensor digitorum longus, m. gastrocnemius", "M. extensor digitorum longus, m. peroneus longus, m. flexor digitorum superficialis, m. flexor digitorum profundus, fascia cruris"] }
```

Türü ele veren dört ipucu var:

- **M. gluteobiceps** yalnız ruminantta görülür. Burada m. gluteus superficialis, m. biceps femoris ile birleşmiştir.
- **M. sartorius** dışarıdan yalnız karnivorda görülür.
- M. brachiocephalicus'un başa giden parçası karnivorda **m. cleidocervicalis**, ruminantta **m. cleidooccipitalis** ile **m. cleidomastoideus**'tur.
- M. sternocephalicus karnivorda **m. sternooccipitalis**, Equidae ve sığırda **m. sternomandibularis** olarak karşına çıkar.

Kasların arasında iki işaret noktası da vardır: köpekte boyun ile göğsün birleştiği yerde **manubrium sterni**, Equidae'de karın ile uyluk arasındaki deri kıvrımı **plica genus**.

Aşağıdaki şematik harita atın sol yanını gösterir. Noktalara dokunarak öğren, sonra "Kendini sına" ile adı söylenen kası bul.

```etiketli
baslik: "Equidae: yüzeysel kaslar"
svg: |
  <svg viewBox="0 0 520 396">
    <g fill="var(--surface-2)" stroke="var(--line)" stroke-width="2" stroke-linejoin="round"><path d="M160 236 C166 262 158 290 158 312 L154 346 L148 368 H168 L172 346 L176 312 L186 250Z"/><path d="M392 236 C404 262 414 280 412 300 L404 342 L400 368 H422 L426 342 L434 296 L430 250Z"/></g>
    <path d="M462 140 C492 160 498 236 486 316" fill="none" stroke="var(--ink-2)" stroke-width="13" stroke-linecap="round" opacity=".45"/>
    <path d="M92 40 C120 48 170 80 214 102 C240 114 280 124 318 118 C350 106 396 98 428 112 C450 121 462 140 466 166 C470 200 458 228 448 248 C450 264 460 278 462 292 L452 338 L454 352 L464 376 H436 L434 350 L438 300 C432 280 420 262 408 252 C396 246 386 240 378 238 C340 266 280 272 224 258 C214 264 208 278 206 294 L202 320 L198 348 L206 374 H180 L180 348 L180 318 L174 290 C168 270 158 256 146 244 C130 222 108 188 92 154 C84 146 80 140 78 132 C66 138 46 160 34 166 C22 168 14 158 18 146 C28 122 42 86 58 62 C68 48 80 40 92 40Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M80 44 L86 12 L100 42Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="64" cy="82" r="4.5" fill="var(--ink-2)"/>
    <g stroke-width="2.5" stroke-linejoin="round">
      <path d="M50 116 C58 98 74 92 86 98 C92 112 84 128 74 132 C62 134 52 128 50 116Z" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <g fill="var(--c2-soft)" stroke="var(--c2)">
        <path d="M98 58 C122 64 142 74 156 84 C162 98 166 110 172 122 L150 122 C130 110 110 88 96 72Z"/>
        <path d="M146 124 L176 126 L190 156 L180 184 L164 172Z"/>
        <path d="M152 74 C176 84 200 96 216 106 L200 158 C184 138 164 104 152 74Z"/><path d="M222 108 C240 116 264 122 286 122 L206 162Z"/>
        <path d="M94 78 C108 90 132 124 152 160 L180 218 L160 232 C140 198 114 150 90 104Z"/>
        <path d="M86 108 C108 152 134 196 156 236 L146 240 C122 206 98 164 80 132Z"/>
      </g>
      <g fill="var(--c5-soft)" stroke="var(--c5)">
        <path d="M204 164 C216 178 214 198 198 218 L182 210 C188 194 196 178 204 164Z"/>
        <path d="M218 170 C238 186 246 214 234 242 C220 252 204 248 198 236 C202 216 216 196 218 170Z"/>
        <path d="M166 242 L186 238 C190 258 190 278 188 302 L179 302 C177 282 173 260 166 242Z"/>
      </g>
      <g fill="var(--c3-soft)" stroke="var(--c3)">
        <path d="M224 158 C252 138 284 128 308 126 C298 156 270 196 246 220 C246 196 238 174 224 158Z"/>
        <path d="M208 252 C240 248 280 254 318 252 L300 264 C266 270 232 264 210 260Z"/>
        <path d="M254 224 C284 190 322 158 348 148 L374 214 L378 236 C350 250 300 252 254 246Z"/>
        <path d="M314 128 L338 124 L344 142 C324 150 300 170 282 188 L276 182 C292 164 304 146 314 128Z"/>
      </g>
      <g fill="var(--c4-soft)" stroke="var(--c4)">
        <path d="M334 118 C358 106 392 102 414 110 C406 128 392 142 374 148 L354 142 C344 138 338 130 334 118Z"/>
        <path d="M352 148 L374 154 C382 174 386 198 388 226 C372 206 358 176 352 148Z"/>
        <path d="M378 152 C398 146 410 132 420 116 C422 146 412 172 398 190Z"/>
        <path d="M426 116 C440 126 446 146 444 174 C442 204 434 230 420 248 C410 250 405 240 405 224 C404 206 401 198 403 188 C416 168 424 146 426 116Z"/>
        <path d="M440 122 C456 134 464 154 464 178 C464 206 454 230 442 248 L428 246 C442 224 448 198 448 172 C448 152 446 136 440 122Z"/>
      </g>
      <g fill="var(--c6-soft)" stroke="var(--c6)"><path d="M406 254 L418 254 C426 264 434 280 436 296 L428 292 C420 276 412 264 406 254Z"/><path d="M426 252 L446 252 C450 266 456 278 458 290 L450 290 C442 274 434 262 426 252Z"/></g>
    </g>
  </svg>
noktalar:
  - { x: 13.1, y: 28.8, ad: M. masseter, not: Mandibulayı yukarı ve öne çeker }
  - { x: 25, y: 22.5, ad: M. splenius capitis, not: Boynun üst yanında yer alır }
  - { x: 35.8, y: 27.5, ad: "M. trapezius, pars cervicalis", not: Boyundan spina scapulae'ye doğru daralan parça }
  - { x: 46.2, y: 33.5, ad: "M. trapezius, pars thoracica", not: Sırt tarafındaki parça }
  - { x: 32.7, y: 37.6, ad: M. serratus ventralis cervicis, not: M. trapezius'un altından görünür }
  - { x: 25.6, y: 39.4, ad: M. brachiocephalicus, not: Baş ile kol arasında uzanır }
  - { x: 24.2, y: 49.6, ad: M. sternomandibularis, not: Boynun alt kenarında uzanır }
  - { x: 38.3, y: 48.7, ad: M. deltoideus, not: Omuzun dış yüzü }
  - { x: 42, y: 56.3, ad: M. triceps brachii, not: Omuz ile dirsek arasını doldurur }
  - { x: 34.6, y: 68, ad: M. extensor carpi radialis, not: Ön kolun ön yüzü }
  - { x: 50, y: 40, ad: M. latissimus dorsi, not: Sırttan kola doğru daralır }
  - { x: 49.6, y: 65, ad: M. pectoralis profundus, not: Göğsün alt kenarı }
  - { x: 60.4, y: 38.4, ad: Mm. intercostales externi, not: Kaburgaların arası }
  - { x: 61.5, y: 53.5, ad: M. obliquus externus abdominis, not: Karın kaslarının en dış katı }
  - { x: 71.9, y: 31.8, ad: M. gluteus medius, not: Sağrının üstü }
  - { x: 77.3, y: 39.9, ad: M. gluteus superficialis, not: M. gluteus medius'un arkasında üçgen kas }
  - { x: 71.2, y: 45.5, ad: M. tensor fasciae latae, not: Uyluğun ön kenarı }
  - { x: 81.7, y: 48.5, ad: M. biceps femoris, not: Uyluğun dış yan yüzü }
  - { x: 87.5, y: 44.4, ad: M. semitendinosus, not: Uyluğun arka kenarı }
  - { x: 80.8, y: 67.4, ad: M. extensor digitorum longus, not: Bacağın ön yüzü }
  - { x: 84.8, y: 66.2, ad: M. gastrocnemius, not: Bacağın arka yüzü }
```

## Göz, burun ve alın kasları

Yüz kasları (**musculi faciales**) deriyi, dudakları ve göz kapaklarını oynatır, mimikleri oluşturur. En yüzeydeki deri kası **m. cutaneus faciei**'dir. Yüz kaslarının siniri ortaktır: **n. facialis** (VII). Cranial sinirler bölümünde bu sinirin bütün mimik kaslarını çalıştırdığını yeniden göreceksin.

**Alın.** M. frontalis protuberantia intercornualis'ten üst göz kapağına uzanır ve m. scutularis ile kaynaşır. M. occipitalis, epicranius'un bir bölümüdür ve fascia frontalis'te sonlanır.

**Burun.** M. nasi dört parçadır: m. transversus nasi, m. lateralis nasi, m. dilatator naris lateralis ve m. dilatator naris medialis. Son ikisinin işini adından okuyabilirsin: burun deliğini genişletirler.

**Göz çevresi.** Dört kas göz kapaklarını yönetir. Biri kapatır, üçü çeker:

```kaslar
baslik: Alın ve göz çevresi kasları
kaslar:
  - { ad: M. orbicularis oculi, fonksiyon: Göz kapaklarını daraltır, innervasyon: N. facialis, not: "Pars palpebralis göz kapaklarının içinde, pars orbitalis orbita'nın çevresinde yer alır" }
  - { ad: M. levator anguli oculi medialis, origo: Fascia frontalis, insertio: "Palpebra superior'un (üst göz kapağı) medial kesimi", fonksiyon: Üst göz kapağının medial kısmını yukarı kaldırır, innervasyon: N. facialis }
  - { ad: M. retractor anguli oculi lateralis, origo: Fascia temporalis, fonksiyon: Gözün lateral açısını geri çeker, not: Köpekte belirgindir }
  - { ad: M. malaris, fonksiyon: "Palpebra inferior'un (alt göz kapağı) ve yanak derisinin hareketinde görev alır", innervasyon: N. facialis, not: "İnce bir kastır, ruminantta daha kalındır" }
  - { ad: M. frontalis, origo: Protuberantia intercornualis, insertio: Üst göz kapağı, not: "M. scutularis ile kaynaşır. Slaytta ruminant ve domuzda çok zayıf olduğu yazıyor, aynı dersin sığır çiziminde ise alnı kaplayan geniş bir kastır; hocana sor" }
  - { ad: M. occipitalis, insertio: Fascia frontalis, not: "Epicranius'un bir bölümüdür" }
```

## Ağız ve yanak kasları

Ağız çevresindeki kaslar yeme davranışını ve mimikleri düzenler. Ezberlemek için **merkeze** ve **yönlere** bak: ortada ağzı kapatan bir halka (m. orbicularis oris), çevresinde bu halkayı yukarı, aşağı ve geriye çeken ipler vardır. Çizim şematiktir, her renkli şerit bir kasın yönünü gösterir.

```etiketli
baslik: "Equidae: baş kasları"
svg: |
  <svg viewBox="0 0 520 420">
    <path d="M396 60 C372 48 344 50 316 66 C272 84 230 112 184 150 C146 182 102 216 64 238 C44 250 34 268 34 290 C36 306 42 318 52 324 L60 334 C56 350 62 366 82 370 C104 374 128 366 152 360 L300 338 C336 336 366 322 386 296 C410 322 440 356 462 404 L514 404 V150 C482 112 440 82 396 60Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M362 62 C360 40 372 18 388 6 C400 22 406 46 402 68Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M54 326 C74 332 96 334 118 330" fill="none" stroke="var(--ink-2)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M54 274 C62 266 74 268 76 280 C76 290 64 294 56 290Z" fill="var(--ink-2)"/>
    <path d="M324 168 L206 214" stroke="var(--ink-2)" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>
    <g stroke-linejoin="round">
      <path d="M226 214 L322 172 C352 162 376 170 386 192 C394 232 382 278 342 306 C302 324 262 296 240 260Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
      <g fill="none" stroke="var(--c4)" stroke-width="1.6" opacity=".6"><path d="M250 214 C290 226 330 262 350 294"/><path d="M286 196 C322 208 356 240 372 266"/><path d="M238 236 C268 250 298 278 316 306"/></g>
      <path d="M312 86 C334 70 370 68 384 82 C388 100 366 118 342 118 C322 118 304 106 312 86Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
      <path d="M132 328 L206 256 L262 296 L246 324 L156 346Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
      <g fill="none" stroke="var(--c5)" stroke-width="1.6" opacity=".6"><path d="M150 330 L214 274"/><path d="M166 336 L236 290"/><path d="M186 338 L250 306"/></g>
    </g>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M256 334 C206 346 150 356 100 354" stroke="var(--c3)" stroke-width="11"/>
      <path d="M202 222 L88 288" stroke="var(--c6)" stroke-width="17"/>
      <path d="M250 146 C222 152 190 166 160 188" stroke="var(--c5)" stroke-width="15"/><path d="M160 188 C120 214 90 232 64 254" stroke="var(--c5)" stroke-width="5"/>
      <path d="M262 112 C232 134 204 162 180 196" stroke="var(--c2)" stroke-width="17"/><path d="M180 196 C150 220 116 242 84 262" stroke="var(--c2)" stroke-width="12"/><path d="M180 196 C160 236 140 272 120 306" stroke="var(--c2)" stroke-width="12"/>
      <path d="M252 206 C214 248 166 296 124 324" stroke="var(--c1)" stroke-width="9"/>
      <path d="M276 160 L254 192" stroke="var(--c3)" stroke-width="10"/>
      <ellipse cx="290" cy="132" rx="30" ry="22" stroke="var(--c1)" stroke-width="9"/>
      <path d="M50 306 C70 314 96 318 116 318 C126 322 126 338 112 342 C94 346 76 346 66 342" stroke="var(--c1)" stroke-width="8"/>
      <path d="M396 78 C404 118 404 160 396 200" stroke="var(--c6)" stroke-width="11"/>
      <path d="M382 292 C420 318 456 356 482 396" stroke="var(--c3)" stroke-width="20"/>
    </g>
    <ellipse cx="290" cy="132" rx="16" ry="10" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="288" cy="132" r="6" fill="var(--ink-2)"/>
  </svg>
noktalar:
  - { x: 41.5, y: 35.2, ad: M. levator nasolabialis, not: "İkiye ayrılır; üst dudağı kaldırır, burun deliğini genişletir" }
  - { x: 34.2, y: 42, ad: M. levator labii superioris, not: "Os lacrimale'den başlar, uzun bir tendoyla üst dudağa gider" }
  - { x: 33.5, y: 56.6, ad: M. caninus, not: "M. levator nasolabialis'in iki parçası arasından geçer; burun kanadını ve üst dudağı yana, aşağıya çeker" }
  - { x: 38, y: 63, ad: M. zygomaticus, not: "Crista facialis'ten ağız köşesine uzanır; köşeyi yukarı ve geriye çeker" }
  - { x: 13.5, y: 74.6, ad: M. orbicularis oris, not: Ağız açıklığını daraltan halka }
  - { x: 41.5, y: 73.5, ad: M. buccinator, not: Yanağı dişlere bastırır }
  - { x: 34, y: 82.8, ad: M. depressor labii inferioris, not: Alt dudağı aşağı çeker }
  - { x: 51, y: 42.4, ad: M. malaris, not: Alt göz kapağı ve yanak derisi }
  - { x: 61.3, y: 31.4, ad: M. orbicularis oculi, not: Göz kapaklarını daraltan halka }
  - { x: 62, y: 59.5, ad: M. masseter, not: "Çiğneme kası; mandibulayı yukarı ve öne çeker" }
  - { x: 67, y: 22.2, ad: M. temporalis, not: "Çiğneme kası; mandibulayı yukarı kaldırır" }
  - { x: 77.4, y: 33.5, ad: M. parotidoauricularis, not: Kulak tabanından aşağı uzanır }
  - { x: 83, y: 80.5, ad: M. sternomandibularis, not: "Boyundan gelir, mandibula'da sonlanır" }
```

Aynı parçayı çeken kasları yan yana koyarsan zıt çiftler ortaya çıkar:

```karsilastir
baslik: Dudakları ve ağız köşesini kim, nereye çeker?
sutunlar: [Üst dudak, Alt dudak, Ağız köşesi]
satirlar:
  - { ozellik: Yukarı, degerler: ["M. incisivus superior, m. levator nasolabialis", "M. mentalis (yukarı ve öne)", "M. zygomaticus (yukarı ve geriye)"] }
  - { ozellik: Aşağı, degerler: ["M. caninus, m. depressor labii superioris", "M. depressor labii inferioris", "M. depressor anguli oris"] }
  - { ozellik: Yana ya da geriye, degerler: ["M. levator nasolabialis ve m. caninus yana çeker", "M. incisivus inferior geri çeker", "M. buccinator geriye çeker"] }
```

M. levator labii superioris'in görevi slaytta ayrıca yazılmamış, ama adı işini söyler: üst dudağı kaldıran.

**Üst dudakta kesişme.** M. levator nasolabialis Equidae ve ruminantta ikiye ayrılır, bu ayrımın arasından **m. caninus** geçer. Ruminantta m. caninus da üçe bölünür ve en alttaki parçası ayrı bir ad alır: **m. depressor labii superioris**.

**Yanakta tahliye.** M. buccinator (pars molaris ve pars buccalis) yanağı dişlere bastırır, böylece diş ile yanak arasındaki boşlukta (vestibulum buccale) kalan yiyeceği boşaltır.

```kaslar
baslik: Ağız ve yanak kasları
kaslar:
  - { ad: M. orbicularis oris, fonksiyon: "Dudakları kapatır, ağız açıklığını daraltır", innervasyon: N. facialis (ramus buccalis), not: "Pars marginalis ağız açıklığını çevreler, pars labialis dudakları kapatır" }
  - { ad: M. incisivus superior, fonksiyon: Üst dudağı yukarı çeker, innervasyon: N. facialis, not: Slaytta belirli bir origo ve insertio verilmemiştir }
  - { ad: M. incisivus inferior, fonksiyon: Alt dudağı geri çeker, innervasyon: N. facialis, not: "M. incisivus mandibularis adıyla da geçer. Belirli bir origo ve insertio verilmemiştir" }
  - { ad: M. levator nasolabialis, origo: "Medial göz açısı; ruminant ve domuzda iki orbita'nın arası", insertio: Burun kanadı ve üst dudak, fonksiyon: "Üst dudağı yukarı kaldırır ve yana çeker, burun deliğini genişletir", not: "Equidae ve ruminantta ikiye ayrılır, aradan m. caninus geçer" }
  - { ad: M. levator labii superioris, origo: "Os lacrimale (Equidae), tuber faciale (ruminant); orbita'nın biraz önünden başlar", insertio: Üst dudak, not: "M. levator nasolabialis onu kısmen örter. Equidae'de uzun bir tendoyla sonlanır" }
  - { ad: M. caninus, origo: "Crista facialis ya da tuber maxillare (slayttaki hâliyle; tuber faciale beklenir, hocana sor)", insertio: Burun kanadının yanları ve üst dudak, fonksiyon: Burun kanadını ve üst dudağı yana ve aşağıya çeker, not: "Ruminantta üçe ayrılır, en alttaki parça m. depressor labii superioris'tir" }
  - { ad: M. depressor labii superioris, fonksiyon: Üst dudağı aşağı çeker, not: "Ruminantta m. caninus'un üç parçasından biridir" }
  - { ad: M. depressor labii inferioris, origo: "Mandibula'nın processus coronoideus'u (m. buccinator ile birlikte)", insertio: Alt dudak ve çevresindeki deri, fonksiyon: Alt dudağı aşağı çeker, not: "Karnivorda bulunmaz. Arka kısmını m. masseter örter" }
  - { ad: M. depressor anguli oris, origo: Corpus mandibulae'nin ön kenarı, insertio: M. orbicularis oris ile birleşir, fonksiyon: Ağız köşesini aşağı çeker }
  - { ad: M. zygomaticus, origo: Arcus zygomaticus ve crista facialis, insertio: Ağız köşesinin yakını, fonksiyon: Ağız köşesini yukarı ve geriye çeker }
  - { ad: M. buccinator, fonksiyon: "Angulus oris'i (ağız köşesi) geriye çeker; yanağı dişlere bastırıp vestibulum buccale'deki yiyeceği boşaltır", not: "Pars molaris ve pars buccalis'ten oluşur. Pars buccalis'in derin ve yüzlek tabakaları vardır" }
  - { ad: M. mentalis, origo: "Kesici dişlerin juga alveolaria'sı (kök kabartıları)", insertio: Dudak derisi, fonksiyon: Alt dudağı yukarı ve öne kaldırır, not: "Slaytta Equidae ve ruminantta bulunduğu yazıyor, ama köpek diseksiyonunda da m. mentalis gösterilmiş; hocana sor" }
```

## Çiğneme kasları

Çiğneme kasları (**musculi masticatores**) mandibulayı oynatır ve **beş tanedir**: m. masseter, m. temporalis, m. pterygoideus lateralis, m. pterygoideus medialis ve m. digastricus. İlk ikisi çeneyi kapatır, pterygoideus çifti birlikte öne çeker, m. digastricus aşağı ve geriye çekerek açar.

```svg
baslik: Mandibulayı kim nereye çeker?
aciklama: M. temporalis yukarı, m. masseter yukarı ve öne, iki m. pterygoideus birlikte öne, m. digastricus aşağı ve geriye çeker.
kod: |
  <svg viewBox="0 0 520 330">
    <defs>
      <marker id="k15c1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker>
      <marker id="k15c2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c2)"/></marker>
      <marker id="k15c3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c5)"/></marker>
      <marker id="k15c4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c3)"/></marker>
    </defs>
    <path d="M40 232 C46 222 62 220 84 220 L250 214 C286 210 300 190 306 160 L316 104 C318 90 332 88 338 102 C342 118 350 126 362 122 C370 118 372 104 382 102 C394 100 398 112 396 126 L384 220 C378 256 350 270 316 268 L88 262 C58 262 36 250 40 232Z" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round"/>
    <g fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2"><path d="M46 222 L50 200 L62 220Z"/><path d="M66 220 L70 200 L80 220Z"/><path d="M160 217 V200 H184 V216Z"/><path d="M186 216 V199 H210 V215Z"/><path d="M212 215 V198 H236 V214Z"/></g>
    <g fill="none" stroke-width="7" stroke-linecap="round">
      <path d="M328 98 V44" stroke="var(--c4)" marker-end="url(#k15c1)"/>
      <path d="M348 214 L276 140" stroke="var(--c2)" marker-end="url(#k15c2)"/>
      <path d="M366 176 H250" stroke="var(--c5)" marker-end="url(#k15c3)"/>
      <path d="M250 262 L330 304" stroke="var(--c3)" marker-end="url(#k15c4)"/>
    </g>
    <g fill="var(--ink)" font-size="16">
      <text x="344" y="38" font-weight="700">M. temporalis</text><text x="344" y="58">yukarı</text>
      <text x="258" y="116" text-anchor="end" font-weight="700">M. masseter</text><text x="258" y="136" text-anchor="end">yukarı ve öne</text>
      <text x="238" y="172" text-anchor="end" font-weight="700">Mm. pterygoidei</text><text x="238" y="191" text-anchor="end">birlikte öne</text>
      <text x="230" y="292" text-anchor="end" font-weight="700">M. digastricus</text><text x="230" y="312" text-anchor="end">aşağı ve geriye</text>
      <text x="14" y="190" fill="var(--ink-2)">ön</text><text x="420" y="190" fill="var(--ink-2)">arka</text>
      <text x="104" y="246" fill="var(--ink-2)">mandibula</text>
    </g>
  </svg>
```

```kaslar
baslik: Beş çiğneme kası
kaslar:
  - { ad: M. masseter, fonksiyon: "Mandibulayı yukarı ve öne çeker. Ruminantta yana doğru da hareket ettirir", innervasyon: "N. trigeminus (V) → n. mandibularis → n. massetericus" }
  - { ad: M. temporalis, fonksiyon: Mandibulayı yukarı kaldırır, innervasyon: "N. mandibularis → nn. temporales profundi" }
  - { ad: M. pterygoideus lateralis, fonksiyon: "M. pterygoideus medialis ile birlikte mandibulayı öne çeker. Slayta göre tek taraflı çalıştığında ağız açılır", innervasyon: "N. mandibularis → n. pterygoideus lateralis" }
  - { ad: M. pterygoideus medialis, fonksiyon: "M. pterygoideus lateralis ile birlikte mandibulayı öne çeker. Tek taraflı çalıştığında mandibulayı içe hareket ettirir", innervasyon: "N. mandibularis → n. pterygoideus medialis" }
  - { ad: M. digastricus, fonksiyon: Mandibulayı aşağı ve geriye çeker, innervasyon: "Venter rostralis: n. mandibularis → n. alveolaris inferior. Venter caudalis: n. facialis'in bir dalı" }
```

Sinirler neredeyse tek kaynaktan gelir: n. trigeminus'un **n. mandibularis** dalı. Her kasın dalı kendi adını taşır, m. masseter'e n. massetericus gider. Tek istisna m. digastricus'tur; iki karnı iki ayrı cranial sinirden beslenir.

```agac
baslik: Çiğneme kaslarının sinirleri
kok:
  ad: Çiğneme kaslarını çalıştıran sinirler
  alt:
    - ad: "N. trigeminus (V), n. mandibularis"
      alt:
        - { ad: N. massetericus, not: M. masseter }
        - { ad: Nn. temporales profundi, not: M. temporalis }
        - { ad: N. pterygoideus lateralis, not: M. pterygoideus lateralis }
        - { ad: N. pterygoideus medialis, not: M. pterygoideus medialis }
        - { ad: N. alveolaris inferior, not: "M. digastricus, venter rostralis" }
    - ad: "N. facialis (VII)"
      alt:
        - { ad: Bir dalı, not: "M. digastricus, venter caudalis" }
```

Cranial sinirler bölümünde iki ad değişir, sinirler aynıdır: m. masseter ile m. temporalis'e giden dallar orada tek adla **n. masticatorius** diye, n. alveolaris inferior ise **n. alveolaris mandibularis** diye geçer.

:::onemli İki sinir, iki iş
Mimik kaslarının siniri **n. facialis** (VII), çiğneme kaslarının siniri **n. mandibularis**'tir (V). M. digastricus ikisini birleştirir: ön karnı V'ten, arka karnı VII'den sinir alır.
:::

:::dikkat M. pterygoideus lateralis
Slayta göre bu kas "tek taraflı çalıştığında ağız açılır". Ağzın açılması iki taraflı çalışmadan beklenir, tek taraflı kasılma çeneyi yana kaydırır; hocana sor.
:::

## Baş diseksiyonunda hangi türde ne görürsün?

Aynı kas her türde aynı belirginlikte değildir. Tablo, dersin baş çizimleri ve diseksiyonlarında hangi türde hangi kasın gösterildiğini özetler.

```karsilastir
baslik: Baş çizimleri ve diseksiyonlarında gösterilen kaslar
sutunlar: [Equidae (at), Büyük ruminant (sığır), Karnivor (köpek)]
satirlar:
  - { ozellik: Üst dudak ve burun, degerler: ["M. levator nasolabialis, m. levator labii superioris, m. caninus", "Aynı üçü ve m. depressor labii superioris", "M. levator nasolabialis, m. levator labii superioris, m. caninus"] }
  - { ozellik: Alt dudak ve ağız köşesi, degerler: ["M. depressor labii inferioris, m. zygomaticus, m. zygomaticobuccalis, m. incisivus mandibularis", "M. depressor labii inferioris, m. depressor anguli oris, m. zygomaticus", "M. zygomaticus, m. mentalis"] }
  - { ozellik: Halka kaslar, degerler: ["M. orbicularis oris, m. orbicularis oculi", "M. orbicularis oris, m. orbicularis oculi", "M. orbicularis oris, m. orbicularis oculi"] }
  - { ozellik: Yanak ve göz altı, degerler: ["M. buccinator (pars molaris ve pars buccalis), m. malaris, m. depressor palpebrae inferioris, m. cutaneus faciei", "M. buccinator, m. malaris", "M. buccinator"] }
  - { ozellik: Çiğneme ve şakak, degerler: ["M. masseter, m. temporalis", "M. masseter", "M. masseter, m. temporalis, m. digastricus"] }
  - { ozellik: "Alın, kulak, çene altı", degerler: ["M. parotidoauricularis", "M. frontalis, m. cervicoscutularis, m. parotidoauricularis, m. mylohyoideus", "M. frontalis, m. parotidoauricularis, m. mylohyoideus"] }
  - { ozellik: Boyuna geçiş, degerler: ["M. sternomandibularis, m. omohyoideus, m. sternohyoideus", "M. sternomandibularis, m. trapezius", "M. sternomastoideus, m. sternooccipitalis, m. cleidocervicalis, m. sternohyoideus"] }
```

Kulak kepçesine (auricula) giden kasların adı iki uçlarını söyler: **m. parotidoauricularis** parotis bölgesinden, **m. zygomaticoauricularis** arcus zygomaticus bölgesinden, **m. temporoauricularis** şakaktan kulağa uzanır. Baş çizimlerinde m. lacrimalis ve m. levator labii maxillaris adlarına da rastlarsın.

Kasların arasından geçen birkaç yapı diseksiyonda yolunu bulmana yardım eder: m. masseter'in üstünden geçen **n. facialis** dalları, m. masseter'in ön alt kenarında yan yana uzanan arter, ven ve **ductus parotideus**, kulağın altındaki **glandula parotis**, onun arkasında glandula mandibularis, üst çenede foramen infraorbitale ile **n. infraorbitalis**, boynun başında v. maxillaris ile v. linguofacialis.

:::ozet Bölümün özü
Üç kas tipini renk, çizgi ve istem ayırır. Kas adı yer, biçim ya da görev söyler. Bursa yastık gibi araya girer, vagina synovialis tendoyu sarar, vagina fibrosa kemiğe bağlar. Mimik kaslarını n. facialis, çiğneme kaslarını n. mandibularis çalıştırır. M. masseter ve m. temporalis mandibulayı yukarı kaldırır, m. digastricus aşağı ve geriye çeker.
:::
