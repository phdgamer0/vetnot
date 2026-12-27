---
baslik: "Nükleik asitler: DNA ve RNA"
ozet: DNA ve RNA'nın yapısı, aralarındaki farkların nedeni, genetik kodun mantığı ve üç RNA tipinin görevleri.
grup: Bakteri genetiği
sure: 30
slaytlar: "435-476"
hedefler:
  - Nükleotidin bileşenlerini ve DNA çift sarmalının temel özelliklerini açıklayabilmek
  - DNA'da timin ve deoksiriboz, RNA'da urasil ve riboz bulunmasının nedenini anlatabilmek
  - Genetik kodun kurallarını (kodon, başlangıç, stop, tekrarlılık) söyleyebilmek
  - rRNA, tRNA ve mRNA'yı yapı ve görev yönünden ayırt edebilmek
  - Wobble kuralının bakteriye ne kazandırdığını açıklayabilmek
---

## Yaşamı sürdüren iki molekül tipi

Prokaryot ya da ökaryot, her hücre ikiye bölünerek çoğalır ve türün fenotipik ve genotipik özelliklerini yavru hücrelere aktarır. Bu sürekliliği iki molekül tipi sağlar:

- **Proteinler** amino asitlerden oluşur. Enzimler başta olmak üzere hücrenin biyolojik işlevlerini yürütürler.
- **Nükleik asitler** iki türlüdür. **DNA** (deoksiribonükleik asit) kalıtım bilgisini, yani proteinlerin nasıl yapılacağını taşır. **RNA** (ribonükleik asit) protein sentezinde görev alır.

Bakteri yaşamında dört temel olay vardır: **replikasyon, üreme (bölünme), transkripsiyon** ve **translasyon**. Ana hücre transkripsiyon ve translasyonla metabolik işlerini yürütür ve büyür. Genomunu replikasyonla kopyalar, sonra bölünür ve iki yavru hücre oluşur. Bu olaylardan ilk ikisi çoğalmayı, son ikisi hücrenin yaşamasını sağlar. Yavru hücreler de aynı işleyişi sürdürür, büyür ve yeniden çoğalır.

```svg
baslik: Bakteri yaşamının dört temel olayı
aciklama: Solda replikasyon ve bölünmeyle çoğalma, sağda transkripsiyon ve translasyonla hücrenin büyümesi gösterilir.
kod: |
  <svg viewBox="0 0 520 330">
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"><rect x="180" y="12" width="160" height="56" rx="28"/><rect x="52" y="118" width="150" height="56" rx="28"/><rect x="8" y="238" width="112" height="50" rx="25"/><rect x="134" y="238" width="112" height="50" rx="25"/></g>
    <g fill="none" stroke="var(--c5)" stroke-width="3"><ellipse cx="260" cy="40" rx="34" ry="14"/><ellipse cx="112" cy="146" rx="26" ry="13"/><ellipse cx="140" cy="146" rx="26" ry="13"/><ellipse cx="64" cy="263" rx="24" ry="11"/><ellipse cx="190" cy="263" rx="24" ry="11"/></g>
    <text x="260" y="90" text-anchor="middle" font-size="15" fill="var(--ink)">ana hücre</text>
    <g fill="none" stroke="var(--ink-2)" stroke-width="2.5"><path d="M196 74L150 112"/><path d="M324 74L372 112"/><path d="M108 178L74 234"/><path d="M146 178L184 234"/></g>
    <text x="42" y="104" font-size="15" font-weight="700" fill="var(--ink)">Replikasyon</text>
    <text x="127" y="214" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Bölünme</text>
    <text x="127" y="314" text-anchor="middle" font-size="15" fill="var(--ink)">yavru hücreler</text>
    <rect x="300" y="118" width="208" height="170" rx="40" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="404" y="146">DNA</text><text x="404" y="210">mRNA</text><text x="404" y="274">protein</text></g>
    <g fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="6 5"><path d="M352 152V200"/><path d="M352 216V264"/></g>
    <g fill="var(--c4)"><path d="M345 194L352 206L359 194z"/><path d="M345 258L352 270L359 258z"/></g>
    <g font-size="15" fill="var(--ink-2)"><text x="366" y="179">transkripsiyon</text><text x="366" y="243">translasyon</text></g>
    <text x="404" y="314" text-anchor="middle" font-size="15" fill="var(--ink)">hücre işlev görür, büyür</text>
  </svg>
```

