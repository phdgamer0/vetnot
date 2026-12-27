---
baslik: Metabolizmaya giriş ve bakteri enzimleri
ozet: Enzimlerin yapısı, sınıfları, çalışma biçimi ve bakterinin enzim sentezini nasıl açıp kapattığı.
grup: Metabolizma
sure: 25
slaytlar: "353-383"
hedefler:
  - Katabolizma ile anabolizmayı ayırt edip aralarındaki enerji alışverişini açıklayabilmek
  - Enzim, substrat, apoenzim, koenzim, kofaktör ve holoenzim terimlerini doğru yerde kullanabilmek
  - Altı enzim sınıfını örnekleriyle sayabilmek
  - Sıcaklık, pH, substrat yoğunluğu ve inhibitörlerin enzim aktivitesine etkisini yorumlayabilmek
  - İndüksiyon, represyon, son ürün inhibisyonu ve katabolik represyonu lac operonu üzerinden anlatabilmek
---

## Metabolizma nedir?

Metabolizma, hücredeki biyokimyasal reaksiyonların tümüdür. İki yönü vardır. **Katabolizma** yıkım yönüdür: glikoz gibi bir enerji kaynağı parçalanır, enerji açığa çıkar, geriye asitler ve karbondioksit gibi atıklar kalır. **Anabolizma** yapım yönüdür, yani **biyosentezdir**: bakteri dışarıdan aldığı azot ve kükürt gibi besinleri önce öncül moleküllere, sonra alt birimlere (amino asitler, nükleotidler), ardından makromoleküllere (proteinler, nükleik asitler) ve en sonunda hücre yapılarına (hücre duvarı, zar, ribozomlar, yüzey yapıları) dönüştürür.

İki yön birbirinden kopuk değildir. Biyosentezin her basamağı enerji ister, bu enerjiyi katabolizma sağlar. İşin temel ilkesi şudur: **biyokimyasal reaksiyonlar özgül bir sırayla gerçekleşir.**

Sıranın önemi şuradan gelir: bir reaksiyonun ürünü, bir sonrakinin başlangıç maddesidir. Zincirin bir halkası aksarsa arkasındaki bütün halkalar durur. Anabolizmada da durum aynıdır; hücre duvarı kurulmadan önce makromoleküller, makromoleküllerden önce alt birimler, alt birimlerden önce öncüller hazır olmalıdır. Aşağıdaki şemada bu düzen aşağıdan yukarıya okunur.

```svg
baslik: Katabolizma ve anabolizma
aciklama: Katabolizma enerji kaynağını atığa kadar yıkar, açığa çıkan enerji biyosentezin her basamağında kullanılır.
kod: |
  <svg viewBox="0 0 500 430">
    <defs><marker id="b10m1" markerWidth="4" markerHeight="4" refX="6" refY="4.5" viewBox="0 0 9 9" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="var(--ink-2)"/></marker></defs>
    <rect x="10" y="10" width="190" height="410" rx="16" fill="var(--c2-soft)"/>
    <rect x="215" y="10" width="275" height="410" rx="16" fill="var(--c1-soft)"/>
    <text x="105" y="38" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">Katabolizma</text>
    <text x="352" y="38" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">Anabolizma</text>
    <rect x="30" y="58" width="150" height="54" rx="10" fill="var(--surface)" stroke="var(--c2)"/>
    <text x="105" y="81" text-anchor="middle" font-size="16" fill="var(--ink)">Enerji kaynağı</text>
    <text x="105" y="101" text-anchor="middle" font-size="15" fill="var(--ink-2)">glikoz</text>
    <line x1="60" y1="116" x2="60" y2="336" stroke="var(--c2)" stroke-width="3" marker-end="url(#b10m1)"/>
    <rect x="30" y="346" width="150" height="58" rx="10" fill="var(--surface)" stroke="var(--c2)"/>
    <text x="105" y="369" text-anchor="middle" font-size="16" fill="var(--ink)">Atıklar</text>
    <text x="105" y="390" text-anchor="middle" font-size="15" fill="var(--ink-2)">asitler, CO₂</text>
    <g fill="var(--surface)" stroke="var(--c1)">
      <rect x="245" y="58" width="225" height="54" rx="10"/><rect x="245" y="155" width="225" height="54" rx="10"/><rect x="245" y="252" width="225" height="54" rx="10"/><rect x="245" y="346" width="225" height="58" rx="10"/>
    </g>
    <g text-anchor="middle" fill="var(--ink)" font-size="16">
      <text x="357" y="81">Hücre yapıları</text><text x="357" y="178">Makromoleküller</text><text x="357" y="275">Alt birimler</text><text x="357" y="369">Besinler ve öncüller</text>
    </g>
    <g text-anchor="middle" fill="var(--ink-2)" font-size="15">
      <text x="357" y="101">duvar, zar, ribozom</text><text x="357" y="198">protein, nükleik asit</text><text x="357" y="295">amino asit, nükleotid</text><text x="357" y="390">azot, kükürt kaynakları</text>
    </g>
    <g stroke="var(--c1)" stroke-width="3" marker-end="url(#b10m1)"><line x1="420" y1="344" x2="420" y2="314"/><line x1="420" y1="250" x2="420" y2="217"/><line x1="420" y1="153" x2="420" y2="120"/></g>
    <g fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="7 6"><path d="M64 134H410"/><path d="M64 231H410"/><path d="M64 328H410"/></g>
    <g font-size="15" fill="var(--ink)" text-anchor="middle"><text x="125" y="152">enerji</text><text x="125" y="249">enerji</text><text x="125" y="320">enerji</text></g>
  </svg>
```

