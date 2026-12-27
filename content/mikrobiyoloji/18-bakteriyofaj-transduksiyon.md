---
baslik: Bakteriyofajlar ve transdüksiyon
ozet: Fajların yapısı ve sınıfları, üreme evreleri, litik ve lizojenik enfeksiyon, faj izolasyonu ve fajla gen aktarımı.
grup: Bakteri genetiği
sure: 35
slaytlar: "636-687"
hedefler:
  - Fajın yapısını çizip Bradley sınıflandırmasındaki tipleri ayırt edebilmek
  - Faj üremesinin dört evresini, eklips ve olgunlaşma dönemleriyle açıklayabilmek
  - Litik, nonlitik ve lizojenik enfeksiyonu karşılaştırabilmek
  - Lizojenik bakterinin süperenfeksiyona direncini ve uyarımla litik yola geçişini anlatabilmek
  - Generalize, özel ve abortif transdüksiyonu birbirinden ayırabilmek
---

## Bakteriyofaj nedir, nerede kullanılır?

**Bakteriyofaj (faj)**, bakterileri enfekte eden virüstür. Bakterileri tutan filtrelerden geçecek kadar küçüktür. Bu bölümde faj iki yönüyle ele alınır: bakteride çoğalan bir etken ve bakteriler arasında gen taşıyan bir araç.

Fajların kullanım alanları ve etkileri şunlardır:

- **Profilaksi ve sağaltım**
- **Hastalık etkenlerinin tanımlanması** (antraks, salmonelloz, bruselloz gibi)
- **Rekombinant DNA teknolojisinde vektör** olarak kullanım
- Bakterilerde **direnç gelişimi**, **virülans faktörlerinin aktarılması** ve **antijenik konversiyon**

:::klinik Fajla etken tanıma
**Gama fajı** *Bacillus anthracis*'e özgüdür. Kolonileri üzerinde erime ve plak oluşturur. Böylece *B. anthracis*, antraksa benzeyen *B. cereus*, *B. subtilis* ve *B. megaterium* gibi basillerden ayrılır.

***Brucella*** türlerinin tiplendirilmesinde faj duyarlılığına bakılır. **Tbilisi, Weybridge ve Berkeley** fajları kullanılır. R formundaki *Brucella*'lar bu fajlarla lize olmaz.
:::

Fajlar bakterinin bulunduğu her yerde vardır: sindirim sistemi, dışkı, lağım suyu, dere, göl, deniz suyu ve gübreli toprak. Ayrıca profaj taşıyan lizojenik bakterilerden de elde edilebilirler.

## Fajın yapısı ve Bradley sınıflandırması

Kuyruklu bir fajda iki ana bölüm vardır. **Baş**, kapsomerlerden oluşan bir **kapsiddir** ve içinde nükleik asit (DNA veya RNA) bulunur. **Kuyruk** başa **yaka** ile bağlanır; bazı fajlarda kasılabilen (**kontraktil**) bir kılıfla sarılıdır. Kuyruğun ucunda **levha, iğne ve fibriller** yer alır. Fajlar biçimce üç kümede düşünülebilir: kuyruklu, kuyruksuz ve filamentöz (ipliksi).

```etiketli
baslik: Kuyruklu fajın bölümleri
gorsel: ikon/b-faj-ici.svg
noktalar:
  - { x: 62, y: 14, ad: Baş (kapsid), not: "Kapsomerlerden oluşan kılıftır. Genetik materyali taşır." }
  - { x: 62, y: 30, ad: Nükleik asit, not: "DNA veya RNA. Tip A fajlarda çift iplikçikli doğrusal DNA'dır." }
  - { x: 62, y: 45, ad: Yaka, not: "Başla kuyruk arasındaki bağlantı." }
  - { x: 62, y: 62, ad: Kontraktil kılıf, not: "Kasılınca kuyruk hücre duvarına girer." }
  - { x: 62, y: 80, ad: Kuyruk levhası ve iğnesi, not: "Tip A fajlarda levha altıgendir." }
  - { x: 86, y: 88, ad: Kuyruk fibrilleri, not: "Bakteri yüzeyine tutunmada görev alan ince uzantılar." }
```