## Nükleotid: nükleik asidin yapı taşı

Nükleik asitler, **nükleotid** birimlerinin polimerleşmesiyle oluşan çok uzun moleküllerdir. Bir nükleotidde üç parça bulunur: **fosforik asit (H₃PO₄), şeker** ve **baz**. Fosfat şekerin 5' karbonuna, baz 1' karbonuna bağlıdır. Nükleotidler birbirine fosfat ve şeker üzerinden bağlanarak zincirin omurgasını kurar, bazlar yana doğru uzanır. Zincirin bir ucunda serbest fosfat (**5' ucu**), öteki ucunda serbest OH (**3' ucu**) kalır. Zincire yön kazandıran bu iki uçtur; dizileri okurken 5' ve 3' yazılmasının nedeni de budur.

Şekerdeki tek bir fark, molekülün DNA mı RNA mı olduğunu belirler. 2' karbonunda DNA'nın şekerinde (**deoksiriboz**) **H**, RNA'nın şekerinde (**riboz**) **OH** bulunur.

```svg
baslik: Nükleotidin üç parçası
aciklama: Beş karbonlu şekerin 5' karbonunda fosfat, 1' karbonunda baz bulunur. 2' karbonundaki grup DNA'da H, RNA'da OH'tır.
kod: |
  <svg viewBox="0 0 500 280">
    <circle cx="80" cy="66" r="36" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
    <text x="80" y="72" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">fosfat</text>
    <path d="M114 78L160 96L170 128" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <path d="M230 88L298 136L272 212H188L162 136Z" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="3"/>
    <text x="230" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">şeker</text>
    <path d="M298 136L346 110" stroke="var(--ink-2)" stroke-width="3"/>
    <rect x="346" y="58" width="124" height="80" rx="16" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <text x="408" y="104" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">baz</text>
    <g font-size="16" fill="var(--ink-2)"><text x="168" y="92">5'</text><text x="136" y="152">4'</text><text x="306" y="156">1'</text><text x="156" y="208">3'</text><text x="290" y="208">2'</text></g>
    <path d="M272 212L300 246" stroke="var(--ink-2)" stroke-width="3"/>
    <text x="308" y="244" font-size="16" fill="var(--ink)">DNA'da H</text><text x="308" y="266" font-size="16" fill="var(--ink)">RNA'da OH</text>
    <path d="M188 212L166 246" stroke="var(--ink-2)" stroke-width="3"/><text x="150" y="266" text-anchor="middle" font-size="16" fill="var(--ink)">OH</text>
  </svg>
```

Bazlar iki aileye ayrılır. **Pürinler** adenin (A) ve guanindir (G). **Pirimidinler** sitozin (C), timin (T) ve urasildir (U). Timin DNA'da, urasil RNA'da bulunur; adenin, guanin ve sitozin ikisinde de ortaktır. Eşleşme kuralı sabittir: DNA'da **A ile T**, RNA'da **A ile U**, her ikisinde **G ile C** eşleşir. Dikkat edilirse her eşleşmede bir pürin ile bir pirimidin karşı karşıya gelir.

```gruplandir
baslik: Pürin mi, pirimidin mi?
gruplar:
  Pürin: [Adenin, Guanin]
  Pirimidin: [Sitozin, Timin, Urasil]
```

## DNA çift sarmalı

DNA'nın yapısını Watson ve Crick modeli açıklar. Molekül, birbirine dolanmış iki polinükleotid iplikçikten oluşur. Bir merdiven düşünülürse şeker ve fosfat yan kolları, baz çiftleri basamakları oluşturur; merdiven burulunca çift sarmal ortaya çıkar. Temel özellikleri şunlardır:

