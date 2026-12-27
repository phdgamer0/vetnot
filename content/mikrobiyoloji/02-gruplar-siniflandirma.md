---
baslik: Mikroorganizma grupları ve bakterilerin sınıflandırılması
ozet: Prokaryot-ökaryot ayrımı, mikroorganizmaların boyutu ve şekli, taksonomi kavramları ve altı sınıflandırma yöntemi.
grup: Genel mikrobiyoloji
sure: 30
slaytlar: "50-95"
hedefler:
  - Prokaryot, ökaryot ve virüsleri temel özellikleriyle karşılaştırabilmek
  - Bakterileri büyüklük ve şekillerine göre tanıyabilmek
  - Takson, taksonomi, sınıflandırma, isimlendirme ve tanımlama kavramlarını ayırabilmek
  - Doğal, nümerikal, genetik, antijenik, faj ve yağ asidi yöntemlerinin dayandığı temeli açıklayabilmek
  - Arkebakterilerin bakterilerden ve ökaryotlardan farkını söyleyebilmek
---

## Mikroorganizma grupları

Mikroorganizmalar hücre yapılarına göre üç ana kümede toplanır. Ökaryotlarda gerçek bir çekirdek vardır, prokaryotlarda yoktur, virüsler ve benzerleri ise hücre bile değildir.

- **Ökaryotlar:** Algler, protozoonlar ve mantarlar. Mantarlar da küfler ve mayalar diye ikiye ayrılır.
- **Prokaryotlar:** Bakteriler, siyanobakteriler ve arkebakteriler (Archaebacteria).
- **Hücresel olmayanlar:** Virüsler, viroidler ve prionlar.

```agac
baslik: Mikroorganizma grupları
kok:
  ad: Mikroorganizmalar
  alt:
    - ad: Ökaryotlar
      alt:
        - ad: Algler
        - ad: Protozoonlar
        - ad: Mantarlar
          alt:
            - ad: Küfler
            - ad: Mayalar
    - ad: Prokaryotlar
      alt:
        - ad: Arkebakteriler
          not: Archaebacteria
        - ad: Siyanobakteriler
          not: Cyanobacteriae
        - ad: Bakteriler
    - ad: Hücresel olmayanlar
      alt:
        - ad: Virüsler
        - ad: Viroidler
        - ad: Prionlar
```

### Prokaryot ve ökaryot hücre

Aşağıdaki tablonun mantığı tek bir gözleme dayanır: **ökaryot hücre bölmelere ayrılmıştır, prokaryot hücre ayrılmamıştır.** Ökaryotta DNA bir çekirdek zarının içinde durur; mitokondri, lizozom ve endoplazmik retikulum (ER) gibi organeller zarla çevrilidir. Prokaryotta ise DNA doğrudan sitoplazmadadır ve zarla çevrili organel bulunmaz.

DNA'nın düzeni de farklıdır. Prokaryotta tek ve dairesel bir molekül vardır, histon bulunmaz. Ökaryotta birden çok doğrusal kromozom histonlara sarılıdır. Kromozom sayısı arttıkça paylaştırma işi zorlaşır; ökaryot hücre bunun için mitoz ve mayoz kullanır, prokaryotta ikisi de yoktur.

```karsilastir
baslik: Prokaryot ve ökaryot hücre
sutunlar: [Prokaryot, Ökaryot]
satirlar:
  - { ozellik: Örnek canlılar, degerler: ["Bakteriler", "Protistler, mantarlar, bitkiler, hayvanlar"] }
  - { ozellik: Organizasyon, degerler: ["Tek hücreli", "Genellikle çok hücreli (bazı protistler dışında)"] }
  - { ozellik: Hücre boyu, degerler: ["0,1-10 µm", "10-100 µm"] }
  - { ozellik: Çekirdek zarı ve çekirdekçik, degerler: ["Yok", "Var"] }
  - { ozellik: DNA, degerler: ["Dairesel, tek molekül, histon yok", "Doğrusal, histonlarla bağlı"] }
  - { ozellik: Kromozom sayısı, degerler: ["Bir", "Birden çok"] }
  - { ozellik: "Mitokondri, lizozom, ER gibi zarlı organeller", degerler: ["Yok", "Var"] }
  - { ozellik: Ribozom, degerler: ["70S", "80S"] }
  - { ozellik: Sitoplazmik membranda sterol, degerler: ["Yok (Mycoplasma dışında)", "Var"] }
  - { ozellik: Hücre iskeleti, degerler: ["Yok", "Var"] }
  - { ozellik: Çoğalma, degerler: ["Eşeysiz; mitoz ve mayoz yok", "Eşeyli ve eşeysiz; mitoz ve mayoz var"] }
  - { ozellik: Hücre duvarı, degerler: ["Peptidoglikan", "Polisakkarit"] }
```

