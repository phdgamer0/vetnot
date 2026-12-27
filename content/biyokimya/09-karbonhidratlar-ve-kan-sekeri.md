---
baslik: Karbonhidratlar, emilim ve kan şekeri
ozet: Karbonhidratların sınıflandırılması, ATP döngüsü, sindirim ve zardan geçiş yolları; kan şekerinin hormonal denetimi ve insülin direnci.
grup: Karbonhidrat metabolizması
sure: 45
slaytlar: "313-364"
hedefler:
  - Karbonhidratları yapı taşı sayısına göre sınıflandırıp örnek verebilmek
  - Bazal metabolizma hızını ve günlük kalori gereksinimini hesaplayabilmek
  - Basit difüzyon, kolaylaştırılmış difüzyon ve aktif taşımayı karşılaştırabilmek
  - Selülozun ruminant ve atta nasıl sindirildiğini açıklayabilmek
  - Kan şekerini düzenleyen hormonları ve insülin direncini yorumlayabilmek
---

## Karbonhidrat nedir, ne kadar gerekir?

Karbonhidratlar doğada **en bol bulunan organik maddelerdir** ve canlılar için en önemli enerji kaynağıdır. Basit şeker olarak bulunabildikleri gibi başka organik ve inorganik maddelere bağlanıp kompleks şekerler de oluştururlar.

En basit tanımıyla karbonhidratlar, **polihidroksi alkollerin aldehit veya ketonlarıdır**. Glikozda aldehit grubu vardır, bu yüzden aldoheksoz denir. Fruktozda keton grubu vardır, o da ketoheksozdur. Daha geniş tanım türevleri de içine alır:

| Grup | Oluşumu |
|---|---|
| Monosakkaritler | Aldehit veya keton türevleri |
| Oligosakkarit ve polisakkaritler | Monosakkaritlerin polimerleri |
| Şeker asitleri | Oksidasyon ürünleri |
| Şeker alkolleri | Redüksiyon ürünleri |
| Amino şekerler | Substitüsyon (yer değiştirme) ürünleri |
| Şeker esterleri | Sülfatlı veya fosfatlı türevler |

### Beslenmedeki payı

Yetişkin insan günlük enerjisinin %55-60'ını karbonhidrattan sağlar. Kişisel farklar hesaba katılsa bile günlük diyette en az **100-125 g** karbonhidrat bulunmalıdır. Gerekli miktar kişinin sağlık durumuna ve diğer etkenlere göre değişir; önerilen dağılım da kaynağa göre farklıdır:

```karsilastir
baslik: Günlük enerjinin önerilen dağılımı
sutunlar: [Dünya Sağlık Örgütü, Diğer bazı kaynaklar]
satirlar:
  - { ozellik: Karbonhidrat, degerler: ["%50-55", "%55-60"] }
  - { ozellik: Protein, degerler: ["%15-20", "%12-15"] }
  - { ozellik: Yağ, degerler: ["%20-25", "%25-30"] }
```

Karbonhidrat ve protein 4 kcal/g, yağ 9 kcal/g enerji verir. Bireysel etkenler bir yana bırakılırsa kadınlar günde yaklaşık 2000, erkekler 2500 kcal gereksinir. Bu sayılar bireyin bazal metabolizma hızına göre değişir.

## Bazal metabolizma ve kalori hesabı

**Bazal metabolizma hızı (BMH)**, canlının temel yaşamsal işlevlerini sürdürmesi için gereken en az kalori miktarıdır. Günlük enerjinin **%65-70'i** buraya gider. Kas kitlesi, yaş ve cinsiyet BMH'yi değiştirir.

BMH'yi hesaplama yollarından biri **Mifflin-St Jeor** formülüdür:

> Erkek: BMH = (10 × kg) + (6,25 × cm) − (5 × yaş) + 5
>
> Kadın: BMH = (10 × kg) + (6,25 × cm) − (5 × yaş) − 161

İki formül yalnız son sayıda ayrılır. Kilo ve boy BMH'yi artırır, yaş azaltır. Günlük gereksinim, BMH'nin etkinlik katsayısıyla çarpımıdır:

| Etkinlik düzeyi | Katsayı |
|---|---|
| Sedanter (hareketsiz, masa başı) | 1,2 |
| Hafif aktif (haftada 1-3 gün hafif egzersiz) | 1,375 |
| Orta aktif (haftada 3-5 gün orta tempo) | 1,55 |
| Çok aktif (haftada 6-7 gün yoğun egzersiz) | 1,725 |
| Ekstra aktif (ağır fiziksel iş, çift antrenman) | 1,9 |

