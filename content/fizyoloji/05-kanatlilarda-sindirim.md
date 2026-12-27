---
baslik: Kanatlılarda sindirim
ozet: Dişsiz ağızdan kloakaya kanatlı sindirim kanalı, kursak, kursak sütü, iki bölmeli mide ve bağırsaklar.
grup: Sindirim sistemi
sure: 20
slaytlar: "129-142"
hedefler:
  - Kanatlı sindirim kanalının bölümlerini sırasıyla sayabilmek
  - Tavuk ile güvercinin su içme biçimini yumuşak damakla ilişkilendirebilmek
  - Kursağın görevlerini ve kursak sütünün özelliklerini açıklayabilmek
  - Proventrikulus ile ventrikulusu yapı ve görev bakımından karşılaştırabilmek
  - Kanatlı bağırsağını memelininkinden ayıran özellikleri belirtebilmek
---

## Kanala genel bakış

Kanatlı sindirim kanalı memelininkiyle aynı işi yapar ama farklı donanım kullanır. Diş yoktur. Besini depolayan ayrı bir kese (**kursak**) vardır. Mide iki bölmeye ayrılmıştır: biri salgı yapar, öteki öğütür. Kanalın sonu da **kloakaya** açılır.

Besin şu sırayla ilerler: özefagus, kursak, proventrikulus (bezli mide), ventrikulus (kaslı mide, taşlık), ince bağırsak, kalın bağırsak ve kloaka.

```etiketli
baslik: Kanatlı sindirim kanalı
svg: |
  <svg viewBox="0 0 520 560">
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M300 20 V80" stroke="var(--c5)" stroke-width="22"/>
      <path d="M300 150 V215" stroke="var(--c5)" stroke-width="20"/>
      <path d="M300 340 C300 380 215 330 200 375 C185 425 250 440 250 395 C250 370 300 360 330 385 C380 420 240 430 250 460 C258 482 340 450 345 480" stroke="var(--c2)" stroke-width="20"/>
      <path d="M345 480 C347 500 300 498 298 515" stroke="var(--c3)" stroke-width="24"/>
      <path d="M335 484 C375 470 395 440 400 405 M350 494 C395 486 420 455 425 420" stroke="var(--c3)" stroke-width="12"/>
    </g>
    <path d="M300 72 C235 78 215 118 245 145 C265 162 335 162 355 145 C385 118 365 78 300 72Z" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
    <path d="M282 205 C268 235 275 258 290 266 H310 C325 258 332 235 318 205Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
    <ellipse cx="300" cy="305" rx="58" ry="42" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="5"/>
    <path d="M262 305 C280 290 320 320 338 305 M265 318 C285 303 318 333 335 318 M268 291 C285 277 318 306 334 291" fill="none" stroke="var(--c1)" stroke-width="2"/>
    <path d="M120 190 C75 200 65 270 95 310 C115 330 140 300 145 265 C175 270 200 240 195 210 C185 185 150 180 120 190Z" fill="var(--c4)" opacity=".75"/>
    <path d="M146 195 C140 225 142 245 145 265" stroke="var(--surface)" stroke-width="3" fill="none"/>
    <ellipse cx="298" cy="530" rx="30" ry="18" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="3"/>
  </svg>
noktalar:
  - { x: 58, y: 8, ad: Özefagus, not: "Uzun ve geniştir, daha da genişleyebilir." }
  - { x: 58, y: 21, ad: Kursak, not: "Besini depolar, ıslatır, yumuşatır." }
  - { x: 58, y: 42, ad: Proventrikulus, not: "Bezli mide. HCl, pepsinojen ve mukus salgılar." }
  - { x: 58, y: 55, ad: Ventrikulus (taşlık), not: "Kaslı mide. En büyük görevi mekaniktir." }
  - { x: 24, y: 42, ad: Karaciğer, not: "İki lopludur, çoğu kanatlıda oldukça büyüktür." }
  - { x: 42, y: 73, ad: İnce bağırsak, not: "Duodenum ayırt edilir, jejunum ile ileum sınırı belirgin değildir." }
  - { x: 78, y: 76, ad: Kör bağırsaklar, not: "İnce ve kalın bağırsağın birleştiği yerde bir çift bulunur." }
  - { x: 57, y: 95, ad: Kloaka, not: "Kanalın son bölümüdür." }
```

## Ağız ve tükürük

Kanatlıda **diş yoktur**, bu yüzden besin ağızda işlenmez. Tükürük bezlerinin az sayıda olması da buna bağlanır. Bezler **dallanmış tubuler** tiptedir. Sayıları beslenmeye göre değişir: kuru **tane yem** yiyenlerde, yumuşak ve sulu besin alanlardakinden daha çoktur. Kuru yem daha fazla ıslatılmak ister.

Ağız ile yutak kesin bir sınırla ayrılmaz. Çoğu kanatlıda **yumuşak damak bulunmaz**. Sert damak burun boşluklarıyla ilişkidedir.

Kümes hayvanlarının tükürüğünde **amilaz ve lipaz** vardır. Yine de doğadaki kanatlıların çoğunda besin ağızda sindirilmeden yutulur. Günlük tükürük miktarı yalnızca **12 mL** kadardır.

