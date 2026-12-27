---
baslik: Biyosentez yolları ve beslenme tipleri
ozet: Bakterinin peptidoglikan, lipopolisakkarit, kapsül ve depo maddelerini nasıl yaptığı; enerji ve karbon kaynağına göre beslenme tipleri.
grup: Metabolizma
sure: 20
slaytlar: "413-428"
hedefler:
  - Glutamat ve aspartattan türeyen molekülleri sayabilmek
  - Peptidoglikan sentezinin sekiz basamağını sıralayıp baktoprenolün görevini açıklayabilmek
  - Lipopolisakkarit ve kapsül sentezini taşıyıcı kullanımı yönünden karşılaştırabilmek
  - Bakterileri enerji ve karbon kaynağına göre dört beslenme tipine ayırabilmek
---

## Biyosentez yollarına genel bakış

Bakteri katabolizmadan sağladığı enerjiyi ve öncül molekülleri kendi yapısını kurmak için harcar. Yıkım yolları iki şey verir: ATP ve karbon iskeletleri. Biyosentez bunları alıp hücreye özgü molekülleri kurar. Bakteriyi ilgilendiren yanı, bu moleküllerin bir bölümünün (peptidoglikan, lipopolisakkarit, kapsül) doğrudan hücrenin yüzeyini oluşturmasıdır. Bu bölümde beş konu ele alınır: glutamat ve aspartattan türeyen moleküller, peptidoglikan sentezi, hücre zarfındaki lipopolisakkaritin sentezi, hücre dışı kapsül polimerlerinin sentezi ve depo besin taneciklerinin sentezi.

### Amino asitlerin kökeni

Proteinleri yapabilmek için önce amino asitler gerekir. Amino asitler organik asitlerden doğar ve hepsinin başlangıcı dört moleküle dayanır: **pirüvat, 3-fosfogliserat, okzaloasetat** ve **alfa-ketoglutarat**. Bunların bir bölümü önce **glutamat** ya da **aspartata** dönüşür, ötekiler de bu iki amino asitten türer. Bu dört molekülü önceki bölümden tanıyorsun: pirüvat ile 3-fosfogliserat glikolizde, okzaloasetat ile alfa-ketoglutarat Krebs döngüsünde oluşur. Yani amino asit sentezi, enerji üretim yollarından çekilen ara ürünlerle başlar.

```agac
baslik: Glutamat ve aspartattan türeyenler
kok:
  ad: Öncül amino asitler
  alt:
    - ad: Glutamat
      alt:
        - { ad: Glutamin }
        - { ad: Arjinin }
        - { ad: Prolin }
    - ad: Aspartat
      alt:
        - { ad: Asparajin }
        - { ad: Treonin }
        - { ad: Metiyonin }
        - { ad: Urasil, not: "Amino asit değil, RNA bazıdır." }
        - { ad: Lizin, not: "Diaminopimelik asit üzerinden oluşur." }
```

Aspartat yolunun bakteriye özgü iki durağı vardır. Aspartat semialdehit ile pirüvat birleşerek dihidropikolinik asidi oluşturur. Yol burada ikiye ayrılır: bir kol **dipikolinik asit** verir ve bu madde **sporlarda** bulunur. Öteki kol tetrahidropikolinik asit üzerinden **diaminopimelik aside** (DAP) ulaşır. DAP **hücre duvarında** kullanılır. DAP'tan bir CO₂ çıkarsa proteinlerin yapı taşı olan **lizin** oluşur. Böylece tek bir yol üç ayrı yapıya malzeme sağlar: spor, hücre duvarı ve protein. Bir ara üründen hangi yöne gidileceğini hidrojen alışverişi belirler; dihidropikolinik asit hidrojen kaybederse dipikolinik aside, hidrojen alırsa DAP koluna gider.

