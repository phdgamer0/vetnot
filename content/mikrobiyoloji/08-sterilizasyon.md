---
baslik: Sterilizasyon
ozet: Mikrop kontrolünün temel kavramları ile ısı, süzme, kimyasal madde ve ışınla sterilizasyonun ilkeleri, koşulları ve denetimi.
grup: Üreme ve mikrop kontrolü
sure: 28
slaytlar: "278-321"
hedefler:
  - Sterilizasyon, dezenfeksiyon, antisepsi, asepsi ve sanitasyonu birbirinden ayırabilmek
  - Isı ile sterilizasyon yöntemlerini sıcaklık, süre ve kullanım yeriyle sayabilmek
  - Tindalizasyonun üç günlük mantığını açıklayabilmek
  - Otoklavın çalışmasını ve denetimini anlatabilmek
  - Isıya dayanıksız malzemeler için uygun yöntemi seçebilmek
---

## Temel kavramlar

Sterilizasyon ve dezenfeksiyon, sağlık hizmetiyle ilişkili enfeksiyonları önler; enfeksiyon kontrol programlarının temelidir. Kavramlar birbirine yakındır, ama **neyin** yok edildiği ve **nerede** uygulandığı değişir.

**Sterilizasyon**, bir madde ya da cisim üzerindeki **bütün** mikroorganizmaların, **sporlar dahil**, yok edilmesidir. Sporlu sporsuz bütün bakteriler, mantarlar, virüsler ve parazitler canlılığını yitirir. İşlem görmüş yüzey ya da maddeye **steril** denir.

**Dezenfeksiyon**, bir madde ya da cisim üzerindeki **patojen** mikroorganizmaların yok edilmesi veya üremelerinin durdurulmasıdır. Tam bir dezenfeksiyonda hastalık yapan bakteri, mantar ve protozoonların **vejetatif** şekilleri ölür, virüsler inaktive olur. Kullanılan maddeye **dezenfektan** denir.

```karsilastir
baslik: Sterilizasyon ve dezenfeksiyon
sutunlar: [Sterilizasyon, Dezenfeksiyon]
satirlar:
  - { ozellik: Hedef, degerler: ["Bütün mikroorganizmalar", "Hastalık yapan (patojen) mikroorganizmalar"] }
  - { ozellik: Sporlar, degerler: ["Yok edilir", "Vejetatif şekiller hedeflenir"] }
  - { ozellik: Sonuç, degerler: ["Canlı mikroorganizma kalmaz", "Patojenler ölür ya da üreyemez"] }
```

Öbür kavramlar:

| Kavram | Anlamı |
|---|---|
| **Kontaminasyon** | Steril bir ortama mikroorganizma bulaşması |
| **Dekontaminasyon** | Dezenfeksiyon ve sterilizasyondan **önce** patojenlerin fiziksel ve kimyasal yöntemlerle uzaklaştırılması |
| **Antisepsi** | **Vücut yüzeyinde ve yaralarda** hastalık yapan mikroorganizmaların yok edilmesi: el, yara, vücut antisepsisi |
| **Asepsi** | Çalışılan **ortamın** hastalık yapan mikroplardan arındırılması |
| **Pastörizasyon** | Başta süt ve süt ürünleri olmak üzere sıvı gıdaların, besin değeri düşürülmeden patojenlerden arındırılması; **fiziksel bir dezenfeksiyon** yöntemidir |
| **Sanitasyon** | Cansız nesnelerdeki mikrop sayısını halk sağlığı standartlarının belirlediği düzeye indirmek |
| **Medikasyon** | İlaçla sağaltım; dezenfeksiyonla birlikte uygulanmalıdır |
| **Aşılama** (vaksinasyon) | Hastalığın görüldüğü yerdeki **sağlam** insan ya da hayvanlara aşı uygulanması |

### Karantina

**Karantina**, bulaşıcı hastalık tehlikesi altındaki insan, hayvan ve bitkileri belirli bir bölgede izole eden, dış teması azaltan **geçici** tedbirlerdir. Hastalıklı bölgeye uygulanır. Amacı hastalığın yayılmasını önlemek, enfekte hayvanı, bitkiyi ya da hastayı çevreden tamamen ayırmak ve iyileştirmeye çalışmaktır.