:::dikkat Sterol istisnası
Prokaryot zarında sterol bulunmaz. Tek istisna *Mycoplasma* cinsidir. Aynı cins hücre duvarı da yapamaz.
:::

### Tıbbi önemi olan dört grup

Virüs, bakteri, mantar ve protozoonu ayırırken önce üç soruyu sor:

1. **Hücre var mı?** Yoksa virüstür. Virüste ribozom da mitokondri de bulunmaz; kendi başına ikiye bölünerek çoğalamaz.
2. **İki nükleik asit birden var mı?** Hücresel mikroorganizmalarda DNA ve RNA birlikte bulunur. Virüste yalnızca biri vardır.
3. **Ribozom kaç S?** 70S ise bakteri, 80S ise mantar ya da protozoondur. Son ikisini de dış yüzey ayırır: mantarda **kitinli sert duvar**, protozoonda **esnek membran** vardır.

| Özellik | Virüsler | Bakteriler | Mantarlar | Protozoonlar |
|---|---|---|---|---|
| Hücre | Yok | Var | Var | Var |
| Ortalama ölçü (µm) | 0,02-0,2 | 1-5 | 3-10 | 15-25 |
| Nükleik asit | DNA ya da RNA | DNA ve RNA | DNA ve RNA | DNA ve RNA |
| Çekirdek tipi | Yok | Prokaryotik | Ökaryotik | Ökaryotik |
| Ribozom | Yok | 70S | 80S | 80S |
| Mitokondri | Yok | Yok | Var | Var |
| Dış yüzey | Protein kapsid, lipoprotein zarf | Peptidoglikanlı sert duvar | Kitinli sert duvar | Esnek membran |
| Hareket | Yok | Bazılarında | Yok | Pek çoğunda |
| Çoğalma | İkiye bölünmez | İkiye bölünerek, eşeysiz | Bölünerek; eşeyli ya da eşeysiz | İkiye bölünerek; eşeyli ya da eşeysiz |

```gruplandir
baslik: Prokaryot mu, ökaryot mu, hücresel olmayan mı?
gruplar:
  Prokaryot: [Bakteri, Siyanobakteri, Arkebakteri]
  Ökaryot: [Maya, Küf, Protozoon, Alg]
  Hücresel olmayan: [Virüs, Viroid, Prion]
```

## Büyüklükleri

Mikroorganizmaları ölçerken **mikrometre (µm)** kullanılır; milimetrenin binde biridir. Virüslerde nanometreye (nm) inilir. Karşılaştırma için: lenfosit yaklaşık 10 µm'dir, yani 1-4 µm'lik tipik bir bakterinin boyu lenfosit çapının yarısına bile ulaşmaz. *Rickettsia*, *Chlamydia* ve *Mycoplasma* ise bakteri oldukları hâlde en büyük virüslerle aynı boydadır; bu yüzden yalnızca büyüklüğe bakarak bakteri ile virüs ayrılamaz.

| Mikroorganizma | Büyüklük | Not |
|---|---|---|
| Bakteriler (genel) | 1-4 µm (1.000-4.000 nm) | |
| *Bacillus anthracis* | Eni 1-1,2 µm, boyu 3-8 µm | En büyük basil |
| *Rickettsia* | 0,2-0,5 µm | Hücre içinde yaşar |
| *Chlamydia* (elementer cisimcik) | 0,3 µm | |
| *Mycoplasma* | 0,1-0,2 µm (125-250 nm) | |
| Virüsler (genel) | 20-300 nm | |
| Poxvirüs | 250-300 nm | En büyük virüslerden |
| Poliomiyelit (çocuk felci) virüsü | Yaklaşık 25 nm | En küçük virüslerden |

