---
baslik: Hücre duvarı ve Gram boyama
ozet: Peptidoglikanın kuruluşu, gram pozitif ve gram negatif duvarın farkları, bu farkların boyanmaya ve antibiyotiğe yansıması.
grup: Genel mikrobiyoloji
sure: 32
slaytlar: "131-176"
hedefler:
  - Peptidoglikanın glikan ve peptit bölümlerini, çapraz bağların oluşumunu açıklayabilmek
  - Gram pozitif ve gram negatif duvarı katman katman karşılaştırabilmek
  - LPS'nin üç bölümünü ve görevlerini söyleyebilmek
  - Duvarı hedef alan maddelerin etki yerini gösterebilmek
  - Gram boyamanın basamaklarını ve iyi boyanmayan bakterileri nedenleriyle sayabilmek
---

## Duvar ne işe yarar?

**Hücre duvarı** sitoplazmik membranın dışındaki sert kattır. Dört işi vardır:

- Bakteriyi basınç değişikliklerine karşı korur.
- Bakteriye şeklini verir.
- Su gibi ozmotik basıncı düşük ortamlarda bakteriyi korur. Hücrenin içi dışarıdan yoğun olduğu için su içeri girmeye çalışır; sert duvar bu baskıya dayanır.
- **Gram boyanma özelliğini** belirler.

Bakteriler duvar yapısına göre iki büyük gruba ayrılır. Gram pozitif duvarda zarın üstünde kalın bir peptidoglikan katı vardır. Gram negatif duvarda peptidoglikan incedir, onun da dışında bir **dış membran** bulunur. Yani gram negatif hücre iki zarlıdır: içte sitoplazmik membran, dışta dış membran.

```svg
baslik: Gram pozitif ve gram negatif hücrenin kesiti
aciklama: Solda gram pozitif hücrede kalın peptidoglikan, sağda gram negatif hücrede ince peptidoglikan, periplazmik aralık ve dalgalı dış membran.
kod: |
  <svg viewBox="0 0 520 380">
    <path d="M260 60 A130 130 0 0 0 260 320" fill="none" stroke="var(--c1)" stroke-width="26"/>
    <path d="M260 53 A137 137 0 0 1 260 327" fill="none" stroke="var(--c6-soft)" stroke-width="36"/>
    <path d="M260.0 36.0 L264.1 33.3 L268.3 31.6 L272.5 31.6 L276.5 33.1 L280.3 36.0 L283.8 39.4 L287.4 42.4 L291.0 44.2 L294.9 44.6 L299.2 43.7 L303.8 42.1 L308.5 40.7 L313.0 40.4 L316.9 41.7 L320.3 44.5 L323.1 48.4 L325.5 52.6 L328.1 56.4 L331.1 59.1 L334.8 60.4 L339.3 60.6 L344.2 60.4 L349.0 60.5 L353.3 61.6 L356.7 64.0 L359.0 67.7 L360.5 72.3 L361.7 77.1 L363.1 81.3 L365.4 84.6 L368.7 86.9 L372.9 88.3 L377.7 89.5 L382.3 91.0 L386.0 93.3 L388.4 96.7 L389.5 101.0 L389.6 105.8 L389.4 110.7 L389.6 115.2 L390.9 118.9 L393.6 121.9 L397.4 124.5 L401.6 126.9 L405.5 129.7 L408.3 133.1 L409.6 137.0 L409.3 141.5 L407.9 146.2 L406.3 150.8 L405.4 155.1 L405.8 159.0 L407.6 162.6 L410.6 166.2 L414.0 169.7 L416.9 173.5 L418.4 177.5 L418.4 181.7 L416.7 185.9 L414.0 190.0 L411.2 194.0 L409.2 197.8 L408.6 201.7 L409.5 205.7 L411.4 209.9 L413.6 214.3 L415.2 218.8 L415.5 223.1 L414.1 227.0 L411.2 230.5 L407.4 233.7 L403.7 236.7 L400.8 239.8 L399.2 243.4 L399.0 247.6 L399.7 252.2 L400.6 257.1 L400.8 261.8 L399.7 265.9 L397.1 269.2 L393.2 271.7 L388.7 273.6 L384.3 275.4 L380.7 277.7 L378.3 280.8 L377.1 284.8 L376.5 289.5 L376.0 294.4 L374.7 298.9 L372.4 302.4 L368.9 304.7 L364.4 306.0 L359.5 306.5 L354.8 307.1 L350.8 308.3 L347.7 310.7 L345.4 314.3 L343.6 318.7 L341.7 323.2 L339.2 327.1 L335.9 329.7 L331.8 330.8 L327.1 330.6 L322.2 329.7 L317.6 329.0 L313.4 329.2 L309.8 330.8 L306.7 333.7 L303.7 337.4 L300.5 341.2 L297.0 344.1 L293.1 345.5 L288.8 345.2 L284.3 343.6 L279.9 341.4 L275.7 339.5 L271.7 338.6 L267.8 339.2 L264.0 341.2 L260.0 344.0" fill="none" stroke="var(--c5)" stroke-width="7" stroke-linejoin="round"/>
    <path d="M260 68 A122 122 0 0 1 260 312" fill="none" stroke="var(--c1)" stroke-width="6"/>
    <circle cx="260" cy="190" r="108" fill="var(--surface-2)" stroke="var(--c2)" stroke-width="6"/>
    <path d="M260 30V168M260 212V350" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="260" y="196" font-size="17" text-anchor="middle" fill="var(--ink)" font-weight="600">Sitoplazma</text>
    <g font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="84" y="24">Gram pozitif</text><text x="430" y="24">Gram negatif</text></g>
    <g stroke="var(--ink-2)" stroke-width="1.5" fill="none"><path d="M88 98L160 110"/><path d="M92 312L182 268"/><path d="M420 90L394 112"/><path d="M446 190H398"/><path d="M430 302L366 254"/></g>
    <g font-size="15" fill="var(--ink)">
      <text x="6" y="76">Kalın</text><text x="6" y="94">peptidoglikan</text>
      <text x="6" y="318">Sitoplazmik</text><text x="6" y="336">membran</text>
      <text x="424" y="66">Dış</text><text x="424" y="84">membran</text>
      <text x="448" y="180">Periplaz-</text><text x="448" y="198">mik aralık</text>
      <text x="434" y="304">İnce pepti-</text><text x="434" y="322">doglikan</text>
    </g>
  </svg>
```

