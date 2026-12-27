---
baslik: Rumende fermentasyon
ozet: Ruminant midesinin bölmeleri, rumen mikroorganizmaları ve karbonhidrat, protein, yağ fermentasyonunun ürünleri.
grup: Sindirim sistemi
sure: 32
slaytlar: "61-102"
hedefler:
  - Ruminant midesinin dört bölmesini iç yüzeyinden tanıyabilmek
  - Türlerin sindirim organı hacimlerini fermentasyonla ilişkilendirebilmek
  - Rumen bakterilerini kullandıkları maddeye göre sınıflandırabilmek
  - Fermentasyonun sürmesi için gereken koşulları sayabilmek
  - Karbonhidratların uçucu yağ asitlerine dönüşümünü ve rasyonun etkisini açıklayabilmek
  - Ruminohepatik azot dolaşımını şema üzerinde anlatabilmek
---

## Ruminant midesi: dört bölme

Ruminantlar yemi seçerek yer. Gıda seçiciliği sıralaması **keçi, koyun, sığır** biçiminde verilir. Alınan yem dört bölmeli bir mideye gelir: **rumen, retikulum, omazum ve abomazum**. İlk üçü **ön midedir**, asıl bezli mide abomazumdur. Rumenin içinde gaz üstte, sıvı altta toplanır.

Yem bu bölmelerden düz bir çizgide geçmez. Önce rumene ve retikuluma iner, buradan **geviş için ağza döner**, yeniden yutulur. Yeterince işlenen içerik omazuma, oradan abomazuma ve bağırsağa geçer.

```sirala
baslik: Yemin yolunu sırala
ogeler: [Yutulan yem rumene gelir, Retikuluma geçer, Geviş için ağza döner, Yeniden yutulup omazuma geçer, Abomazuma ulaşır, Bağırsağa iner]
```

```etiketli
baslik: Ruminant midesinin bölmeleri
svg: |
  <svg viewBox="0 0 520 340">
    <path d="M35 175 C25 70 120 25 215 30 C300 30 350 70 352 135 C355 210 330 290 230 300 C120 312 45 270 35 175Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/>
    <path d="M42 135 C60 60 140 33 215 33 C290 34 340 70 349 130 Q200 118 42 135Z" fill="var(--surface-2)"/>
    <path d="M42 135 Q200 118 349 130" stroke="var(--c3)" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
    <path d="M352 120 C375 85 425 95 432 135 C440 185 395 205 362 190 C348 180 345 145 352 120Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
    <circle cx="380" cy="235" r="42" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
    <path d="M352 265 C320 290 240 300 200 318 C180 328 180 335 215 335 C300 338 400 330 412 285 C400 268 372 258 352 265Z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <path d="M478 20 C455 60 420 90 385 108" stroke="var(--ink-2)" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M472 28 C450 62 418 88 390 103" stroke="var(--surface)" stroke-width="4" stroke-dasharray="9 8" fill="none" class="anim-akis"/>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="195" y="85">gaz</text><text x="195" y="205">sıvı ve yem</text>
      <text x="455" y="20" text-anchor="end">Özefagus</text>
    </g>
  </svg>
noktalar:
  - { x: 25, y: 72, ad: Rumen, not: "En büyük bölme. İç yüzü papillalıdır, fermentasyonun asıl yeridir." }
  - { x: 75, y: 43, ad: Retikulum, not: "Petek görünümlü iç yüzey. Primer kasılmalar burada başlar." }
  - { x: 73, y: 69, ad: Omazum, not: "Yaprak yaprak kıvrımlı iç yüzey." }
  - { x: 58, y: 94, ad: Abomazum, not: "Bezli, gerçek mide. Buradan bağırsağa geçilir." }
```

![Rumenin iç yüzeyi](fizyoloji/rumen-ic-yuzey.webp)
![Rumen papillaları yakından](fizyoloji/rumen-papilla.webp)

![Retikulum: bal peteği görünümü](fizyoloji/retikulum-1.webp)
![Retikulum peteklerinin yakın görünümü](fizyoloji/retikulum-2.webp)