**Bradley sınıflandırması** fajları biçim ve nükleik asitlerine göre A'dan G'ye ayırır:

| Tip | Biçim | Nükleik asit | Örnek |
|---|---|---|---|
| **A** | Polihedral baş; uzun kuyruk, kontraktil kılıf, altıgen levha, iğne ve fibriller | Çift iplikçikli doğrusal DNA | *E. coli* T-çift fajları: T2, T4, T6 |
| **B** | Altıgen profilli baş; uzun kuyruk, kontraktil kılıf yok; levha, iğne ve fibril genellikle yok | Çift iplikçikli doğrusal DNA | T1, T5, lambda (λ) |
| **C** | Baş A ve B'ye benzer; çok kısa ve kasılmayan kuyruk; levha, iğne, fibril yok | Çift iplikçikli doğrusal DNA | T3, T7, *Salmonella* P22 |
| **D** | Kuyruksuz, ikozahedral, büyük kapsomerli, çok küçük (25 nm) | Tek iplikçikli halkasal DNA | ØX174, S13 |
| **E** | D'ye benzer, kapsomerleri çok küçük | Tek iplikçikli doğrusal **RNA** | f2, R17, fr, MS2 |
| **F** | Esnek, filamentöz | Tek iplikçikli DNA (slaytta doğrusal) | f1, fd, M13 |
| **G** | Kapsidi yok; pleomorfik, lipid içeren zarflı fajlar da bu gruptadır | Çift iplikçikli DNA | *Mycoplasma* fajı MV-L2 (slaytta MÖ-L2) |

Tip A fajlara *E. coli*, öteki enterobakteriler, pseudomonaslar, stafilokok, mikobakteri, *Acinetobacter*, laktobasil ve spor oluşturan basillerde rastlanır. Tip E ve F fajlar *E. coli*'nin **seks pilusuna** tutunur: E tipi pilusun çevresine, F tipi pilusun ucuna yapışır.

```svg
baslik: Bradley tiplerinin biçimleri
aciklama: A uzun ve kasılabilen kuyruklu, B uzun ve kasılmayan kuyruklu, C kısa kuyruklu, D büyük kapsomerli kuyruksuz, E küçük kapsomerli kuyruksuz, F filamentözdür.
kod: |
  <svg viewBox="0 0 520 240">
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="3"><path d="M48 24L74 38V68L48 82L22 68V38Z"/><path d="M136 24L162 38V68L136 82L110 68V38Z"/><path d="M224 24L250 38V68L224 82L198 68V38Z"/></g>
    <rect x="40" y="86" width="16" height="74" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/><path d="M40 100H56M40 114H56M40 128H56M40 142H56" stroke="var(--c3)" stroke-width="2.5"/>
    <path d="M30 164H66" stroke="var(--c4)" stroke-width="5"/><path d="M34 164L16 146L6 184M62 164L80 146L90 184M42 166L30 186M54 166L66 186" fill="none" stroke="var(--c4)" stroke-width="2.5"/>
    <rect x="130" y="86" width="12" height="92" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/><rect x="218" y="86" width="12" height="26" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <g fill="none" stroke="var(--c5)" stroke-width="3"><path d="M312 60L336 74V102L312 116L288 102V74Z"/><path d="M398 60L422 74V102L398 116L374 102V74Z"/></g>
    <g fill="var(--c5)"><circle cx="312" cy="60" r="9"/><circle cx="336" cy="74" r="9"/><circle cx="336" cy="102" r="9"/><circle cx="312" cy="116" r="9"/><circle cx="288" cy="102" r="9"/><circle cx="288" cy="74" r="9"/><circle cx="398" cy="60" r="4"/><circle cx="422" cy="74" r="4"/><circle cx="422" cy="102" r="4"/><circle cx="398" cy="116" r="4"/><circle cx="374" cy="102" r="4"/><circle cx="374" cy="74" r="4"/></g>
    <path d="M488 30C460 62 512 96 484 128C462 156 500 172 482 184" fill="none" stroke="var(--c6)" stroke-width="5" stroke-linecap="round"/>
    <g text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)"><text x="48" y="212">A</text><text x="136" y="212">B</text><text x="224" y="212">C</text><text x="312" y="212">D</text><text x="398" y="212">E</text><text x="484" y="212">F</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="48" y="232">T4</text><text x="136" y="232">lambda</text><text x="224" y="232">T7</text><text x="312" y="232">ØX174</text><text x="398" y="232">MS2</text><text x="484" y="232">M13</text></g>
  </svg>
```