## Peptidoglikan

**Peptidoglikan** (mürein, mukopeptit) duvara sağlamlık, direnç ve şekil veren en önemli kattır. *Mycoplasma*'da hiç bulunmaz. Arkebakterilerde ise yerini farklı bir yapı (psödoglikan, psödomürein) alır.

Peptidoglikanın kalınlığı iki grupta farklıdır ama kuruluş ilkesi ortaktır: şeker iskeleti, ona tutunan peptit yan zinciri ve zincirleri birleştiren çapraz bağ. Bu üç parçayı sırayla inceleyelim.

Adı kuruluşunu da anlatır: *peptido* amino asit zincirlerini, *glikan* şeker iskeletini gösterir. Şeker zincirleri yan yana uzanır, aralarındaki peptitler onları birbirine bağlar. Ortaya hücreyi saran sağlam bir ağ çıkar.

### Glikan iskeleti

İskelet iki şekerin sırayla dizilmesinden oluşur: **N-asetil muramik asit (NAMA)** ve **N-asetil glukozamin (NAGA)**. Birbirlerine **beta 1-4 glikozit bağıyla** bağlanırlar. Bu bağ **lizozimin (muramidaz)** hedefidir: lizozim bağı kopardığında ağın iplikleri kesilir, duvar dağılır. İskelet bütün bakterilerde aynıdır.

### Peptit yan zinciri

Her NAMA'ya dört amino asitlik bir zincir (**tetrapeptit**) tutunur. Gram pozitif ile gram negatif arasında yalnızca üçüncü sıradaki amino asit değişir:

```karsilastir
baslik: Peptit zincirindeki amino asitler
sutunlar: [Gram pozitif, Gram negatif]
satirlar:
  - { ozellik: 1. sıra, degerler: [L-alanin, L-alanin] }
  - { ozellik: 2. sıra, degerler: [D-glutamik asit, D-glutamik asit] }
  - { ozellik: 3. sıra, degerler: ["**L-lizin**", "**Diaminopimelik asit (DAP)**"] }
  - { ozellik: 4. sıra, degerler: [D-alanin, D-alanin] }
  - { ozellik: 5. sıra (pentapeptitte), degerler: [D-alanin, D-alanin] }
```