### Fokal metabolitler

Yapı taşlarının ve koenzimlerin biyosentez yollarında birkaç öncül molekül hep karşımıza çıkar. Birçok yol bu kavşaklardan geçtiği için bunlara **fokal metabolitler** denir: glikoz 6-fosfat, fosfoenolpiruvat, okzaloasetat ve alfa-ketoglutarat. Dördü de enerji üretim yollarının üzerindedir. Glikoz 6-fosfat glikolizin ilk ürünüdür, fosfoenolpiruvat aynı yolun sonuna doğru oluşur, okzaloasetat ile alfa-ketoglutarat ise Krebs döngüsünün parçalarıdır. Bakteri bu molekülleri isterse yıkıma devam ettirerek enerjiye, isterse yoldan çekip yapı taşı ve koenzim üretimine yönlendirir. Katabolizma ile anabolizma işte bu kavşaklarda buluşur.

## Enzimin yapısı ve çalışması

Enzimler canlı hücrelerin sentezlediği organik katalizörlerdir. Hücre içindeki reaksiyonları hızlandırır, bunu yaparken reaksiyona giren maddeyle (**substrat**) geçici bir kimyasal birleşme kurarlar. Birleşmenin geçici olması önemlidir: enzim reaksiyonun sonunda serbest kalır ve yeniden kullanılır.

Enzim yapısı üç düzeyde ele alınır: polipeptid zincirindeki amino asitlerin sayısı ve dizilişi (**primer yapı**), zincirin helikal durumu (**sekonder yapı**) ve peptidlerin kendi üzerine katlanma biçimi (**tersiyer yapı**). Bu düzeyler birbirinin üzerine kurulur. Diziliş helikal yapıyı, helikal yapı da katlanmayı hazırlar. Substratın oturacağı bölge ancak zincir doğru katlandığında doğru biçimi alır; ısının ve pH'nın enzimi neden bozduğunu ileride bu noktadan açıklayacağız. Yapı da reaksiyon da **genetik kontrol** altındadır. Bir enzimin sentezi ya da yapısı değişirse katalizlediği reaksiyon bozulur veya yön değiştirir; bakterinin gelişmesi ve üremesi durabilir, bakteri ölebilir.

![Bir enzimin üç boyutlu modeli: sarı bölge, enzimin üzerine oturan moleküldür](mikrobiyoloji/b-enzim-modeli.webp)

```adimlar
baslik: Enzim nasıl çalışır?
adimlar:
  - ad: Bağlanma
    metin: "Substrat (S), enzimin (E) **aktif (katalitik) bölgesine** oturur. E + S → [ES]"
  - ad: Kompleks
    metin: "**Enzim-substrat kompleksi** [ES] oluşur. Bu birleşme geçicidir."
  - ad: Dönüşüm
    metin: "Substrat ürüne (Ü) dönüşür. [ES] → EÜ"
  - ad: Ayrılma
    metin: "Oluşan ürün enzimden ayrılır. EÜ → E + Ü"
  - ad: Yeniden kullanım
    metin: "Enzim eski biçimine döner ve yeni bir substrat bağlar. Bu yüzden çok az enzim, kısa sürede çok sayıda reaksiyonu katalizleyebilir."
```