![Omazum: yaprak biçimli kıvrımlar](fizyoloji/omazum-1.webp)
![Omazum yapraklarının yüzeyi](fizyoloji/omazum-2.webp)
![Abomazum mukozası](fizyoloji/abomazum.webp)

```esles
baslik: Bölmeyi görünümüyle eşleştir
ciftler:
  - [Rumen, Papillalı iç yüzey]
  - [Retikulum, Bal peteğine benzeyen yüzey]
  - [Omazum, Yaprak biçimli kıvrımlar]
  - [Abomazum, Bezli gerçek mide]
```

## Neden fermentasyon?

Yeryüzündeki karbonun yaklaşık **yarısı selüloz** hâlindedir. Ne var ki memelilerde selülozu parçalayan **selülaz** enzimi yoktur. Ruminant bu enzimi mikroorganizmalardan ödünç alır: selüloz rumende uçucu yağ asitlerine çevrilir.

**Fermentasyon**, organik bileşiklerin oksijensiz ortamda daha basit bileşiklere indirgenmesidir. Sonunda enerji açığa çıkar. Bir hayvanda fermentasyonun değeri, **fermentasyon odasının büyüklüğüyle** doğru orantılıdır. Aşağıdaki tablo her türün hacmini hangi bölmede topladığını gösterir.

| Tür | Mide (%) | İnce bağırsak (%) | Kör bağırsak (%) | Kolon ve rektum (%) |
|---|---|---|---|---|
| At | 9 | 30 | 16 | 45 |
| Sığır | 71 | 18 | 3 | 8 |
| Koyun, keçi | 67 | 21 | 2 | 10 |
| Domuz | 29 | 33 | 6 | 32 |
| Köpek | 63 | 23 | 1 | 13 |
| Kedi | 69 | 15 | – | 16 |

```grafik
tur: cubuk
baslik: Sindirim organlarının hacim payı
birim: "%"
x: [At, Sığır, Koyun ve keçi, Domuz]
seriler:
  - { ad: Mide, veri: [9, 71, 67, 29] }
  - { ad: İnce bağırsak, veri: [30, 18, 21, 33] }
  - { ad: Kör bağırsak, veri: [16, 3, 2, 6] }
  - { ad: Kolon ve rektum, veri: [45, 8, 10, 32] }
not: Sığırın hacmi midede, atınki kolon ve kör bağırsakta toplanır.
```

Sayıları okurken büyük bölmenin **nerede** olduğuna bak. Sığır, koyun ve keçide büyük oda bağırsaktan **öncedir** (mide %67-71). Atta ise bağırsaktan **sonradır**: kolon, rektum ve kör bağırsak birlikte %61 eder. Bu yerleşim, ilk bölümde gördüğün farkı da açıklar. Sığırda mikroorganizmalar ince bağırsaktan önce çoğalır ve orada sindirilir. Atta ince bağırsağı geçtikten sonra çoğaldıkları için proteinleri dışkıyla kaybolur. Köpek ve kedide de midenin payı yüksektir, ama onlar besini başlıca kendi enzimleriyle sindirir.

### Kazanç ve bedel

```karsilastir
baslik: Ruminant sindiriminin iki yüzü
sutunlar: [Avantaj, Dezavantaj]
satirlar:
  - { ozellik: Yem, degerler: [Diğer hayvanların yararlanamadığı lifli yem kullanılır, Düzenli aralıklarla sürekli yem gerekir] }
  - { ozellik: Selüloz, degerler: [Parçalanır; hücre içeriği açığa çıkar ve temel enerji kaynağı olur, Yüksek lifli ve sindirilemeyen içerik yem tüketimini düşürür] }
  - { ozellik: Protein ve vitamin, degerler: [Düşük değerli bitki proteini ve NPN'den yüksek değerli mikrop proteini; B kompleks vitaminleri sentezlenir, "Yem parçaları 2-4 mm'ye inmelidir"] }
  - { ozellik: Enerji, degerler: [UYA başlıca yakıttır, "UYA içinde yalnızca propiyonik asit glikoza çevrilebilir"] }
```