Öncül molekül beş amino asitlidir (**pentapeptit**); ucunda iki D-alanin yan yana durur. Bu **D-alanin-D-alanin ucu** hem çapraz bağın kurulduğu yerdir hem de birçok antibiyotiğin hedefi olduğu için aklında kalmalı.

Dördüncü sıradaki D-alanin tetrapeptitler arasındaki çapraz bağı kurar.

**DAP** yalnızca prokaryot hücre duvarında bulunur. Gram negatiflerde peptidoglikana lipoprotein tabakasını bağlayan da odur.

### Çapraz bağlar

Komşu zincirler tetrapeptitleri üzerinden birbirine bağlanır. Yapıya dayanıklılığını bu **çapraz bağlar** verir. İskelet her bakteride aynıyken çapraz bağlar **türden türe değişir**.

```svg
baslik: Peptidoglikanda çapraz bağlanma
aciklama: Gram pozitifte iki tetrapeptit bir interpeptit köprüsüyle, gram negatifte doğrudan bağlanır.
kod: |
  <svg viewBox="0 0 520 440">
    <g font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle"><text x="130" y="24">Gram pozitif</text><text x="390" y="24">Gram negatif</text></g>
    <path d="M260 8V432" stroke="var(--line)" stroke-width="2"/>
    <g stroke="var(--ink-2)" stroke-width="3">
      <path d="M10 62H250M10 392H250M270 62H510M270 392H510"/>
      <path d="M70 76V212M190 376V242M330 76V212M450 376V242"/>
    </g>
    <path d="M100 166 L160 252" stroke="var(--c4)" stroke-width="8" stroke-linecap="round" fill="none" stroke-dasharray="1 13"/>
    <path d="M360 166 L420 252" stroke="var(--c4)" stroke-width="6" stroke-linecap="round" fill="none"/>
    <g stroke-width="2">
      <g fill="var(--c1-soft)" stroke="var(--c1)"><rect x="40" y="44" width="60" height="36" rx="8"/><rect x="160" y="374" width="60" height="36" rx="8"/><rect x="300" y="44" width="60" height="36" rx="8"/><rect x="420" y="374" width="60" height="36" rx="8"/></g>
      <g fill="var(--c3-soft)" stroke="var(--c3)"><rect x="160" y="44" width="60" height="36" rx="8"/><rect x="40" y="374" width="60" height="36" rx="8"/><rect x="420" y="44" width="60" height="36" rx="8"/><rect x="300" y="374" width="60" height="36" rx="8"/></g>
      <g fill="var(--surface)" stroke="var(--c2)">
        <rect x="32" y="92" width="76" height="26" rx="13"/><rect x="32" y="122" width="76" height="26" rx="13"/><rect x="32" y="152" width="76" height="26" rx="13"/><rect x="32" y="182" width="76" height="26" rx="13"/>
        <rect x="152" y="336" width="76" height="26" rx="13"/><rect x="152" y="306" width="76" height="26" rx="13"/><rect x="152" y="276" width="76" height="26" rx="13"/><rect x="152" y="246" width="76" height="26" rx="13"/>
        <rect x="292" y="92" width="76" height="26" rx="13"/><rect x="292" y="122" width="76" height="26" rx="13"/><rect x="292" y="152" width="76" height="26" rx="13"/><rect x="292" y="182" width="76" height="26" rx="13"/>
        <rect x="412" y="336" width="76" height="26" rx="13"/><rect x="412" y="306" width="76" height="26" rx="13"/><rect x="412" y="276" width="76" height="26" rx="13"/><rect x="412" y="246" width="76" height="26" rx="13"/>
      </g>
    </g>
    <g font-size="15" fill="var(--ink)" text-anchor="middle">
      <text x="70" y="67">NAMA</text><text x="190" y="67">NAGA</text><text x="70" y="397">NAGA</text><text x="190" y="397">NAMA</text>
      <text x="330" y="67">NAMA</text><text x="450" y="67">NAGA</text><text x="330" y="397">NAGA</text><text x="450" y="397">NAMA</text>
      <text x="70" y="110">L-Ala</text><text x="70" y="140">D-Glu</text><text x="70" y="170" font-weight="700">L-Liz</text><text x="70" y="200">D-Ala</text>
      <text x="190" y="354">L-Ala</text><text x="190" y="324">D-Glu</text><text x="190" y="294" font-weight="700">L-Liz</text><text x="190" y="264">D-Ala</text>
      <text x="330" y="110">L-Ala</text><text x="330" y="140">D-Glu</text><text x="330" y="170" font-weight="700">DAP</text><text x="330" y="200">D-Ala</text>
      <text x="450" y="354">L-Ala</text><text x="450" y="324">D-Glu</text><text x="450" y="294" font-weight="700">DAP</text><text x="450" y="264">D-Ala</text>
      <text x="74" y="258">interpeptit</text><text x="74" y="276">köprüsü</text><text x="334" y="258">doğrudan</text><text x="334" y="276">bağ</text>
    </g>
  </svg>
```

