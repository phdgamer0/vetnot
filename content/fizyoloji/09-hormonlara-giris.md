---
baslik: Hormonlara giriş
ozet: Endokrin sistemin sinir sisteminden farkı, hormon çeşitleri, etki mekanizmaları, salınım biçimleri ve düzenlenmesi.
grup: Endokrin sistem
sure: 26
slaytlar: "246-261"
hedefler:
  - Sinir ve endokrin sistemleri iletim biçimi, hız ve süre bakımından karşılaştırabilmek
  - Otokrin, parakrin, endokrin ve nörokrin etkiyi ayırt edebilmek
  - Hormonları kimyasal yapılarına ve etkilerine göre sınıflandırabilmek
  - Hormonları etki mekanizmalarıyla eşleştirebilmek
  - Permisif, sinerjik ve antagonist etkiyi örnekleyebilmek
  - Humoral, nöral ve hormonal uyarıyı ayırt edebilmek
---

## İki haberleşme sistemi

Vücut dokular arasında haberleşmek için iki sistem kullanır: **sinir sistemi** ve **endokrin sistem**. Sinir sistemi sinyali belirli bir telden belirli bir hedefe hızla gönderir. Endokrin sistem ise mesajını kana bırakır. Mesajı yalnızca **reseptörü olan** hücre okuyabilir.

```karsilastir
baslik: Sinir sistemi ve endokrin sistem
sutunlar: [Sinir sistemi, Endokrin sistem]
satirlar:
  - { ozellik: Yanıtın türü, degerler: [Daha çok somatik, Daha çok metabolik] }
  - { ozellik: Taşıma yolu, degerler: [Sinir telleri, Kan ve doku sıvısı] }
  - { ozellik: Sinyal, degerler: [Elektriksel, Kimyasal haberci] }
  - { ozellik: Hız ve süre, degerler: ["Hızlı, kısa süreli", "Yavaş, uzun süreli"] }
  - { ozellik: Uyarının şiddetini belirleyen, degerler: [Sinir lifi sayısı ve uyarım frekansı, "Hormonun dozu, süresi ve reseptör sayısı"] }
```

Son satıra dikkat et. Sinir sistemi daha güçlü bir uyarı için daha çok lifi daha sık çalıştırır. Endokrin sistem ise hormonun dozunu, etki süresini ya da hedefteki reseptör sayısını değiştirir.

## Terminoloji: haberci kime gidiyor?

Kimyasal habercileri, salındıkları yer ile etkiledikleri yer arasındaki yola göre adlandırırız.

- **Otokrin:** Hücre, salgıladığı maddeyle **kendisini** etkiler.
- **Parakrin:** Madde **komşu hücreye** ulaşır.
- **Endokrin:** Madde **kana** karışır, uzaktaki hedef hücreyi etkiler.
- **Ekzokrin:** Slaytta sindirim kanalı (GİS) hormonları ve feromonlar bu başlıkla birlikte anılır.
- **Nörohormon (nörokrin):** Hormonu **sinir hücresi** yapar ve kana verir.
- **Nörotransmitter:** Sinir hücresinin haber iletirken kullandığı maddedir.
- **Nöroendokrin refleks:** Sinirsel uyarının hormon salınımıyla sonuçlandığı reflekstir.