Fermentasyon ayrıca **bol tükürük, ön midelerde karıştırma hareketleri ve gazın atılması** gibi karmaşık bir düzen ister. Ruminantın bağırsağına çok az glikoz ulaşır, bu yüzden glikozu kendisi yapmak zorundadır. UYA içinde glikoza çevrilebilen tek madde propiyonik asittir. **Süt verimi döneminde ve gebeliğin sonunda** ona daha çok ihtiyaç duyulması buna bağlıdır.

## Rumen mikroorganizmaları

Rumenin 1 mL'sinde **10-50 milyar bakteri** (*mikroflora*) ve **1 milyon protozoon** (*mikrofauna*) yaşar. Ortam oksijensizdir, bu yüzden canlıların neredeyse tümü anaerobiktir. Az sayıda fakültatif anaerob da bulunur.

### Bakteriler

Bakteriler kullandıkları maddeye göre adlandırılır:

- **Selülolitik:** selüloz
- **Hemiselülolitik:** hemiselüloz
- **Amilolitik:** nişasta
- **Proteolitik:** protein
- **Şeker kullananlar:** mono- ve disakkaritler
- **Asit kullananlar:** laktik, süksinik ve malik asit
- **Üretenler:** amonyak, vitamin ve metan sentezleyenler

**Primer bakteriler** asıl sindirimi yapar: selülolitik ve amilolitik bakteriler. **Sekonder bakteriler** primerlerin ürünlerini kullanır: laktik asit bakterileri ve metanojenler. Bu iş bölümü rumeni dengede tutar. Primer bakterilerin yaptığı laktik asit sekonder bakterilerce tüketildiği sürece birikmez.

Bakteriler bitki parçasına **tutunarak** çalışır. Böylece mikroorganizmanın enzimi ile substrat bir arada kalır ve bakterilerin protozoonlara yem olması zorlaşır.

![Bitki parçasına tutunmuş bakteriler](fizyoloji/tutunmus-bakteri.webp)

### Protozoonlar

Protozoonların **%99,47'si siliatadır**. Flagellata %0,51, polimastigate %0,02 yer tutar. Siliatalar iki kolda incelenir: *Isotricha* ve *Dasytricha* bir kolda, *Entodinia*, *Epidinium*, *Ophryoscolex*, *Diplodinium*, *Eudiplodinium* ve *Polyplastron* öteki kolda yer alır.

Protozoonlar dış ortama **dayanıksızdır**. Yavru ruminant onları ancak **yetişkinlerle temas ederek** edinir. Bakteri, nişasta ve doymamış uzun zincirli yağ asitlerini kendi içlerinde tutarlar.

```agac
baslik: Rumen canlıları
kok:
  ad: Rumen mikroorganizmaları
  alt:
    - ad: Bakteriler
      not: 10-50 milyar/mL
      alt:
        - ad: Primer
          not: selülolitik, amilolitik
        - ad: Sekonder
          not: laktik asit bakterileri, metanojenler
    - ad: Protozoonlar
      not: 1 milyon/mL
      alt:
        - ad: Siliata
          not: "%99,47"
        - ad: Flagellata
          not: "%0,51"
        - ad: Polimastigate
          not: "%0,02"
```

## Fermentasyonun koşulları

Rumen büyük bir fermentasyon kazanıdır ve ancak şu koşullarda düzgün çalışır:

- Yeni ve parçalanmış substrat sürekli gelmeli
- Uygun sayıda ve tipte mikroorganizma bulunmalı
- Son ürünler düzenli uzaklaştırılmalı
- İçerik düzenli karıştırılmalı, böylece yeni substrat karışmalı ve fermentasyonu frenleyen ürünler bir yerde birikmemeli
- Fermente olmayan materyal abomazum ve bağırsağa iletilmeli
- Ortam anaerobik kalmalı
- Sıcaklık, ozmotik basınç, redoks potansiyeli ve **pH (6,2-6,8)** sabit tutulmalı
- Ön midelerin işlevi bu gereksinimleri karşılamalı

:::dikkat Üremeyi kısıtlayan yem hataları
- **Yemin aniden değişmesi:** Mikroorganizmaların yeni yeme alışması **3-4 hafta** sürer.
- **Yemin azalması veya açlık.**
- **Yağlı yem:** Bakteriler yağı enerji kaynağı olarak kullanamaz. Yağ yem parçalarını sarınca mikroorganizma bitkiye ulaşamaz.
:::