- **Gram pozitifte** bir zincirin 3. sıradaki L-lizini ile komşu zincirin 4. sıradaki D-alanini arasına bir **interpeptit köprüsü** girer. Kalın duvarda beş glisinden oluşan (pentaglisin) çok sayıda çapraz bağ bulunur.
- **Gram negatifte** araya köprü girmez; yan yana duran iki tetrapeptit **doğrudan** bağlanır.

Bağı kuran tepkimeye **transpeptidasyon** denir. Bu aşamada transpeptidaz, endopeptidaz ve karboksipeptidaz enzimleri görev alır. Penisilin bu enzimlere bağlandığı için hepsi **penisilin bağlayan proteinler (PBP)** adıyla anılır. PBP'ler sitoplazmik membranda yer alır ve beta-laktam antibiyotiklerin ana hedefidir.

## Duvarı hedef alan maddeler

İnsan ve hayvan hücresinde peptidoglikan yoktur. Bu yüzden duvarın kuruluşundaki her basamak antibiyotik için bir fırsattır.

| Madde | Nereye etki eder? | Sonuç |
|---|---|---|
| Lizozim | NAMA ile NAGA arasındaki beta 1-4 bağı | Glikan iskeleti kopar |
| Sikloserin | Alaninin benzeri (analoğu) olarak davranır | Peptit zincirinin kuruluşu bozulur |
| Vankomisin, teikoplanin (glikopeptitler) | Öncüldeki **D-alanin-D-alanin** ucu | Uca bağlanıp kompleks oluşturur, sentez durur |
| Beta-laktamlar (penisilin, sefalosporin) | Transpeptidazın (PBP) aktif bölgesi | Geri dönüşsüz bağlanır, son aşama durur |

Beta-laktamların işleyişi adım adım şöyledir:

```adimlar
baslik: Beta-laktam çapraz bağı nasıl engeller?
adimlar:
  - ad: Normal durum
    metin: Transpeptidaz, peptidoglikan öncülünün D-Ala-D-Ala ucuyla kompleks kurar ve iki tetrapeptidi birbirine bağlar.
  - ad: Benzerlik
    metin: Beta-laktam molekülü bu uca **benzer**. Enzim ilacı kendi substratı gibi karşılar (moleküler benzerlik).
  - ad: Kilitlenme
    metin: İlaç transpeptidazın aktif bölgesine **geri dönüşsüz** bağlanır. Enzim artık D-Ala-D-Ala ile kompleks kuramaz.
  - ad: Sonuç
    metin: Peptidoglikan sentezi **üçüncü ve son aşamada** durur. Çapraz bağ kurulamadığı için duvar dayanıklılığını yitirir.
```

:::dikkat Enzim mi, substrat mı?
Penisilin **enzime** (transpeptidaza), vankomisin enzimin işleyeceği **uca** (D-Ala-D-Ala) bağlanır. İkisi de çapraz bağı önler, ama hedefleri farklıdır.
:::

## Gram pozitif duvar

Peptidoglikan duvar kuru ağırlığının yaklaşık **%50'sini** (%40-80) oluşturur; duvar gram negatiftekinden daha kalın ve sağlamdır. Yine de tamamen geçirimsiz değildir, küçük moleküllü maddeler geçebilir. Gram pozitif bakteriler **lizozime daha duyarlıdır**.

```grafik
tur: cubuk
baslik: Peptidoglikanın duvar kuru ağırlığındaki payı
birim: "%"
x: [Gram pozitif, Gram negatif]
seriler:
  - { ad: En az, veri: [40, 5] }
  - { ad: En çok, veri: [80, 10] }
```