## Karbonhidratların sınıflandırılması

Karbonhidratlar üç ölçüte göre ayrılır: karbon sayısı, aldehit ya da keton grubu taşımaları ve basit şeker biriminin sayısı. Birim sayısına göre sınıflama şöyledir:

```agac
baslik: Birim sayısına göre karbonhidratlar
kok:
  ad: Karbonhidratlar
  alt:
    - ad: Monosakkaritler
      not: "glikoz, fruktoz, galaktoz, mannoz"
    - ad: Disakkaritler
      not: "sakkaroz, maltoz, laktoz, trehaloz"
    - ad: Oligosakkaritler
      not: "2-10 birim; rafinoz, stakioz"
    - ad: Polisakkaritler
      alt:
        - ad: Homopolisakkaritler
          not: "nişasta, glikojen, selüloz, inulin, dekstran, dekstrin, agar agar, pektin, kitin"
        - ad: Heteropolisakkaritler
          alt:
            - ad: Azotsuz
              not: hemiselüloz
            - ad: Azotlu (mukopolisakkaritler)
              not: glikozaminoglikanlar
              alt:
                - { ad: Nötral, not: kan grubu maddeleri }
                - { ad: Asidik, not: "keratan sülfat, hyalüronik asit, heparin, kondroitin sülfat A, B, C, murein" }
```

**Disakkaritler**, iki monosakkaritin bir molekül su çıkararak **glikozidik bağla** birleşmesinden doğar. Tersine, su eklenirse (hidroliz) yeniden ayrılırlar:

| Disakkarit | Yapı taşları | Günlük adı |
|---|---|---|
| Maltoz | Glikoz + glikoz | Arpa şekeri |
| Sakkaroz (sükroz) | Glikoz + fruktoz | Çay şekeri |
| Laktoz | Glikoz + galaktoz | Süt şekeri |

**Oligosakkaritler** birkaç monosakkaritin (2-10) glikozidik bağla bağlanmasıyla oluşur. Kurubaklagil yedikten sonra bağırsak gazına yol açan maddelerden bazıları rafinoz ve stakiozdur. Besin iyice pişirilince içerdiği oligosakkarit miktarı azalır.

**Polisakkaritler** yüksek molekül ağırlıklıdır ve doğadaki karbonhidratların çoğunu oluşturur. Hücrede ya monosakkaritleri depolar ya da bağ dokuda ve hücre duvarında yapı elemanı olur. Tek tip birimden oluşuyorsa **homopolisakkarit**, farklı birimlerden oluşuyorsa **heteropolisakkarit** denir.

```gruplandir
baslik: Hangi gruba girer?
gruplar:
  Monosakkarit: [Galaktoz, Mannoz]
  Disakkarit: [Laktoz, Trehaloz]
  Homopolisakkarit: [Selüloz, Glikojen, Kitin]
  Heteropolisakkarit: [Heparin, Hyalüronik asit, Hemiselüloz]
```

## Metabolizma ve ATP-ADP döngüsü

Metabolizma; besinin sindirilmesinden emilmesine, kan ya da lenfle dokulara taşınmasına, hücreye girmesine ve orada kullanılmasına kadar olayların tümünü kapsar. Ara metabolizma ise hücredeki enzimatik tepkimelerdir. Katabolizma, enerjice zengin büyük molekülleri küçüklere parçalar ve bu sırada ATP kazandırır; bir kısım enerji ısı olarak çıkar. Anabolizma, bu ATP'yi harcayarak küçük moleküllerden karmaşık yapılar kurar.

İki yönü birbirine **ATP** bağlar. ADP, tepkimelerde açığa çıkan fosfat grubunu alarak ATP'ye dönüşür. ATP enerji verince yeniden ADP olur.

```dongu
baslik: ATP-ADP döngüsü
merkez: Enerji alışverişi
dugumler:
  - { ad: ATP, not: "Yüksek enerjili fosfat bağı taşır. Hücrede ADP ve AMP'den daha yüksek derişimdedir." }
  - { ad: Enerji harcanır, not: "Biyosentez ve hücre işleri için fosfat aktarılır, enerji açığa çıkar." }
  - { ad: ADP, not: "Fosfat almaya hazır biçimdir. Artması enerji gereksiniminin sinyalidir." }
  - { ad: Enerji kazanılır, not: "Glikoliz, TCA döngüsü ve oksidatif fosforilasyonla fosfat yeniden bağlanır." }
```