:::klinik Salgında birlikte işleyen önlemler
Bir hastalık görüldüğünde önlemler birbirini tamamlar: hasta **ilaçla** tedavi edilir, ortam **dezenfekte** edilir, sağlam hayvanlar **aşılanır**, bölgeye gerekirse **karantina** konur.
:::

```esles
baslik: Kavramı uygulamasıyla eşleştir
ciftler:
  - [Sterilizasyon, Sporların da yok edilmesi]
  - [Antisepsi, Yaradaki mikropların yok edilmesi]
  - [Asepsi, Mikroptan arındırılmış çalışma ortamı]
  - [Sanitasyon, Cansız nesnede mikrop sayısını standarda indirme]
  - [Kontaminasyon, Steril ortama mikrop bulaşması]
```

## Yöntemlere toplu bakış

```agac
baslik: Sterilizasyon yöntemleri
kok:
  ad: Sterilizasyon
  alt:
    - ad: Yüksek ısı
      alt:
        - ad: Kuru ısı
          not: Pastör fırını
        - ad: Kızıl dereceye kadar ısıtma, yakma
        - ad: Alevden geçirme
        - ad: Nemli ısı
          alt:
            - ad: Sıcak su
              not: Kaynatma, tindalizasyon
            - ad: Buhar
              not: Basınçlı, basınçsız, akım hâlinde
    - ad: Süzme
    - ad: Kimyasal madde
      alt:
        - ad: Sıvıya ekleme
          not: Timol, kloroform
        - ad: Gaz
          not: Etilen oksit, beta-propiolakton
    - ad: Işın
      alt:
        - ad: Ultraviyole
        - ad: X ve gama
```

## Yüksek ısı ile sterilizasyon

**En sık kullanılan ve en ucuz** yöntemdir. Yüksek ısı hücre proteinlerini pıhtılaştırır (koagülasyon); proteinleri pıhtılaşan mikroorganizma canlılığını yitirir.

### Kuru ısı

**Pastör fırını** adı verilen kuru sıcak hava cihazında uygulanır. Cam, metal ve benzeri, yüksek ısıda bozulmayan malzemeler için uygundur. Sıcaklık düştükçe süre uzar:

```grafik
tur: cubuk
baslik: Pastör fırınında sıcaklık ve süre
birim: dakika
x: ["160 °C", "170 °C", "180 °C"]
seriler:
  - { ad: Süre, veri: [150, 60, 30] }
not: "160 °C için süre 2-2,5 saattir (grafikte üst sınır). En sık kullanılan koşul 180 °C, 30 dakikadır."
```

![Pastör fırını, içinde cam malzemeler](mikrobiyoloji/a-pastor-firini-acik.webp)
![Pastör fırını, kapalı](mikrobiyoloji/a-pastor-firini-kapali.webp)

### Kızıl dereceye kadar ısıtma ve yakma

Genellikle **öze** ve **iğne** denilen ekim aletlerinde kullanılır.

```adimlar
baslik: Öze nasıl yakılır?
adimlar:
  - ad: Tutuş
    metin: Kontamine materyal taşıyan öze sapından **kalem gibi**, **45 derecelik** açıyla tutulur.
  - ad: Uzaktan ısıtma
    metin: Önce alevden uzak tutulur. Üzerindeki organik madde burada kurur ve yanar.
  - ad: Kızartma
    metin: Alevin içine iyice sokulur, tamamen **kızarana kadar** ısıtılır.
```

:::dikkat Öze neden doğrudan aleve sokulmaz?
Üzerindeki organik madde aniden genleşir, **patlayarak çevreye sıçrar**. Sıçrayan materyaldeki mikroorganizmalar canlı kalabildiği için çevre kontamine olur.
:::

### Alevden geçirme