## Karbonhidratların yolu

Selüloz ve hemiselüloz **yapısal karbonhidrattır**, glikoz birimleri **β-(1,4) bağıyla** bağlanır. Nişasta **çözünebilen karbonhidrattır** ve **α-(1,4) bağı** taşır. β bağını yalnızca selülolitik ve hemiselülolitik bakterilerin selülaz ve hemiselülazı kesebilir. α bağını amilaz keser, bu enzim amilolitik bakteri ve protozoonların yanı sıra memelilerde de vardır.

Hangi karbonhidratla başlanırsa başlansın yol **glikoz** ve **pirüvatta** birleşir. Pirüvat sonra farklı son ürünlere ayrılır.

```svg
baslik: Rumende karbonhidrat fermentasyonu
aciklama: Tüm karbonhidratlar glikoza ve pirüvata iner. Pirüvattan asetat, bütirat, propiyonat ile karbondioksit ve hidrojen üzerinden metan oluşur.
kod: |
  <svg viewBox="0 0 520 430">
    <defs><marker id="p3k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
    <rect x="10" y="10" width="500" height="62" rx="12" fill="var(--c3-soft)"/>
    <rect x="195" y="104" width="130" height="40" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
    <rect x="195" y="178" width="130" height="40" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
    <g fill="var(--surface-2)">
      <rect x="20" y="262" width="110" height="40" rx="10"/><rect x="195" y="262" width="130" height="40" rx="10"/><rect x="380" y="262" width="120" height="40" rx="10"/>
    </g>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2">
      <rect x="20" y="366" width="110" height="42" rx="10"/><rect x="148" y="366" width="96" height="42" rx="10"/><rect x="260" y="366" width="96" height="42" rx="10"/>
    </g>
    <rect x="388" y="366" width="104" height="42" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>
    <g stroke="var(--ink-2)" stroke-width="2.2" fill="none">
      <path d="M260 72 V97" marker-end="url(#p3k)"/><path d="M260 144 V171" marker-end="url(#p3k)"/>
      <path d="M205 218 L100 256" marker-end="url(#p3k)"/><path d="M260 218 V255" marker-end="url(#p3k)"/><path d="M315 218 L420 256" marker-end="url(#p3k)"/>
      <path d="M75 302 V359" marker-end="url(#p3k)"/><path d="M240 302 L205 359" marker-end="url(#p3k)"/><path d="M280 302 L302 359" marker-end="url(#p3k)"/><path d="M440 302 V359" marker-end="url(#p3k)"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="260" y="35">Selüloz, hemiselüloz, nişasta,</text><text x="260" y="58">pektin, mono- ve disakkaritler</text>
      <text x="260" y="130" font-weight="700">Glikoz</text><text x="260" y="204" font-weight="700">Pirüvat</text>
      <text x="75" y="288">Laktat</text><text x="260" y="288">Asetil-KoA</text><text x="440" y="288">CO₂ ve H₂</text>
      <text x="75" y="393" font-weight="700">Propiyonat</text><text x="196" y="393" font-weight="700">Asetat</text><text x="308" y="393" font-weight="700">Bütirat</text><text x="440" y="393" font-weight="700">Metan</text>
    </g>
  </svg>
```

Pirüvattan sonraki ayrımı adım adım okuyalım:

- **Asetat ve bütirat**, pirüvatın asetil-KoA'ya çevrilmesiyle oluşur.
- **Propiyonat** iki yoldan oluşur: laktat ve akrilil-KoA üzerinden ya da oksaloasetat ve süksinat üzerinden.
- **Metan**, fermentasyonda açığa çıkan H₂'nin CO₂ ile birleşmesiyle oluşur. Metan sentezleyen bakteriler böylece ortamdaki hidrojeni toplar.

### Rasyon ürünü değiştirir