Katabolizmanın hızı genellikle ortamdaki maddelerin derişimine bağlı değildir. Hücre ATP'yi o andaki işinin gerektirdiği hızda harcar, üretim de buna uyar. Dengedeki hücrede ATP, ADP ve AMP oranları kısa süre için sabittir. Hücreye ani bir iş yüklenirse ATP hızla harcanır ve düşer, ADP yükselir. **Bu değişim bir sinyaldir** ve ATP üreten tepkimeleri hızlandırır.

ATP hücrede şuralarda kullanılır:

- Protein, lipid, karbonhidrat ve nükleik asit sentezi
- Kas kasılması, sitoplazma hareketleri, hücre bölünmesi
- Aktif taşıma
- Sinirsel iletim
- Salgılama

## Karbonhidratların sindirimi

Besinle alınan karbonhidratların çoğu polisakkarittir. En önemli alım biçimleri **nişasta, sakkaroz ve laktozdur**; meyvelerle monosakkarit de alınır. Toplam kalorinin yaklaşık %50'si ya da fazlası karbonhidrattan gelir. Bağırsaktan emilebilmeleri için **monosakkarite** kadar parçalanmaları gerekir.

```akis
baslik: Nişastadan glikoza
yon: dikey
dugumler:
  - ad: Ağız
    not: Tükürük amilazı (ptiyalin) nişasta ve glikojeni parçalamaya başlar
  - ad: İnce bağırsak lümeni
    not: Pankreas amilazı sindirimi sürdürür
    ok: disakkaritler ve glikoz
  - ad: Epitel yüzeyi
    not: "Maltaz, laktaz ve sükraz disakkaritleri monosakkarite ayırır"
    ok: aktif ve kolaylaştırılmış taşıma
  - ad: Kan
    not: Monosakkaritler dolaşıma geçer
```

### Selüloz neden özel bir durum?

İnsan ve pek çok hayvan selülozu sindiremez. Ruminantlar bunu sindirim kanalında yaşayan bakterilerin ürettiği **selülaz** sayesinde kısmen başarır. Yani selülazı hayvan değil, içinde yaşayan mikroorganizma yapar.

```adimlar
baslik: Ruminantta besinin yolu
adimlar:
  - ad: İşkembe (rumen)
    metin: "Besin önce burada depolanır. Simbiyotik bakterilerin **selülazı** selülozu kısmen parçalar."
  - ad: Geviş getirme
    metin: "Besin ağza geri gelir ve yeniden çiğnenir."
  - ad: Börkenek ve kırkbayır
    metin: "Yutulan besin börkenek (retikulum) ve kırkbayırdan (omasum) geçer."
  - ad: Şirden (abomasum)
    metin: "Şirdenin salgıladığı enzimlerle kimyasal sindirim olur."
  - ad: İnce bağırsak
    metin: "Kimyasal sindirim sürer, emilimle birlikte tamamlanır."
```

At, eşek ve katır gibi geviş getirmeyen memelilerde mide **tek bölmelidir**. Selülaz üreten mikroorganizmalar bu hayvanlarda **kör bağırsakta** bulunur.

## Emilim: zardan geçiş yolları

Emilim, sindirimin son ürününün bağırsak mukozasından kana ve lenfe geçmesidir; villuslar aracılığıyla olur. Küçük moleküllerin geçişinde üç yol öne çıkar.

