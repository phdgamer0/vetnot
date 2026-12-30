---
baslik: Ön bacak kasları
ozet: Omuz, kol ve ön kol kaslarının origo, insertio, fonksiyon ve sinirleri; eklemleri büken ve açan kaslar, türlere göre parmak tendoları.
grup: Myologia
sure: 38
slaytlar: "502-523"
hedefler:
  - Omuz, dirsek, karpus ve parmakları büken ve açan kasları ayırabilmek
  - Omuz ve kol kaslarını origo ve insertio'larıyla kemik üzerinde gösterebilmek
  - M. biceps brachii'nin iki eklemdeki görevini ve lacertus fibrosus'un önemini açıklayabilmek
  - Ön kolun extensor ve flexor kaslarını sonlandıkları düzeye göre sıralayabilmek
  - Parmak kaslarının insertio'sunu türlere göre karşılaştırabilmek
  - Her sinirin çalıştırdığı ön bacak kaslarını sayabilmek
---

## Önce eklemlere bak

Ön bacak kasları (**musculi membri thoracici**) omuz, kol ve ön kol kasları olarak incelenir. Ezbere başlamadan önce tek bir soru sor: **Kas eklemin önünden mi geçiyor, arkasından mı?** Cevap çoğu kasın görevini verir.

- **Articulatio humeri** (omuz eklemi): önünden geçen kas eklemi açar, arkasından geçen büker.
- **Articulatio cubiti** (dirsek eklemi): tersine, önünden geçen büker, arkasından geçen açar.
- **Karpus ve parmaklar**: önünden geçen açar, arkasından geçen büker.

```svg
baslik: Ön bacakta büken ve açan kaslar
aciklama: Sol ön bacağın dıştan görünüşü. Yeşil şeritler büken, pembe şeritler açan kasları gösterir. Şematiktir.
kod: |
  <svg viewBox="0 0 520 540">
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M276 14 L342 40 L252 156 C244 164 232 160 230 150Z"/>
      <path d="M226 150 C238 142 252 150 256 162 L300 230 C306 242 298 254 286 252 C276 250 270 244 266 236 L222 178 C214 168 216 156 226 150Z"/>
      <path d="M272 250 L322 232 C330 232 334 242 328 250 L304 266 L292 380 H262Z"/>
      <rect x="258" y="382" width="38" height="26" rx="7"/><path d="M264 410 H290 L286 484 H266Z"/><path d="M264 486 H288 L272 520 L244 530 L250 512Z"/>
    </g>
    <g fill="none" stroke-width="15" stroke-linecap="round">
      <path d="M262 40 C228 84 202 124 210 160 C214 172 222 184 230 194" stroke="var(--c4)"/>
      <path d="M320 84 C300 126 288 158 278 184" stroke="var(--c2)"/>
      <path d="M226 200 C236 228 250 248 268 268" stroke="var(--c2)"/>
      <path d="M300 176 C318 196 326 210 326 226" stroke="var(--c4)"/>
      <path d="M250 276 C246 320 246 366 256 424" stroke="var(--c4)"/>
      <path d="M314 276 C316 320 308 366 300 424" stroke="var(--c2)"/>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M160 100 L206 118"/><path d="M360 128 L306 132"/><path d="M160 226 L226 220"/><path d="M364 206 L330 206"/><path d="M160 344 L238 340"/><path d="M364 344 L322 340"/></g>
    <g font-size="16" fill="var(--ink)">
      <text x="156" y="68" text-anchor="end" font-weight="700" fill="var(--c4)">Omuzu açar</text><text x="156" y="88" text-anchor="end">m. biceps brachii</text><text x="156" y="107" text-anchor="end">m. coracobrachialis</text><text x="156" y="126" text-anchor="end">m. subscapularis</text>
      <text x="364" y="112" font-weight="700" fill="var(--c2)">Omuzu büker</text><text x="364" y="132">m. teres major</text><text x="364" y="151">m. teres minor</text>
      <text x="156" y="204" text-anchor="end" font-weight="700" fill="var(--c2)">Dirseği büker</text><text x="156" y="224" text-anchor="end">m. biceps brachii</text><text x="156" y="243" text-anchor="end">m. brachialis</text>
      <text x="368" y="192" font-weight="700" fill="var(--c4)">Dirseği açar</text><text x="368" y="212">m. triceps brachii</text><text x="368" y="231">m. anconeus</text><text x="368" y="250">m. tensor fasciae</text><text x="368" y="269">antebrachii</text>
      <text x="156" y="322" text-anchor="end" font-weight="700" fill="var(--c4)">Karpusu ve</text><text x="156" y="341" text-anchor="end" font-weight="700" fill="var(--c4)">parmağı açar</text><text x="156" y="361" text-anchor="end">m. extensor</text><text x="156" y="380" text-anchor="end">carpi radialis,</text><text x="156" y="399" text-anchor="end">mm. extensores</text><text x="156" y="418" text-anchor="end">digitorum</text>
      <text x="368" y="322" font-weight="700" fill="var(--c2)">Karpusu ve</text><text x="368" y="341" font-weight="700" fill="var(--c2)">parmağı büker</text><text x="368" y="361">mm. flexores carpi,</text><text x="368" y="380">mm. flexores</text><text x="368" y="399">digitorum</text>
      <text x="14" y="530" fill="var(--ink-2)">ön (cranial)</text><text x="506" y="530" text-anchor="end" fill="var(--ink-2)">arka (caudal)</text>
    </g>
  </svg>
```