```akis
baslik: Aspartattan hücre duvarına ve proteine
yon: dikey
dugumler:
  - ad: Aspartat semialdehit + pirüvat
    ok: "2 H₂O çıkar"
  - ad: Dihidropikolinik asit
    not: "2 H kaybederse dipikolinik asit olur (spor)"
    ok: "2 H eklenir"
  - ad: Tetrahidropikolinik asit
    ok: "süksinil CoA katılır"
  - ad: Diaminopimelik asit (DAP)
    not: hücre duvarında kullanılır
    ok: "CO₂ çıkar"
  - ad: Lizin
    not: proteinlerde kullanılır
```

## Peptidoglikan sentezi

Peptidoglikan bakteri hücre duvarının iskeletidir. Dönüşümlü dizilen iki şekerden (**NAM** ve **NAG**) ve NAM'a bağlı kısa peptidlerden oluşur. Bu yapının malzemesi sitoplazmada hazırlanır, duvarın kendisi ise membranın dışında örülür. Suyu seven yapı taşlarını yağlı membrandan geçiren taşıyıcı **baktoprenoldür**; baktoprenol bir membran lipididir.

Yol üç mekânda ilerler. **Sitoplazmada** şekerlerin UDP türevleri ve pentapeptid hazırlanır. **Membranda** yapı taşları baktoprenole yüklenir ve birim tamamlanır. **Membranın dış yüzünde** birim zincire eklenir ve zincirler çapraz bağlarla birbirine tutturulur. UDP burada şekeri etkinleştirip taşıyan parçadır; NAM taşıyıcıya geçerken UMP, NAG geçerken UDP ayrılır.

```adimlar
baslik: Peptidoglikan sentezinin sekiz basamağı
adimlar:
  - ad: Şekerlerin hazırlanması
    metin: "NAM ve NAG'ın **üridin difosfat (UDP)** türevleri sentezlenir."
  - ad: Peptidin eklenmesi
    metin: "Amino asitler UDP-NAM'a sırayla eklenir ve **NAM-pentapeptid** oluşur: L-alanin, D-glutamik asit, L-lizin (veya DAP) ve D-alanin-D-alanin. ATP harcanır, ribozom ve tRNA kullanılmaz."
  - ad: Taşıyıcıya geçiş
    metin: "NAM-pentapeptid, membrandaki **baktoprenol fosfata** aktarılır. İkisini **pirofosfat bağı** tutar."
  - ad: NAG'ın eklenmesi
    metin: "UDP, NAG'ı baktoprenol-NAM-pentapeptid kompleksine taşır. Gerekiyorsa **pentaglisin ara köprüsü** bu sırada membranda kurulur."
  - ad: Membrandan geçiş
    metin: "Baktoprenol, tamamlanan NAG-NAM-pentapeptid birimini membranın dış yüzüne taşır."
  - ad: Zincirin uzaması
    metin: "Birim, uzayan peptidoglikan zincirinin ucuna bağlanır. Zincir bir tekrar birimi kadar uzar."
  - ad: Taşıyıcının dönüşü
    metin: "Baktoprenol geri döner, bir fosfatını kaybedip **baktoprenol fosfat** olur. Yeni tura hazırdır."
  - ad: Çapraz bağlar
    metin: "Zincirler arasındaki peptid çapraz bağları **transpeptidasyonla** kurulur."
```

Pentapeptidin yapılışı özellikle dikkat çekicidir. Peptid bağı kurulur ama bu iş protein sentezine benzemez: ne ribozom ne tRNA kullanılır, amino asitler ATP harcanarak tek tek eklenir. Dizinin son iki halkası olan **D-alanin-D-alanin** önce ayrı hazırlanır: L-alanin D-alanine çevrilir, iki D-alanin birleştirilir ve çift hâlinde eklenir.

Baktoprenolün kullanımı ise bir döngüdür. Taşıyıcı birimi bıraktığında üzerinde iki fosfat kalır. Birini kaybedip baktoprenol fosfata dönmeden yeni birim yükleyemez. Döngünün bu son halkası kapanmazsa sentezin tamamı durur.