```svg
baslik: Otokrin, parakrin ve endokrin etki
aciklama: Otokrin etkide haberci aynı hücreye döner, parakrin etkide komşu hücreye geçer, endokrin etkide kan yoluyla uzak hedefe ulaşır.
kod: |
  <svg viewBox="0 0 520 440">
    <defs><marker id="p9a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2.5">
      <circle cx="230" cy="70" r="42"/><circle cx="200" cy="205" r="42"/><circle cx="90" cy="365" r="42"/>
    </g>
    <g fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"><circle cx="350" cy="205" r="42"/><circle cx="440" cy="365" r="42"/></g>
    <g fill="var(--c1)"><circle cx="222" cy="66" r="12"/><circle cx="192" cy="201" r="12"/><circle cx="82" cy="361" r="12"/></g>
    <g fill="var(--c2)"><circle cx="358" cy="201" r="12"/><circle cx="448" cy="361" r="12"/></g>
    <path d="M168 330 H362 V400 H168 Z" fill="var(--c4-soft)"/><path d="M168 330 H362 M168 400 H362" stroke="var(--c4)" stroke-width="4"/>
    <g fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-dasharray="8 7" class="anim-akis">
      <path d="M268 50 C330 25 340 115 276 90" marker-end="url(#p9a)"/>
      <path d="M244 205 H300" marker-end="url(#p9a)"/>
      <path d="M134 372 H390" marker-end="url(#p9a)"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="10" y="66" font-weight="700">Otokrin</text><text x="10" y="87" fill="var(--ink-2)">kendisi</text>
      <text x="10" y="200" font-weight="700">Parakrin</text><text x="10" y="221" fill="var(--ink-2)">komşu hücre</text>
      <text x="10" y="300" font-weight="700">Endokrin</text><text x="104" y="300" fill="var(--ink-2)">kan yoluyla uzak hedef</text>
      <text x="265" y="356" text-anchor="middle">kan damarı</text>
      <text x="90" y="428" text-anchor="middle">salgılayan</text><text x="440" y="428" text-anchor="middle">hedef hücre</text>
    </g>
  </svg>
```

### Hormon üreten organlar

Slaytta iki küme vardır. İlkinde **hipotalamus, hipofiz, tiroit, paratiroit, pankreas, pineal bez, adrenaller, testis ve ovaryum** yer alır. İkinci kümede **kalp, böbrek, plasenta ve bağırsaklar** bulunur, bunlar da hormon üretir.

## Hormonlar nasıl salınır?

Hormon düzeyi düz bir çizgi izlemez. Birçok hormon **atımlar** hâlinde salınır, buna **epizodik** ya da **pulsatil** salınım denir. Düzey önce düşük bir bazal çizgide gezinir. Atımlar yükselince artar, bir süre yüksek kalır ve yeniden iner. Zaman birimi hormona göre dakika, saat ya da gün olabilir, düzey de pg'den mol'e kadar farklı birimlerle ölçülür.

Büyüme hormonu iyi bir örnektir. Gündüz birkaç küçük atım görülür, en yüksek tepeler ise **uyku sırasında** oluşur.

```grafik
tur: cubuk
baslik: Büyüme hormonunun atımları
birim: µg/L
x: ["Saat 09", "Saat 12", "Saat 15", "Saat 23", "Saat 01", "Saat 03", "Saat 06"]
seriler:
  - { ad: Tepe düzeyi, veri: [3, 7, 7, 26, 14, 23, 21] }
not: "Değerler slayttaki eğriden yaklaşık okunmuştur. 23-06 arasındaki tepeler uykudadır."
```

GnRH ve LH'de iki salınım biçimi yan yana görülür. Slayttaki musluk benzetmesi farkı akılda tutar: **tonik** salınımda musluk damlar, **preovulatör dalgada** sonuna kadar açılır.

```karsilastir
baslik: Tonik salınım ve preovulatör pik
sutunlar: [Tonik (pulsatil), Preovulatör pik]
satirlar:
  - { ozellik: Görünümü, degerler: ["Küçük, yinelenen atımlar", Kısa sürede çok yüksek tepe] }
  - { ozellik: GnRH düzeyi (yaklaşık), degerler: ["1-5 pg/mL", "100 pg/mL'nin üstü"] }
  - { ozellik: LH'nin etkisi, degerler: [Ovaryum gelişimi ve steroit salgısı, Ovulasyon] }
```

## Hormon çeşitleri

Bir hormonun kimyasal yapısı, hücreye nasıl etki edeceğiyle yakından ilişkilidir. İleride göreceğin tabloda steroit hormonlar hücre **içindeki** reseptörlere bağlanır, peptit hormonların çoğu ise ikinci haberci kullanır.

| Yapı | Örnekler |
|---|---|
| **Peptit, polipeptit, protein** | Oksitosin, ADH, parathormon, kalsitonin, GH, ACTH, prolaktin |
| **Steroit** | Korteks hormonları, cinsiyet hormonları |
| **Amino asit türevi** | Adrenalin, noradrenalin, dopamin, T₃, T₄ |
| **Glikoprotein** | TSH, FSH, LH, PMSG, HCG, eritropoietin |
| **Eikozanoit** | Prostaglandinler (PG), tromboksanlar, lökotrienler |