Duvarın kalınlığı iki sonuç doğurur. Birincisi dayanıklılıktır: Çok sayıda peptidoglikan katı, çapraz bağlarla birbirine tutunarak hücreyi ozmotik hasardan korur. İkincisi açıklıktır: Üzerinde bir dış membran bulunmadığından lizozim ve duvarı hedef alan antibiyotikler peptidoglikana daha kolay ulaşır.

### Teikoik asit

Peptidoglikan tabakanın içinde **teikoik asit, lipoteikoik asit** ve bir miktar **teikuronik asit** bulunur. Bunlar ribitol ve gliserolden oluşur, gram negatiflerde **bulunmaz**. Lipoteikoik asit sitoplazmik membrana kadar uzanır ve dışarı doğru çıkar; teikoik asit duvarın içinde tutunur. Görevleri:

- Gram pozitiflerin başlıca yüzey antijenidir, ama laboratuvar tanısında nadiren kullanılır
- Epitel yüzeyine tutunmayı sağlar
- Bakteriyi lizozimin etkisinden korur
- Gram pozitif bakterilerin fajları için reseptör taşır

### Yüzey proteinleri ve kapsül

*Staphylococcus aureus*'taki **A proteini** ve *Streptococcus pyogenes*'teki **M proteini** gibi yüzey proteinlerinin çoğu fagositozu engeller (antifagositik) ve bağışıklık yanıtı uyandırır (immünojenik). Duvarın dışında kapsül varsa o da genelde aynı iki özelliği gösterir; *S. pyogenes*'in hiyalüronik asit kapsülü immünojenik olmamasıyla ayrılır.

## Gram negatif duvar

Peptidoglikan burada duvar kuru ağırlığının yalnızca **%5-10'udur**. Yapı dıştan içe şöyle sıralanır:

```akis
baslik: Gram negatif duvar, dıştan içe
yon: dikey
dugumler:
  - ad: Lipopolisakkarit (LPS)
    not: Dış membranın en dış yüzeyinde
  - ad: Dış membran
    not: Fosfolipid, porin, integral proteinler, OmpA
  - ad: Lipoprotein tabakası
    not: Dış membranı peptidoglikana bağlar
  - ad: İnce peptidoglikan
    not: Periplazmik aralığın içinde
  - ad: Periplazmik aralık
    not: Enzimler ve bağlayıcı moleküller
  - ad: Sitoplazmik (iç) membran
    not: Solunum ve duvar sentezi enzimleri
```

### Lipopolisakkarit

LPS dış membranın en dış yüzeyinde yer alır ve üç bölümden oluşur:

```svg
baslik: Lipopolisakkaritin üç bölümü
aciklama: Lipid A, kor polisakkariti ve O polisakkariti sırayla birbirine bağlıdır.
kod: |
  <svg viewBox="0 0 520 190">
    <path d="M110 84H500" stroke="var(--ink-2)" stroke-width="3"/>
    <rect x="12" y="44" width="116" height="80" rx="12" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
    <rect x="152" y="58" width="120" height="52" rx="12" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="3"/>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="3"><rect x="296" y="66" width="40" height="36" rx="8"/><rect x="346" y="66" width="40" height="36" rx="8"/><rect x="396" y="66" width="40" height="36" rx="8"/><rect x="446" y="66" width="40" height="36" rx="8"/></g>
    <g fill="var(--ink)" font-size="17" font-weight="700" text-anchor="middle"><text x="70" y="90">Lipid A</text><text x="212" y="90">Kor</text><text x="391" y="48">O polisakkariti</text></g>
    <g fill="var(--ink-2)" font-size="15" text-anchor="middle"><text x="70" y="152">Endotoksin,</text><text x="70" y="172">toksik bölüm</text><text x="212" y="152">Bütün gram</text><text x="212" y="172">negatiflerde ortak</text><text x="391" y="152">O antijeni,</text><text x="391" y="172">türe özgü</text></g>
  </svg>
```

- **Lipid A:** Uzun zincirli yağ asitleri ile glukozamin disakkarit ünitelerinden oluşur. LPS'nin **endotoksin etkisinin tamamından** sorumludur.
- **Kor (merkez) polisakkarit:** Lipid A'ya bağlıdır, bütün gram negatiflerde ortaktır.
- **O polisakkariti:** Türe özgüdür; **O antijeni** ya da somatik antijen denir. Başlıca yüzey antijenidir ve laboratuvar tanısında sık kullanılır.

