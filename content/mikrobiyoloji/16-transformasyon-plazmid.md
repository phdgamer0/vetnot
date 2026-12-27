---
baslik: Transformasyon, plazmidler ve antibiyotik direnci
ozet: Bakteriler arası gen aktarımının ilk yolu transformasyon, plazmidlerin yapısı ve sınıfları, plazmidlerin direnç ve virülanstaki rolü.
grup: Bakteri genetiği
sure: 35
slaytlar: "554-585, 603-616"
hedefler:
  - Gen aktarımının üç yolunu sayıp transformasyonu S. pneumoniae deneyiyle açıklayabilmek
  - Homolog rekombinasyonu, ekzogenot ve endogenot terimleriyle anlatabilmek
  - Plazmidleri büyüklük, uyum, konjugatiflik ve taşıdıkları genlere göre sınıflandırabilmek
  - Plazmid izolasyonu, profil analizi ve klonlamanın basamaklarını sıralayabilmek
  - Plazmidlerin antibiyotik direncini hangi dört yolla sağladığını örneklerle açıklayabilmek
---

## Bakteriler arasında gen aktarımı

Bakteriler genlerini yalnızca bölünerek yavrularına değil, başka bakterilere de geçirebilir. DNA'nın kısa ya da uzun bir parçası, bazen tamamı bir **vericiden (donör)** bir **alıcıya (resipient)** aktarılır. Bu olay canlı içinde (in vivo) de laboratuvarda (in vitro) da gerçekleşir.

Aktarılan genin kalıcı olması için alıcının kromozomuyla birleşmesi gerekir. Bunu belirleyen **benzerliktir (homoloji)**. Bakteriler genetik olarak yakınsa veya DNA dizileri büyük ölçüde benziyorsa birleşme kolaydır. Homoloji azsa ya da bakteriler ayrı cinslerdense birleşme çok daha seyrek olur.

Doğal aktarımın üç ana yolu vardır:

```karsilastir
baslik: Gen aktarımının üç yolu
sutunlar: [Transformasyon, Konjugasyon, Transdüksiyon]
satirlar:
  - { ozellik: DNA nasıl geçer, degerler: ["Ortamdaki serbest DNA parçası olarak", "Seks pilusu köprüsünden", "Bakteriyofajın içinde"] }
  - { ozellik: Verici hücre, degerler: ["Ölmüş, parçalanmış olabilir", "Canlıdır, alıcıya temas eder", "Fajın parçaladığı hücredir"] }
```

Bu bölümde transformasyon ve plazmidler, sonraki iki bölümde konjugasyon ve transdüksiyon işlenir.

### Aktarılabilen genetik malzeme

Bakteride genetik bilgi taşıyan dört yapı vardır: **kromozom, plazmid, bakteriyofaj** ile **transpozon ve insersiyon sekansları**. Büyüklükleri birbirinden çok farklıdır:

| Genom | Büyüklük (kb) | Gen sayısı | Biçim |
|---|---|---|---|
| *Escherichia coli* (bakteri) | 4700 | 4000 | Halkasal |
| *Haemophilus influenzae* (bakteri) | 1830 | 1703 | Halkasal |
| *Methanococcus jannaschii* (prokaryot) | 1660 | 1738 | Halkasal |
| T4 (bakteri virüsü) | 172 | 300 | Serbestken doğrusal, hücrede halkasal |
| HCMV (insan virüsü) | 229 | 200 | Doğrusal |
| F plazmidi (*E. coli*'de) | 100 | 29 | Halkasal |

Slayttaki tablo karşılaştırma için ökaryotları da verir: maya *Saccharomyces cerevisiae* 13 500 kb ve 6000 gen, nematod *Caenorhabditis elegans* 100 000 kb ve 13 500 gen, bitki *Arabidopsis thaliana* 120 000 kb ve 25 000 gen, insan 3 000 000 kb ve 100 000 gen. Bunlar doğrusaldır. Organel genomları ise çok küçük ve halkasaldır: maya mitokondrisi 78 kb (34 gen), insan mitokondrisi 17 kb (37 gen), ciğer otu *Marchantia polymorpha* kloroplastı 121 kb (136 gen).

```grafik
tur: cubuk
baslik: Prokaryot genomu, faj ve plazmidin büyüklüğü
birim: kb
x: ["E. coli", "H. influenzae", "M. jannaschii", "T4 fajı", "F plazmidi"]
seriler:
  - { ad: Büyüklük, veri: [4700, 1830, 1660, 172, 100] }
```

## Transformasyon

**Transformasyon**, bir bakterinin ortamdaki yabancı DNA'yı alıp onun özelliklerini kazanmasıdır. Bir mikroorganizma, DNA'sı kendisine çok yakın olan ölü bir organizmanın genetik materyalini içeren sıvı ortamda üretilir ve bir süre sonra katı besiyerine ekilirse, bazı kolonilerin biçim değiştirdiği görülür. Bu koloniler, genetik materyali veren ölü organizmanın kolonilerine benzer.

### Streptococcus pneumoniae deneyi

Klasik örnek *S. pneumoniae*'nin iki suşudur. **II-S suşu** kapsüllü ve virülenttir. **II-R suşu** ondan mutasyonla elde edilmiştir; kapsülsüzdür ve hastalık yapmaz (avirülent).

**In vitro deney:** II-S suşu öldürülür, DNA'sı çıkarılıp canlı II-R kültürünün bulunduğu sıvı ortama eklenir. Uygun bir süre temastan sonra katı besiyerine ekim yapılır. Kolonilerin bir bölümü artık **S karakterindedir**. II-R bakterileri II-S'nin DNA'sını almış ve taşıdığı özellikleri kazanmıştır.

**In vivo deney:** Farelerde yapılır. Dört grubun karşılaştırılması sonucu açıkça gösterir.

```svg
baslik: Farelerde transformasyon deneyi
aciklama: Canlı kapsüllü bakteri fareyi öldürür; canlı kapsülsüz ve ölü kapsüllü bakteri tek başına öldürmez; ikisi birlikte verilince fare ölür ve kapsüllü canlı bakteri üretilir.
kod: |
  <svg viewBox="0 0 520 480">
    <g fill="var(--surface-2)"><rect x="8" y="8" width="504" height="108" rx="12"/><rect x="8" y="124" width="504" height="108" rx="12"/><rect x="8" y="240" width="504" height="108" rx="12"/><rect x="8" y="356" width="504" height="116" rx="12"/></g>
    <g fill="var(--c4)" stroke="var(--c3)" stroke-width="5"><circle cx="44" cy="46" r="10"/><circle cx="66" cy="46" r="10"/></g>
    <g fill="var(--c5)"><circle cx="44" cy="162" r="9"/><circle cx="66" cy="162" r="9"/></g>
    <g fill="var(--surface)" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="4 3"><circle cx="44" cy="278" r="11"/><circle cx="68" cy="278" r="11"/></g>
    <g fill="var(--c5)"><circle cx="36" cy="392" r="8"/><circle cx="54" cy="392" r="8"/></g><g fill="var(--surface)" stroke="var(--ink-2)" stroke-width="3" stroke-dasharray="4 3"><circle cx="78" cy="392" r="9"/><circle cx="98" cy="392" r="9"/></g>
    <g font-size="16" fill="var(--ink)"><text x="24" y="84">canlı II-S</text><text x="24" y="103" font-size="15" fill="var(--ink-2)">kapsüllü</text><text x="24" y="200">canlı II-R</text><text x="24" y="219" font-size="15" fill="var(--ink-2)">kapsülsüz</text><text x="24" y="316">ölü II-S</text><text x="24" y="335" font-size="15" fill="var(--ink-2)">ısıyla öldürülmüş</text><text x="24" y="430">canlı II-R</text><text x="24" y="450">+ ölü II-S</text></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="3"><path d="M150 60H176M168 52L178 60L168 68"/><path d="M150 176H176M168 168L178 176L168 184"/><path d="M150 292H176M168 284L178 292L168 300"/><path d="M150 412H176M168 404L178 412L168 420"/></g>
    <image href="img/ikon/b-fare.svg" x="190" y="22" width="86" height="80"/><image href="img/ikon/b-fare.svg" x="190" y="138" width="86" height="80"/><image href="img/ikon/b-fare.svg" x="190" y="254" width="86" height="80"/><image href="img/ikon/b-fare.svg" x="190" y="374" width="86" height="80"/>
    <g font-size="17" font-weight="700"><text x="296" y="52" fill="var(--kotu)">ölür</text><text x="296" y="168" fill="var(--iyi)">sağlıklı kalır</text><text x="296" y="284" fill="var(--iyi)">sağlıklı kalır</text><text x="296" y="400" fill="var(--kotu)">ölür</text></g>
    <g font-size="15" fill="var(--ink)"><text x="296" y="78">kapsüllü koloni ürer</text><text x="296" y="194">birkaç kapsülsüz koloni,</text><text x="296" y="213">fagositler çoğunu yok eder</text><text x="296" y="310">koloni üremez</text><text x="296" y="426">canlı, kapsüllü (II-S)</text><text x="296" y="446">koloniler ürer</text></g>
  </svg>
```

Son gruptaki fareleri ne tek başına II-R ne de ölü II-S öldürebilirdi. Demek ki canlı II-R, ölü II-S'nin genetik materyalini almış, kapsül yapma yeteneği kazanmış ve virülent II-S'ye dönüşmüştür.

### Koşulları

- **Alıcı hücre kompetent olmalıdır.** DNA parçasını içeri alabilecek geçirgenliğe (permeabilite) sahip olması gerekir. Hücre yüzeyinde DNA için **reseptörler** bulunur.
- **Kapsül engeldir.** Kapsüllü bakterilerde DNA'nın yüzeye tutunması (adsorpsiyon) ve içeri girişi zordur. DNA'nın içeri girmesine **penetrasyon** denir.
- **Diziler homolog olmalıdır.** Verici DNA'sı, alıcı DNA'sının ancak kendisine benzeyen bölgesiyle ilişki kurup birleşebilir. İki hücrenin antijenik yakınlığı da gen alışını kolaylaştırır.

Transformasyonla laktoz ve galaktoz kullanma yeteneği, antibakteriyel maddelere **direnç** ve **virülans** aktarılabilir. Aktarılan gen alıcının DNA'sıyla birleşir, mRNA'ya kopyalanır, proteine çevrilir ve hücrede yeni bir özellik ortaya çıkar.

### Rekombinasyon

İki DNA molekülü arasında gen alışverişine **genetik rekombinasyon**, karşılıklı parça değişimine **krosing over** denir. Transformasyonda olaylar şöyle gelişir:

```adimlar
baslik: Transformasyonda DNA'nın yerleşmesi
adimlar:
  - ad: Kesilme
    metin: "Verici DNA'sının çift iplikçiği **endonükleazla** kesilir."
  - ad: Giriş
    metin: "DNA hücreye **tek iplikçik** olarak girer. Dışarıdan gelen bu parçaya **ekzogenot** denir."
  - ad: Yer açılması
    metin: "Alıcının kendi DNA'sına **endogenot** denir. Endogenotun bir iplikçiğinden bir parça kopar, o bölge tek iplikçiğe iner."
  - ad: Krosing over
    metin: "Homolog bölgeler karşı karşıya gelir. **1-2 krosing over** ile ekzogenot boşalan yere geçer."
  - ad: Birleştirme
    metin: "Oluşan **hibrit DNA**'nın uçlarını **ligaz** bağlar. Yeni parça artık genomun bir bölümüdür (integrasyon)."
  - ad: Aktarım
    metin: "Hücre bölünürken genom kopyalanır ve yeni özellik kardeş hücreye geçer. Birleşemeyen parçalar yıkılır."
```

:::onemli Ekzogenot ve endogenot
**Ekzo** dışarıdan gelen, **endo** içeride olan demektir. Kalıcı değişim için ikisinin homolog bölgelerinden rekombinasyon geçirmesi gerekir.
:::

## Plazmidler

**Plazmid**, kromozomdan ayrı duran küçük, halkasal, sarmal ve çift iplikçikli DNA'dır. En belirgin özelliği **otonom replikasyondur**, yani kromozomdan bağımsız çoğalır.

![Plazmidlerin elektron mikroskobik görünümü: her sarı halka bir plazmiddir](mikrobiyoloji/b-plazmid-em.webp)

Plazmidler konjugasyonu ve pilus oluşumunu sağlar; antibiyotik direnci, toksin, virülans ve metabolizma genleri taşır. Rekombinant DNA teknolojisinin de temel aracıdır. En sık **Enterobakterilerde** (*Escherichia, Salmonella, Shigella, Klebsiella, Proteus*) görülürler. Gram pozitiflerde de bulunurlar: *Staphylococcus aureus*'ta penisilinaz (beta-laktamaz) enzimini kodlayan büyük bir plazmid vardır.

### Yapısı

- **Replikasyon orijini (RO):** Bağımsız çoğalmayı sağlayan DNA bölgesidir. RO taşıyan her DNA dizisi, küçük ya da büyük olsun, kendi başına çoğalabilir ve **replikon** adını alır.
- **Restriksiyon endonükleazların kesim yerleri:** Bu enzimlerin plazmidi kestiği noktalar bilinir ve restriksiyon haritası çıkarılır.
- **Direnç genleri:** Genellikle yer değiştirebilen elementler (**transpozonlar**) taşır. Transpozonlarda antibiyotiklere direnç sağlayan enzimlerin kodları bulunur.
- **Belirteçler (marker), transpozonlar ve insersiyon sekansları:** Plazmide özel karakterler kazandırırlar.

### Sınıflandırma

```agac
baslik: Plazmidlerin sınıflandırılması
kok:
  ad: Plazmidler
  alt:
    - ad: Büyüklüğe göre
      alt:
        - { ad: "Çok küçük (1-10 Md)", not: "Büyük plazmidin yardımıyla veya konak genomuyla birleşerek kardeş hücreye geçer." }
        - { ad: "Küçük (10-50 Md)", not: "Çok kopyalıdır. Kopya fazlalığı gen ekspresyonu için avantajdır." }
        - { ad: "Büyük (50 Md üzeri)", not: "Kopya sayısı 1-4'tür. Kendini ve konak kromozomundan parçaları aktarabilir." }
    - ad: Uyuma göre
      alt:
        - { ad: Kompatibl, not: Aynı bakteride birlikte bulunabilir. }
        - { ad: Nonkompatibl, not: Birbirinin replikasyonunu engeller. }
    - ad: Konjugatifliğe göre
      alt:
        - { ad: Nonkonjugatif, not: Kendini aktaracak genetik bilgi taşımaz. }
        - { ad: Konjugatif, not: Seks pilusu yapma bilgisi taşır ve onunla aktarılır. }
    - ad: Taşıdığı dizilere göre
      alt:
        - { ad: F faktörü }
        - { ad: Rezistans (R) plazmidleri }
        - { ad: Virülans plazmidleri }
        - { ad: Bakteriyosin plazmidleri }
        - { ad: Metabolik plazmidler }
```

Uyumsuzluğun nedeni **yarışmadır (kompetitif inhibisyon)**. İki plazmid bakterinin aynı replikasyon düzeneğinden yararlanıyorsa, düzeneği ilk kullanan ötekine yer bırakmaz ve ikinci plazmid çoğalamaz. Aynı plazmidle ikinci kez enfeksiyonun (**süperenfeksiyon**) engellenmesi de bununla açıklanır.

**Büyük plazmidler** kirli ve organik maddeden zengin sularda bulunur. Kromozomun %3-5'i kadardır, hücrede az sayıdadırlar. Plazmidler hücrede ayrı replikonlar hâlinde durabilir ya da birbiriyle birleşip (**kointegrasyon**) daha büyük plazmidler oluşturabilir.

### Çoğalması ve yok edilmesi

Plazmidler kromozom gibi **iki yönlü (bidireksiyonel)** veya **dönen çember** yoluyla çoğalır. Bir bakterinin plazmidini kaybetmesine **eliminasyon** denir. Üç yolla olur: **kendiliğinden (spontan)**; **kimyasal maddelerle** (akridin oranj, akriflavin, etidyum bromür, mitomisin C); **UV veya iyonizan ışınlarla**.

## Plazmidin saptanması ve kullanımı

Bir bakteride plazmid olup olmadığı beş yolla araştırılır:

1. **Klasik yöntemler:** Laktoz kullanma gibi bir özelliğin kazanılması veya kaybedilmesi izlenir.
2. **Elektron mikroskobu**
3. **Elektroforez**
4. **İşaretli problar:** Genomla birleşmiş plazmidler için.
5. **Densite gradient santrifügasyonu**

```sirala
baslik: Plazmid DNA izolasyonunu sırala
ogeler: [Bakteri sıvı ortamda üretilir, Sferoplast elde edilir, SDS ile sferoplast parçalanır, RNase ve proteinaz K ile muamele edilir, Santrifüj edilip üst sıvı alınır]
```

RNase ve proteinaz K, karışımdaki RNA'yı ve proteinleri yıkar; santrifüjden sonra plazmid üst sıvıda kalır.

### Plazmid profil analizi

Profil analizi plazmid varlığını ve türlerini gösterir. Örnek, molekül ağırlığı bilinen standartlarla birlikte **agaroz jelde** yürütülür. Aynı plazmidin üç biçimi üç ayrı bant verir: süpersarmal, lineer ve halkasal.

![Agaroz jelde bantlar (temsilî çizim): soldaki sütun standart, diğerleri örneklerdir](ikon/b-jel.svg)

**Sükroz densite gradient santrifügasyonunda** (%5-20 sükroz) aynı biçimler tüpün farklı yüksekliklerinde toplanır: **lineer üstte, halkasal ortada, süpersarmal altta**.

### Yapay plazmidler ve klonlama

Doğal plazmidler gen aktarımı için pek uygun değildir: belirteçleri yetersizdir, kararlılıklarına güvenilmez, hücre içi ekspresyonları denetlenemez ve istenen belirteç eklenemez. Bu nedenle küçük veya orta boy **yapay plazmidler** kullanılır. Bunlara başlatma ve bitirme kodonları, kuvvetli promotor ve beta-galaktozidaz geni gibi parçalar yerleştirilir.

| Vektör | Büyüklük | Taşıdığı başlıca bölgeler |
|---|---|---|
| pBR322 | 4361 bp | Replikasyon orijini, ampisilin direnci, tetrasiklin direnci |
| pUC18/19 | 2686 bp | Replikasyon bölgesi, ampisilin direnci, *lacZ*, çoklu kesim bölgesi (MCS) |

**Klonlama**, istenen bir geni plazmide yerleştirip bakteride çoğaltmaktır:

```akis
baslik: Klonlamanın basamakları
yon: dikey
dugumler:
  - ad: Kesme
    not: "Plazmid ve yabancı DNA aynı enzimle (EcoRI) kesilir, uyumlu yapışkan uçlar oluşur."
    ok: hibridizasyon + DNA ligaz
  - ad: Rekombinant DNA
    not: Yabancı gen plazmide yerleşir.
    ok: hücreye sokma
  - ad: Bakteride çoğalma
    not: Bakteri bölündükçe klon oluşur.
    ok: antibiyotikli besiyeri
  - ad: Seçim
    not: Yalnızca direnç genli plazmidi taşıyan bakteriler ürer.
    ok: kültür
  - ad: DNA'nın saflaştırılması
```

![Restriksiyon enzimi DNA'yı özgül bir dizide keser (temsilî çizim)](ikon/b-restriksiyon.svg)

## Direnç, virülans ve bakteriyosin plazmidleri

### R plazmidleri

Antibiyotik direncinin kaynakları fajlar, plazmidler, konjugatif transpozonlar, kendiliğinden oluşan mutasyonlar ve **aşırı antibiyotik kullanımıdır**. **Rezistans (R) plazmidleri**, çoğul ilaç direncinin en önemli taşıyıcısıdır. *E. coli*, *Salmonella*, *Shigella*, *Klebsiella*, *Proteus* ve bazı enterobakterilerde görülür; çoğul dirençli suşlar son yıllarda artmıştır. Yapıları çift iplikçikli, sarmal ve halkasaldır.

R plazmidi iki bölümden oluşur:

- **Transfer faktörü (TF, RTF):** konjugasyonu ve aktarılmayı yönetir, R pilusunun oluşmasını sağlar.
- **Rezistans faktörü (RF, R determinant):** çeşitli ilaçlara direnci belirler. Buradaki transpozonlar (Tn) ve IS elementleri çoğul direncin kaynağıdır.

Slayttaki örnek plazmidin direnç bölümünde Tn5 ile Tn4 yan yana durur, Tn3 de Tn4'ün içindedir. Bu bölüm kanamisin, kloramfenikol, streptomisin, sülfonamid, ampisilin ve cıva direnci taşır; tetrasiklin direnci Tn10 üzerindedir.

R plazmidi kendi replikasyonu için gen taşır ve direnç enzimlerini kodlar. Bu enzimler antibiyotiği **fosforilasyon, asetilasyon** veya **adenilasyonla** etkisizleştirir. Plazmid hem zararsız (komensal) hem patojen bakteriler arasında yayılabildiği için hastalığın **nüksetmesine** yol açar.

### Plazmidlerin sağladığı dört direnç yolu

| Yol | Ne olur? | Örnek |
|---|---|---|
| **1. Hedefin değiştirilmesi** | Ribozomdaki 23S rRNA **metillenir**, ilaç bağlanamaz | Streptokok ve stafilokokta linkomisin ve eritromisin direnci |
| **2. Antibiyotiğin değiştirilmesi** | Enzim ilacı bozar | Kloramfenikol asetil transferaz (*E. coli*, *S. aureus*); beta-laktamaz penisilin G ve sefalosporinin **beta-laktam halkasını** hidrolize eder |
| **3. Girişin önlenmesi** | İlaç hücreye giremez | Enterobakterilerde Tn10 ile tetrasiklin direnci |
| **4. Enzim değişimi (substitüsyon)** | İlaca duyarsız yeni enzim devreye girer | Sülfonamid direnci |

**Aminoglikozidlere** (streptomisin, kanamisin, gentamisin) direnci de plazmidlerin kodladığı enzimler sağlar. Enzimler ilacı asetilasyon, fosforilasyon veya nükleotidilasyonla değiştirir, ilaç ribozoma bağlanamaz. Beta-laktamazı hem plazmid hem kromozom kodlayabilir.

**Sülfonamid direnci** biraz daha ayrıntı ister. Bakteri tetrahidrofolik asit (THFA) yapabilmek için p-aminobenzoik asit (**PABA**) kullanır. Bu yolda **dihidropteroat sentetaz** enzimi gereklidir. Sülfonamid PABA'ya benzer, enzimin aktif bölgesine onun yerine bağlanır ve enzimi durdurur; yani bir **kompetitif inhibitördür**. Bazı Gram negatif bakterilerin plazmidi bu enzimin başka bir biçimini kodlar. Yeni enzim sülfonamide **1000 kat daha az duyarlıdır**, böylece folat yapımı sürer.

```gruplandir
baslik: Direnç hangi yolla?
gruplar:
  Hedef değişir: ["23S rRNA'nın metillenmesi"]
  İlaç değişir: [Beta-laktamaz, Kloramfenikol asetil transferaz]
  Giriş önlenir: ["Tn10, tetrasiklin direnci"]
  Enzim değişir: [Sülfonamide duyarsız enzim]
```

### Virülans plazmidleri

Patojen bakteriler konağı virülans faktörleriyle hasta eder. Bu faktörlerin bir bölümünü kromozom, bir bölümünü plazmid kodlar.

| Bakteri | Plazmidin sağladığı özellik |
|---|---|
| *Bacillus anthracis* | pXO1: letal toksin; pXO2: kapsül yapımı |
| *Staphylococcus aureus* | Eksfoliatif toksin |
| *Clostridium tetani* | Nörotoksin |
| *Yersinia pseudotuberculosis*, *Y. enterocolitica* | Membran proteinleri |
| *Escherichia coli* | LT ve ST toksinleri; K99, K88 ve 987 |
| Enteropatojenik *E. coli* (EPEC) | Hemolizin, enterotoksin |

### Bakteriyosinler

**Bakteriyosin**, bazı bakterilerin ürettiği ve başka bakterileri öldüren proteindir. Etki spektrumu dardır, bakteride **lizise** yol açar ve proteazlarla etkisizleşir. Kodu kromozomda ya da plazmidde olabilir. Gram pozitifler (stafilokok, streptokok, *Listeria*) ve Gram negatifler (*E. coli*) üretir. Üretim için **bakteriyosinojen** bulunması gerekir. Bakteriyosinler F ve R faktörlerinin kurduğu konjugasyon köprüsünden de geçebilir.

Etkilerini dört yolla gösterirler: hücre membranının geçirgenliğini artırırlar (kolisinlerin geçişi kolaylaşır), membrandaki kolisin reseptörlerine tutunurlar, DNase ve RNase gibi davranırlar ve hücre duvarında kanallar açarlar.

```kartlar
baslik: Terim kartları
kartlar:
  - { on: Kompetent hücre, arka: "Dışarıdaki DNA'yı içeri alabilecek geçirgenlikteki hücre" }
  - { on: Ekzogenot, arka: "Dışarıdan giren DNA parçası" }
  - { on: Replikon, arka: "Replikasyon orijini taşıyan, kendi başına çoğalabilen DNA" }
  - { on: Kointegrasyon, arka: "Plazmidlerin birleşip daha büyük plazmid oluşturması" }
  - { on: Eliminasyon, arka: "Bakterinin plazmidini kaybetmesi" }
  - { on: RTF, arka: "R plazmidinin aktarımı yöneten bölümü" }
```

:::klinik Direnç neden hızla yayılır?
R plazmidi direnç genlerini ve kendini aktaracak düzeneği **aynı molekülde** taşır. Komensal bir bakteriden patojene geçebilir ve bir aktarımla birden çok ilaca direnç kazandırır.
:::

:::ozet Bölüm özeti
Transformasyonda kompetent bir bakteri serbest DNA'yı alır ve homolog bölgeden genomuna katar. Plazmidler bağımsız çoğalan halkasal DNA'lardır. R plazmidleri direnci, virülans plazmidleri toksin ve kapsülü taşır. Direnç dört yolla sağlanır: hedef değişir, ilaç değişir, giriş önlenir, enzim değişir.
:::