```grafik
tur: cubuk
baslik: Küçük bakteriler ve virüsler yan yana
birim: nm
x: [Rickettsia, Poxvirüs, Tütün mozaik virüsü, T2 fajı, İnfluenza virüsü, Çocuk felci virüsü]
seriler:
  - { ad: En uzun ölçü, veri: [475, 320, 300, 95, 85, 27] }
not: "Karşılaştırma için: E. coli yaklaşık 1.300 × 4.000 nm'dir, bu ölçekte grafiğe sığmaz."
```

## Bakterilerin şekilleri

Işık mikroskobunda bakterilerin yalnızca şeklini ve boyanma özelliğini görürüz. Hücre içindeki yapılar için elektron mikroskobu gerekir. Virüsler ışık mikroskobuyla görülmez.

Şekil, tanımanın ilk basamağıdır. Mikroskop görüntüsüne göre bakteriler kok, basil, kokobasil, sarmal (vibrio), spiral (spiril ve spiroket), pleomorfik ve filamentöz diye ayrılır.

```svg
baslik: Bakterilerin temel şekilleri
aciklama: Kok, diplokok, streptokok, stafilokok, basil, kokobasil, vibrio, spiril, spiroket ve filamentöz bakterilerin şematik çizimi.
kod: |
  <svg viewBox="0 0 520 440">
    <g fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5">
      <rect x="8" y="8" width="160" height="96" rx="12"/><rect x="180" y="8" width="160" height="96" rx="12"/><rect x="352" y="8" width="160" height="96" rx="12"/>
      <rect x="8" y="116" width="160" height="96" rx="12"/><rect x="180" y="116" width="160" height="96" rx="12"/><rect x="352" y="116" width="160" height="96" rx="12"/>
      <rect x="8" y="224" width="160" height="96" rx="12"/><rect x="180" y="224" width="160" height="96" rx="12"/><rect x="352" y="224" width="160" height="96" rx="12"/>
      <rect x="8" y="332" width="504" height="96" rx="12"/>
    </g>
    <g fill="var(--c1)">
      <circle cx="88" cy="46" r="12"/>
      <circle cx="249" cy="46" r="12"/><circle cx="271" cy="46" r="12"/>
      <circle cx="386" cy="50" r="10"/><circle cx="405" cy="44" r="10"/><circle cx="424" cy="42" r="10"/><circle cx="443" cy="46" r="10"/><circle cx="461" cy="53" r="10"/><circle cx="479" cy="58" r="10"/>
      <circle cx="70" cy="146" r="10"/><circle cx="88" cy="140" r="10"/><circle cx="106" cy="146" r="10"/><circle cx="78" cy="162" r="10"/><circle cx="97" cy="163" r="10"/><circle cx="114" cy="162" r="10"/>
    </g>
    <g fill="var(--c2)">
      <rect x="222" y="144" width="76" height="20" rx="10" transform="rotate(-8 260 154)"/>
      <rect x="395" y="142" width="32" height="20" rx="10"/><rect x="438" y="148" width="32" height="20" rx="10" transform="rotate(20 454 158)"/>
    </g>
    <g fill="none" stroke-linecap="round">
      <path d="M66 274 Q84 240 112 256" stroke="var(--c3)" stroke-width="14"/>
      <path d="M112 256 q10 8 22 0 t18 4" stroke="var(--c3)" stroke-width="2.5"/>
      <path d="M212 262 q12 -26 24 0 t24 0 t24 0 t24 0" stroke="var(--c4)" stroke-width="9"/>
      <path d="M378 262 q6 -22 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="var(--c5)" stroke-width="5"/>
      <path d="M150 382 Q220 350 290 372 T420 356 M225 362 Q245 390 280 386 M318 372 Q340 392 372 384 M262 366 Q280 344 306 346" stroke="var(--c6)" stroke-width="6"/>
    </g>
    <g fill="var(--ink)" font-size="16" text-anchor="middle">
      <text x="88" y="92">Kok</text><text x="260" y="92">Diplokok</text><text x="432" y="92">Streptokok</text>
      <text x="88" y="200">Stafilokok</text><text x="260" y="200">Basil</text><text x="432" y="200">Kokobasil</text>
      <text x="88" y="308">Vibrio</text><text x="260" y="308">Spiril</text><text x="432" y="308">Spiroket</text>
      <text x="260" y="416">Filamentöz</text>
    </g>
  </svg>
```