```karsilastir
baslik: Eklemi büken ve açan kaslar
sutunlar: [Büken (fleksör), Açan (ekstansör)]
satirlar:
  - { ozellik: Omuz, degerler: ["M. teres major, m. teres minor", "M. biceps brachii, m. coracobrachialis, m. subscapularis"] }
  - { ozellik: Dirsek, degerler: ["M. biceps brachii, m. brachialis", "M. triceps brachii, m. anconeus, m. tensor fasciae antebrachii"] }
  - { ozellik: Karpus, degerler: ["M. flexor carpi radialis; Equidae ve ruminantta m. flexor carpi ulnaris", "M. extensor carpi radialis"] }
  - { ozellik: Parmaklar, degerler: ["M. flexor digitorum superficialis, m. flexor digitorum profundus", "M. extensor digitorum communis, m. extensor digitorum lateralis"] }
```

Bükme ve açma dışında üç hareket daha var. M. coracobrachialis bacağı gövdeye **yaklaştırır** (addüktör). M. pronator teres ve m. pronator quadratus ön kolu **içe** (pronator), m. brachioradialis **dışa** döndürür (supinator).

:::onemli M. biceps brachii iki kez yazılır
M. biceps brachii iki eklemi birden aşar: **omuzu açar, dirseği büker**. Bu yüzden tabloda iki ayrı sütundadır.
:::

## Omuzun dış yüzü

Üç kas scapula'nın dış yüzünden başlar ve humerus'ta sonlanır. Slaytta bunların yalnız origo ve insertio'su verilir.

- **M. supraspinatus** spina scapulae'nin önündedir. Humerus'un **tuberculum majus**'unda sonlanır, Equidae ve ruminantta **tuberculum minus**'a da yapışır.
- **M. infraspinatus** spina'nın arkasındaki **fossa infraspinata**'yı doldurur, tuberculum majus'ta sonlanır. Tendosu ile humerus arasındaki **bursa subtendinea m. infraspinati** sürtünmeyi azaltır.
- **M. deltoideus** spina scapulae'den ve scapula'nın caudal kenarından başlar, adını aldığı çıkıntıda, **tuberositas deltoidea**'da biter. Köpekte pars scapularis ve pars acromialis diye iki parçaya ayrılır; sığır çiziminde de iki parçalıdır.