```karsilastir
baslik: Tane yiyen ve sulu besin alan kanatlı
sutunlar: [Tane yem yiyenler, Sulu besin alanlar]
satirlar:
  - { ozellik: Tükürük bezi, degerler: [Daha çok, Daha az] }
  - { ozellik: Besinin niteliği, degerler: ["Kuru, ıslatılması gerekir", Yumuşak ve nemli] }
```

## Yutma ve su içme

Tavukta yemek borusu geniştir ve lokma geçerken daha da genişleyebilir. Besin az miktarda tükürükle ıslanır, yutulur ve özefagusta ilerler.

Su içmek ise daha ustalıklı bir iştir. **Kaz, tavuk ve ördek** suyu gagasına alır, başını **kaldırır** ve boynunu uzatır. Yemek borusunda oluşan negatif basınç ve **yerçekimi** suyu aşağı çeker. Bu hareketin nedeni yumuşak damağın olmayışıdır. Sıvılar başta olmak üzere lokmanın yutulması için baş kaldırılmalıdır.

**Güvercin ve kumruda** ise yumuşak damak vardır. Yemek borusundaki negatif basınç çok daha güçlüdür. Baş kaldırmaya, boyun uzatmaya gerek kalmaz. Bu kuşlar **başları aşağıdayken bile** su içebilir.

```karsilastir
baslik: Su içme biçimi
sutunlar: ["Tavuk, kaz, ördek", "Güvercin, kumru"]
satirlar:
  - { ozellik: Yumuşak damak, degerler: [Yok, Var] }
  - { ozellik: Negatif basınç, degerler: ["Vardır, tek başına yetmez", Çok daha güçlü] }
  - { ozellik: Başın kaldırılması, degerler: [Gerekli, Gerekmez] }
  - { ozellik: Yerçekiminden yararlanma, degerler: [Gerekir, Gerekmez] }
```

```gruplandir
baslik: Su içerken başını kaldırır mı?
gruplar:
  Kaldırır: [Tavuk, Kaz, Ördek]
  Kaldırmaz: [Güvercin, Kumru]
```

## Kursak

Kursak, **tane yemle beslenen** tavuk, ördek ve güvercin gibi kanatlılarda iyi gelişmiştir. Üç ana görevi vardır: besini **depolamak, ıslatmak ve yumuşatmak**.

Kursakta sindirim de başlayabilir. Kursağın mukus salgıladığı, salgıda **amilaz** bulunabildiği bildirilmiştir. Tavukta kursaktaki **bakterilerin** etkisiyle önemli ölçüde nişasta sindirilebilir.

Kursağın hareketi içeriğe bağlıdır. Gelen besinler **aynı kıvamdaysa** kursak neredeyse hiç kıpırdamaz, besinler geliş sırasıyla proventrikulusa geçer. Besini ileri gönderen, kursağın hareketleridir.

Bazı türlerin erkeklerinde yemek borusu **kör bir kese** oluşturur. Bu kese çiftleşme döneminde, kur yaparken havayla dolup genişler. Görevi sindirim değil, gösteridir.

### Kursak sütü

Güvercin, yavrusunu yumurtadan çıktıktan sonra **ilk iki hafta** kursak sütüyle besler. Süt bir bezden salgılanmaz. Kursağın çok katlı epitelindeki **yağ yüklü hücreler çoğalır ve dökülür**. Oluşan madde gaga boşluğuna getirilir ve yavruya verilir. Bu süreci **prolaktin** yönetir.

| Özellik | Kursak sütü |
|---|---|
| Kaynak | Çok katlı epitelin yağ yüklü hücreleri |
| Hormon | Prolaktin |
| Bileşim | Yağ ve proteinden zengin |
| Memeli sütünden farkı | **Kalsiyum içermez** |
| Kullanım süresi | Yumurtadan çıkıştan sonra ilk iki hafta |

```akis
baslik: Kursak sütü nasıl oluşur?
yon: yatay
dugumler:
  - ad: Prolaktin
    ok: uyarır
  - ad: Kursak epiteli
    not: yağ yüklü hücreler çoğalır
    ok: hücreler dökülür
  - ad: Kursak sütü
    not: yağ ve proteinden zengin, kalsiyumsuz
    ok: gaga boşluğuna gelir
  - ad: Yavru
    not: ilk iki hafta beslenir
```

:::dikkat Prolaktinin iki yüzü
Memelide prolaktin **meme bezinde** süt yapımını uyarır. Güvercinde aynı hormon **kursak epitelinde** süt benzeri bir ürün oluşturur. Hormon aynı, hedef doku farklıdır.
:::

## İki mide: proventrikulus ve ventrikulus

### Proventrikulus: kimyasal mide

Proventrikulus (ön mide), tek mideli memelilerdeki **bezli midenin karşılığıdır**. Leylek, karabatak ve martı gibi **balık yiyen** bazı türlerde büyüktür ve daha da genişleyebilir. (Slaytta tavuk ve güvercinde de "oldukça büyük" yazıyor, "küçük" olması beklenir; hocana sor.) Bu türlerde ve **kursağı olmayan** kuşlarda proventrikulus depo görevini de üstlenir.