**Koklar** yuvarlaktır, ortalama 0,6-1,5 µm'dir. Bölündükten sonraki dizilişleri ad verir: üzüm salkımı gibi kümelenirse **stafilokok**, uzun zincir yaparsa **streptokok**, birbirinden ayrılmayıp ikişer ikişer kalırsa **diplokok**.

**Basiller** çomak biçimindedir, uçları yuvarlak, künt ya da ince olabilir. Ortalama boyları 1-8 µm'dir. Çok kısa olanlara **kokobasil** denir.

**Vibriolar** kıvrık ve sert gövdelidir, virgüle benzer, flagella ile hareket eder.

**Spiral bakteriler** ikiye ayrılır. **Spiriller** kıvrımlı, sarmal bakterilerdir ve kirpikle (flagella) hareket eder. **Spiroketler** birden fazla kıvrımlıdır ve kendi üzerine katlanabilir.

Bunların dışında, belirli bir şekle bağlı kalmayan **pleomorfik** bakteriler ve ipliksi, dallanan **filamentöz** bakteriler vardır.

![Basiller](mikrobiyoloji/a-basil.webp)
![Kıvrık bakteriler](mikrobiyoloji/a-kivrik-bakteri.webp)

![Sarmal bakteriler](mikrobiyoloji/a-spiral.webp)
![Bir spiroketin elektron mikroskobu görüntüsü](mikrobiyoloji/a-spiroket.webp)
![Dallanan filamentöz bakteriler](mikrobiyoloji/a-filamentoz.webp)

```esles
baslik: Şekli tanımıyla eşleştir
ciftler:
  - [Stafilokok, Üzüm salkımı gibi küme]
  - [Streptokok, Uzun zincir]
  - [Diplokok, İkişerli duruş]
  - [Kokobasil, Çok kısa çomak]
  - [Vibrio, Virgül biçimi]
  - [Spiroket, Kendi üzerine katlanabilen sarmal]
```

## Taksonomi: sınıflandırma, isimlendirme, tanımlama

**Taksonomi**, organizma gruplarını ortak özelliklerine göre tanımlayan ve isimlendiren bilimdir. **Takson** ise taksonomistlerin bir birim oluşturmak üzere değerlendirdiği organizma grubudur. Taksonominin üç işi vardır:

- **Sınıflandırma (klasifikasyon):** Organizmaları taksonomik gruplara yerleştirmek
- **İsimlendirme (nomenklatür):** Organizmaya özelliklerine dayanarak, uluslararası kurallara göre ad vermek
- **Tanımlama (identifikasyon):** Sınıflandırma şemasını pratikte kullanmak

Tanımlamanın üç amacı vardır: aranan organizmayı istenmeyenlerden ayırmak, klinik ortamda kültüre özgü özellikleri doğrulamak, hastalığın etkenini izole edip kimliğini belirlemek.

Bir takson tek bir özellikle tarif edilemez. Biyokimyasal, fizyolojik, genetik ve morfolojik bilgilerin birlikte kullanılması gerekir; bu yüzden sınıflandırma hem gözlem hem deney ister.

Üç kavram birbirini tamamlar. Önce benzerler bir araya getirilir (**sınıflandırma**), sonra gruba bir ad verilir (**isimlendirme**), en sonunda elindeki bilinmeyen bakteriyi bu düzene bakarak tanırsın (**tanımlama**). Klinik laboratuvarda yapılan iş üçüncüsüdür.

### Taksonomik basamaklar

Kapsam genişten dara doğru ilerler. En sık **familya, cins ve tür** kullanılır.

| Basamak | *Escherichia coli* örneği |
|---|---|
| Âlem | Prokaryotae |
| Şube | Gracilicutes |
| Sınıf | Scotobacteria |
| Takım | Eubacteriales |
| Familya | Enterobacteriaceae |
| Cins | *Escherichia* |
| Tür | *Escherichia coli* |
| Alttür | *Escherichia coli* O157:H7 |