Her enzim, substratı üzerinde yalnızca **tek basamaklı** bir reaksiyonu katalizler. Metabolizmada iş, birbiri ardına devreye giren enzim dizileriyle yürür. Bir enzimin ürünü, sıradaki enzimin substratı olur ve reaksiyonlar birbiri ardına sürüp gider. Bir maddeyi birkaç basamakta dönüştürmek için o kadar sayıda ayrı enzim gerekir.

### Apoenzim, koenzim, holoenzim

Bir enzimin iki parçası tek başına etkisizdir, birleşince çalışan enzimi yani **holoenzimi** oluşturur. **Apoenzim** protein kısmıdır ve bir ya da birkaç polipeptid zincirinden oluşur. **Koenzim** ise protein olmayan, küçük moleküllü organik kısımdır. İkisinin karşıt özellikleri aşağıdaki tabloda özetlenmiştir; protein olan taraf ısıyla bozulur, organik küçük molekül olan taraf dayanır.

```karsilastir
baslik: Apoenzim ve koenzim
sutunlar: [Apoenzim, Koenzim]
satirlar:
  - { ozellik: Kimyasal yapı, degerler: ["Protein (polipeptid zinciri veya zincirleri), kolloidal", "Protein olmayan organik madde"] }
  - { ozellik: Isıya dayanıklılık, degerler: [Dayanıksız, Dayanıklı (termostabil)] }
  - { ozellik: Molekül büyüklüğü, degerler: [Diyalize olmaz, Düşük moleküllü] }
  - { ozellik: Tek başına etkinlik, degerler: [İnaktif, İnaktif] }
```

Koenzimler apoenzime bazen sıkı, bazen zayıf bağlanır. Yapılarında **vitaminler** bulunur: tiamin, riboflavin, niasin, pantotenik asit, folik asit ve piridoksin. Görevleri substrat için atom ya da elektron taşımaktır. **NAD⁺** ve **NADP** elektron taşır, **ATP** ise fosfat ve enerji taşır. Koenzim, enzimin etkin bölümünü oluşturduğu için aktivitedeki payı büyüktür. Vitaminlerin hücre için neden gerekli olduğu da buradan anlaşılır: koenzimin yapı malzemesi eksikse apoenzim tek başına iş göremez.

```svg
baslik: Holoenzimin parçaları
aciklama: Apoenzim protein gövdedir. Kofaktör ve koenzim ona eklenince aktif bölge tamamlanır, substrat bu bölgeye oturur.
kod: |
  <svg viewBox="0 0 500 250">
    <path d="M60 60Q120 20 210 44L236 78L214 124L250 150L300 146Q322 206 250 226Q120 244 62 190Q30 130 60 60Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <path d="M196 60Q176 92 200 120L214 124L236 78Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
    <path d="M200 122Q196 168 250 172L290 150L250 150L214 124Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>
    <path d="M282 60Q330 36 372 62Q392 92 356 108Q316 104 290 122Q264 110 282 60Z" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2" class="anim-suzul"/>
    <g font-size="16" fill="var(--ink)"><text x="76" y="140">apoenzim</text><text x="298" y="82">substrat</text></g>
    <path d="M206 66L190 22" stroke="var(--ink-2)" stroke-width="1.5"/><text x="150" y="18" font-size="16" fill="var(--ink)">kofaktör</text>
    <path d="M262 160L346 184" stroke="var(--ink-2)" stroke-width="1.5"/><text x="352" y="190" font-size="16" fill="var(--ink)">koenzim</text>
    <path d="M238 128L346 140" stroke="var(--ink-2)" stroke-width="1.5"/><text x="352" y="146" font-size="16" fill="var(--ink)">aktif bölge</text>
    <text x="352" y="232" font-size="15" fill="var(--ink-2)">hepsi: holoenzim</text>
  </svg>
```

### Kofaktörler ve zimojenler

Bazı enzimler hücrede inaktif olarak sentezlenir; bunlara **preenzim** veya **zimojen** denir. Bunları etkinleştiren maddeye **kofaktör** ya da **aktivatör** adı verilir. Kofaktör hücrenin içinde de dışında da bulunabilir. Örneğin *Clostridium welchii*'nin **theta toksinini** bağırsakta tripsin aktive eder. Toksin böylece ancak bağırsağa ulaştığında etkili hâle gelir.