```grafik
tur: cubuk
baslik: Yeme göre uçucu yağ asidi oranları
birim: "%"
x: [Kuru ot, Tane yem]
seriler:
  - { ad: Asetat, veri: [65, 40] }
  - { ad: Propiyonat, veri: [20, 37] }
  - { ad: Bütirat, veri: [12, 20] }
not: "Asetat : propiyonat oranı kuru otta 3:1, tane yemde 1:1'dir. Tane yemdeki bütirat değeri yaklaşıktır."
```

Kaba yem asetatı, tane yem propiyonatı öne çıkarır. Dikkat: tane yemde de asetat ilk sıradadır (%40), ama propiyonat ona çok yaklaşır (%37). Propiyonat glikoza çevrilebildiği için bu değişim hayvanın glikoz kaynağını da artırır.

## Protein ve azot ekonomisi

Mikroorganizmalar kendi proteinlerini yapmak için dört şeye ihtiyaç duyar: **amino asit, amonyak, karbon iskeleti (UYA) ve enerji (karbonhidrat)**. Ortaya çıkan mikrop proteini **esansiyel amino asitleri** içerir. Bir sığırın ince bağırsağında günde yaklaşık **3 kg** mikroorganizma proteini emilir.

Yemdeki azotun iki kaderi vardır. NPN ve parçalanabilen protein rumende **mikrop proteinine** dönüşür. **Baypas proteini** ise rumende bozulmadan bağırsağa geçer. İkisi bağırsakta birleşip amino asitlere ayrılır, kas ve dokulara, süt proteinine katılır.

### Ruminohepatik azot dolaşımı

Azotlu maddeler rumende amonyağa (NH₃) parçalanır. Amonyağın bir bölümü mikrop proteinine katılır. Fazlası kana geçer, karaciğerde **üreye** çevrilir. Üre ziyan olmaz: bir kısmı parotis tükürüğüyle, bir kısmı kandan doğrudan rumene döner ve **üreazla** yeniden amonyağa çevrilir. Kalanı böbrekten idrarla atılır.

```svg
baslik: Ruminohepatik azot dolaşımı
aciklama: Rumende oluşan amonyağın fazlası karaciğerde üreye çevrilir, üre tükürük ve kan yoluyla rumene geri döner ya da böbrekten atılır.
kod: |
  <svg viewBox="0 0 520 470">
    <defs><marker id="p3n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>
    <ellipse cx="185" cy="135" rx="175" ry="122" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <rect x="390" y="60" width="120" height="70" rx="12" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <rect x="345" y="215" width="165" height="115" rx="12" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>
    <rect x="10" y="360" width="500" height="44" rx="12" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>
    <rect x="10" y="280" width="110" height="44" rx="12" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
    <g stroke="var(--ink-2)" stroke-width="2.4" fill="none">
      <path d="M160 70 V110" marker-end="url(#p3n)"/>
      <path d="M195 120 H222" marker-end="url(#p3n)"/>
      <path d="M97 190 L135 142" marker-end="url(#p3n)"/>
      <path d="M340 100 H382" marker-end="url(#p3n)"/>
      <path d="M450 130 V208" marker-end="url(#p3n)"/>
      <path d="M185 140 C230 190 290 235 338 250" marker-end="url(#p3n)"/>
      <path d="M425 330 V354" marker-end="url(#p3n)"/>
      <path d="M340 382 H260" marker-end="url(#p3n)"/>
      <path d="M60 360 V331" marker-end="url(#p3n)"/>
      <path d="M50 280 C40 250 48 225 62 210" marker-end="url(#p3n)" class="anim-akis" stroke-dasharray="8 6"/>
      <path d="M170 360 C165 300 130 250 104 214" marker-end="url(#p3n)" class="anim-akis" stroke-dasharray="8 6"/>
      <path d="M230 404 V430" marker-end="url(#p3n)"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="175" y="40" font-weight="700">Retikulorumen</text>
      <text x="160" y="64">Protein ve NPN</text>
      <text x="160" y="130" font-weight="700">NH₃</text>
      <text x="284" y="105">Mikrop</text><text x="284" y="126">proteini</text>
      <text x="82" y="205">Üre</text><text x="82" y="165" font-size="15" fill="var(--ink-2)">üreaz</text>
      <text x="450" y="90">İnce bağırsak</text><text x="450" y="112">amino asit</text>
      <text x="427" y="240" font-weight="700">Karaciğer</text><text x="427" y="265">amino asit → NH₃</text><text x="427" y="290">NH₃ → üre</text><text x="427" y="315">(enerji harcanır)</text>
      <text x="65" y="307">Parotis: üre</text>
      <text x="425" y="388">üre</text><text x="205" y="388">Kan: üre</text>
      <text x="230" y="452">Böbrek: üre idrarla atılır</text>
    </g>
  </svg>
```