```gruplandir
baslik: Fajı tipine yerleştir
gruplar:
  Tip A: [T2, T4]
  Tip B: [Lambda, T5]
  Tip C: [T7, P22]
  Tip D: [ØX174]
  Tip E: [MS2]
  Tip F: [M13]
```

## Fajların üremesi

Faj kendi başına çoğalamaz, duyarlı bir bakteriye ihtiyaç duyar. Üreme dört evrede olur: **adsorpsiyon, penetrasyon, latent dönem, lizis ve dışarı çıkış**.

### 1. Adsorpsiyon

Faj bakteri yüzeyine tutunur. Kuyruklu fajlar kuyruklarıyla, ötekiler yüzeyleriyle bağlanır. Bağlanma, bakterinin fizyolojik durumuna ve fajın türüne göre değişir. Yapışma **geri dönüşsüzdür (irreversibl)**.

Bakteri yüzeyindeki bağlanma noktaları fajın **reseptörleridir**: pilus, teikoik asit, flagella, lipoprotein, protein, lipopolisakkarit ve hücre duvarının bazı başka bileşenleri. Her faj kendi reseptörünü seçer:

| Faj | Tutunduğu yer |
|---|---|
| T3, T4, T7 | Lipopolisakkarit (LPS) |
| T2, T6 | Lipoprotein |
| *Bacillus subtilis*'in kontraktil kuyruklu PBS1 fajı | Flagella |
| f1, fd, M13 (filamentöz) | Seks pilusunun ucu |

![T2 fajlarının bakteri yüzeyine tutunması (elektron mikroskobu)](mikrobiyoloji/b-t2-adsorpsiyon.webp)

### 2. Penetrasyon

Adsorpsiyondan çok kısa süre sonra fajın nükleik asidi (DNA veya RNA) hücreye **şırınga edilir**. T-çift fajlarında (T2, T4, T6) kuyruğu saran kılıf kasılır ve kuyruk hücre duvarına girer. Kapsiddeki genetik materyal kuyruktaki kanaldan geçip önce **periplazmik boşluğa**, oradan **sitoplazmaya** ulaşır. Açılan deliği bakteri kapatır. Hücreye giren yalnızca nükleik asittir, boş kapsid dışarıda kalır.

### 3. Latent dönem

Genetik materyalin sitoplazmaya girmesinden olgun fajların oluşmasına kadar geçen süredir. İki bölümü vardır:

- **Eklips dönemi:** latent dönemin ilk yarısıdır. Hücrede **hiç olgun faj bulunmaz**. Bu sırada fajın genetik materyali çoğaltılır, gereken ilk proteinler ile baş, kuyruk, levha ve fibril gibi parçalar ayrı ayrı sentezlenir.
- **Olgunlaşma (montaj) dönemi:** hazır parçalar birleştirilir ve olgun, enfektif fajlar ortaya çıkar.

Çift iplikçikli DNA fajlarında genomun çoğalması şöyle yürür: doğrusal faj DNA'sı yapışkan uçlarından birleşip hücrede halka olur (**replikatif form, RF**). Litik yolda **dönen çember** replikasyonu başlar: iplikçiklerden biri kesilir, 5' ucu dışarı doğru uzar, ikinci iplikçik de sentezlenir. Art arda dizili uzun bir DNA (**konkatemer**) oluşur. Konkatemer **cos bölgelerinden** kesilir ve her parça bir faj başına paketlenir. Lizojenik (latent) yolda ise halka, *E. coli* DNA'sına katılır.

### 4. Lizis ve dışarı çıkış

Çoğalan fajlar bakteriyi parçalar (**lizis**) ve dışarı çıkar. Ancak her faj hücreyi parçalamaz. Bazı durumlarda olgun fajlar hücre duvarından çıkar, bakteride değişiklik olmaz ve yaşamı sürer (**persistent enfeksiyon**). Lizojenik formda ise faj DNA'sı genellikle bakteri genomuyla birleşmiş durumdadır (**latent enfeksiyon**).