```sirala
baslik: Genişten dara sırala
ogeler: [Âlem, Şube, Sınıf, Takım, Familya, Cins, Tür]
```

### İkili adlandırma

Her bakterinin iki sözcüklü bir adı olur: önce **cins (genus)**, sonra **tür (species)**. *Escherichia coli* ve *Mycobacterium tuberculosis* gibi. Bu düzene **binomiyal sistem** denir.

Cins adı bazen bulan kişiden gelir: *Escherichia*, *Salmonella*, *Brucella*, *Pasteurella*. Tür adı ise çoğu zaman mikroorganizmanın bir özelliğini anlatır:

```kartlar
baslik: Tür adları ne anlatır?
kartlar:
  - { on: coli, arka: "Kolon (bağırsak)" }
  - { on: aureus, arka: Altın sarısı }
  - { on: albus, arka: Beyaz }
  - { on: aerogenes, arka: Gaz oluşturan }
  - { on: pyogenes, arka: İrin oluşturan }
  - { on: abortus, arka: Yavru attıran }
```

## Hangi ölçütlere bakılır?

Bir bakteriyi sınıflandırırken eldeki ipuçları şunlardır:

- **Besiyerinde üretme:** Kültür özellikleri.
- **Bakteriyoskopi:** Gram boyama ve ışık mikroskobu en bilgilendirici yöntemlerdendir. Gram boyama bakterileri hücre duvarındaki temel farka göre iki büyük kümeye ayırır.
- **Biyokimyasal testler:** Belirli bir metabolik işlevin var olup olmadığını gösterir. Oksidaz, katalaz ve koagülaz testleri buna örnektir.
- **İmmünolojik testler:** Bakteri yüzeyindeki lipopolisakkarit (LPS), flagella ve kapsül antijenleri, poliklonal ya da monoklonal antikorlarla aranır.

:::bilgi "Sero" ne demek?
"Sero" eki antikor kullanıldığını anlatır. **Serotip, serogrup** ve **serovar** terimleri aynı türün suşlarını alt gruplara ayırmak için kullanılır.
:::

## Altı sınıflandırma yöntemi

### 1. Doğal (filojenik) sınıflandırma

Birbirine çok benzeyen, büyük olasılıkla aynı kökenden gelen mikroorganizmaları bir araya toplar, farklı karakter taşıyanları dışarıda bırakır. Benzerlik geniş tutulur: morfolojik, kültürel, fizyolojik, biyokimyasal, kimyasal, serolojik, patolojik özelliklerin hepsine bakılır.

Bakılan özellikler beş kümede toplanır. İlk ikisi mikroskopta ve besiyerinde görülür; sonrakiler bakterinin neyle beslendiğini, hangi enzimleri taşıdığını ve nasıl bir çevrede yaşadığını sorar.

| Özellik grubu | Neye bakılır? |
|---|---|
| Morfolojik | Hücrenin şekli ve boyutu, koloni görünümü, flagella düzeni |
| Boyanma | Gram boyama, aside dirençli (acid-fast) boyama; endospor, flagella ve kapsül için yapısal boyama |
| Fizyolojik | Karbon ve azot kaynakları, enerji kaynakları, hücre duvarı yapısı, pigmentler, yağ asidi bileşimi |
| Biyokimyasal | Katalaz, koagülaz, oksidaz, üreaz |
| Ekolojik | Simbiyotik ilişkiler, patojenite, ısı, pH, oksijen gereksinimi |

Başvuru kaynağı *Bergey's Manual*'dır; iki serisi vardır: *Determinative Bacteriology* ve *Systematic Bacteriology*.

:::onemli Biyokimyasal testlerde ayırt edici sonuçlar
- **Katalaz:** *Staphylococcus* pozitif, *Streptococcus* negatif
- **Koagülaz:** *S. aureus* pozitif, *S. epidermidis* negatif
- **Oksidaz:** *Neisseria gonorrhoeae* pozitif
- **Üreaz:** *Proteus* ve *Helicobacter* pozitif
:::

### 2. Nümerikal taksonomi