![DNA'nın üç boyutlu modeli: küçük ve büyük oluk dönüşümlü sıralanır](mikrobiyoloji/b-dna-uzay.webp)

- İplikçikler **antiparaleldir**: biri 5' → 3', öteki 3' → 5' yönünde uzanır.
- İplikçikler **tamamlayıcıdır (komplementer)**: bir iplikçikte TTGCATG varsa karşısında AACGTAC bulunur. Bazları hidrojen bağları bir arada tutar.
- **A miktarı T'ye, G miktarı C'ye eşittir.** A/T = 1 ve G/C = 1'dir. Buna karşılık (A+T)/(G+C) oranı cins, tür ya da alttüre özgüdür.
- Şeker yalnızca **deoksiribozdur**. Fosfat grubu DNA'ya **asit özelliği** kazandırır.
- İki baz arası **0,34 nm**, sarmalın bir dönüşü **3,4 nm** ve **10 baz** uzunluğundadır. Sarmalın çapı 2 nm'dir. Yüzeyinde bir küçük, bir büyük oluk bulunur.
- Isıya çok dayanıklıdır (slaytta yaklaşık 100 °C verilir).

```svg
baslik: Antiparalel ve tamamlayıcı iplikçikler
aciklama: Üstteki iplikçik 5' ucundan 3' ucuna, alttaki 3' ucundan 5' ucuna uzanır. A ile T, G ile C karşı karşıya gelir.
kod: |
  <svg viewBox="0 0 520 210">
    <path d="M46 48H462M454 40L466 48L454 56" fill="none" stroke="var(--c5)" stroke-width="4"/>
    <path d="M474 162H58M66 154L54 162L66 170" fill="none" stroke="var(--c4)" stroke-width="4"/>
    <g font-size="17" font-weight="700" fill="var(--ink)"><text x="18" y="54">5'</text><text x="476" y="54">3'</text><text x="24" y="168">3'</text><text x="482" y="168">5'</text></g>
    <g stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="4 4"><path d="M90 88V122M148 88V122M206 88V122M264 88V122M322 88V122M380 88V122M438 88V122"/></g>
    <g fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"><rect x="72" y="56" width="36" height="32" rx="6"/><rect x="130" y="56" width="36" height="32" rx="6"/><rect x="188" y="56" width="36" height="32" rx="6"/><rect x="246" y="56" width="36" height="32" rx="6"/><rect x="304" y="56" width="36" height="32" rx="6"/><rect x="362" y="56" width="36" height="32" rx="6"/><rect x="420" y="56" width="36" height="32" rx="6"/></g>
    <g fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"><rect x="72" y="122" width="36" height="32" rx="6"/><rect x="130" y="122" width="36" height="32" rx="6"/><rect x="188" y="122" width="36" height="32" rx="6"/><rect x="246" y="122" width="36" height="32" rx="6"/><rect x="304" y="122" width="36" height="32" rx="6"/><rect x="362" y="122" width="36" height="32" rx="6"/><rect x="420" y="122" width="36" height="32" rx="6"/></g>
    <g text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)"><text x="90" y="78">T</text><text x="148" y="78">T</text><text x="206" y="78">G</text><text x="264" y="78">C</text><text x="322" y="78">A</text><text x="380" y="78">T</text><text x="438" y="78">G</text><text x="90" y="144">A</text><text x="148" y="144">A</text><text x="206" y="144">C</text><text x="264" y="144">G</text><text x="322" y="144">T</text><text x="380" y="144">A</text><text x="438" y="144">C</text></g>
    <text x="260" y="26" text-anchor="middle" font-size="15" fill="var(--ink-2)">artı (+) iplikçik</text><text x="260" y="194" text-anchor="middle" font-size="15" fill="var(--ink-2)">eksi (−) iplikçik</text>
  </svg>
```

A ile T'nin ve G ile C'nin eşit olması, tamamlayıcılığın doğrudan sonucudur: her A'nın karşısında bir T vardır. (A+T)/(G+C) oranı ise böyle bir zorunluluk taşımaz. Bir türün DNA'sı A-T çiftlerinden, bir başkasınınki G-C çiftlerinden zengin olabilir. Bu yüzden oran, cins, tür veya alttürü ayırt etmeye yarar.

### Türler arasında ne değişir?

DNA bütün canlılarda aynı tip yapıdadır: binlerce nükleotidlik bir çift sarmal. Türler arasında değişen özellikler şunlardır:

1. **Molekül sayısı:** bakteride 1, ökaryotlarda birçok.
2. **Uzunluk:** birkaç bin baz çiftinden birkaç milyar baz çiftine kadar.
3. **Biçim:** doğrusal (lineer) veya halkasal (sirküler).
4. **Yerleşim:** çekirdek içinde veya çekirdekten bağımsız.
5. **Baz dizisi:** en temel farktır. Her DNA molekülünün kendine özgü dizisi vardır; farklı dizi, farklı genetik bilgi demektir.

### DNA ve RNA neden farklıdır?

Farkların hepsi tek bir amaca hizmet eder: genetik bilgiyi taşıyan **tek örneği, genomik DNA'yı korumak**. RNA'nın ise hücrede çok sayıda kopyası vardır. Bir RNA kopyasının bozulması hücreyi sarsmaz, genomik DNA'nın bozulması ise bilginin kaybı demektir.

```karsilastir
baslik: DNA ve RNA
sutunlar: [DNA, RNA]
satirlar:
  - { ozellik: Şeker, degerler: ["Deoksiriboz: 1 OH grubu, daha kararlı", "Riboz: 2 reaktif OH grubu"] }
  - { ozellik: Özel baz, degerler: ["Timin: onarım sistemi DNA'yı bununla tanır", Urasil] }
  - { ozellik: Zincir, degerler: ["Çift: biri zedelenirse bilgi ötekinde saklıdır", "Genellikle tek, DNA'dan her zaman kısa"] }
  - { ozellik: Kopya sayısı, degerler: [Genomik DNA tek örnek, Çok sayıda kopya] }
```

**Şeker neden deoksiribozdur?** Deoksiribozda bir, ribozda iki reaktif OH grubu vardır. Tepkimeye girebilecek grup sayısı az olduğu için DNA daha kararlı (stabil) bir moleküldür.

**DNA neden çift zincirlidir?** İki zincir birbirinin tamamlayıcısıdır. Biri zedelenirse aynı bilgi ötekinde saklı kalır ve bozulan bölüm yeniden kurulabilir. Tek zincirli RNA'da böyle bir yedek yoktur.

**Timin neden DNA'dadır?** Sitozin, NH₂ grubunu kaybederse (**dezaminasyon**) urasile dönüşür. Bu bir mutasyondur. **Tamir enzimleri** DNA'da urasil gördüğünde bunun hata olduğunu anlar ve onu yeniden sitozine çevirir. DNA'yı RNA'dan ayırmasını sağlayan ipucu timindir. DNA'da da doğal olarak urasil bulunsaydı hatalı urasil ile gerçek urasil ayırt edilemezdi.

:::bilgi DNA'yı bozan başka olaylar
**Depürinasyonda** guanin gibi bir pürin bazı şekerden kopar, geriye bazsız bir şeker kalır. **UV ışığı** ise yan yana duran iki timini birbirine bağlar ve **timin dimeri** oluşturur.
:::

![DNA zincirinde hasar (temsilî çizim)](ikon/b-dna-hasari.svg)

## Genetik kod

Baz dizisi, amino asit dizisine **üçlü gruplar** hâlinde çevrilir. Her üçlüye **kodon** denir. Dört çeşit bazla 4³ = **64 kodon** kurulabilir.

- **61 kodon** 20 amino asidi kodlar. Örneğin GCG alanini kodlar.
- **3 kodon** amino asit kodlamaz, sentezi bitirir: **UAA, UAG, UGA** (stop kodonları).
- **AUG** (DNA'da ATG) hem metiyonini kodlar hem de **başlangıç kodonudur**.
- Metiyonin ve triptofanı yalnızca **bir** kodon, lösini ise **altı** kodon kodlar.
- Kod bütün canlılarda ortaktır, yani evrenseldir.

Neden üçlü gruplar? Dört baz ve üç konum 64 olasılık verir; bu da 20 amino asidi karşılamaya fazlasıyla yeter. Olasılıklar amino asitlerden çok olduğu için aynı amino asidi birden fazla kodon gösterebilir. Kod bu nedenle **tekrarlıdır**.

Bir gendeki baz dizisi bir proteini kodlayan bilgiyi içerir. Bir proteinin de en az bir biyolojik işlevi vardır. Bilgi DNA'dan mRNA'ya, oradan proteine akar ve buna **gen ekspresyonu** denir. Örnekle izleyelim: DNA'daki GCC ATC TGG dizisinden CGG UAG ACC mRNA'sı oluşur.

:::dikkat Stop kodonunu gözden kaçırma
Yukarıdaki örnekte ikinci kodon **UAG**, yani bir stop kodonudur. Kodon tablosunu kullanırken üçlüleri tek tek denetle. Tablonun tamamı transkripsiyon ve translasyon bölümündedir.
:::

## RNA'nın üç tipi

RNA protein sentezini gerçekleştiren moleküldür. Genellikle tek zincirlidir. Tek zincir olması ona esneklik verir: iki farklı RNA tamamlayıcı bölgelerinden eşleşebilir, ya da aynı zincirin tamamlayıcı bölgeleri kendi aralarında birleşebilir (**self-komplementerlik**). tRNA'nın biçimi böyle oluşur.

```grafik
tur: pasta
baslik: Bakteri RNA'sının dağılımı
birim: "%"
x: [rRNA, tRNA, mRNA]
seriler:
  - { ad: Oran, veri: [82, 16, 2] }
not: "Slaytların bir yerinde tRNA %15, bir yerinde %16 verilir."
```

### rRNA ve ribozom

**Ribozom**, sitoplazmada protein sentezini yapan parçacıktır. rRNA ve ribozomal proteinlerden (r-protein) oluşur; yapısının **%65'i rRNA'dır**. Bakteri (*E. coli*) ribozomu **70S** büyüklüğündedir ve iki alt birimden oluşur: büyük **50S**, küçük **30S**. S (Svedberg), çökme (sedimantasyon) hızının birimidir. 50S alt biriminin 34 proteininden 30'u birbirinden farklı, 4'ü aynıdır.

| Alt birim | Kütle | rRNA | r-protein |
|---|---|---|---|
| Küçük, **30S** | 900 kDa | 16S (1542 nükleotid) | 21 farklı protein (S1-S21) |
| Büyük, **50S** | 1600 kDa | 5S (120 nükleotid) ve 23S (2904 nükleotid) | 34 protein (L harfiyle adlandırılır) |

![Ribozomun kristalografik görünümü: solda 30S, sağda 50S alt birimi. mRNA renkli bölgelerle temas eder.](mikrobiyoloji/b-ribozom-kristal.webp)

rRNA'nın görevleri: ribozoma biçimini verir, tRNA ve mRNA'nın ribozoma bağlanmasına yardım eder ve translasyonun başlayacağı AUG'nin tanınmasını sağlar. Bunu şöyle yapar: 30S'deki **16S rRNA'nın 3' ucu**, mRNA'da AUG'den hemen önce duran kısa **Shine-Dalgarno dizisine** bağlanır. İki dizi birbirinin tamamlayıcısıdır. Ribozom böylece mRNA üzerinde doğru yere, başlangıç kodonuna yerleşir.

### tRNA

**tRNA**, amino asitleri sitoplazmadan ribozoma taşır. Yaklaşık 80-100 nükleotidlik zinciri, tamamlayıcı bölgelerin hidrojen bağıyla eşleşmesi sonucu **yonca yaprağı** biçimini alır. Eşleşmeyen bölgeler halka hâlinde kalır; buralarda hipoksantin gibi **atipik nükleotidler** bulunur. İki uç bölge görev taşır:

- **3' ucu** bütün tRNA'larda **CCA** ile biter. Amino asit buraya bağlanır.
- **Antikodon** halkadaki üç nükleotiddir. mRNA'daki kodonu tanır.

Yonca yaprağı biçimi yalnızca görünüş değildir. Antikodonu bir uca, amino asidi karşı uca yerleştirir ve tRNA'nın mRNA ile antiparalel temas kurmasını sağlar. tRNA bu yapısıyla nükleotid dili ile amino asit dili arasında çevirmenlik yapar.

![tRNA'nın yonca yaprağı yapısı: üstte amino asidin bağlandığı uç, altta antikodon halkası](ikon/b-trna.svg)

### Kodon ile antikodonun eşleşmesi

Kodon ile antikodon hidrojen bağıyla, **antiparalel** ve **tamamlayıcı** biçimde eşleşir. mRNA'daki 5'-AUG-3' kodonunu tRNA'daki 3'-UAC-5' antikodonu tanır. Antikodon da kodon gibi üç nükleotidden (triplet) oluşur. Bir ucu 3', öteki ucu 5' olan iki kısa dizinin yönleri birbirine ters düşer; bu nedenle antikodonu yazarken yönünü belirtmek gerekir.

```svg
baslik: Kodon ve antikodon eşleşmesi
aciklama: mRNA'daki 5'-AUG-3' kodonu, tRNA'daki 3'-UAC-5' antikodonu ile hidrojen bağları kurar.
kod: |
  <svg viewBox="0 0 440 270">
    <path d="M150 128V24M290 128V52" stroke="var(--c1)" stroke-width="4" fill="none"/>
    <text x="112" y="34" text-anchor="middle" font-size="16" fill="var(--ink)">3' (OH)</text><text x="332" y="60" text-anchor="middle" font-size="16" fill="var(--ink)">5' (P)</text>
    <text x="220" y="74" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">tRNA</text><text x="220" y="98" text-anchor="middle" font-size="16" fill="var(--ink-2)">antikodon</text>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"><rect x="128" y="118" width="44" height="40" rx="8"/><rect x="198" y="118" width="44" height="40" rx="8"/><rect x="268" y="118" width="44" height="40" rx="8"/></g>
    <g stroke="var(--ink-2)" stroke-width="2.5" stroke-dasharray="4 4"><path d="M150 160V184M220 160V184M290 160V184"/></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><rect x="128" y="186" width="44" height="40" rx="8"/><rect x="198" y="186" width="44" height="40" rx="8"/><rect x="268" y="186" width="44" height="40" rx="8"/></g>
    <g text-anchor="middle" font-size="19" font-weight="700" fill="var(--ink)"><text x="150" y="145">U</text><text x="220" y="145">A</text><text x="290" y="145">C</text><text x="150" y="213">A</text><text x="220" y="213">U</text><text x="290" y="213">G</text></g>
    <path d="M40 234H400M390 226L404 234L390 242" fill="none" stroke="var(--c2)" stroke-width="4"/>
    <text x="30" y="216" font-size="16" fill="var(--ink)">5' (P)</text><text x="352" y="216" font-size="16" fill="var(--ink)">3' (OH)</text>
    <text x="220" y="260" text-anchor="middle" font-size="16" fill="var(--ink-2)">mRNA kodonu</text>
  </svg>
```

### Wobble: esnek eşleşme

Kural her kodona ayrı bir tRNA gerektirseydi hücrenin 61 farklı tRNA yapması gerekirdi. Oysa Crick'in 1966'daki hipotezine göre 20 amino asit için **32 tRNA yeterlidir**, çünkü bazı tRNA'lar birden çok kodonu tanır.

Aynı amino asidi kodlayan kodonların çoğunlukla yalnızca **üçüncü bazı** farklıdır. UUU ile UUC fenilalanini; UCU, UCC, UCA ve UCG serini kodlar. Kodonun ilk iki bazı antikodonun son iki bazıyla her zaman tam eşleşir. Kodonun **üçüncü bazı** ile antikodonun **birinci bazı** arasındaki eşleşme ise gevşektir. Bu esnekliğe **wobble** (oynaklık) denir.

| Antikodonun 1. bazı | Kodonun 3. bazında tanıyabildikleri |
|---|---|
| A | U, C, A |
| U | A, G |
| G | C, U |
| C | G |

:::dikkat Tablodaki A satırı
Slaytta antikodondaki **A**'nın U, C ve A'yı tanıdığı yazılıdır. Burada A değil, **inozin (I)** kastedilmiş olabilir.
:::

:::onemli Wobble bakteriye ne kazandırır?
**Ekonomi:** 61 yerine 32 tRNA ve enzim yeter. **Hız:** gevşek bağ tRNA'nın kolay ayrılmasını sağlar, protein sentezi hızlanır. **Güvenlik:** kodonun üçüncü bazındaki mutasyon çoğu kez daha kolay tanınıp onarılır, işlevi farklı mutant protein yapımı önlenir.
:::

```esles
baslik: Molekülü göreviyle eşleştir
ciftler:
  - [mRNA, Genetik bilgiyi ribozoma taşır]
  - [tRNA, Amino asidi ribozoma taşır]
  - [16S rRNA, Shine-Dalgarno dizisine bağlanır]
  - [CCA ucu, Amino asidin tRNA'ya bağlandığı yer]
  - [Antikodon, mRNA'daki kodonu tanır]
  - [Svedberg, Çökme hızı birimi]
```

:::ozet Bölüm özeti
DNA çift zincirli, antiparalel ve tamamlayıcıdır; deoksiriboz ve timin onu dayanıklı ve onarılabilir kılar. RNA çoğunlukla tek zincirlidir. Kod üçlüdür: 61 kodon amino asit, 3 kodon stop anlamına gelir. rRNA ribozomu kurar, tRNA amino asidi taşır, mRNA bilgiyi getirir.
:::