```etiketli
baslik: "Omuz ve kol kasları: nereden nereye?"
svg: |
  <svg viewBox="0 0 520 430">
    <defs>
      <g id="k17kem" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round">
        <path d="M92 26 C120 14 176 16 212 38 C190 90 140 150 112 186 C104 196 84 196 80 186 C76 170 86 90 92 26Z"/>
        <path d="M66 190 C76 184 104 188 114 198 C122 208 122 218 130 228 L184 290 C196 302 194 318 180 322 C166 324 154 316 148 306 L92 236 C78 228 62 210 66 190Z"/>
        <path d="M150 318 C156 312 176 314 186 316 L216 284 C226 278 236 288 230 300 L198 340 L184 424 H148 C152 390 150 350 150 318Z"/>
      </g>
    </defs>
    <use href="#k17kem"/><use href="#k17kem" transform="translate(520 0) scale(-1 1)"/>
    <path d="M152 24 L98 170" stroke="var(--ink-2)" stroke-width="4" stroke-linecap="round"/>
    <path d="M260 14 V418" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 6"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M196 56 C222 120 232 200 220 276" stroke="var(--c4)" stroke-width="19"/>
      <path d="M176 46 C156 96 120 150 88 196" stroke="var(--c5)" stroke-width="15"/>
      <path d="M116 40 C104 90 82 150 74 188" stroke="var(--c1)" stroke-width="15"/>
      <path d="M124 218 C120 246 142 290 160 334" stroke="var(--c2)" stroke-width="12"/>
      <path d="M132 214 C160 230 188 256 210 284" stroke="var(--c4)" stroke-width="13"/>
      <path d="M124 176 C130 190 128 204 118 218" stroke="var(--c6)" stroke-width="11"/>
      <path d="M132 86 C114 130 104 190 112 244" stroke="var(--c3)" stroke-width="12"/>
      <path d="M176 298 L208 300" stroke="var(--c4)" stroke-width="10"/>
      <path d="M322 60 C292 130 286 220 298 282" stroke="var(--c3)" stroke-width="9"/>
      <path d="M330 52 C346 120 372 190 400 238" stroke="var(--c1)" stroke-width="14"/>
      <path d="M382 46 C400 100 424 160 436 198" stroke="var(--c5)" stroke-width="28"/>
      <path d="M408 226 C378 244 342 266 312 288" stroke="var(--c4)" stroke-width="12"/>
      <path d="M430 182 C424 210 410 236 390 256" stroke="var(--c6)" stroke-width="10"/>
      <path d="M446 180 C462 214 420 284 366 332" stroke="var(--c2)" stroke-width="15"/>
    </g>
    <g fill="var(--ink)" font-size="17" font-weight="700"><text x="12" y="418">Lateral</text><text x="508" y="418" text-anchor="end">Medial</text></g>
    <g fill="var(--ink-2)" font-size="16"><text x="12" y="250">ön</text><text x="508" y="250" text-anchor="end">ön</text></g>
  </svg>
noktalar:
  - { x: 19.6, y: 24, ad: M. supraspinatus, not: "Spina scapulae'nin önünden tuberculum majus'a" }
  - { x: 28.6, y: 23.6, ad: M. infraspinatus, not: "Fossa infraspinata'dan tuberculum majus'a" }
  - { x: 21, y: 38, ad: M. deltoideus, not: "Spina scapulae'den tuberositas deltoidea'ya" }
  - { x: 24.4, y: 46, ad: M. teres minor, not: "Omuzun hemen arkasında, humerus'un lateral kenarına" }
  - { x: 43.4, y: 40, ad: "M. triceps brachii, caput longum", not: "Margo caudalis scapulae'den tuber olecrani'ye" }
  - { x: 34, y: 57.4, ad: "M. triceps brachii, caput laterale", not: "Humerus'un dış yanından tuber olecrani'ye" }
  - { x: 26.2, y: 64.5, ad: M. brachialis, not: "Collum humeri'nin caudal yüzünden tuberositas radii'ye" }
  - { x: 37, y: 69.6, ad: M. anconeus, not: "Epicondylus'lardan olecranon'a" }
  - { x: 78, y: 27, ad: M. subscapularis, not: "Fossa subscapularis'ten tuberculum minus'a" }
  - { x: 68.4, y: 34.5, ad: M. teres major, not: "Margo caudalis scapulae'den tuberositas teres major'a" }
  - { x: 56.6, y: 41, ad: M. tensor fasciae antebrachii, not: "Margo caudalis scapulae'den olecranon'a ve fascia antebrachii'ye" }
  - { x: 67.5, y: 60.6, ad: "M. triceps brachii, caput mediale", not: "Humerus'un proximal ve medial yüzünden tuber olecrani'ye" }
  - { x: 80, y: 52, ad: M. coracobrachialis, not: "Processus coracoideus'tan humerus'un medial yüzünün ortasına" }
  - { x: 82.2, y: 60.5, ad: M. biceps brachii, not: "Tuberculum supraglenoidale'den tuberositas radii'ye" }
```

Haritanın sol yarısı bacağın dış (lateral), sağ yarısı iç (medial) yüzüdür. Şerit kasın yolunu gösterir, gerçek kalınlığını göstermez.

## Omuzun arkası ve iç yüzü

Omuzu bükenler arkadan geçer: **m. teres major** ve **m. teres minor**. İkisi de **n. axillaris**'ten sinir alır.

Omuzu açanlardan ikisi iç yüzdedir. **M. subscapularis**, adını aldığı çukuru (fossa subscapularis) doldurur ve **tuberculum minus**'ta sonlanır; kendi siniri vardır, **nn. subscapulares**. **M. coracobrachialis**'in adı iki ucunu söyler: **processus coracoideus**'tan başlar, humerus'ta (brachium) biter. Omuzu açar, bacağı da gövdeye yaklaştırır.

## Kol kasları

### Dirseği bükenler

**M. biceps brachii** tuberculum supraglenoidale scapulae'den başlar, **tuberositas radii**'de sonlanır. **M. brachialis** ise collum humeri'nin caudal yüzünden çıkar, aynı yerde biter. İkisinin siniri **n. musculocutaneus**'tur; Equidae'de m. brachialis'e **n. radialis**'ten de dal gelir.

M. biceps brachii'nin ikinci bir ucu daha vardır: **lacertus fibrosus**. Bu lifli bant kası ön kolun fasyasına bağlar:

```akis
baslik: Lacertus fibrosus kuvveti nereye taşır?
yon: yatay
dugumler:
  - ad: M. biceps brachii
    ok: lacertus fibrosus
  - ad: Fascia antebrachii
    ok: uzanır
  - ad: M. extensor carpi radialis tendosu
    ok: sonuç
  - ad: Desteklenen ön bacak
    not: Equidae uzun süre ayakta kalır ve dinlenir
```

### Dirseği açanlar

Üçü de olecranon'da buluşur ve üçünü de **n. radialis** çalıştırır.

**M. triceps brachii** adından üç başlı bir kas gibi görünür, ama slaytta dört baş sayılır. Dördüncüsü yalnız bazı türlerde vardır:

| Baş | Nereden başlar? | Tür notu |
|---|---|---|
| **Caput longum** | Scapula'nın margo caudalis'i | Bütün türler |
| **Caput laterale** | Linea musculi tricipitis ile tuberositas deltoidea arası | Bütün türler |
| **Caput mediale** | Humerus'un proximal ve medial yüzü | Bütün türler |
| **Caput accessorium** | Slaytta verilmemiş | Karnivor, domuz, koyun ve tavşan |

Başların hepsi **tuber olecrani**'de sonlanır.

**M. anconeus** humerus'un iki epicondylus'undan başlar, olecranon'un lateral ve caudal yüzünde biter. **M. tensor fasciae antebrachii** margo caudalis scapulae'den ve m. latissimus dorsi'den başlar; dirseği açmanın yanında **fascia antebrachii**'yi de gerer.

```kaslar
baslik: Omuz ve kol kasları
kaslar:
  - { ad: M. deltoideus, origo: "Spina scapulae ve scapula'nın caudal kenarı", insertio: "Humerus'un tuberositas deltoidea'sı" }
  - { ad: M. supraspinatus, origo: "Angulus scapulae (slayttaki hâliyle; fossa supraspinata beklenir, hocana sor)", insertio: "Humerus'un tuberculum majus'u; Equidae ve ruminantta tuberculum minus da" }
  - { ad: M. infraspinatus, origo: Fossa infraspinata, insertio: "Humerus'un tuberculum majus'u", not: "Tendosunun altında bursa subtendinea m. infraspinati vardır" }
  - { ad: M. teres minor, origo: "Tuberculum infraglenoidale ve tuberositas teres minor (slayttaki hâliyle)", insertio: "Humerus'un lateral kenarı", fonksiyon: "Articulatio humeri'nin fleksörü", innervasyon: N. axillaris, not: "Tuberositas teres minor'un humerus'ta, yani insertio tarafında olması beklenir; hocana sor" }
  - { ad: M. teres major, origo: "Scapula'nın margo caudalis'i", insertio: "Tuberositas teres major; karnivorda ayrıca crista tuberculi minoris", fonksiyon: "Articulatio humeri'nin fleksörü", innervasyon: N. axillaris }
  - { ad: M. subscapularis, origo: Fossa subscapularis, insertio: Tuberculum minus humeri, fonksiyon: "Articulatio humeri'nin ekstansörü", innervasyon: Nn. subscapulares }
  - { ad: M. coracobrachialis, origo: Processus coracoideus scapulae, insertio: "Humerus'un medial yüzünün ortası", fonksiyon: "Articulatio humeri'nin ekstansörü ve addüktörü", innervasyon: N. musculocutaneus }
  - { ad: M. biceps brachii, origo: Tuberculum supraglenoidale scapulae, insertio: "Tuberositas radii; lacertus fibrosus ile fascia antebrachii ve m. extensor carpi radialis'in tendosu", fonksiyon: "Articulatio humeri'nin ekstansörü, articulatio cubiti'nin fleksörü", innervasyon: N. musculocutaneus, not: "Lacertus fibrosus Equidae'nin uzun süre ayakta kalmasını ve dinlenmesini destekler" }
  - { ad: M. brachialis, origo: "Collum humeri'nin caudal yüzü", insertio: Tuberositas radii, fonksiyon: "Articulatio cubiti'nin fleksörü; dönme hareketlerinde m. biceps brachii'ye yardım eder", innervasyon: "N. musculocutaneus; Equidae'de ek olarak n. radialis" }
  - { ad: M. triceps brachii, origo: "Caput longum: margo caudalis scapulae. Caput laterale: linea musculi tricipitis ile tuberositas deltoidea arası. Caput mediale: humerus'un proximal ve medial yüzü", insertio: Tuber olecrani, fonksiyon: "Articulatio cubiti'nin ekstansörü", innervasyon: N. radialis, not: "Caput accessorium karnivor, domuz, koyun ve tavşanda bulunur. Karnivorda caput mediale için slaytta crista tuberculi minoris insertio diye yazıyor; humerus'taki bu kenarın origo olması beklenir, hocana sor" }
  - { ad: M. anconeus, origo: Epicondylus lateralis ve medialis humeri, insertio: "Olecranon'un lateral ve caudal yüzü", fonksiyon: "Articulatio cubiti'nin ekstansörü", innervasyon: N. radialis }
  - { ad: M. tensor fasciae antebrachii, origo: Margo caudalis scapulae ve m. latissimus dorsi, insertio: "M. triceps brachii'nin medial yüzü, olecranon'un caudal yüzü, fascia antebrachii", fonksiyon: "Articulatio cubiti'nin ekstansörü; fascia antebrachii'yi gerer", innervasyon: N. radialis }
```