Cam ve metal malzemelerin **dış yüzleri** alevden geçirilerek steril edilebilir. Steril kapların **ağzı** da her açılıp kapanışta alevden geçirilir; böylece kabın içindeki sterillik bozulmaz.

## Nemli ısı ile sterilizasyon

Yüksek kuru ısıya dayanamayan malzemeler nemli ısıyla steril edilir. Isı ya sıcak suyla ya da buharla verilir.

### Kaynatma

Malzeme **100 °C'de** kaynayan suda **30 dakika** tutulur. **Güvenilir değildir**, çünkü ısıya dayanıklı sporlar kaynar suda canlı kalabilir. Bu nedenle yalnızca çok önemli olmayan işlerde ve vücuda uygulanmayan malzemelerde kullanılır.

### Tindalizasyon

Kaynatmanın açığını, yani sporları kapatmak için geliştirilmiş bir yöntemdir. **Benmaride** (su banyosu) yapılır. Malzeme **56-100 °C'de 30-60 dakika**, **üç gün üst üste** ısıtılır; her ısıtmadan sonra bir gece oda ısısında bekletilir.

Püf nokta bekletmedir. Spor ısıya dayanıklıdır, ama gece oda ısısında **açılıp vejetatif hâle** döner. Vejetatif hücre ise ertesi günkü ısıtmaya dayanamaz.

```svg
baslik: Tindalizasyonda üç gün
aciklama: Her ısıtma vejetatif hücreleri öldürür, gece bekleme sırasında sporlar açılır, üçüncü günün sonunda canlı kalmaz.
kod: |
  <svg viewBox="0 0 520 400">
    <g fill="var(--surface-2)" stroke="var(--line)" stroke-width="2"><rect x="8" y="50" width="156" height="210" rx="14"/><rect x="182" y="50" width="156" height="210" rx="14"/><rect x="356" y="50" width="156" height="210" rx="14"/></g>
    <g fill="var(--ink)" font-size="18" font-weight="700" text-anchor="middle"><text x="86" y="34">1. gün</text><text x="260" y="34">2. gün</text><text x="434" y="34">3. gün</text></g>
    <g fill="var(--c4)"><path d="M50 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z M86 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z"/><path d="M224 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z M260 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z"/><path d="M398 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z M434 246 q-8 -14 4 -24 q0 10 6 8 q6 -10 0 -18 q18 12 8 34Z"/></g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3" stroke-dasharray="5 4"><rect x="24" y="76" width="52" height="22" rx="11"/><rect x="28" y="116" width="52" height="22" rx="11"/><rect x="24" y="156" width="52" height="22" rx="11"/><rect x="198" y="76" width="52" height="22" rx="11"/><rect x="202" y="116" width="52" height="22" rx="11"/><rect x="376" y="96" width="52" height="22" rx="11"/></g>
    <g stroke="var(--kotu)" stroke-width="4" stroke-linecap="round"><path d="M40 78L60 96M60 78L40 96M44 118L64 136M64 118L44 136M40 158L60 176M60 158L40 176M214 78L234 96M234 78L214 96M218 118L238 136M238 118L218 136M392 98L412 116M412 98L392 116"/></g>
    <g fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="5"><circle cx="118" cy="92" r="11"/><circle cx="132" cy="130" r="11"/><circle cx="112" cy="164" r="11"/><circle cx="298" cy="108" r="11"/></g>
    <g fill="none" stroke="var(--ink-2)" stroke-width="3" class="anim-akis"><path d="M110 274 Q172 312 226 276"/><path d="M286 274 Q346 312 400 276"/></g>
    <g fill="var(--ink-2)" font-size="15" text-anchor="middle"><text x="168" y="318">Gece: spor açılır</text><text x="346" y="318">Gece: spor açılır</text></g>
    <rect x="30" y="350" width="44" height="20" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3" stroke-dasharray="5 4"/><path d="M42 351L62 369M62 351L42 369" stroke="var(--kotu)" stroke-width="4"/><text x="84" y="366" font-size="16" fill="var(--ink)">Ölen vejetatif hücre</text>
    <circle cx="300" cy="360" r="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="5"/><text x="322" y="366" font-size="16" fill="var(--ink)">Canlı kalan spor</text>
  </svg>
```