Bazı enzimlerin kofaktörü bir metal elementidir. Slaytta dört örnek verilir:

| Enzim | Yaptığı iş | Kofaktör |
|---|---|---|
| Katalaz | H₂O₂'yi parçalar | Demir (Fe) |
| Oksidaz | Elektronu O₂'ye taşır | Bakır (Cu) |
| Üreaz | Üreyi NH₃'e dönüştürür | Nikel (Ni) |
| Nitrat redüktaz | Nitratı nitrite indirger | Molibden (Mo) |

### Enzimler nerede bulunur?

Hücre içinde çalışan enzimlere **endoenzim** (intraselüler), hücre dışında çalışanlara **ekzoenzim** (ekstraselüler) denir. Bakteride enzimlerin yeri rastgele değildir:

| Bölge | Bulunan enzim ve proteinler |
|---|---|
| Lipopolisakkarit membran | Reseptör görevi yapan proteinler, fosfolipaz A, lizofosfolipaz |
| Periplazmik aralık | Membran taşınmasında ve kemotakside görev alan, elektrolit bağlayan enzimler; fosfataz, esteraz |
| Sitoplazmik membran | Hücre duvarının sentezinde çalışan enzimler, proton translokasyonu proteinleri, ATPaz, bazı elektron transfer proteinleri, permeaz |
| Sitoplazma | Burada da enzimler yerleşmiştir (slaytta örnek verilmez) |

Yerleşim, yapılan işle uyumludur. Madde geçişini sağlayan **permeaz** ile enerji üretiminde çalışan **ATPaz** ve elektron transfer proteinleri membranda bulunur, çünkü geçiş de elektron taşınması da orada gerçekleşir.

## Enzimlerin adlandırılması ve sınıfları

Enzimlere önceleri belli bir sistem gözetilmeden ad verilirdi. Sonradan iki ölçüt benimsendi: enzimin etkilediği substrat ve katalizlediği reaksiyon. Her iki durumda da adın sonuna **"-az"** eki gelir.

| Substrata göre | Enzim | Reaksiyona göre | Enzim |
|---|---|---|---|
| Protein | Proteinaz | Oksidasyon | Oksidaz |
| Karbonhidrat | Karbonhidraz | Redüksiyon | Redüktaz |
| Lipid | Lipaz | Dekarboksilasyon | Dekarboksilaz |
| Üre | Üreaz | Hidroliz | Hidrolaz |

Bugünkü sınıflandırma, reaksiyonun türünü esas alır ve altı sınıf tanır:

1. **Oksidoredüktazlar** oksidasyon ve redüksiyon olaylarını, yani elektron alışverişini katalizler.
2. **Transferazlar** substratların fonksiyonel gruplarını (amino, metil, fosfat, asetil) bir molekülden ötekine taşır. Adları taşıdıkları grubu söyler: transaminaz, transmetilaz, transfosfataz, transasetilaz.
3. **Hidrolazlar** bağları su ekleyerek koparır. Proteaz, peptidaz, lipaz, glikozidaz ve fosfataz bu gruptadır.
4. **İzomerazlar** molekülün optik konfigürasyonunu değiştirir; rasemaz ve epimeraz örnektir.
5. **Liyazlar** substrattan grup çıkarır ya da substrata grup ekler.
6. **Ligazlar** iki substratı birleştirir. DNA parçalarını birbirine bağlayan DNA ligaz bu sınıftandır.

```agac
baslik: Altı enzim sınıfı
kok:
  ad: Enzimler
  alt:
    - ad: Oksidoredüktazlar
      not: Oksidasyon ve redüksiyon olaylarını katalizler.
    - ad: Transferazlar
      not: "Amino, metil, fosfat, asetil gibi fonksiyonel grupları taşır: transaminaz, transmetilaz, transfosfataz, transasetilaz."
    - ad: Hidrolazlar
      not: "Hidroliz yapar: proteaz, peptidaz, lipaz, glikozidaz, fosfataz."
    - ad: İzomerazlar
      not: "Optik konfigürasyonu değiştirir: rasemaz, epimeraz."
    - ad: Liyazlar
      not: Substrattan grup çıkarır ya da substrata grup ekler.
    - ad: Ligazlar
      not: "İki substratı birleştirir: DNA ligaz."
```