## Ön kolun iç-arka grubu: fleksörler ve pronatorlar

Bu grubun ortak başlangıç noktası **epicondylus medialis humeri**'dir. Buradan ön kolun arka yüzüne inen dört uzun kas karpusu ve parmakları büker:

- **M. flexor carpi radialis** metacarpus'un medial, caudal ve proximal kısmında sonlanır.
- **M. flexor carpi ulnaris** iki başlıdır. Caput humerale epicondylus medialis'ten, caput ulnare tuber olecrani'den başlar. İkisi de **os carpi accessorium**'da biter.
- **M. flexor digitorum superficialis** (MFDS) parmakların ilk iki eklemini büker, bacak sabitken articulatio metacarpophalangea'yı destekler.
- **M. flexor digitorum profundus** (MFDP) üç başlıdır: caput humerale, caput radiale ve caput ulnare. Metacarpus düzeyinde birleşip **tek tendo** olurlar. Bu tendo Equidae'de phalanx distalis'in **facies flexoria**'sına kadar iner.

MFDS ile MFDP'nin arasındaki **mm. interflexorii** bu iki kasın tendolarını gergin tutar.

Grupta iki de pronator vardır. **M. pronator teres** m. flexor carpi radialis'in önündedir, radius'un proximal ve medial yüzünde biter. Karnivor ve insanda bulunur; Equidae'de lig. collaterale mediale'ye karışmış bir banttan ibarettir. **M. pronator quadratus** karnivorda, radius ile ulna'nın birbirine bakan yüzleri arasında, spatium interosseum antebrachii'nin medialindedir.

## Ön kolun dış-ön grubu: ekstansörler

Bu grup **epicondylus lateralis**'ten başlar ve ön kolun ön yüzünden iner. Hepsinin siniri **n. radialis**'tir.

- **M. extensor carpi radialis** karpusu açar. Equidae'de os metacarpale III'te, karnivorda os metacarpale II ve III'te sonlanır. Tendosunu **m. abductor pollicis longus**'un tendosu çaprazlar.
- **M. extensor digitorum communis** parmakları açar. Phalanx distalis'in **processus extensorius**'una kadar uzanır.
- **M. extensor digitorum lateralis** de parmakları açar. Equidae ve ruminantta tek, domuz ve karnivorda iki karınlıdır.
- **M. brachioradialis** ön kolu dışa döndürür (supinator). Karnivorda, özellikle **kedide** belirgindir.

Aşağıdaki haritada her çizgi bir kastır. Nerede bittiğine bakarak hangisi olduğunu bul; kısa çizgi karpusu, uzun çizgi parmağı oynatır.

```etiketli
baslik: "Equidae ön kolu: hangi kas nerede biter?"
svg: |
  <svg viewBox="0 0 520 430">
    <g fill="var(--surface-2)"><rect x="0" y="38" width="520" height="44"/><rect x="0" y="172" width="520" height="44"/><rect x="0" y="286" width="520" height="44"/><rect x="0" y="376" width="520" height="46"/></g>
    <path d="M316 6 V424" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 6"/>
    <g fill="none" stroke-width="11" stroke-linecap="round">
      <g stroke="var(--c4)"><path d="M190 60 V238"/><path d="M236 60 V400"/><path d="M282 100 V308"/><path d="M282 62 V84" stroke-dasharray="1 16"/></g>
      <g stroke="var(--c2)"><path d="M350 60 V238"/><path d="M396 60 V194"/><path d="M442 60 V353"/><path d="M488 60 V400"/></g>
    </g>
    <g fill="var(--ink)" font-size="16">
      <text x="236" y="26" text-anchor="middle" font-weight="700">Extensor</text><text x="419" y="26" text-anchor="middle" font-weight="700">Flexor</text>
      <text x="12" y="66">epicondylus</text><text x="12" y="134">ön kol</text><text x="12" y="200">carpus</text><text x="12" y="256">metacarpus</text><text x="12" y="314">ph. proximalis</text><text x="12" y="359">ph. media</text><text x="12" y="405">ph. distalis</text>
    </g>
  </svg>
noktalar:
  - { x: 36.5, y: 55.6, ad: M. extensor carpi radialis, not: "Os metacarpale III'te sonlanır" }
  - { x: 45.4, y: 93, ad: M. extensor digitorum communis, not: "Phalanx distalis'in processus extensorius'unda sonlanır" }
  - { x: 54.2, y: 71.6, ad: M. extensor digitorum lateralis, not: "3. parmağın phalanx proximalis'inin cranial yüzünde sonlanır. Origo'su slaytta yalnız karnivor için verildiğinden çizgi kesikli başlar" }
  - { x: 67.3, y: 55.6, ad: M. flexor carpi radialis, not: "Metacarpus'un medial, caudal ve proximal kısmında sonlanır" }
  - { x: 76.2, y: 45, ad: M. flexor carpi ulnaris, not: "Os carpi accessorium'da sonlanır" }
  - { x: 85, y: 82, ad: M. flexor digitorum superficialis, not: "Phalanx media'nın torus palmaris'inde sonlanır" }
  - { x: 93.8, y: 93, ad: M. flexor digitorum profundus, not: "Phalanx distalis'in facies flexoria'sında sonlanır" }
```