- **1. gün:** Sporsuz bakteriler ölür.
- **2. gün:** Gece açılan sporlardan oluşan vejetatif hücreler ölür.
- **3. gün:** Kalan sporlardan oluşabilen vejetatif bakteriler de ölür.

![Benmari (su banyosu)](mikrobiyoloji/a-benmari.webp)

### Basınçlı buhar: otoklav

**Otoklav** 120 °C'de, 1 atmosfer basınç altında, **15-45 dakika** çalışır. Kolay uygulanması, ucuz ve güvenilir olması nedeniyle hem mikrobiyoloji laboratuvarlarında hem hastanelerin merkezi sterilizasyon ünitelerinde çok sık kullanılır.

Kuru ısıya dayanamayan malzemeler, sıvılar ve besiyerleri, ısıya dayanıklı plastikler, ameliyat giysileri, cerrahi aletler, atılacak kültürler ve kontamine materyaller otoklavda steril edilir.

Çalışması düdüklü tencereye benzer. İç içe **iki çelik kazandan** oluşur. İçteki kazan malzemenin suya değmesini önler, üzerindeki deliklerden buhar geçer. Suyu elektrikli rezistanslar ısıtır. Üzerinde basınç ve ısı göstergesi, termostat ve buhar vanası bulunur.

Yerleştirme de önemlidir: Katı malzeme paketlenir, sıvı kapların ağzı tıkaçla kapatılır; hepsi aralarından **buhar geçecek biçimde gevşek** dizilir. Buharın ulaşamadığı yer steril olmaz.

![Otoklav, kapağı kapalı ve açık](mikrobiyoloji/a-otoklav.webp)

#### Otoklav nasıl denetlenir?

Cihazın istendiği gibi çalıştığı zaman zaman denetlenmelidir. Fiziksel, kimyasal ve biyolojik yöntemlerden yararlanılır.

- **İndikatör bant (fiziksel yöntem):** Üzerinde indikatör boyalı çizgiler bulunan bant malzemeye yapıştırılır. Çizgilerin **koyu kahverengiye** dönmesi istenen ısıya çıkıldığını gösterir.
- **Biyolojik yöntem:** Sporlu bir bakteri olan ***Bacillus stearothermophilus*** kullanılır; 121 °C'de 12 dakikada ölür. Bakteri tüpü, **ısının en zor ulaştığı yere** konur ve malzemelerle birlikte steril edilir. Sonra besiyerine ekim yapılır.

:::onemli Üreme varsa sterilizasyon yetersizdir
İndikatör bant yalnızca **ısıya çıkıldığını** gösterir. Biyolojik yöntem ise dayanıklı sporların gerçekten **öldüğünü** gösterir. Ekimde üreme olması sterilizasyonun yetersiz olduğu anlamına gelir.
:::

### Basınçsız buhar: Koch kazanı

**100 °C'de**, buharla doymuş ortamda, basınç uygulanmadan **yarım saat** tutulur. 100 °C'nin üzerinde ve basınç altında bozulacak malzemeler için kullanılır.

### Akım hâlinde buhar: UHT

**UHT** (Ultra High Temperature) özellikle süt sterilizasyonunda kullanılır ve uzun ömürlü sterilizasyon sağlar.

```akis
baslik: UHT işleminin basamakları
yon: dikey
dugumler:
  - ad: Isıtma
    not: "Süt, buharla 135-150 °C'ye ısıtılmış levhalara 1-4 saniye püskürtülür"
    ok: vakumlu soğutucu kazan
  - ad: Ani soğutma
    not: "Isı hızla 22 °C'ye iner"
    ok: şok etkisi
  - ad: Bakteriler ve sporlar ölür
```