```gruplandir
baslik: Enzimi sınıfına yerleştir
gruplar:
  Transferaz: [Transaminaz, Transmetilaz, Transasetilaz]
  Hidrolaz: [Lipaz, Peptidaz, Fosfataz]
  İzomeraz: [Rasemaz, Epimeraz]
  Ligaz: [DNA ligaz]
```

### Enzimler ne işe yarar?

Enzimler vücut savunmasında mikroorganizmaların yıkımını, hücreler arası iletişimi, organik maddelerin, yapı taşlarının ve büyük moleküllerin sentezini sağlar. Bakteri açısından iki kullanım alanı ayrıca önemlidir.

:::klinik Patogenez ve teşhis
Koagülaz, hiyalüronidaz, DNaz, lesitinaz ve lizozim **patogenezde** rol alan enzimlerdir. **Teşhiste** ise bakterinin katalaz, oksidaz, DNaz, lipaz ve fosfataz enzimlerine sahip olup olmadığına bakılır.
:::

## Enzim aktivitesini etkileyen etkenler

Dört etken belirleyicidir: sıcaklık, pH, substrat yoğunluğu ve inhibitörler.

**Sıcaklık.** Isı arttıkça aktivite de artar. Ancak enzim bir proteindir; ısı belli bir noktadan sonra onu denatüre eder, yani katlanmış yapısını bozar. Aktif bölge biçimini yitirince substrat oturamaz ve aktivite hızla düşer. Eğri bu yüzden yavaş yükselir, tepe noktasından sonra dik iner. Her bakterinin uygun sıcaklık aralığı farklıdır; mezofilik bakteriler buna örnektir.

**pH.** Her enzim belli bir **optimum pH'da** en iyi çalışır. Hidrojen iyonları protein yapısını değiştirir; ortam asitleştikçe de bazikleştikçe de enzim biçimini yitirir. Bu nedenle pH eğrisi iki yana doğru alçalan bir çana benzer. Slayttaki örnek eğri 7-8 dolayında tepe yapar.

**Substrat yoğunluğu.** Substrat arttıkça daha çok aktif bölge dolar ve reaksiyon hızlanır. Bütün aktif bölgeler dolduğunda, yani **satürasyonda**, hız en yüksek değerine ulaşır. Bundan sonra substrat eklemek hızı artırmaz, çünkü substratı karşılayacak boş enzim kalmamıştır.

```grafik
tur: cizgi
baslik: Enzim aktivitesinin pH ile değişimi
birim: göreli aktivite
x: ["2", "4", "6", "7", "8", "10", "12"]
seriler:
  - { ad: Aktivite, veri: [12, 48, 92, 100, 88, 25, 0] }
not: Çan eğrisi. Tepe noktası optimum pH'dır.
sematik: true
```

```grafik
tur: cizgi
baslik: Substrat yoğunluğu ve satürasyon
birim: göreli hız
x: [çok az, az, orta, yüksek, çok yüksek]
seriler:
  - { ad: Reaksiyon hızı, veri: [0, 70, 95, 100, 100] }
not: Aktif bölgeler dolunca eğri düzleşir.
sematik: true
```

### İnhibitörler

**Kompetitif inhibitör** substrata yapısal olarak benzer ve enzimin **aktif bölgesine** bağlanır. Yer dolu olduğu için asıl substrat giremez. **Nonkompetitif inhibitör** aktif bölgenin **dışında** bir yere bağlanır. **Allosterik inhibitörler** buna örnektir: allosterik bölgeye bağlanınca aktif bölgenin biçimi bozulur ve substrat artık oturamaz.