```svg
baslik: Baktoprenol taşıyıcısı
aciklama: Baktoprenol, sitoplazmada hazırlanan NAG-NAM-pentapeptid birimini membranın dışına taşır, birimi zincire bırakır ve geri döner.
kod: |
  <svg viewBox="0 0 520 360">
    <text x="14" y="26" font-size="16" font-weight="700" fill="var(--ink)">Sitoplazma</text>
    <text x="14" y="346" font-size="16" font-weight="700" fill="var(--ink)">Periplazma</text>
    <rect x="0" y="142" width="520" height="84" fill="var(--c3-soft)"/>
    <path d="M0 142H520M0 226H520" stroke="var(--c3)" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>
    <text x="260" y="190" text-anchor="middle" font-size="16" fill="var(--ink-2)">sitoplazmik membran</text>
    <g fill="var(--surface)" stroke="var(--c1)" stroke-width="2"><rect x="24" y="106" width="118" height="36" rx="8"/><rect x="378" y="106" width="118" height="36" rx="8"/><rect x="378" y="226" width="118" height="36" rx="8"/><rect x="24" y="226" width="118" height="36" rx="8"/></g>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="83" y="130">baktoprenol-P</text><text x="437" y="130">baktoprenol</text><text x="437" y="250">baktoprenol</text><text x="83" y="250">baktoprenol</text></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><rect x="382" y="48" width="52" height="32" rx="6"/><rect x="440" y="48" width="52" height="32" rx="6"/></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink)"><text x="408" y="69">NAM</text><text x="466" y="69">NAG</text></g>
    <path d="M437 82V104" stroke="var(--ink-2)" stroke-width="2"/>
    <text x="437" y="36" text-anchor="middle" font-size="15" fill="var(--ink-2)">pentapeptidli birim</text>
    <g fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"><path d="M146 124H374"/><path d="M437 146V222"/><path d="M374 244H146"/><path d="M83 222V146"/></g>
    <g fill="var(--c4)"><path d="M366 117L377 124L366 131z"/><path d="M430 214L437 225L444 214z"/><path d="M154 237L143 244L154 251z"/><path d="M76 154L83 143L90 154z"/></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink)"><text x="258" y="94">NAM, sonra NAG</text><text x="258" y="113">eklenir</text><text x="258" y="270">birim zincire bağlanır</text></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"><rect x="150" y="292" width="40" height="28" rx="5"/><rect x="194" y="292" width="40" height="28" rx="5"/><rect x="238" y="292" width="40" height="28" rx="5"/><rect x="282" y="292" width="40" height="28" rx="5"/><rect x="326" y="292" width="40" height="28" rx="5" class="anim-nabiz"/></g>
    <text x="258" y="346" text-anchor="middle" font-size="15" fill="var(--ink-2)">uzayan peptidoglikan zinciri</text>
  </svg>
```

:::klinik Antibiyotiklerin vurduğu yerler
Bu yolun üç noktası antibiyotiklerin hedefidir. **Sikloserin**, L-alaninin D-alanine ve D-alanin-D-alanine dönüşmesini engeller. **Vankomisin**, birimin zincire bağlandığı basamağı durdurur. **Basitrasin**, geri dönen baktoprenolün fosfatını kaybedip yenilenmesini önler.
:::

```esles
baslik: Peptidoglikan sentezinde kim ne yapar?
ciftler:
  - [Sikloserin, D-alanin-D-alanin yapımını engeller]
  - [Vankomisin, Birimin uzayan zincire bağlanmasını engeller]
  - [Basitrasin, Baktoprenolün yenilenmesini engeller]
  - [Baktoprenol, Birimi membranın dış yüzüne taşır]
  - [Transpeptidasyon, Zincirler arasında çapraz bağ kurar]
```

## Lipopolisakkarit, kapsül ve depo maddeleri

### Hücre zarfı lipopolisakkaridi