```svg
baslik: "Küçük moleküller zardan nasıl geçer?"
aciklama: "Pasif yollar yoğunluk farkı yönünde ve ATP harcamadan, aktif taşıma ters yönde ve ATP ile çalışır."
kod: |
  <svg viewBox="0 0 450 318"><rect x="0" y="120" width="450" height="80" fill="var(--c3-soft)"/>
  <circle cx="8" cy="126" r="6" fill="var(--c3)"/><circle cx="8" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="24" cy="126" r="6" fill="var(--c3)"/><circle cx="24" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="40" cy="126" r="6" fill="var(--c3)"/><circle cx="40" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="56" cy="126" r="6" fill="var(--c3)"/><circle cx="56" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="72" cy="126" r="6" fill="var(--c3)"/><circle cx="72" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="88" cy="126" r="6" fill="var(--c3)"/><circle cx="88" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="104" cy="126" r="6" fill="var(--c3)"/><circle cx="104" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="120" cy="126" r="6" fill="var(--c3)"/><circle cx="120" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="136" cy="126" r="6" fill="var(--c3)"/><circle cx="136" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="152" cy="126" r="6" fill="var(--c3)"/><circle cx="152" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="168" cy="126" r="6" fill="var(--c3)"/><circle cx="168" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="232" cy="126" r="6" fill="var(--c3)"/><circle cx="232" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="248" cy="126" r="6" fill="var(--c3)"/><circle cx="248" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="264" cy="126" r="6" fill="var(--c3)"/><circle cx="264" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="280" cy="126" r="6" fill="var(--c3)"/><circle cx="280" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="296" cy="126" r="6" fill="var(--c3)"/><circle cx="296" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="312" cy="126" r="6" fill="var(--c3)"/><circle cx="312" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="376" cy="126" r="6" fill="var(--c3)"/><circle cx="376" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="392" cy="126" r="6" fill="var(--c3)"/><circle cx="392" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="408" cy="126" r="6" fill="var(--c3)"/><circle cx="408" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="424" cy="126" r="6" fill="var(--c3)"/><circle cx="424" cy="194" r="6" fill="var(--c3)"/>
  <circle cx="440" cy="126" r="6" fill="var(--c3)"/><circle cx="440" cy="194" r="6" fill="var(--c3)"/>
  <rect x="172" y="112" width="18" height="96" rx="8" fill="var(--c2)"/><rect x="206" y="112" width="18" height="96" rx="8" fill="var(--c2)"/>
  <path d="M 320 112 L 370 112 L 358 160 L 370 208 L 320 208 L 332 160 Z" fill="var(--c5)"/>
  <circle cx="27" cy="49" r="5.5" fill="var(--c1)"/><circle cx="30" cy="67" r="5.5" fill="var(--c1)"/><circle cx="41" cy="91" r="5.5" fill="var(--c1)"/><circle cx="105" cy="98" r="5.5" fill="var(--c1)"/><circle cx="59" cy="60" r="5.5" fill="var(--c1)"/><circle cx="97" cy="57" r="5.5" fill="var(--c1)"/><circle cx="97" cy="46" r="5.5" fill="var(--c1)"/><circle cx="94" cy="87" r="5.5" fill="var(--c1)"/><circle cx="40" cy="71" r="5.5" fill="var(--c1)"/>
  <circle cx="101" cy="241" r="5.5" fill="var(--c1)"/><circle cx="85" cy="239" r="5.5" fill="var(--c1)"/><circle cx="89" cy="244" r="5.5" fill="var(--c1)"/>
  <circle cx="214" cy="61" r="5.5" fill="var(--c4)"/><circle cx="154" cy="99" r="5.5" fill="var(--c4)"/><circle cx="153" cy="67" r="5.5" fill="var(--c4)"/><circle cx="209" cy="103" r="5.5" fill="var(--c4)"/><circle cx="190" cy="102" r="5.5" fill="var(--c4)"/><circle cx="198" cy="71" r="5.5" fill="var(--c4)"/><circle cx="217" cy="54" r="5.5" fill="var(--c4)"/><circle cx="221" cy="55" r="5.5" fill="var(--c4)"/><circle cx="180" cy="58" r="5.5" fill="var(--c4)"/>
  <circle cx="153" cy="227" r="5.5" fill="var(--c4)"/><circle cx="191" cy="227" r="5.5" fill="var(--c4)"/><circle cx="167" cy="248" r="5.5" fill="var(--c4)"/>
  <circle cx="365" cy="67" r="5.5" fill="var(--c6)"/><circle cx="365" cy="87" r="5.5" fill="var(--c6)"/>
  <circle cx="371" cy="227" r="5.5" fill="var(--c6)"/><circle cx="357" cy="242" r="5.5" fill="var(--c6)"/><circle cx="367" cy="239" r="5.5" fill="var(--c6)"/><circle cx="375" cy="238" r="5.5" fill="var(--c6)"/><circle cx="346" cy="244" r="5.5" fill="var(--c6)"/><circle cx="320" cy="241" r="5.5" fill="var(--c6)"/><circle cx="391" cy="245" r="5.5" fill="var(--c6)"/><circle cx="383" cy="249" r="5.5" fill="var(--c6)"/><circle cx="331" cy="247" r="5.5" fill="var(--c6)"/>
  <line x1="64" y1="100" x2="64.0" y2="211.0" stroke="var(--c1)" stroke-width="3" class="anim-akis"/><polygon points="64.0,220.0 58.5,211.0 69.5,211.0" fill="var(--c1)"/>
  <line x1="198" y1="100" x2="198.0" y2="211.0" stroke="var(--c4)" stroke-width="3" class="anim-akis"/><polygon points="198.0,220.0 192.5,211.0 203.5,211.0" fill="var(--c4)"/>
  <line x1="345" y1="96" x2="345.0" y2="211.0" stroke="var(--c6)" stroke-width="3" class="anim-akis"/><polygon points="345.0,220.0 339.5,211.0 350.5,211.0" fill="var(--c6)"/>
  <text x="64" y="24" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Basit difüzyon</text>
  <text x="200" y="24" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Kolaylaştırılmış</text>
  <text x="350" y="24" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Aktif taşıma</text>
  <text x="64" y="288" text-anchor="middle" font-size="16" fill="var(--ink-2)"><tspan x="64" dy="0">küçük, yağda</tspan><tspan x="64" dy="20">çözünen</tspan></text>
  <text x="200" y="288" text-anchor="middle" font-size="16" fill="var(--ink-2)"><tspan x="200" dy="0">taşıyıcı veya</tspan><tspan x="200" dy="20">kanal protein</tspan></text>
  <text x="350" y="288" text-anchor="middle" font-size="16" fill="var(--ink-2)"><tspan x="350" dy="0">yoğunluğa karşı,</tspan><tspan x="350" dy="20">ATP harcanır</tspan></text>
  <text x="446" y="64" text-anchor="end" font-size="15" fill="var(--ink-2)">dışarı</text>
  <text x="446" y="250" text-anchor="end" font-size="15" fill="var(--ink-2)">içeri</text></svg>
```