```kaslar
baslik: Ön kol kasları
kaslar:
  - { ad: M. pronator teres, origo: Epicondylus medialis humeri, insertio: "Radius'un proximal ve medial yüzü", fonksiyon: "Pronator: ön kolu içe döndürür", innervasyon: N. medianus, not: "Karnivor ve insanda bulunur. Equidae'de lig. collaterale mediale'ye karışmış bir banttır. M. flexor carpi radialis'in önündedir" }
  - { ad: M. pronator quadratus, fonksiyon: "Antebrachium'un pronatorudur, ön kolu içe döndürür", innervasyon: N. medianus, not: "Karnivorda bulunur. Spatium interosseum antebrachii'nin medialinde, radius ve ulna'nın birbirine bakan yüzleri arasındadır" }
  - { ad: M. flexor carpi radialis, origo: Epicondylus medialis humeri, insertio: "Metacarpus'un medial, caudal ve proximal kısmı", fonksiyon: "Karpus ekleminin fleksörü (slaytta articulatio manus)", innervasyon: N. medianus, not: "Tendosu vagina tendinis m. flexoris carpi radialis içindedir" }
  - { ad: M. flexor carpi ulnaris, origo: "Caput humerale: epicondylus medialis humeri. Caput ulnare: tuber olecrani", insertio: Os carpi accessorium, fonksiyon: "Articulatio carpi'nin fleksörü (Equidae ve ruminant)", innervasyon: N. ulnaris, not: "Slaytta öteki hayvanlarda karpusun ekstansörü olarak da destek verdiği yazıyor; bir fleksörden bu beklenmez, hocana sor" }
  - { ad: M. flexor digitorum superficialis, origo: Epicondylus medialis humeri, insertio: "Equidae: phalanx media'nın torus palmaris'i. Ruminant: 3. ve 4. parmak. Karnivor: 2, 3, 4 ve 5. parmak", fonksiyon: "İlk iki parmak ekleminin fleksörü. Bacak sabitken articulatio metacarpophalangea'yı destekler", innervasyon: "N. medianus ve n. ulnaris (slaytta Equidae hariç)", not: "M. flexor digitorum profundus ile birlikte çalışır. Tendosu vagina tendinis m. flexoris digitorum superficialis içindedir" }
  - { ad: M. flexor digitorum profundus, origo: "Caput humerale: epicondylus medialis humeri. Caput radiale: radius'un caudal yüzünün orta 1/3'ü. Caput ulnare: ulna'nın proximal ve medial yüzü", insertio: "Phalanx distalis'in facies flexoria'sı (Equidae)", fonksiyon: "Articulatio metacarpophalangea'nın fleksörü", innervasyon: "N. ulnaris: caput humerale ve caput ulnare. N. medianus: caput radiale", not: "Üç baş metacarpus düzeyinde birleşip tek tendo oluşturur" }
  - { ad: Mm. interflexorii, fonksiyon: "M. flexor digitorum superficialis ile profundus'un tendolarını gergin tutar", not: "Bu iki kasın arasında bulunur" }
  - { ad: M. brachioradialis, origo: "Epicondylus lateralis'in proximal yüzü", insertio: "Radius'un distal ve medial yüzü", fonksiyon: "Supinator: ön kolu dışa döndürür", innervasyon: N. radialis, not: "Karnivorda, özellikle kedide belirgindir" }
  - { ad: M. extensor carpi radialis, origo: "Epicondylus lateralis'in üst kısmı", insertio: "Equidae: os metacarpale III. Karnivor: os metacarpale II ve III", fonksiyon: "Articulatio carpi'nin ekstansörü", innervasyon: N. radialis, not: "Tendosu vagina tendinis m. extensoris carpi radialis içindedir ve m. abductor pollicis longus'un tendosuyla çaprazlanır" }
  - { ad: M. extensor digitorum communis, origo: "Epicondylus lateralis'in üst kısmı", insertio: "Phalanx distalis'in processus extensorius'u; dağılımı türe göre değişir", fonksiyon: Parmakların ekstansörü, innervasyon: N. radialis }
  - { ad: M. extensor digitorum lateralis, origo: "Karnivor: epicondylus lateralis ve lig. collaterale laterale", insertio: "Equidae: 3. parmağın phalanx proximalis'inin cranial yüzü. Ruminant: 4. parmağın phalanx media'sı. Domuz: 4. ve 5. parmağın phalanx media'sı. Karnivor: 3, 4 ve 5. parmağın phalanx distalis'i", fonksiyon: Parmakların ekstansörü, innervasyon: N. radialis, not: "Equidae ve ruminantta tek, domuz ve karnivorda iki karınlıdır" }
```