**Fenetik sistem** ya da **Adansonian klasifikasyon** da denir. Mikroorganizmaların görülebilen ya da saptanabilen (fenotipik) çok sayıda özelliği tek tek karşılaştırılır; benzeyenlere (+), benzemeyenlere (-) puan verilir. Yöntem tek bir özelliğe ağırlık vermez, sonuca çok sayıda özelliğin toplamıyla ulaşır; bu nedenle güvenilir olması için karşılaştırılan özellik sayısının çok olması gerekir. Ölçü **benzerlik indeksi**dir ve %0 ile %100 arasında değişir:

**Benzerlik indeksi = pozitifler / (pozitifler + değişkenler) × 100**

İndeks yükseldikçe iki mikroorganizmanın benzerliği artar. Fenetik sistem yalnızca bugünkü görünüşü karşılaştırır, ortak ata aramaz. Atayı arayan yöntem bir sonrakidir.

### 3. Genetik (filogenetik) sınıflandırma

Köken benzerliğine, akrabalık derecesine ve homolog yapılara dayanır; iki organizmanın ortak bir atayı paylaşıp paylaşmadığını sorar. Bu bakışta **tür**, standart koşullarda karşılaştırıldığında birçok bağımsız özelliği yüksek derecede benzeyen, genomik olarak uyumlu izolat ya da suşlar grubudur.

Bakterilerin nükleik asitleri üç yoldan incelenir:

1. **G+C oranı:** DNA'daki bazların yüzde bileşimidir. **%G+C = (G + C) / (A + T + G + C) × 100**
2. **Hibridizasyon oranı:** DNA × DNA ya da DNA × RNA eşleşmesinin derecesidir.
3. **Dizi analizi:** Özellikle **16S rRNA** dizileri karşılaştırılarak yakınlık ya da uzaklık saptanır.

```adimlar
baslik: DNA hibridizasyonu nasıl çalışır?
adimlar:
  - ad: Çift iplik
    metin: Başlangıçta DNA çift ipliklidir; iplikleri bazlar arasındaki hidrojen bağları bir arada tutar.
  - ad: Denatürasyon
    metin: DNA süspansiyonu yavaş yavaş ısıtılır. Hidrojen bağları çözülür, iki iplik birbirinden ayrılır.
  - ad: İlk eşleşmeler
    metin: Çözelti yavaş yavaş soğutulur. Karşılıklı bazlar birbirini bulmaya başlar.
  - ad: Renatürasyon
    metin: Bağlar yeniden kurulur, DNA çift iplikli hâline döner.
  - ad: Yorum
    metin: "İki bakterinin baz dizileri ne kadar yakınsa **hibridizasyon oranı** da o kadar yüksektir."
```


Üç yöntem aynı soruyu farklı ayrıntıda yanıtlar. G+C oranı yalnızca bazların **miktarını** verir. Hibridizasyon bazların **sırasının** ne kadar uyuştuğunu eşleşme derecesiyle gösterir. Dizi analizi ise sırayı doğrudan okur ve karşılaştırır.

### 4. Antijenik sınıflandırma

Bakterinin antijen yapısına dayanır. **O** (somatik), **H** (flagella) ve **K** (kapsül) antijenleri serotipleri belirler. Presipitasyon, aglütinasyon ve hemaglütinasyon testleri kullanılır.

O, H ve K harfleri bakterinin farklı katlarını gösterir: O hücre duvarındaki, H flagelladaki, K kapsüldeki antijendir. Bilinen bir antikor bakteriyle karşılaştırılır; tepkime olursa bakteride o antijen vardır.

Bu yöntem **yalnızca tür içinde** yararlıdır, çünkü cins ve türler içinde çok fazla antijenik değişim ortaya çıkar. İki örnek:

- *Streptococcus pneumoniae* kapsül yapısına göre 75'ten fazla antijenik tipe ayrılır.
- *Pasteurella multocida* kapsül polisakkaritlerine göre 4 antijenik tipe (A, B, C, D) ayrılır.

### 5. Faj tiplendirmesi