```karsilastir
baslik: Üç geçiş yolu
sutunlar: [Basit difüzyon, Kolaylaştırılmış difüzyon, Aktif taşıma]
satirlar:
  - { ozellik: Yön, degerler: ["Çok yoğundan aza", "Çok yoğundan aza", "Az yoğundan çoğa"] }
  - { ozellik: ATP, degerler: [Harcanmaz, Harcanmaz, Harcanır] }
  - { ozellik: "Nasıl geçer?", degerler: ["Fosfolipid tabakasından doğrudan", "Kanal veya taşıyıcı proteinle", "Yoğunluk farkına karşı, enerjiyle"] }
```

**Basit difüzyonda** moleküller kendi rastgele hareketleriyle fosfolipid tabakasını doğrudan geçer. Bunun için küçük ve yağda çözünür olmaları gerekir. Hız, yoğunluk farkıyla doğru orantılı artar.

**Kolaylaştırılmış difüzyonda** glikoz, amino asit, fruktoz ve bazı iyonlar gibi zardan doğrudan geçemeyen, suda çözünen ya da polar moleküller taşınır. Molekül zar proteinine bağlanır; protein biçim değiştirerek ya da açıklık sunarak onu yoğunluk farkı yönünde karşıya geçirir. Protein sayısı sınırlı olduğu için hepsi doluyken hız artık yükselmez.

```grafik
tur: cizgi
baslik: Yoğunluk farkı arttıkça geçiş hızı
birim: geçiş hızı
x: ["0", "1", "2", "3", "4", "5"]
seriler:
  - { ad: Basit difüzyon, veri: [0, 20, 40, 60, 80, 100] }
  - { ad: Kolaylaştırılmış difüzyon, veri: [0, 45, 65, 73, 76, 77] }
sematik: true
not: Kolaylaştırılmış difüzyonda taşıyıcılar dolunca eğri düzleşir.
```

Bir slayta göre az miktarda glikoz, amino asit ve klorür gibi elektrolitler basit difüzyonla da emilebilir. Aynı slaytta fruktoz gibi bazı maddelerin Na⁺ gibi taşıyıcı iyonların yardımıyla emildiği ve buna kolaylaştırılmış transport dendiği yazıyor.

:::dikkat Slaytta çelişen noktalar
Glikoz ve amino asit polardır; sonraki slayt bunların zardan doğrudan geçemeyip protein istediğini söylüyor. Na⁺ yardımıyla emilen şekerin de fruktoz değil glikoz olması beklenir. Slaytta emilim yeri olarak yalnız ileum geçiyor; asıl yerin jejunum olması beklenir. Üçünü de hocana sor.
:::

### Büyük moleküller

Büyük moleküllerin geçişi vezikülle olur ve ATP harcanır.

- **Endositoz:** hücre içine alma. Katı parçacık yalancı ayaklarla alınırsa **fagositoz**, hücre dışı sıvı alınırsa **pinositoz**, madde önce reseptöre bağlanırsa **reseptör aracılı endositoz** denir.
- **Ekzositoz:** vezikülün zarla kaynaşıp içeriğini dışarı vermesi. Şilomikronun enterositten çıkışı böyledir.