## Parmak kasları türden türe nerede biter?

Parmak sayısı değiştikçe tendoların sonlandığı yer de değişir. Equidae'de tek parmak (3.) olduğu için tendo tek noktaya gider, karnivorda parmaklara dağılır.

```farklar
baslik: Karpus ve parmak kaslarının insertio'su
turler: [Equidae, Ruminant, Domuz, Karnivor]
farklar:
  - ad: M. extensor carpi radialis
    degerler: [Os metacarpale III, Slaytta verilmemiş, Slaytta verilmemiş, Os metacarpale II ve III]
  - ad: M. extensor digitorum communis
    metin: "Bütün türlerde hedef phalanx distalis'in processus extensorius'udur, ama kas kollara ayrılır."
    degerler: ["Processus extensorius, phalanx distalis", "Medial kol: 3. parmağın phalanx media'sı. Lateral kol: 3. ve 4. parmağın phalanx distalis'i", "Medial kol: 2. ve 3. parmak. Orta kol: 2, 3 ve 4. parmak. Lateral kol: 4. parmak", "Dört kol: 2, 3, 4 ve 5. parmağın phalanx distalis'i"]
  - ad: M. extensor digitorum lateralis
    metin: "Equidae ve ruminantta tek karınlı, domuz ve karnivorda iki karınlıdır."
    degerler: ["3. parmağın phalanx proximalis'inin cranial yüzü", "4. parmağın phalanx media'sı", "4. ve 5. parmağın phalanx media'sı", "3, 4 ve 5. parmağın phalanx distalis'i"]
  - ad: M. flexor digitorum superficialis
    degerler: ["Phalanx media'nın torus palmaris'i", 3. ve 4. parmak, Slaytta verilmemiş, "2, 3, 4 ve 5. parmak"]
  - ad: M. flexor digitorum profundus
    degerler: ["Phalanx distalis'in facies flexoria'sı", Slaytta verilmemiş, Slaytta verilmemiş, Slaytta verilmemiş]
```

```gruplandir
baslik: Insertio'dan türü bul
gruplar:
  Equidae: ["M. flexor digitorum superficialis torus palmaris'te biter", "M. extensor digitorum lateralis phalanx proximalis'te biter"]
  Ruminant: ["M. flexor digitorum superficialis yalnız 3. ve 4. parmağa gider", "M. extensor digitorum lateralis yalnız 4. parmağın phalanx media'sında biter"]
  Domuz: ["M. extensor digitorum lateralis 4. ve 5. parmağın phalanx media'sında biter"]
  Karnivor: ["M. flexor digitorum superficialis dört parmağa gider", "M. extensor carpi radialis os metacarpale II ve III'te biter"]
```

## Hangi sinir hangi kası çalıştırır?

Sinirleri tek tek kasla değil **bölgeyle** eşleştir. Kolun ön yüzü n. musculocutaneus'un, kolun arka yüzü ile ön kolun ön yüzü n. radialis'in, ön kolun arka yüzü n. medianus ile n. ulnaris'indir.