Aynı türün suşları, kendilerine özgü fajlara (bakteri virüslerine) göre gruplara ayrılabilir. Tür içi ve türler arası ilişkiyi göstermede de kullanılır. *Staphylococcus aureus*, *Salmonella*, *Brucella*, *Bacillus anthracis* ve *E. coli* bu yöntemle tiplendirilen bakterilerdendir.

### 6. Yağ asidi profilleri

Bakterinin yağ asidi bileşimi de ayırt edici bir özellik olarak kullanılır.

## Üç alan: Bacteria, Archaea, Eukarya

rRNA dizileri karşılaştırılınca yaşam üç büyük **alana (domain)** ayrılır. Ortak bir atadan çıkan bu üç kolun ikisi, bakteriler ve arkeler, prokaryottur; ama ökaryot kolundan ayrıldıkları gibi birbirlerinden de ayrıdırlar.

```agac
baslik: rRNA dizilerine göre yaşam ağacı
kok:
  ad: Evrensel ata
  alt:
    - ad: Bacteria
      alt:
        - ad: Proteobakteriler
          not: Mitokondri bu kola yakındır
        - ad: Gram pozitif bakteriler
        - ad: Siyanobakteriler
          not: Kloroplast bu kola yakındır
        - ad: Hipertermofiller
    - ad: Archaea
      alt:
        - ad: Metanojenler
        - ad: Aşırı halofiller
        - ad: Hipertermofiller
    - ad: Eukarya
      alt:
        - ad: Hayvanlar, mantarlar, bitkiler
        - ad: Cıvık mantarlar
        - ad: Kamçılılar
        - ad: Giardia
```

Ağaçta dikkat çeken bir ayrıntı var: Mitokondri ve kloroplast, ökaryot hücrenin organelleri oldukları hâlde bakteri kolunda yer alır.

Prokaryotların iki grubu da küçük, tek hücreli ve eşeysiz çoğalan canlılardır. **Öbakteriler** klasik bakterilerdir. **Arkebakteriler** ise bazı özellikleriyle ökaryotlara daha yakındır: protein sentezi ve nükleik asit replikasyonu sistemleri ökaryotlarınkine benzer.

```karsilastir
baslik: Üç alanın karşılaştırılması
sutunlar: [Bacteria, Archaea, Eukarya]
satirlar:
  - { ozellik: Hücre tipi, degerler: [Prokaryotik, Prokaryotik, Ökaryotik] }
  - { ozellik: Kromozom, degerler: ["Tek ya da birkaç, dairesel", "Tek, dairesel", "Birden çok, doğrusal"] }
  - { ozellik: Ribozom, degerler: ["70S", "70S, yapısı 80S'e benzer", "80S"] }
  - { ozellik: Kendine özgü rRNA dizisi, degerler: [Var, Var, Var] }
  - { ozellik: Ökaryot benzeri protein sentezi, degerler: [Yok, Var, Var] }
  - { ozellik: Duvarda peptidoglikan, degerler: [Var, Yok, Yok] }
  - { ozellik: Zar lipidi, degerler: ["Ester bağlı yağ asitleri", "Eter bağlı, uzun ve dallı hidrokarbonlar", "Ester bağlı yağ asitleri"] }
  - { ozellik: Zarda sterol, degerler: ["Yok (bazı istisnalar)", Yok, Var] }
```

Arkebakteriler ağırlıklı olarak zorlu ortamlarda yaşar: yüksek tuz, yüksek sıcaklık, oksijensizlik. Onları öbakterilerden ayıran özellikler peptidoglikan duvarlarının olmaması, zarlarındaki izoprenoid eter lipidleri (dieter ve tetraeter) ve kendilerine özgü rRNA dizileridir. Küre, spiral, plaka ya da çubuk biçiminde olabilirler; tek hücreli yaşayan da vardır, filament ya da küme oluşturan da.

:::ozet Bölümün özü
Prokaryotta çekirdek zarı, zarlı organel ve (Mycoplasma dışında) sterol yoktur, ribozom 70S'tir. Bakteriler şekle, boyanmaya ve biyokimyaya göre tanınır; akrabalık ise genetikle ölçülür: G+C oranı, hibridizasyon, 16S rRNA. Antijen ve faj yöntemleri tür içindeki suşları ayırmada güçlüdür.
:::