Pasif taşıma (basit difüzyon, kolaylaştırılmış difüzyon, ozmoz) canlı ve cansız hücrede, ATP harcayan yollar ise yalnız canlı hücrede görülür.

## Kan şekerinin hormonal denetimi

Sağlıklı yetişkin insanda kan şekeri açken 70-100, tokken 70-140 mg/dl'dir; yaşa ve sağlık durumuna göre değişir. Toklukta fazla yükselmemesi, açlıkta düşmemesi gerekir. Hayvanlar arasında **en düşük kan şekeri sığırdadır: 40-60 mg/dl**.

```svg
baslik: "Kan şekerinin iki yönlü denetimi"
aciklama: "İnsülin yüksek şekeri düşürür, glukagon düşük şekeri yükseltir."
kod: |
  <svg viewBox="0 0 450 560"><rect x="130" y="6" width="190" height="40" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="225.0" y="32" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Kan şekeri yükselir</text>
  <line x1="225" y1="48" x2="225.0" y2="71.0" stroke="var(--c4)" stroke-width="2.5"/><polygon points="225.0,80.0 219.5,71.0 230.5,71.0" fill="var(--c4)"/>
  <rect x="130" y="82" width="190" height="54" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="225.0" y="106" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Pankreas</text><text x="225.0" y="126" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">insülin salgılar</text>
  <line x1="170" y1="138" x2="117.6" y2="171.2" stroke="var(--c4)" stroke-width="2.5"/><polygon points="110.0,176.0 114.7,166.5 120.5,175.8" fill="var(--c4)"/>
  <line x1="280" y1="138" x2="332.4" y2="171.2" stroke="var(--c4)" stroke-width="2.5"/><polygon points="340.0,176.0 329.5,175.8 335.3,166.5" fill="var(--c4)"/>
  <rect x="6" y="178" width="206" height="56" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="109.0" y="202" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text><text x="109.0" y="222" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glikojen yapar</text>
  <rect x="238" y="178" width="206" height="56" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="341.0" y="202" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Dokular</text><text x="341.0" y="222" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glikozu içeri alır</text>
  <line x1="110" y1="236" x2="162.4" y2="269.2" stroke="var(--c4)" stroke-width="2.5"/><polygon points="170.0,274.0 159.5,273.8 165.3,264.5" fill="var(--c4)"/>
  <line x1="340" y1="236" x2="287.6" y2="269.2" stroke="var(--c4)" stroke-width="2.5"/><polygon points="280.0,274.0 284.7,264.5 290.5,273.8" fill="var(--c4)"/>
  <rect x="120" y="276" width="210" height="42" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="225.0" y="302" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Kan şekeri normal</text>
  <rect x="130" y="514" width="190" height="40" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="225.0" y="540" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">Kan şekeri düşer</text>
  <line x1="225" y1="512" x2="225.0" y2="491.0" stroke="var(--c5)" stroke-width="2.5"/><polygon points="225.0,482.0 230.5,491.0 219.5,491.0" fill="var(--c5)"/>
  <rect x="130" y="426" width="190" height="54" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="225.0" y="450" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Pankreas</text><text x="225.0" y="470" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glukagon salgılar</text>
  <line x1="225" y1="424" x2="225.0" y2="413.0" stroke="var(--c5)" stroke-width="2.5"/><polygon points="225.0,404.0 230.5,413.0 219.5,413.0" fill="var(--c5)"/>
  <rect x="90" y="346" width="270" height="56" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="370" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text><text x="225.0" y="390" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glikojeni glikoza yıkar</text>
  <line x1="225" y1="344" x2="225.0" y2="330.0" stroke="var(--c5)" stroke-width="2.5"/><polygon points="225.0,321.0 230.5,330.0 219.5,330.0" fill="var(--c5)"/></svg>
```

Kan şekerini iki grup olay dengeler:

- **Kana glikoz verenler:** bağırsaktan emilim (rezorpsiyon), glikojenoliz, glikoneojenez
- **Kandan glikoz çekenler:** oksidasyon, glikojenez, glikoliz, TCA döngüsü

Hormonlar bu iki gruptan birini hızlandırarak etki eder:

| Hormon | Kan şekeri | Nasıl? |
|---|---|---|
| İnsülin | Düşürür | Glikozun hücreye girişini kolaylaştırır, kullanımını hızlandırır |
| Adrenalin, glukagon | Yükseltir | Glikojenolizi ve glikoneojenezi hızlandırır |
| TSH | Yükseltir | Karaciğer glikojenini azaltır |
| ACTH | Yükseltir | Adrenal korteksten glikokortikoid salgısını uyarır, bu da glikoneojenezi hızlandırır |
| Büyüme hormonu (GH) | Yükseltir | Hipoglisemide salgılanır, dokuların glikoz kullanımını kısıtlar |

Büyüme hormonunun uzun süre kullanılması kan glikozunu sürekli yüksek tuttuğu için diyabete yol açar.

![Pankreastaki Langerhans adacığı](ikon/biyo-langerhans-adacigi.svg)

### İnsülin ne yapar?

```svg
baslik: "İnsülin glikoz kanalını açan anahtardır"
aciklama: "İnsülin reseptörüne bağlanınca glikoz kanalı açılır ve glikoz hücreye girer."
kod: |
  <svg viewBox="0 0 450 350"><rect x="12" y="110" width="200" height="190" rx="26" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <path d="M 44 104 l 14 18 l 14 -18" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round"/>
  <rect x="134" y="98" width="46" height="28" rx="6" fill="var(--c2)"/>
  <circle cx="120" cy="62" r="8" fill="var(--c4)"/>
  <circle cx="142" cy="76" r="8" fill="var(--c4)"/>
  <circle cx="162" cy="58" r="8" fill="var(--c4)"/>
  <circle cx="184" cy="76" r="8" fill="var(--c4)"/>
  <circle cx="198" cy="54" r="8" fill="var(--c4)"/>
  <rect x="238" y="110" width="200" height="190" rx="26" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <path d="M 270 104 l 14 18 l 14 -18" fill="none" stroke="var(--c5)" stroke-width="6" stroke-linecap="round"/>
  <circle cx="284" cy="96" r="13" fill="var(--c5)"/>
  <rect x="360" y="98" width="10" height="28" rx="4" fill="var(--c2)"/><rect x="396" y="98" width="10" height="28" rx="4" fill="var(--c2)"/>
  <line x1="383" y1="70" x2="383.0" y2="167.0" stroke="var(--c4)" stroke-width="3" class="anim-akis"/><polygon points="383.0,176.0 377.5,167.0 388.5,167.0" fill="var(--c4)"/>
  <circle cx="350" cy="60" r="8" fill="var(--c4)"/>
  <circle cx="416" cy="64" r="8" fill="var(--c4)"/>
  <circle cx="358" cy="196" r="8" fill="var(--c4)"/>
  <circle cx="388" cy="214" r="8" fill="var(--c4)"/>
  <circle cx="410" cy="192" r="8" fill="var(--c4)"/>
  <text x="112" y="26" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">İnsülin yok</text>
  <text x="338" y="26" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">İnsülin bağlı</text>
  <text x="112" y="240" text-anchor="middle" font-size="16" fill="var(--ink)"><tspan x="112" dy="0">kanal kapalı</tspan><tspan x="112" dy="20">glikoz kanda kalır</tspan></text>
  <text x="338" y="250" text-anchor="middle" font-size="16" fill="var(--ink)"><tspan x="338" dy="0">kanal açık</tspan><tspan x="338" dy="20">glikoz içeri girer</tspan></text>
  <circle cx="26" cy="330" r="9" fill="var(--c5)"/>
  <text x="42" y="336" text-anchor="start" font-size="16" fill="var(--ink)">insülin</text>
  <circle cx="132" cy="330" r="8" fill="var(--c4)"/>
  <text x="146" y="336" text-anchor="start" font-size="16" fill="var(--ink)">glikoz</text>
  <rect x="226" y="320" width="26" height="20" rx="5" fill="var(--c2)"/>
  <text x="260" y="336" text-anchor="start" font-size="16" fill="var(--ink)">glikoz kanalı</text></svg>
```

İnsülin reseptörüne bağlanınca glikoz kanalı açılır, glikoz hücreye girer. İnsülinin öteki etkileri de aynı yöndedir: glikozu kullandıran ve depolayan yolları açar, kana glikoz veren ve depoları yıkan yolları durdurur.

| Hızlandırır | Durdurur |
|---|---|
| Kas ve yağ dokusuna glikoz girişi | Glikoneojenez |
| Glikoliz | Glikojenoliz |
| Glikojen sentezi | Lipoliz |
| Protein sentezi | Ketojenez |
| İyon alımı (özellikle K⁺ ve PO₄³⁻) | Proteoliz |