:::onemli Amonyak
Yemdeki proteinin, NPN'nin ve ürenin deaminasyonuyla oluşur. Fazlası rumenden emilir ve karaciğerde üreye çevrilir. Bu dönüşüm **enerji harcatır**.
:::

## Yağlar

Protozoonlar doymamış uzun zincirli yağ asitlerini, özellikle **PUFA**'ları (*polyunsaturated fatty acids*, çoklu doymamış yağ asitleri) kendi içlerine alır.

Bakteriler için durum farklıdır. Yağı enerji kaynağı olarak kullanamazlar, üstelik yağ yem parçasını sararak tutunmalarını zorlaştırır. Yemde yağın yüksek olması bu yüzden fermentasyonu yavaşlatır.

## Fermentasyonun son ürünleri

Son ürünler **UYA, gazlar, laktik asit, elektrolitler, su ve amonyaktır**. Bunlar vücutta farklı yerlere gider: UYA'lar karaciğere ve memeye ulaşır, propiyonik asitten glikoz yapılır, fazla amonyak üreye döner. Bağırsaktan emilen amino asit, yağ asidi, mineral, vitamin ve su da memeye ulaşır. Rumende parçalanamayan protein mikrop proteiniyle birlikte bağırsağa geçer, sindirilemeyen kısmı dışkıyla atılır.

### Uçucu yağ asitleri

UYA'lar ruminantın enerji ihtiyacının **%70'ini** karşılar. Neredeyse tamamı rumenden emilip portal dolaşımla karaciğere gider. Yarısı **pasif difüzyonla**, yarısı **bikarbonatla yer değiştirerek** (kolaylaştırılmış difüzyon) emilir. İkinci yolun ek bir yararı vardır: rumenden bir asit alınırken karşılığında rumene bir tampon, yani bikarbonat verilir.

### Laktik asit

Bazı amilolitik bakteriler nişastayı sindirirken UYA'nın yanında laktik asit de yapar. Normalde miktar azdır ve sekonder bakteriler bunu **propiyonata** çevirir. Nişastadan zengin yem verilince pH düşer. Propiyonat üreten bakteriler çalışamaz olur, amilolitikler sürdürür, laktik asit birikir ve pH daha da iner.

Bu döngünün tehlikesi, düşen pH'nın önce tüketicileri etkisizleştirmesidir. Üretim sürerken tüketim durduğu için asit hızla birikir. Sonuçlarını bir sonraki bölümde ruminal asidoz başlığında göreceksin.

### Gazlar

| Gaz | Pay |
|---|---|
| CO₂ | %60 |
| CH₄ | %30-40 |
| N₂, H₂S, H₂, O₂ | çok az |

Oluşan gaz, özefagusun dakikada 3-17 kez genişlemesiyle dışarı atılır. Bu olaya **erüktasyon** (geğirme) denir.

:::dikkat Gaz miktarının birimi
Slaytta sığırda gaz oluşumu **12-30 L/dk** olarak yazıyor. Bu, günde on binlerce litre eder. Birimin **L/saat** olması beklenir; hocana sor.
:::

```gruplandir
baslik: Hangi bakteri neyi kullanır?
gruplar:
  Primer bakteri: [Selülolitik, Amilolitik]
  Sekonder bakteri: [Metanojen, Laktik asit bakterisi]
```

:::ozet Bölümün özü
Memelide selülaz yoktur, işi rumen mikroorganizmaları yapar. Bütün karbonhidratlar glikoz ve pirüvattan geçip asetat, propiyonat ve bütirata iner. UYA enerjinin %70'ini verir, yalnızca propiyonat glikoza döner. Azot, üre biçiminde rumene geri dönerek yeniden kullanılır.
:::