Lipopolisakkaritin (LPS) dış zincirini oluşturan tekrar birimleri de **baktoprenol** üzerinde kurulur. Galaktoz, ramnoz ve mannoz sırayla taşıyıcıya eklenir. Şekerleri getiren nükleotidler farklıdır: UDP galaktozu, TDP ramnozu, GDP mannozu taşır. Böylece taşıyıcı üzerinde galaktoz-ramnoz-mannoz üçlüsü oluşur. Üçlü birimler art arda eklenerek zincir uzar, sonra zincirin tamamı **merkez (kor) polisakkaride** aktarılır. Boşalan baktoprenol bir fosfat kaybedip yeniden kullanılır. Mantık peptidoglikan sentezindekiyle aynıdır: birim taşıyıcı üzerinde kurulur, hedefe aktarılır, taşıyıcı yenilenir.

```dongu
baslik: LPS zincirinin baktoprenol üzerinde kurulması
merkez: Baktoprenol taşıyıcı
dugumler:
  - { ad: Baktoprenol fosfat, not: "Döngünün başlangıcı. Taşıyıcı boştur." }
  - { ad: Galaktoz eklenir, not: "UDP-galaktozdan gelir, UMP ayrılır." }
  - { ad: Ramnoz eklenir, not: "TDP-ramnozdan gelir, TDP ayrılır." }
  - { ad: Mannoz eklenir, not: "GDP-mannozdan gelir, GDP ayrılır. Üçlü birim tamamlanır." }
  - { ad: Zincir uzar, not: "Üçlü birimler birbirine eklenir." }
  - { ad: Merkez polisakkaride aktarım, not: "Zincirin tamamı taşıyıcıdan merkez polisakkaride geçer." }
  - { ad: Fosfat ayrılır, not: "Taşıyıcı baktoprenol fosfata döner ve döngü yeniden başlar." }
```

LPS molekülünün iç bölümleri **lipid A** ve **merkez polisakkarittir**. Bileşimleri slaytta şöyle verilir:

| Bölüm | Bileşenler |
|---|---|
| Lipid A | Glukozamin, 3-deoksi-D-mannooktulozonik asit, yağ asitleri, fosfat |
| Merkez polisakkarit | Etanolamin, fosfat, oktulozonik asit, L-glisero-D-mannoheptoz, glikoz, galaktoz, NAGA |

LPS'nin **teşhiste** de önemi vardır. Bakteri yüzeyindeki **teikoik asit** de antijenik özellik taşır.

### Kapsül ve lipidler

Hücre dışı **kapsül** polimerlerinin sentezini **çevresel faktörler** belirler. Peptidoglikan ve LPS sentezinin aksine burada **yağ yapılı taşıyıcı molekül kullanılmaz**.

Lipid sentezi, bakterinin ürediği ortamda karbon bileşiklerinin bulunmasına bağlıdır. Bu iş için gliserin, glikozdan daha etkin kullanılır. Birçok bakteri asetatı **poli-beta-hidroksibütirik aside** çevirir. Bu madde hem lipid sentezinin ürünü hem de bir depo maddesidir.

### Depo besin tanecikleri

Besin bolken bakteri fazlasını **depo taneciğine** çevirir, besin bitince taneciği yıkıp kullanır. Taneciklerin türü bakteri türüne özgüdür. Başlıcaları nişasta, glikojen, poli-beta-hidroksibütirat ve volutindir (fosfat deposu).

```karsilastir
baslik: Üç yüzey yapısının sentezi
sutunlar: [Peptidoglikan, LPS, Kapsül]
satirlar:
  - { ozellik: Yağ yapılı taşıyıcı, degerler: [Baktoprenol, Baktoprenol, Kullanılmaz] }
  - { ozellik: Yapı birimi, degerler: ["NAG-NAM-pentapeptid", "Galaktoz-ramnoz-mannoz", "Hücre dışı polimer"] }
  - { ozellik: Belirleyici not, degerler: ["Son basamak transpeptidasyondur", "Zincir merkez polisakkaride aktarılır", "Çevresel faktörler belirler"] }
```