## Hiperglisemi, hipoglisemi ve diyabet

**Hiperglisemi** yalnız diyabette görülmez. İlaçlar, hormonal hastalıklar, ciddi enfeksiyonlar, pankreas hastalıkları, kortizon kullanımı, ameliyat ve travma da şekeri yükseltebilir. Bu yüzden tedaviden önce neden araştırılmalıdır. Uzun sürerse komplikasyon gelişir, ileri durumda koma olabilir. **Hipoglisemi** ise diyabetin yanında öğün atlama ve yoğun egzersizle, nadiren ilaçlarla ortaya çıkar.

```karsilastir
baslik: Belirtiler
sutunlar: [Hiperglisemi, Hipoglisemi]
satirlar:
  - { ozellik: Genel, degerler: ["Halsizlik, yorgunluk, kilo kaybı", "Yorgunluk, açlık hissi, huzursuzluk"] }
  - { ozellik: Su dengesi ve deri, degerler: ["Susuzluk, ağız kuruluğu, sık idrar, ciltte kuruma ve kaşıntı", "Soğuk ter, el ve ayak uçlarında soğukluk"] }
  - { ozellik: Sinir sistemi ve göz, degerler: ["Bulanık görme", "Baş ağrısı, unutkanlık, sersemlik, anlamsız konuşma, görme bozukluğu, depresyon, bilinç bulanıklığı"] }
  - { ozellik: Diğer, degerler: ["Yara iyileşmesinde gecikme", "Çarpıntı"] }
```

### Tip 1, tip 2 ve insülin direnci

**Tip 1 diyabette** pankreas insülin üretmez. Kanal açılamaz, glikoz kanda birikir. **Tip 2 diyabette** insülin vardır, ama reseptör ona duyarsızdır; kanal yine kapalı kalır.

**İnsülin direnci** (bozulmuş insülin duyarlılığı), hücrenin insüline gerektiği gibi yanıt vermemesidir. Normalde az insülin çok glikozu dokuya taşır; dirençte aynı iş için çok insülin gerekir. Kan şekeri yüksek kalınca pankreas daha fazla insülin üretir. Bu durum zamanla aşırı kilo alımına, metabolik sendroma ve tip 2 diyabete yol açabilir.

Belirtileri arasında ciltte pigment artışına bağlı koyulaşma, deride yumuşama, hızlı kilo alma ve kilo verememe, sabah yorgunluğu, yemekten sonra uyku basması, dikkat güçlüğü, sık acıkma ve hızlı yeme, tatlı krizleri, soğuk terleme, baygınlık hissi, vücut direncinde azalma ve ellerde titreme vardır.

**HOMA-IR** (insülin direncinin homeostatik modeli değerlendirmesi) ile direnç sayıya dökülür: 8-10 saatlik açlıktan sonra ölçülen açlık şekeri ile açlık insülini çarpılır, 405'e bölünür. Sonuç **2,5'in üzerindeyse** insülin direnci vardır denir.

```widget
ad: biyokimya/KanSekeriHesap
```

### Glikoz tolerans testi

Vücudun glikozu kullanma ve kandan uzaklaştırma yeteneğini ölçer. Diyabet, prediyabet ve gebelik diyabetinin tanısında kullanılır.

1. 8-12 saatlik açlıktan sonra sabah, tercihen 07.00-10.00 arasında yapılır.
2. Hasta oturur, yalnız su içebilir.
3. Açlık kanı alınır.
4. 1-2 bardak suda eritilmiş glikoz 5-10 dakikada içirilir: yetişkinde 75 g, çocukta 1,75 g/kg (en çok 75 g), gebede 75 veya 100 g.
5. 1., 2. ve 3. saatlerde kan alınıp glikoz ölçülür.

| | Normal | Prediyabet | Diyabet |
|---|---|---|---|
| Açlık (mg/dl) | 70-100 | 100-125 | 126 ve üzeri (birden fazla ölçüm) |
| 2 saat sonra (mg/dl) | 140 altı | 140-199 | 200 ve üzeri |

:::ozet Bölüm özeti
Karbonhidratlar monosakkaritten polisakkarite uzanır; nişasta sindirim enzimleriyle, selüloz mikroorganizma selülazıyla parçalanır. İnsülin kan şekerini düşürür; glukagon, adrenalin, ACTH, TSH ve GH yükseltir. HOMA-IR 2,5'i geçerse insülin direncinden söz edilir.
:::