LPS hafif asitle hidroliz edilirse bu iş bölümü açıkça görülür. Molekül ikiye ayrılır: **lipid A** toksik etkiyi, **polisakkarit** ise antijenik özelliği verir.

### Dış membran

Dış membran hidrofobik bir fosfolipid tabakasıdır, dış yüzünde LPS taşır. Hücreyi dış ortamdaki safra tuzlarından ve hidrolitik enzimlerden korur; hidrofobik yapıları dışarı atabilir. Altında, onu peptidoglikana bağlayan lipoprotein tabakası bulunur. İçindeki proteinler farklı işler yapar:

- **Porinler:** Şeker, amino asit, vitamin gibi zorunlu maddelerin ve **antibiyotiklerin** hücreye girmesine izin verir. Geçiş pasiftir. Yani antibiyotiğin gram negatif hücreye girdiği kapı da porindir.
- **OmpA:** Dış membranın en büyük proteinidir, dış membranı peptidoglikana bağlar.
- Bu bölgedeki proteinler **faj, bakteriyosin ve piluslar** için reseptör görevi görür. Virülansta ve yapışmada da payları vardır.

### Periplazmik aralık

Dış membran ile sitoplazmik membran arasındaki boşluktur, **yalnızca gram negatiflerde** bulunur; peptidoglikan da bu boşluğun içindedir. Burada şunlar yer alır:

- Belirli substratlara bağlanan moleküller
- Maddeleri taşınmaya hazırlayan enzimler (alkalin fosfataz gibi)
- Bazı antibiyotikleri parçalayan enzimler (**beta-laktamaz**, aminoglikozid fosforilaz)
- Bu boşluğa uzanan penisilin bağlayan proteinler (PBP)

### Bir maddenin içeri yolculuğu

Bu katlar art arda çalışır. Dışarıdaki bir amino asidi düşün: Önce dış membrandaki **porinden** pasif olarak geçer ve periplazmik aralığa ulaşır. Orada **bağlayıcı bir moleküle** tutunur ya da bir enzim onu taşınmaya uygun hâle getirir. Son olarak **sitoplazmik membrandaki** taşıyıcı protein onu sitoplazmaya alır. Antibiyotik de aynı kapıdan girer; fakat periplazmik aralıkta onu parçalayacak bir enzim bekliyorsa hedefine ulaşamadan yolda kalır.

```akis
baslik: Gram negatif hücrede dıştan içe geçiş
yon: yatay
dugumler:
  - ad: Dış ortam
    ok: porin, pasif
  - ad: Periplazmik aralık
    not: Bağlayıcı moleküller, enzimler
    ok: taşıyıcı protein
  - ad: Sitoplazma
```

## Beta-laktamaz nerede durursa direnç orada

Beta-laktamaz, beta-laktam antibiyotikleri parçalayan enzimdir. Aynı enzimi üreten iki bakteri düşün; tek fark enzimin durduğu yerdir:

| | Gram pozitif | Gram negatif |
|---|---|---|
| Enzimin yeri | Hücre dışına salınır | Periplazmik aralıkta, korunmuş ve yoğun |
| Yüksek doz beta-laktam | Enzimi tüketir | Enzimi tüketemez |
| İlaç PBP'ye bağlanır mı? | Bağlanır | Bağlanamaz |
| Duvar sentezi | Bozulur | Bozulmaz |

Gram negatifte enzim ile ilacın hedefi olan PBP aynı bölgededir. İlaç hedefine ulaşmak için yoğun enzimin içinden geçmek zorundadır ve orada parçalanır. Gram pozitifte ise enzim çevreye dağılır; ilaç miktarı artınca enzim yetersiz kalır.

:::klinik Dozu artırmak ne zaman işe yarar?
Gram pozitif bakteri beta-laktamaz salgılasa da artan dozlarla etkin tedavi sağlanabilir. Gram negatifte enzim duvarın içinde saklandığı için dozu yükseltmek sorunu çözmez.
:::

Aşağıdaki araçta iki duvarı katman katman gez, sonra etkenleri uygulayıp sonucu karşılaştır:

```widget
ad: mikrobiyoloji/HucreDuvari
```

## L-formları

Uygun olmayan koşullarda, örneğin lizozimle ya da duvara etkili antibiyotiklerle karşılaşınca bir bakteri duvarını yitirip yaşamayı sürdürebilir. Üreme ve bölünme yeteneğini koruyan bu duvarsız bakterilere **L-formu** (Lister formu) denir. Koşullar düzelince normale dönebilirler.

- **Gram negatif** gibi boyanırlar; duvar olmadığından gram pozitif boyanma beklenmez.
- **Penisiline dirençlidirler.** Penisilin duvar sentezini hedefler, duvarı olmayan hücrede işe yaramaz.
- Daha yavaş ürerler.
- Zarlardan ve filtrelerden süzülebilirler.
- Özellikle endokarditte **kronik enfeksiyona ve nükse** yol açabilirler.

Duvarını yitiren gram pozitif bakteriye **protoplast**, gram negatife **sferoplast** denir. Sferoplast, protoplasttan farklı olarak dış membran kalıntıları taşır.

:::dikkat Mycoplasma L-formu değildir
L-formu duvarını **sonradan** yitirir ve yeniden kazanabilir. *Mycoplasma* ise duvarsız bir bakteridir, **hiçbir zaman** hücre duvarı yapamaz.
:::

## Gram boyama

Preparat hazırlanır, havada kurutulur, tespit edilir. Sonra dört basamak uygulanır:

```adimlar
baslik: Gram boyamanın basamakları
adimlar:
  - ad: Kristal viyole
    metin: Preparat jansiyen moru (**kristal viyole**) ile boyanır.
  - ad: Lugol
    metin: Lugol çözeltisi uygulanır.
  - ad: Alkol
    metin: "**%95 alkolle** renk giderilir."
  - ad: Sulu fuksin
    metin: Sulu fuksinle **1 dakika** boyanır.
  - ad: Sonuç
    metin: "Gram pozitif duvar yapısındaki bakteriler **mor**, gram negatif duvar yapısındakiler **kırmızı** görünür."
    gorsel: mikrobiyoloji/a-gram-preparat.webp
```

Yöntemin ayırt etme gücü duvardan gelir. Alkol basamağında renk giderilir; gram pozitif duvar moru korur, moru yitiren gram negatif bakteri ise ardından gelen fuksinin kırmızısını alır.

```sirala
baslik: Gram boyamayı sırala
ogeler: [Tespit, Kristal viyole, Lugol, "%95 alkol", Sulu fuksin]
```

### Gram ile iyi boyanmayanlar

Yöntem duvara dayandığı için duvarı olmayan, duvarı çok lipidli olan ya da ışık mikroskobunda seçilemeyecek kadar küçük veya ince olan bakterilerde güvenilir sonuç vermez:

| Bakteri | Neden |
|---|---|
| *Mycobacterium* | Duvarında çok fazla lipid var |
| *Rickettsia*, *Chlamydia* | Zorunlu hücre içi, çok küçük |
| *Legionella* | Fuksini zor alır |
| Mollicutes (*Mycoplasma*) | Hücre duvarı yok |
| *Treponema pallidum* | Çok ince |

### Aside dirençli ve ilişkili bakteriler

*Mycobacterium*, *Nocardia* ve *Corynebacterium* cinslerinin duvarı birbirine benzer: lipidden zengindir ve **mikolik asit** içerir. Bu yapı, *Mycobacterium*'un Gram yöntemiyle neden iyi boyanmadığını da açıklar.

```gruplandir
baslik: Hangi duvarda bulunur?
gruplar:
  Yalnız gram pozitif: [Teikoik asit, İnterpeptit köprüsü, L-lizin]
  Yalnız gram negatif: [LPS, Porin, Periplazmik aralık, DAP]
  İkisinde de: [NAMA, NAGA, D-alanin]
```

:::ozet Bölümün özü
Peptidoglikan şeker iskeleti ve peptit çapraz bağlarıyla duvarı taşır. Gram pozitifte kalındır ve teikoik asit içerir, gram negatifte incedir ve dışında LPS'li dış membran vardır. Lizozim şeker bağını, vankomisin D-Ala-D-Ala ucunu, beta-laktamlar transpeptidazı hedefler.
:::