## Enerji ve karbon kaynağına göre beslenme tipleri

Slaytlarda "metabolik yaygınlık" başlığı altında, canlıların enerji ve karbonu ne kadar farklı kaynaklardan sağlayabildiği anlatılır. Bir bakteriyi tanımlamak için iki soru sorulur: enerjiyi nereden alıyor, karbonu nereden alıyor?

- **Enerji kaynağı:** ışığı kullananlar **fototrof**, redoks reaksiyonlarını kullananlar **kemotroftur**.
- **Karbon kaynağı:** CO₂ kullananlar **ototrof**, organik karbon kullananlar **heterotroftur**.

İki sorunun yanıtı birleşince dört tip çıkar.

- **Fotoototroflar** ışığın enerjisiyle CO₂'yi indirger ve organik bileşik yapar. Kendi besinlerini üretirler.
- **Fotoheterotroflar** enerjiyi yine ışıktan alır, ama CO₂'yi kullanmaz; karbonu hazır organik bileşiklerden sağlarlar.
- **Kemoototroflar** H₂S veya NH₃ gibi inorganik bileşikleri oksitler, elde ettikleri enerjiyi ATP olarak depolar ve karbonu CO₂'den alır.
- **Kemoheterotroflar** hem enerji hem karbon için organik bileşiklere bağımlıdır.

```karsilastir
baslik: Dört beslenme tipi
sutunlar: [Enerji, Karbon, Örnekler]
satirlar:
  - { ozellik: Fotoototrof, degerler: [Işık, "CO₂ (indirgenir)", "Yeşil ve mor kükürt bakterileri, siyanobakteriler, algler, yeşil bitkiler"] }
  - { ozellik: Fotoheterotrof, degerler: [Işık, Organik bileşikler, "Yeşil ve mor kükürtsüz (nonsulfur) bakteriler"] }
  - { ozellik: Kemoototrof, degerler: ["İnorganik bileşikler (H₂S, NH₃ gibi)", "CO₂", "Demir, kükürt, hidrojen ve nitrifikasyon bakterileri, bazı arkeler"] }
  - { ozellik: Kemoheterotrof, degerler: [Organik bileşikler, Organik bileşikler, "Bakterilerin çoğu, tüm protozoonlar, tüm mantarlar, hayvanlar"] }
```

![Siyanobakteri (temsilî çizim): ışığı ve CO₂'yi kullanan bir fotoototrof](ikon/b-siyanobakteri.svg)

Kemoheterotrofta aynı molekül iki iş birden görür. Örneğin **glikoz** oksitlenince elektronlarından enerji sağlanır, karbonu da yapı malzemesi olur. Kemoototrofta ise bu iki iş ayrı moleküllere düşer: enerji H₂S veya NH₃'ten, karbon CO₂'den gelir.

```gruplandir
baslik: Hangi beslenme tipi?
gruplar:
  Fotoototrof: [Siyanobakteriler, Mor kükürt bakterileri]
  Fotoheterotrof: [Mor kükürtsüz bakteriler]
  Kemoototrof: [Nitrifikasyon bakterileri, "NH₃ oksitleyip CO₂ kullanan bakteri"]
  Kemoheterotrof: [Mantarlar, Glikozla beslenen bakteri]
```

:::onemli Adı çözmenin kolay yolu
Adın ilk parçası **enerjiyi** (foto: ışık, kemo: kimyasal), ikinci parçası **karbonu** (oto: CO₂, hetero: organik) söyler. Bakterilerin çoğu **kemoheterotroftur**.
:::

:::ozet Bölüm özeti
Amino asitler dört organik asitten türer. Peptidoglikan ve LPS birimleri baktoprenol üzerinde taşınır, kapsül sentezinde bu taşıyıcı kullanılmaz. Fazla besin türe özgü taneciklerde saklanır. Beslenme tipini enerji ve karbon kaynağı birlikte belirler.
:::