```svg
baslik: İki inhibisyon türü
aciklama: Kompetitif inhibitör aktif bölgeyi kapatır, allosterik inhibitör başka yere bağlanıp aktif bölgenin biçimini bozar.
kod: |
  <svg viewBox="0 0 520 300">
    <rect x="8" y="8" width="246" height="284" rx="14" fill="var(--surface-2)"/>
    <rect x="266" y="8" width="246" height="284" rx="14" fill="var(--surface-2)"/>
    <text x="131" y="36" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">Kompetitif</text>
    <text x="389" y="36" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">Nonkompetitif</text>
    <path d="M50 150H102V182H160V150H212V240Q212 252 200 252H62Q50 252 50 240Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <text x="131" y="228" text-anchor="middle" font-size="16" fill="var(--ink)">enzim</text>
    <rect x="104" y="132" width="54" height="48" rx="4" fill="var(--c2)"/>
    <text x="131" y="122" text-anchor="middle" font-size="15" fill="var(--ink)">inhibitör</text>
    <rect x="32" y="62" width="50" height="40" rx="4" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2" class="anim-suzul"/>
    <text x="92" y="87" font-size="15" fill="var(--ink)">substrat giremez</text>
    <text x="131" y="277" text-anchor="middle" font-size="15" fill="var(--ink-2)">aktif bölge dolu</text>
    <path d="M308 150H354L372 188L392 166L412 150H470V240Q470 252 458 252H436V222H402V252H320Q308 252 308 240Z" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
    <text x="352" y="228" text-anchor="middle" font-size="16" fill="var(--ink)">enzim</text>
    <rect x="404" y="225" width="30" height="34" rx="4" fill="var(--c2)"/>
    <rect x="290" y="62" width="50" height="40" rx="4" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2" class="anim-suzul"/>
    <text x="350" y="87" font-size="15" fill="var(--ink)">substrat oturmaz</text>
    <text x="389" y="136" text-anchor="middle" font-size="15" fill="var(--ink-2)">aktif bölge bozuk</text>
    <text x="389" y="281" text-anchor="middle" font-size="15" fill="var(--ink)">allosterik inhibitör</text>
  </svg>
```

:::dikkat Bağlandığı yere bak
İki inhibitörü ayıran soru şudur: madde nereye bağlanıyor? **Aktif bölge** ise kompetitif, **başka bir bölge** ise nonkompetitif.
:::

## Enzim sentezinin kontrolü

Bakteri her enzimi her zaman üretmez, gerektiğinde üretir. Gereksiz enzim yapmak enerji ve malzeme kaybıdır. Denetim iki düzeyde olur:

- **Genetik regülasyon:** enzimin **sentezi** denetlenir.
- **Metabolik regülasyon:** sentezden sonra enzimin **aktivitesi** denetlenir.

### İndüksiyon

**İndüksiyon**, enzim sentezinin uyarılmasıdır. Ortamda özel bir indüktör bulunduğunda ilgili enzimler sentezlenir veya salgılanır. İndüklenebilen enzimlerin en bilinen örnekleri **beta-galaktozidaz**, **beta-galaktozid permeaz** ve **transasetilazdır**. Bu üç enzimin genleri *lac* operonunda yan yana durur.

Prokaryotlarda gen düzeni bu denetimi kolaylaştırır. Laktoz metabolizmasında görev alan genlerin önünde ortak bir **düzenleyici bölge** vardır: **promotor (P)** ve **operatör (O)**. Bu bölgenin ardından üç **yapısal gen** gelir: *lacZ* beta-galaktozidazı, *lacY* permeazı, *lacA* transasetilazı kodlar. Düzenleyici bölgenin önünde ayrıca **baskılayıcı gen (*I*)** yer alır. Tek bir düzenleyici bölge üç geni birden açıp kapattığı için laktozla ilgili enzimler birlikte üretilir, birlikte kesilir.