```karsilastir
baslik: Buharla sterilizasyonun üç yolu
sutunlar: [Otoklav, Koch kazanı, UHT]
satirlar:
  - { ozellik: Sıcaklık, degerler: ["120 °C", "100 °C", "135-150 °C"] }
  - { ozellik: Basınç, degerler: ["1 atmosfer", "Yok", "Akım hâlinde buhar"] }
  - { ozellik: Süre, degerler: ["15-45 dakika", "30 dakika", "1-4 saniye"] }
  - { ozellik: Kullanım, degerler: ["Besiyeri, giysi, alet, kültür", "Yüksek ısı ve basınçta bozulanlar", "Süt"] }
```

## Süzme ile sterilizasyon

Isıya dayanıksız **sıvılar** için uygundur. Mikroorganizmalar öldürülmez, **filtrede tutulur**; süzüntüye geçemezler. Filtre iki yolla çalışır:

1. **Mekanik süzme:** Filtrenin delikleri bakteriden küçüktür, bakteri üstte kalır.
2. **Adsorpsiyon:** Bakteri yüzeyi ile filtrenin elektrik yükü farklıdır. Bakteri deliklere yapışır, süzüntüye geçemez.

![Vakumlu süzme düzeneği](mikrobiyoloji/a-filtre.webp)

**Denetim:** Süzülen sıvıdan besiyerine ekim yapılır ve inkübe edilir. Üreme olmaması sterilizasyonun tam olduğunu gösterir.

## Kimyasal maddeyle sterilizasyon

### Sıvıya ekleme

| | Timol | Kloroform |
|---|---|---|
| Oran | %1 | %7,5 |
| Bekleme | Bir gece, oda ısısında | Bir gece, ara sıra çalkalayarak |
| Etkenin uzaklaştırılması | Beklerken buharlaşır | Hafifçe ısıtılıp çalkalanır |

Timol, yüksek ısıda bozulan sıvılar için kullanılır. İki yöntemde de ortak bir koşul vardır: Mikropları öldüren madde sonunda sıvıdan **uzaklaştırılmalıdır**.

### Gazlar

**Etilen oksit** çok iyi nüfuz eden bir gazdır; kâğıt ve polietilen ambalajı geçip içerideki malzemeyi steril eder. İşlem özel cihazda yapılır: Hava boşaltılırken ortama belirli düzeyde nemli ısı ve gaz verilir. Sonunda bol steril hava geçirilerek gazın zararlı etkisi giderilir.

**Beta-propiolakton** ambalajdan iyi geçemez, kanserojen etkisi de fazladır; bu yüzden yaygınlaşmamıştır. Zaman zaman oda ve bina gibi kapalı yerlerin dezenfeksiyonunda, ısıya dayanıksız malzemelerin sterilizasyonunda uygulanır.

## Işınla sterilizasyon

```karsilastir
baslik: Ultraviyole ile X ve gama ışınları
sutunlar: [Ultraviyole, X ve gama]
satirlar:
  - { ozellik: Kaynağı, degerler: ["Cıva buharlı lamba", "Özel jeneratör"] }
  - { ozellik: Derine ulaşma, degerler: ["Yok", "Var"] }
  - { ozellik: Kullanım, degerler: ["Ortam havası ve dış yüzeyler: operasyon odası, steril çalışma odası", "Paketlenmiş hazır gıdalar"] }
```

İki ışının kullanım yerini **derine ulaşma** özelliği belirler. UV yüzeyde kalır, paketin içindekine etki edemez; X ve gama paketi geçer.

:::dikkat UV lambası yanarken
Işın insana zararlıdır. İşlem sırasında **odada kimse bulunmamalıdır**. Işığa çıplak gözle bakılmaz, gerekiyorsa UV süzen filtreli gözlük takılır; yoksa gözde **keratit** oluşabilir.
:::

```widget
ad: mikrobiyoloji/SterilizasyonSecici
```

:::ozet Bölümün özü
Sterilizasyon sporları da yok eder, dezenfeksiyon patojenleri hedefler. Dayanıklı cam ve metal için pastör fırını, besiyeri ve giysi için otoklav, ısıya dayanıksız sıvı için süzme, paketli malzeme için etilen oksit, hava ve yüzey için UV, paketli gıda için X ve gama ışını uygundur.
:::