```gruplandir
baslik: Kimyasal yapısına göre ayır
gruplar:
  Steroit: [Aldosteron, Testosteron]
  Amino asit türevi: [Adrenalin, T₄]
  Glikoprotein: [TSH, LH, Eritropoietin]
  Peptit veya protein: [Oksitosin, Prolaktin]
```

### Etkilerine göre

- **Kinetik etkili:** oksitosin, adrenalin, sekretin
- **Metabolizmaya etkili:** insülin, glukagon, ADH, kalsitonin, GH
- **Morfogenetik etkili** (biçimlenme ve gelişme): FSH, LH, GH
- **Davranışlara etkili:** östrojenler, progesteron, testosteron

**GH iki grupta birden** yer alır. Yani bu gruplar birbirini dışlamaz, tek bir hormon birden çok gruba girebilir.

## Hormonlar ne yapar?

Hormonların etkilediği olaylar şunlardır:

- Hücresel sentez ve salgı
- Hücredeki yapım (anabolik) ve yıkım (katabolik) süreçleri
- Kasın kasılması, gevşemesi ve metabolizması
- Üreme organlarının farklılaşması, olgunlaşması ve **gametogenez**
- Hücre farklılaşması (uyarıcı ya da baskılayıcı)
- İnorganik katyon ve anyonların emilimi ya da atılımı
- Bazı başka hormonların etkisi
- Davranışlar

### Hormonlar birbirini nasıl etkiler?

| İlişki | Anlamı | Örnek |
|---|---|---|
| **Permisif** | Biri, ötekinin etki edebilmesine olanak verir | Leptin / GnRH |
| **Sinerjik** | İkisi aynı yönde etki eder | Östradiol (E₂) / progesteron (P₄) |
| **Antagonist** | Biri ötekinin tersi yönde etki eder | İnsülin / glukagon |

### Hedef hücrede ne değişir?

Hormon hedef hücrede art arda bir ya da daha çok değişiklik başlatır: **plazma zarının geçirgenliği** değişir, **protein sentezi** uyarılır, **enzim sistemleri** etkinleşir ya da etkisizleşir, **salgı** uyarılır, **mitoz** uyarılır.

## Etki mekanizmaları

Slayttaki tablo hormonları beş yola ayırır. İki yolda (adenilat siklaz ve guanilat siklaz) hücre içindeki haberci siklik nükleotittir: cAMP ve cGMP. Fosfolipaz C yolunda haberci IP₃ ve Ca²⁺'dur. Dördüncü yolda reseptör hücrenin içindedir, beşincide ise tirozin kinaz çalışır.

| Adenilat siklaz (cAMP) | Fosfolipaz C (IP₃/Ca²⁺) | Hücre içi reseptör | Tirozin kinaz | Guanilat siklaz (cGMP) |
|---|---|---|---|---|
| ACTH, LH, FSH, TSH | GnRH, TRH | Glikokortikoitler | İnsülin | ANF |
| ADH (V₂) | GHRH | Östrojen, progesteron, testosteron | IGF-1 | EDRF |
| HCG, MSH, CRH | Anjiyotensin II | Aldosteron | | NO |
| Kalsitonin, PTH, glukagon | ADH (V₁), oksitosin | 1,25-(OH)₂D₃ | | |
| β₁ ve β₂ reseptörleri | α reseptörü | Tiroit hormonları | | |

Tabloyu kümeler hâlinde öğrenmek kolaydır:

- **Hücre içi reseptör:** Steroitler (korteks ve cinsiyet hormonları), etkin D vitamini ve tiroit hormonları.
- **Tirozin kinaz:** Yalnızca insülin ve IGF-1.
- **cAMP:** Ön hipofizin hedef bezleri çalıştıran hormonları (ACTH, TSH, FSH, LH), ayrıca PTH, kalsitonin ve glukagon.

:::dikkat ADH iki ayrı yol kullanır
**V₂** reseptörü adenilat siklaz, **V₁** reseptörü fosfolipaz C yoluyla çalışır. Adrenalin ve noradrenalinin reseptörleri de böyle ayrılır: β₁ ve β₂ cAMP, α ise fosfolipaz C yolundadır. Yanıtı belirleyen yalnızca hormon değil, reseptörün türüdür.
:::