```sirala
baslik: Faj üremesini sırala
ogeler: [Faj reseptöre tutunur, Kılıf kasılır ve nükleik asit hücreye girer, Faj parçaları ayrı ayrı sentezlenir, Parçalar birleşip olgun faj oluşur, Hücre parçalanır ve fajlar çıkar]
```

## Üç enfeksiyon tipi

```karsilastir
baslik: Litik, nonlitik ve lizojenik enfeksiyon
sutunlar: [Litik, Nonlitik (persistent), Lizojenik (latent)]
satirlar:
  - { ozellik: Faj DNA'sı, degerler: [Hücrede çoğalır, "Çoğalır, bir kopyası kardeş hücreye geçer", "Genomla birleşir (profaj)"] }
  - { ozellik: Konakçı, degerler: [Parçalanır, "Beslenmesi ve çoğalması bozulmaz", "Yaşar, lizojenik bakteri olur"] }
  - { ozellik: Fajlar, degerler: ["Virülent: T2, T4, T7, ØX174, MS2", "Temperate: P1", "Genellikle temperate: lambda, beta fajı"] }
```

### Litik enfeksiyon ve plak

Virülent faj, katı besiyerindeki bakteri tabakasında çoğaldıkça bakterileri parçalar ve yuvarlak açıklıklar bırakır. Bunlara **plak** (litik odak, dejenerasyon odağı) denir. Bir plağı, tek bir enfeksiyöz faj ya da genellikle birden çok fajdan oluşan bir **enfeksiyöz ünite** başlatır.

Plaklar sayılarak başlangıç süspansiyonundaki enfeksiyöz faj miktarı hesaplanır. Sonuç **pfu** (plak oluşturan ünite) ile verilir ve bu işleme faj **titrasyonu** denir. Sıvı kültürde plak görülmez, onun yerine bulanık kültür **berraklaşır**.

### Lizojeni

Faj DNA'sı genomla birleşip onun bir devamı hâline gelince **profaj** adını alır. Profajı taşıyan bakteri **lizojenik bakteridir**. Genom her kopyalandığında profaj da kopyalanır ve kardeş hücreye geçer. *E. coli*'nin lambda fajı, *Corynebacterium diphtheriae*'nin beta fajı ve *Clostridium botulinum* tip C'nin toksin sentezini kodlayan fajları örnektir.

Lizojeniyi hücrede sentezlenen **represör proteinler** sürdürür. Represör, fajın çoğalmasını baskılar. Bunun iki sonucu vardır:

1. Profaj sessiz kalır, hücre parçalanmaz.
2. Aynı faj hücreye ikinci kez girerse o da baskılanır ve çoğalamaz. Buna **süperenfeksiyon immünitesi** denir. Represör yetersizse ya da ikinci faj farklı özellikteyse süperenfeksiyon gerçekleşebilir.

### Uyarım: lizojeniden litik yola

Lizojenik bakteri **UV ışınına** veya **mitomisin C**'ye maruz kalırsa faj DNA'sı zedelenir ve denge bozulur:

```akis
baslik: Profajın uyarılması
yon: dikey
dugumler:
  - ad: Olumsuz koşul
    not: "UV ışını veya mitomisin C"
    ok: proteazlar devreye girer
  - ad: recA proteini
    not: represörlerin yıkımı
    ok: baskı kalkar
  - ad: Eksizyon
    not: faj DNA'sı kromozomdan çıkar
    ok: halkalaşır, çoğalır
  - ad: Litik üreme
    not: "faj virülent gibi davranır, hücre lize olur"
```

```widget
ad: mikrobiyoloji/LitikLizojenik
```

![Lambda fajının elektron mikroskobik görünümü: altıgen baş ve uzun kuyruk](mikrobiyoloji/b-lambda-em.webp)

### Lizojenik (antijenik) konversiyon

Bakterinin **profaj sayesinde yeni özellik kazanmasına** lizojenik konversiyon denir. Kazanılan özellik antijenikse **antijenik konversiyon** da denir. Üç örnek:

- ***Salmonella* ve epsilon fajı:** Yüzeydeki LPS'nin şeker bölümü değişir. Bakterinin somatik antijeni farklılaşır, yüzey reseptörleri de değiştiği için **başka fajların enfeksiyonu önlenir**.
- ***C. diphtheriae* ve beta fajı:** Bakteri toksin yapma yeteneği (toksijenite) kazanır.
- ***C. botulinum* tip C:** Toksijeniteyi yine fajı sağlar.

Lizojenik hücre bazen profajını kaybederek **iyileşir**. O zaman fajlara karşı yeniden duyarlı olur ve tekrar lizojenik duruma geçebilir.

### Faj rekombinasyonu

Genetik olarak akraba iki faj suşu aynı bakteriyi birlikte enfekte ederse (**koenfeksiyon**), genomları arasında rekombinasyon olabilir ve yeni özellikte (mutant) fajlar doğar. Agar üzerinde ana fajların plaklarından farklı plaklar görülür. Bu özellikten yararlanarak **fajların genetik haritası** çıkarılır.

## Faj izolasyonu ve titrasyonu

```adimlar
baslik: Dışkıdan faj izolasyonu
adimlar:
  - ad: Örnek
    metin: "5 g dışkı ya da 5 ml dışkılı sıvı alınır."
  - ad: Zenginleştirme
    metin: "Örnek 50 ml uygun sıvı besiyerine eklenir ve homojenize edilir."
  - ad: Santrifüj
    metin: "Kültür sıvısı kuvvetlice santrifüj edilir, üst sıvı ayrılır."
  - ad: Süzme
    metin: "Üst sıvı 0,2 µm'lik milipor filtreden süzülür. Bakteriler filtrede kalır, **fajlar süzüntüye (filtrata) geçer**."
  - ad: Saptama
    metin: "Filtrat, katı besiyerinde üretilen çeşitli bakterilerin üzerine damlatılır. Damlanın değdiği yerdeki **erime**, fajın varlığını gösterir."
```

**Lizojenik suşlardan izolasyonda** faj hücrede profaj hâlinde olduğundan önce uyarılması gerekir. En yaygın yöntem suş süspansiyonunu **UV ışınına** tutmaktır. Ardından suş ekilir ve kolonilerinde plak aranır.

**Titrasyon** koloni sayımına benzer. Faj süspansiyonu iki katlı sulandırılır. Son 3-4 sulandırmadan 0,01 ml, bakterinin homojen yayıldığı katı besiyerine ekilir. 24 saat inkübasyondan sonra plaklar sayılır ve ilk süspansiyondaki faj miktarı pfu olarak bulunur.

## Transdüksiyon

**Transdüksiyon**, genetik materyalin verici bakteriden alıcıya **faj aracılığıyla** aktarılmasıdır. Gram negatiflerde (*Salmonella, E. coli, Shigella, Proteus, Vibrio, Pseudomonas aeruginosa*) ve Gram pozitiflerde (stafilokok ve basiller) görülür. Üç biçimi vardır.

### Generalize transdüksiyon

Faj hücrede olgunlaşırken konakçının DNA'sı parçalanır. Faj kapsidleri ayrı yerde sentezlenir ve doldurulurken bir **bakteri DNA'sı parçası rastlantıyla** kapside girebilir. Bu faj yeni bir bakteriyi enfekte ettiğinde taşıdığı parçayı da verir. Birkaç krosing over'dan sonra parça alıcının kromozomuna katılır ve alıcı o özelliği kazanır. Parça rastgele seçildiği için **herhangi bir gen** aktarılabilir.

### Özel (spesifik) transdüksiyon

Bazı fajlar kromozomda **belli genlerin yanına** yerleşip profaj olur. Hücre UV ışınına tutulursa profaj etkinleşir, yerinden ayrılır ve hücreyi lize eder. Ayrılırken bitişiğindeki bakteri genini de birlikte koparabilir. Bu yüzden yalnızca **profajın komşusu olan genler** aktarılır.

Klasik örnek **lambda fajıdır**. *E. coli* kromozomunda **galaktoz (*gal*)** ile **biyotin (*bio*)** genleri arasına yerleşir. Ayrılırken *gal* genini de alırsa, gal⁻ bir bakteriyi enfekte ettiğinde onu **gal⁺** yapar.