```svg
baslik: lac operonu
aciklama: Baskılayıcı gen (I), düzenleyici bölge (promotor P ve operatör O) ve üç yapısal gen (lacZ, lacY, lacA) DNA üzerinde sırayla yer alır. Şema ölçekli değildir.
kod: |
  <svg viewBox="0 0 520 230">
    <line x1="6" y1="100" x2="514" y2="100" stroke="var(--ink-2)" stroke-width="3"/>
    <g stroke-width="2">
      <rect x="12" y="76" width="78" height="48" rx="6" fill="var(--c2-soft)" stroke="var(--c2)"/>
      <rect x="112" y="76" width="52" height="48" rx="6" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="164" y="76" width="52" height="48" rx="6" fill="var(--c4-soft)" stroke="var(--c4)"/>
      <rect x="216" y="76" width="110" height="48" rx="6" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="326" y="76" width="92" height="48" rx="6" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="418" y="76" width="92" height="48" rx="6" fill="var(--c1-soft)" stroke="var(--c1)"/>
    </g>
    <g text-anchor="middle" font-size="18" font-weight="700" font-style="italic" fill="var(--ink)">
      <text x="51" y="106">I</text><text x="138" y="106">P</text><text x="190" y="106">O</text><text x="271" y="106">lacZ</text><text x="372" y="106">lacY</text><text x="464" y="106">lacA</text>
    </g>
    <g text-anchor="middle" font-size="15" fill="var(--ink)">
      <text x="51" y="146">baskılayıcı</text><text x="51" y="164">gen</text>
      <text x="164" y="146">promotor,</text><text x="164" y="164">operatör</text>
      <text x="271" y="146">beta-</text><text x="271" y="164">galaktozidaz</text>
      <text x="372" y="146">permeaz</text><text x="464" y="146">transasetilaz</text>
    </g>
    <path d="M112 66V54H216V66M222 66V54H510V66" fill="none" stroke="var(--ink-2)" stroke-width="2"/>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="150" y="42">düzenleyici bölge</text><text x="372" y="42">yapısal genler</text></g>
    <path d="M112 182V194H510V182" fill="none" stroke="var(--ink-2)" stroke-width="2"/>
    <text x="311" y="216" text-anchor="middle" font-size="16" font-style="italic" fill="var(--ink)">lac operonu</text>
  </svg>
```

### Represyon

**Represyon**, enzim sentezinin baskılanmasıdır. Düzenleyici protein olan **represör**, **korepresörle** birleşip aktif bir kompleks oluşturur. Kompleks DNA'daki **operatör** bölgesine bağlanır ve genin çalışmasını engeller. Genin çalışması engellenince mRNA sentezi baskılanır, mRNA olmayınca da enzim yapılamaz. Yani represyon var olan enzimi durdurmaz, yenisinin yapılmasını önler.

```akis
baslik: Represyonun basamakları
yon: dikey
dugumler:
  - ad: Represör + korepresör
    not: aktif kompleks oluşur
    ok: bağlanır
  - ad: Operatör bölgesi
    not: genin işlevi engellenir
    ok: sonuç
  - ad: mRNA sentezi baskılanır
    ok: sonuç
  - ad: Enzim sentezlenmez
```

Represyonun iki biçimi vardır:

1. **Son ürün inhibisyonu (feedback represyonu):** *E. coli* gibi birçok bakteride metabolizmanın son ürünü (örneğin bir amino asit) birikince enzimin aktivitesini olumsuz etkiler ve enzim sentezini durdurabilir. Ürün yeterliyse üretim hattı kapanır. Bakteri böylece zaten bol bulunan bir maddeyi yapmak için boşuna enerji harcamaz.
2. **Katabolik represyon:** *E. coli*, hem glikoz hem laktoz içeren besiyerine ekilirse iki şekeri aynı anda yıkmaz. **Önce glikozu** kullanır. Bu sırada laktozu ayrıştıracak enzimin sentezi baskılanmıştır. Glikoz bitince ikinci substrat olan laktoz kullanılmaya başlar.
 Yani iki şeker aynı kapta bulunsa bile bakteri onları sırayla tüketir ve bu sırayı enzim sentezinin denetimi belirler.

:::onemli Katabolik represyonun özü
Glikoz varken laktoz bekler. Bakteri tercih ettiği şekeri tüketene kadar öteki şekerin enzimini sentezlemez.
:::

```esles
baslik: Kavramı tanımıyla eşleştir
ciftler:
  - [İndüksiyon, Enzim sentezinin uyarılması]
  - [Represyon, Enzim sentezinin baskılanması]
  - [Operatör, Represör kompleksinin DNA'da bağlandığı bölge]
  - [Metabolik regülasyon, Sentezlenmiş enzimin aktivitesinin denetlenmesi]
  - [Katabolik represyon, Glikoz varken laktoz enziminin sentezlenmemesi]
  - [Son ürün inhibisyonu, Biriken ürünün üretim hattını durdurması]
```

:::ozet Bölüm özeti
Enzim, substratı aktif bölgesine bağlayıp ürüne çevirir ve değişmeden çıkar. Apoenzim ile koenzim birleşince holoenzim oluşur. Aktiviteyi sıcaklık, pH, substrat yoğunluğu ve inhibitörler belirler. Bakteri enzim sentezini indüksiyonla açar, represyonla kapatır.
:::