```svg
baslik: Ön bacağın sinir haritası
aciklama: "Her renk bir sinirin bölgesini gösterir. N. radialis kolun arkasına ve ön kolun önüne gider: dirsek, karpus ve parmak ekstansörlerinin hepsini çalıştırır. Şematiktir."
kod: |
  <svg viewBox="0 0 520 500">
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2.5" stroke-linejoin="round">
      <path d="M276 14 L342 40 L252 156 C244 164 232 160 230 150Z"/>
      <path d="M226 150 C238 142 252 150 256 162 L300 230 C306 242 298 254 286 252 C276 250 270 244 266 236 L222 178 C214 168 216 156 226 150Z"/>
      <path d="M272 250 L322 232 C330 232 334 242 328 250 L304 266 L292 380 H262Z"/>
      <rect x="258" y="382" width="38" height="26" rx="7"/><path d="M264 410 H290 L288 462 H266Z"/><path d="M266 464 H288 L278 486 H256Z"/>
    </g>
    <g fill="none" stroke-width="15" stroke-linecap="round">
      <path d="M276 44 C260 76 246 106 240 140" stroke="var(--c6)"/>
      <path d="M320 84 C300 126 288 158 278 184" stroke="var(--c1)"/>
      <path d="M212 158 C218 206 240 244 266 270" stroke="var(--c2)"/>
      <path d="M334 122 C344 166 340 202 326 226" stroke="var(--c4)"/>
      <path d="M250 284 C246 322 246 366 256 424" stroke="var(--c4)"/>
      <path d="M314 276 C316 320 308 366 300 424" stroke="var(--c5)"/>
    </g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="1.6"><path d="M160 76 L254 84"/><path d="M364 84 L330 84"/><path d="M160 208 L214 206"/><path d="M364 190 L346 188"/><path d="M160 356 L238 354"/><path d="M364 360 L320 356"/></g>
    <g font-size="16" fill="var(--ink)">
      <text x="156" y="72" text-anchor="end" font-weight="700">Nn. subscapulares</text><text x="156" y="92" text-anchor="end">m. subscapularis</text>
      <text x="368" y="78" font-weight="700">N. axillaris</text><text x="368" y="98">m. teres major,</text><text x="368" y="117">m. teres minor</text>
      <text x="156" y="196" text-anchor="end" font-weight="700">N. musculo-</text><text x="156" y="215" text-anchor="end" font-weight="700">cutaneus</text><text x="156" y="235" text-anchor="end">kolun ön yüzü</text>
      <text x="368" y="186" font-weight="700">N. radialis</text><text x="368" y="206">dirsek ekstansörleri</text>
      <text x="156" y="352" text-anchor="end" font-weight="700">N. radialis</text><text x="156" y="372" text-anchor="end">karpus ve parmak</text><text x="156" y="391" text-anchor="end">ekstansörleri</text>
      <text x="368" y="346" font-weight="700">N. medianus ve</text><text x="368" y="365" font-weight="700">n. ulnaris</text><text x="368" y="385">fleksörler</text>
      <text x="14" y="490" fill="var(--ink-2)">ön</text><text x="506" y="490" text-anchor="end" fill="var(--ink-2)">arka</text>
    </g>
  </svg>
```

| Sinir | Çalıştırdığı kaslar |
|---|---|
| **N. axillaris** | M. teres major, m. teres minor |
| **Nn. subscapulares** | M. subscapularis |
| **N. musculocutaneus** | M. biceps brachii, m. coracobrachialis, m. brachialis |
| **N. radialis** | M. triceps brachii, m. anconeus, m. tensor fasciae antebrachii, m. extensor carpi radialis, m. extensor digitorum communis, m. extensor digitorum lateralis, m. brachioradialis; Equidae'de m. brachialis'e de dal verir |
| **N. medianus** | M. pronator teres, m. pronator quadratus, m. flexor carpi radialis, m. flexor digitorum profundus'un caput radiale'si |
| **N. ulnaris** | M. flexor carpi ulnaris, m. flexor digitorum profundus'un caput humerale ve caput ulnare'si |

M. flexor digitorum superficialis n. medianus ile n. ulnaris'i paylaşır. Slayt Equidae'yi bunun dışında tutuyor ama atta bu kası hangi sinirin çalıştırdığını yazmıyor; hocana sor.

:::onemli N. radialis = açan sinir
Dirseği, karpusu ve parmakları **açan** bütün kaslar n. radialis'ten sinir alır. Bu sinir çalışmazsa üç eklemin ekstansörleri birden sinirsiz kalır.
:::

## Kendini sına

Aşağıdaki araç kas listesinden rastgele soru üretir. Önce ön bacakla başla, sonra bölgeyi değiştirip öteki kasları dene. Kasların yerini üç boyutlu model ya da kadavra üzerinde de tekrar et; uygulama sınavına hazırlanırken en çok bu işe yarar.

```widget
ad: anatomi/KasSorusu
```

:::ozet Bölümün özü
Omuzda önden geçen kas açar, dirsekte önden geçen kas büker, karpus ve parmakta yine önden geçen açar. M. biceps brachii omuzu açıp dirseği büker, lacertus fibrosus ile Equidae'nin ayakta durmasına yardım eder. Fleksörler epicondylus medialis'ten, ekstansörler epicondylus lateralis'ten başlar. N. radialis dirsek, karpus ve parmak ekstansörlerinin ortak siniridir.
:::