Duvarında iki tip bez vardır:

- **Basit bezler:** mukus salgılar.
- **Bileşik bezler:** HCl ve pepsinojen salgılar.

Dikkat edersen memelideki iş bölümü burada farklıdır. Memelide asit ve pepsinojen ayrı hücrelerden gelir, kanatlıda ikisi de **bileşik bezden** salgılanır.

Mide salgısının bileşimi memelininkine benzer. pH **0,5-2,5** arasındadır. En yüksek asitlik **et yiyenlerde** görülür. Tavukta kilogram vücut ağırlığına düşen ortalama salgı **8,8 mL**'dir. Bu değer insan, maymun, köpek ve sıçandakinden fazladır.

### Ventrikulus: mekanik mide

**Taşlık** memelilerde bulunmaz. Bezli mide ile duodenum arasında yer alır ve çok güçlü bir kas duvarına sahiptir (*koyilin* terimi bu duvarla birlikte anılır). Taşlık ile duodenum arasında **ritmik bir kasılma dizisi** görülür, bu kasılmalar bezli midenin kasılmalarıyla da bağlantılıdır.

Taşlığın içinde kum ve çakıl gibi **sert cisimler** bulunması kasılmaların gücünü artırır. Böylece taşlık, ağızda dişlerin yapmadığı işi yapar. En büyük görevi **mekaniktir**.

```karsilastir
baslik: Proventrikulus ve ventrikulus
sutunlar: [Proventrikulus, Ventrikulus]
satirlar:
  - { ozellik: Diğer adı, degerler: ["Ön mide, bezli mide", "Taşlık, kaslı mide"] }
  - { ozellik: Memelideki karşılığı, degerler: [Bezli mide, Yok] }
  - { ozellik: Öne çıkan yapı, degerler: [Basit ve bileşik bezler, Güçlü kas duvarı] }
  - { ozellik: Asıl iş, degerler: ["Kimyasal: HCl, pepsinojen, mukus", Mekanik öğütme] }
  - { ozellik: Ek özellik, degerler: [Kursaksız kuşlarda depo görevi, Kum ve çakıl kasılma gücünü artırır] }
```

```esles
baslik: Yapıyı göreviyle eşleştir
ciftler:
  - [Kursak, "Besini depolar, ıslatır, yumuşatır"]
  - [Basit bez, Mukus salgılar]
  - [Bileşik bez, HCl ve pepsinojen salgılar]
  - [Taşlık, Besini mekanik olarak öğütür]
  - [Meckel divertikulumu, Yumurta sarısı kesesinin izidir]
```

## Bağırsaklar ve karaciğer

### İnce bağırsak

İnce bağırsak memelide olduğu gibi **duodenumla** başlar. Farkı, jejunum ile ileum arasında belirgin bir sınır olmamasıdır. Bağırsağın ortalarında **Meckel divertikulumu** denen küçük bir çıkıntı görülebilir. Bu, **yumurta sarısı kesesinden kalan izdir**.

Uzunluk türden türe, hatta aynı tür içinde bile çok değişir. **Ot yiyenlerde** oldukça uzundur. Mukoza memelininkine benzer, ama tavukta **Brünner bezleri yoktur**. Bazı türlerde bulunan tubuler bezleri, memelideki duodenal bezlerin benzeri sayanlar vardır.

### Kalın bağırsak ve karaciğer

İnce ve kalın bağırsağın birleştiği yerde **bir çift kör bağırsak** bulunur. Kalın bağırsak oldukça **kısadır**, kolon ile rektum arasında kesin bir sınır yoktur.

Karaciğer **iki lopludur** ve kanatlıların çoğunda oldukça büyüktür.

```sirala
baslik: Bir buğday tanesinin yolu
ogeler: [Gaga ve ağız, Özefagus, Kursak, Proventrikulus, Ventrikulus, Duodenum, Kalın bağırsak, Kloaka]
```

```kartlar
baslik: Hızlı tekrar
kartlar:
  - { on: "Günlük tükürük miktarı", arka: "Yaklaşık 12 mL" }
  - { on: "Mide salgısının pH'sı", arka: "0,5-2,5" }
  - { on: "Tavukta kg başına mide salgısı", arka: "8,8 mL" }
  - { on: "Kursak sütünde bulunmayan mineral", arka: Kalsiyum }
  - { on: "Tavukta bulunmayan duodenal bez", arka: Brünner bezleri }
  - { on: "Kör bağırsak sayısı", arka: "Bir çift" }
```

:::ozet Bölümün özü
Diş yok, öğütme işini taşlık yapar. Yumuşak damak olmadığı için tavuk başını kaldırarak içer, güvercin buna gerek duymaz. Kursak depolar, güvercinde prolaktinle süt üretir. Bileşik bezler hem HCl hem pepsinojen verir. Bir çift kör bağırsak ve iki loplu karaciğer vardır.
:::