```svg
baslik: Lambda fajının kromozomdan ayrılması
aciklama: Profaj gal ve bio genleri arasındadır. Düzgün ayrılırsa yalnız faj DNA'sı, hatalı ayrılırsa gal genini de taşıyan DNA halkalaşır.
kod: |
  <svg viewBox="0 0 520 330">
    <path d="M40 60H480" stroke="var(--ink-2)" stroke-width="4"/>
    <path d="M170 60H350" stroke="var(--c4)" stroke-width="8"/>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><rect x="90" y="44" width="60" height="32" rx="6"/></g><g fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"><rect x="370" y="44" width="60" height="32" rx="6"/></g>
    <g text-anchor="middle" font-size="17" font-weight="700" font-style="italic" fill="var(--ink)"><text x="120" y="66">gal</text><text x="400" y="66">bio</text></g>
    <text x="260" y="42" text-anchor="middle" font-size="16" fill="var(--ink)">profaj</text>
    <path d="M200 90L130 128M320 90L390 128" stroke="var(--ink-2)" stroke-width="3"/><path d="M142 114L126 130L148 128M378 114L394 130L372 128" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
    <g text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)"><text x="126" y="154">düzgün ayrılma</text><text x="394" y="154">hatalı ayrılma</text></g>
    <circle cx="126" cy="212" r="38" fill="none" stroke="var(--c4)" stroke-width="8"/>
    <circle cx="394" cy="212" r="38" fill="none" stroke="var(--c4)" stroke-width="8"/><rect x="408" y="222" width="54" height="30" rx="6" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><text x="435" y="243" text-anchor="middle" font-size="16" font-weight="700" font-style="italic" fill="var(--ink)">gal</text>
    <g stroke="var(--ink-2)" stroke-width="4"><path d="M30 284H222M298 284H490"/></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><rect x="46" y="270" width="52" height="28" rx="6"/></g><g fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"><rect x="154" y="270" width="52" height="28" rx="6"/><rect x="424" y="270" width="52" height="28" rx="6"/></g>
    <g text-anchor="middle" font-size="16" font-style="italic" fill="var(--ink)"><text x="72" y="290">gal</text><text x="180" y="290">bio</text><text x="450" y="290">bio</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="126" y="320">yalnız faj DNA'sı çıkar</text><text x="394" y="320">faj gal genini de taşır</text></g>
  </svg>
```

### Abortif transdüksiyon

Faj bakteri DNA'sını yeni hücreye taşır, ama parça **kromozomla birleşmez**. Ekzogenot olarak hücrede kalır ve bulunduğu hücreyi taşıdığı özellik yönünden pozitif yapar. Kromozoma katılmadığı için her bölünmede kardeş hücrelerden yalnızca **birinde** bulunur, o hücre pozitif olur.

Slaytta bu parçanın hücre DNA'sıyla eş zamanlı kopyalandığı da yazılıdır.

```karsilastir
baslik: Üç transdüksiyon tipi
sutunlar: [Generalize, Özel, Abortif]
satirlar:
  - { ozellik: Aktarılan gen, degerler: ["Rastgele, herhangi biri", "Profajın yanındaki gen (lambda: *gal*)", Fajın taşıdığı bakteri DNA'sı] }
  - { ozellik: Kapside nasıl girer, degerler: [Paketleme sırasında rastlantıyla, Profaj ayrılırken birlikte kopar, Fajın önceki konakçısından alınır] }
  - { ozellik: Kromozomla birleşme, degerler: [Olur, Olur, Olmaz] }
```

:::onemli Üç gen aktarım yolunu bir cümlede ayır
**Transformasyon** serbest DNA ile, **konjugasyon** seks pilusu ile, **transdüksiyon** faj ile gen aktarır.
:::

:::ozet Bölüm özeti
Faj reseptörüne tutunur, nükleik asidini şırınga eder, parçalarını sentezleyip birleştirir ve hücreyi parçalayarak çıkar. Temperate faj genoma katılıp profaj olabilir; represör onu susturur, UV veya mitomisin C uyarır. Faj, bakteri genini rastgele (generalize) veya komşuluktan (özel) taşıyabilir.
:::