```esles
baslik: Hormonu etki yoluyla eşleştir
ciftler:
  - [Glukagon, Adenilat siklaz (cAMP)]
  - [GnRH, Fosfolipaz C (IP₃/Ca²⁺)]
  - [Aldosteron, Hücre içi reseptör]
  - [İnsülin, Tirozin kinaz]
  - [NO, Guanilat siklaz (cGMP)]
```

### Hedef hücrenin yanıtını ne belirler?

Hedef hücrenin etkinleşmesi üç şeye bağlıdır: hormonun **kan düzeyi**, reseptörüne **ilgisi** ve hedef hücredeki **reseptör sayısı**. Reseptör sayısı sabit değildir:

- **Up-regülasyon:** Hedef hücre hormona yanıt olarak reseptör sayısını **artırır**.
- **Down-regülasyon:** Hedef hücre hormona yanıt olarak reseptör sayısını **azaltır**.

Aynı hormon düzeyi, reseptörü çok olan hücrede daha güçlü, reseptörünü azaltmış hücrede daha zayıf yanıt doğurur.

## Endokrin refleks: yemekten sonra ne olur?

Endokrin refleks altı basamaklıdır: uyaran, afferent sinyal, bütünleştirme, efferent sinyal, fizyolojik etki ve negatif geri bildirim. Sinirsel refleksten farkı, **efferent sinyalin hormon** olmasıdır. Yemekten sonraki insülin salınımı bunu iyi gösterir.

```adimlar
baslik: Yemek sonrası endokrin refleks
adimlar:
  - ad: Uyaran
    metin: "Yemek yenir. Sindirim kanalı gerilir, **kan glikozu yükselir**."
  - ad: Afferent sinyal
    metin: "Sindirim kanalındaki gerilme reseptörlerinden çıkan **afferent nöron** merkezi sinir sistemine haber verir. Yüksek glikoz ayrıca pankreası **doğrudan** uyarır."
  - ad: Bütünleştirme
    metin: "Merkezi sinir sistemi bilgiyi işler ve **efferent nöronla** pankreası uyarır."
  - ad: Efferent sinyal
    metin: "Pankreas **insülin** salgılar, insülin kanla dokulara gider."
  - ad: Fizyolojik etki
    metin: "Hedef dokular daha çok glikoz alır ve kullanır, **kan glikozu düşer**."
  - ad: Negatif geri bildirim
    metin: "Düşen glikoz, başlangıçtaki uyaranı ortadan kaldırır."
```

## Salınımı ne başlatır, hormon nasıl uzaklaştırılır?

Hormon sentezi ve salınımı üç tür uyarıyla düzenlenir:

| Uyarı | Başlatan | Örnek |
|---|---|---|
| **Humoral** | Kandaki bir maddenin düzeyi | Kan Ca²⁺'u düşük olunca **parathormon** salınır |
| **Nöral** | Sinir uyarısı | Sempatik sinir adrenal medullayı uyarır, **katekolaminler** salınır |
| **Hormonal** | Başka bir hormon | **GnRH** ön hipofizi uyarır, **LH** salınır |

```gruplandir
baslik: Uyarı türünü bul
gruplar:
  Humoral: [Düşük kan Ca²⁺ ile parathormon salınması]
  Nöral: [Sempatik sinirle adrenalin salınması]
  Hormonal: [GnRH ile LH salınması, CRH ile ACTH salınması]
```

Kandaki hormon derişimini **salınım hızı**, **inaktivasyon ve vücuttan uzaklaştırılma hızı** ile hormonun **metabolik klirensi** belirler. Hormonları kandan **enzimler, böbrekler ve karaciğer** uzaklaştırır. Demek ki kandaki düzey yükseldiyse iki olasılığı da düşünmelisin: salınım artmış ya da uzaklaştırma yavaşlamış olabilir.

:::ozet Bölümün özü
Endokrin sinyal yavaş, uzun süreli ve kimyasaldır, şiddetini doz, süre ve reseptör sayısı belirler. Steroitler ve tiroit hormonları hücre içi reseptöre bağlanır, insülin tirozin kinaz yolunu kullanır. Salınımı humoral, nöral ya da hormonal uyarı başlatır. Negatif geri bildirim dengeyi korur.
:::
