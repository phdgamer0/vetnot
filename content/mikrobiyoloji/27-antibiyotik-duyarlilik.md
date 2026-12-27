---
baslik: Antibiyotik duyarlılık testleri
ozet: Difüzyon ve dilüsyon yöntemleri, disk difüzyon (Kirby-Bauer) testi, E-test, tüp ve agar dilüsyonu ile MİK kavramı ve sonuçların değerlendirilmesi.
grup: Laboratuvar
sure: 28
slaytlar: "203-226"
hedefler:
  - Antibiyotik duyarlılık testlerinin niçin yapıldığını sayabilmek
  - Difüzyon ve dilüsyon yöntemlerini ilke, ölçüm tipi ve sonuç bakımından ayırt edebilmek
  - Disk difüzyon testinin basamaklarını ve standart koşullarını yazabilmek
  - MİK kavramını tanımlayıp dirençli, duyarlı ve orta derecede duyarlı sonuçlarını yorumlayabilmek
---

**Antibiyotik duyarlılık testleri**, bir antimikrobiyal ajanın belli bir bakteri türüne karşı **in vitro** etkinliğini saptamak amacıyla uygulanan testlerdir. İzolasyon ve identifikasyon tamamlandıktan sonra gelen bu basamak, laboratuvarın klinisyene verdiği en pratik bilgidir: hangi antimikrobik, bu etkene karşı iş görür?

## Niçin uygulanır?

- Antimikrobiklerin mikroorganizmalar üzerindeki etkinliklerinin belirlenmesi.
- Vücut sıvılarındaki antimikrobik etkinliğinin ölçülmesi.
- Sağaltım sırasında vücut sıvılarındaki antimikrobik maddenin hastalık etkeni üzerindeki etkinliğinin saptanarak dozunun ayarlanması.
- Mikroorganizmaların antimikrobiklere karşı oluşmuş dirençliliğinin saptanması.

## İki ana yöntem

Antibiyotik duyarlılık testlerinde başlıca iki metot kullanılır: **difüzyon** ve **dilüsyon**. Difüzyon testleri disk difüzyon testi ile E-testten; dilüsyon testleri tüp dilüsyon ile agar dilüsyondan oluşur.

```agac
baslik: Antibiyotik duyarlılık testleri
kok:
  ad: Duyarlılık testleri
  alt:
    - ad: 1. Difüzyon testleri
      alt:
        - { ad: Disk difüzyon testi, not: "Kirby-Bauer testi, kalitatif" }
        - { ad: E-test, not: "Difüzyonla MİK saptanır, kantitatif" }
    - ad: 2. Dilüsyon testleri
      alt:
        - { ad: Tüp dilüsyon, not: "Makrodilüsyon ve mikrodilüsyon" }
        - { ad: Agar dilüsyon, not: "Antibiyotik agarın içindedir" }
```

Dilüsyon testleri, bir antimikrobiyal ajanın bir mikroorganizmanın üremesini **inhibe etmek** veya **öldürmek** için gerekli olan minimum konsantrasyonunu belirlemek için uygulanır.

İki yöntemin ayrıldığı nokta, antibiyotiğin ortama nasıl verildiğidir. Difüzyonda antibiyotik bir diskten ya da şeritten besiyerine yayılır; bakteri ile ilaç arasındaki buluşma, ilacın difüze olduğu uzaklığa bağlıdır ve sonuç bu uzaklıktan, yani zon çapından okunur. Dilüsyonda ise antibiyotik baştan bilinen konsantrasyonlarda ortamın içindedir; sonuç doğrudan bir konsantrasyon değeri, yani MİK olarak elde edilir.

## Disk difüzyon testi (Kirby-Bauer)

Disk difüzyon testi katı besiyerinde yapılır, **kalitatif** ölçüm verir, en sık kullanılan yöntemdir, ucuzdur ve uygulaması kolaydır. İlkesi, kâğıt disklere emdirilen antibiyotiğin, duyarlılığı araştırılan organizmanın inoküle edildiği besiyerine difüze olmasıdır.

```adimlar
baslik: Disk difüzyon testinin uygulanışı
adimlar:
  - ad: Ön inkübasyon
    metin: "İncelenecek mikroorganizma trypticase soy buyyonda **2 saat** süreyle **37 °C'de** inkübe edilir."
  - ad: Bulanıklığın ayarlanması
    metin: "Bulanıklık oluştuktan sonra **McFarland 0,5'e** göre ayarlanarak standart bir bulanıklık oluşturulur."
  - ad: İnokülasyon
    metin: "Bu süspansiyondan steril bir eküvyon yardımıyla alınan örnek **Mueller-Hinton agar** yüzeyine inoküle edilir."
  - ad: Disklerin yerleştirilmesi
    metin: "Diskler steril bir pens yardımıyla agar yüzeyine yerleştirilir."
  - ad: İnkübasyon
    metin: "Besiyerleri **18-24 saat** süreyle **35-37 °C'de** inkübe edilir."
  - ad: Zonların ölçülmesi
    metin: "Oluşan inhibisyon zonları ölçülür."
```

![Disk difüzyon testinde oluşan inhibisyon zonları](mikrobiyoloji/c-disk-difuzyon-plak.webp)

:::onemli Standart koşullar olmazsa karşılaştırma olmaz
Disk difüzyon testinin üç sabiti vardır: inokulum 0,5 McFarland bulanıklığında, besiyeri Mueller-Hinton agar, inkübasyon 35-37 °C'de 18-24 saat. Bu koşullar standart olmadan ölçülen zon çapı kılavuzdaki sınırlarla karşılaştırılamaz.
:::

### Sonuçların değerlendirilmesi

Milimetre olarak yapılan zon ölçümleri, uluslararası standart kılavuzlardaki (**CLSI**, **EUCAST**) sınırlar çerçevesinde incelenerek **dirençli, duyarlı ve orta derecede duyarlı** olarak değerlendirilir.

| Sonuç | Anlamı |
| --- | --- |
| Dirençli | Mikroorganizmanın, söz konusu antibiyotiğin sağaltımda kullanılan dozlarıyla elde edilen kan ve doku konsantrasyonlarına karşı dirençli olduğu anlamındadır |
| Duyarlı | Mikroorganizmanın antibiyotiğin aynı konsantrasyonlarına karşı duyarlı olduğunu gösterir |
| Orta derecede duyarlı | Kullanılan antibiyotiğin daha yüksek dozlarda verilmesi hâlinde sonuç alınabileceği anlamındadır |

```svg
baslik: İnhibisyon zonunun ölçülmesi
aciklama: Agar yüzeyinde iki antibiyotik diski; birinin çevresinde geniş bir üreme olmayan zon, diğerinin çevresinde zon yok.
kod: |
  <svg viewBox="0 0 520 244">
    <circle cx="140" cy="115" r="100" fill="var(--c3-soft)" stroke="var(--line)" stroke-width="2"/>
    <circle cx="140" cy="115" r="56" fill="var(--surface)" stroke="var(--line)" stroke-dasharray="6 5"/>
    <path d="M84 115 h112" stroke="var(--accent)" stroke-width="3"/>
    <circle cx="140" cy="115" r="16" fill="var(--surface-2)" stroke="var(--line)"/>
    <text x="140" y="121" text-anchor="middle" font-size="15" fill="var(--ink)">disk</text>
    <text x="140" y="92" text-anchor="middle" font-size="15" fill="var(--ink-2)">zon çapı</text>
    <text x="140" y="236" text-anchor="middle" font-size="15" fill="var(--ink)">Zon var: üreme engellenmiş</text>
    <circle cx="400" cy="115" r="100" fill="var(--c3-soft)" stroke="var(--line)" stroke-width="2"/>
    <circle cx="400" cy="115" r="16" fill="var(--surface-2)" stroke="var(--line)"/>
    <text x="400" y="121" text-anchor="middle" font-size="15" fill="var(--ink)">disk</text>
    <text x="400" y="236" text-anchor="middle" font-size="15" fill="var(--ink)">Zon yok: üreme sürmüş</text>
  </svg>
```

EUCAST kılavuzunun bir sayfası (Clinical Breakpoint Tables v13.1), standart disk difüzyon yöntemi için koşulları tek tek tanımlar: besiyeri Mueller-Hinton agar, inokulum 0,5 McFarland, inkübasyon havalı ortamda 35 ± 1 °C'de 18 ± 2 saat. Okuma kuralı da yazılıdır: zon kenarı, plağın arkasından, koyu bir zemine karşı yansıyan ışıkta bakılarak üremenin görülmediği nokta olarak okunur. Kılavuz ayrıca kalite kontrol suşunu belirtir (*Staphylococcus aureus* ATCC 29213) ve her antibiyotik için MİK sınır değerleri ile zon çapı sınır değerlerini milimetre cinsinden tablolar hâlinde verir.

:::dikkat Zon çapı doğrudan "iyi antibiyotik" demek değildir
Ölçülen milimetre değeri tek başına bir anlam taşımaz; CLSI ya da EUCAST kılavuzundaki sınırlarla karşılaştırıldığında dirençli, duyarlı veya orta derecede duyarlı kategorisine dönüşür.
:::

## E-test

E-test de katı besiyerinde yapılır. İlkesi, difüzyon yoluyla **MİK (minimum inhibitör konsantrasyon)** değerlerinin saptanmasıdır. **MİK, bir mikroorganizmanın üremesini önleyen en düşük ilaç konsantrasyonudur.** Disk difüzyondan farkı, **kantitatif** ölçüm vermesidir.

Uygulamada test edilecek bakteri **0,5 McFarland** yoğunluğuna getirilip Mueller-Hinton agar yüzeyine steril bir eküvyonla yayılır. Agar yüzeyine, belli bir antibiyotiğin gradientini, yani çeşitli konsantrasyonlarını içeren **E-test şeritleri** yerleştirilir. Plaklar **18-24 saat** süreyle **35-37 °C'de** inkübe edilip MİK değeri belirlenir.

Şeridin üzerinde konsantrasyon basamakları yazılıdır. Üreme, şeridin çevresinde damla biçimli bir sınır oluşturur; bu sınırın şeridi kestiği yerdeki değer MİK olarak okunur. Böylece tek bir plakta, disk difüzyonun verdiği "duyarlı mı, dirençli mi" bilgisinin ötesine geçilip sayısal bir değer elde edilir.

![Mueller-Hinton agar yüzeyine yerleştirilmiş E-test şeritleri](mikrobiyoloji/c-etest-plak.webp)

![E-test şeridinde üreme sınırının şeridi kestiği nokta](mikrobiyoloji/c-etest-mik.webp)

```karsilastir
baslik: Disk difüzyon testi ile E-test
sutunlar: [Disk difüzyon (Kirby-Bauer), E-test]
satirlar:
  - { ozellik: Besiyeri, degerler: [Katı besiyeri (Mueller-Hinton agar), Katı besiyeri (Mueller-Hinton agar)] }
  - { ozellik: İlke, degerler: ["Diske emdirilen antibiyotiğin besiyerine difüzyonu", "Gradient içeren şeritle difüzyon"] }
  - { ozellik: Ölçüm tipi, degerler: [Kalitatif, Kantitatif] }
  - { ozellik: Sonuç, degerler: ["İnhibisyon zon çapı (mm)", "MİK değeri"] }
  - { ozellik: İnokulum, degerler: ["0,5 McFarland", "0,5 McFarland"] }
  - { ozellik: İnkübasyon, degerler: ["35-37 °C'de 18-24 saat", "35-37 °C'de 18-24 saat"] }
  - { ozellik: Öne çıkan yanı, degerler: ["En sık kullanılan, ucuz, kolay", "Üremeyi önleyen en düşük konsantrasyonu verir"] }
```

```widget
ad: mikrobiyoloji/LabMikOkuma
```

## Dilüsyon testleri

### Tüp dilüsyon

Tüp dilüsyon makro ve mikro olarak uygulanır. **Makrodilüsyonda** test tüpleri, **mikrodilüsyonda** ise "U" ya da "V" tabanlı **mikroplate**ler kullanılır. Besiyeri olarak **katyon (kalsiyum ve magnezyum) eklenmiş Mueller-Hinton buyyon** kullanılır.

Uygulama şöyle yürür: antibiyotikler önce özel çözücüleri içinde hazırlanır. Bu sıvı besiyerinde **iki kat azalan** sulandırımları yapılır. Mikroorganizmanın standart bir inokulumu (**1 × 10⁶ KOB/mL**) hazırlanıp antimikrobiyal ajanın çeşitli dilüsyonlarını içeren her bir tüpe eşit miktarlarda eklenir. Bakteri inoküle edilmemiş, yalnız besiyeri konmuş bir tüp veya çukur da **besiyeri kontrolü** olarak hazırlanır. Besiyerleri **35 °C'de bir gecelik inkübasyondan** sonra bakteri üremesini gösteren **bulanıklık** yönünden incelenir.

![Tüp dilüsyon düzeneği](mikrobiyoloji/c-tup-dilusyon.webp)

Mikrodilüsyonun makrodilüsyondan farkı yalnız ölçektir: aynı iş, test tüpleri yerine U ya da V tabanlı mikroplatelerin çukurlarında, çok daha küçük hacimlerle yapılır. Sonuç her iki biçimde de aynı ölçütle okunur, yani üremeyi gösteren bulanıklığın hangi konsantrasyonda ortadan kalktığıyla.

### Agar dilüsyon

Agar dilüsyonun prensipleri tüp dilüsyon yöntemiyle aynıdır. Tek fark, antibiyotik sulandırımlarının **agar içine konması ve petri plaklarına dökülmesidir**; böylece her plakta antibiyotiğin farklı bir konsantrasyonu bulunur.

Uygulamada test edilecek bakterinin yoğunluğu **0,5 McFarland** bulanıklığa ayarlanır, takiben **1:10** oranında sulandırılır. Bu süspansiyondan manuel olarak veya özel inokülatörler yardımıyla **1-2 µL** inoküle edilir. İnoküle edilen plaklar **35-37 °C'de 18-24 saat** süreyle inkübe edilir. MİK değeri, üremenin engellendiği en düşük antibiyotik konsantrasyonudur.

![Farklı antibiyotik konsantrasyonları içeren agar dilüsyon plakları](mikrobiyoloji/c-agar-dilusyon.webp)

![Azalan konsantrasyonlarda üremenin başladığı plaklar](mikrobiyoloji/c-agar-dilusyon-mik.webp)

```karsilastir
baslik: Tüp dilüsyon ile agar dilüsyon
sutunlar: [Tüp dilüsyon, Agar dilüsyon]
satirlar:
  - { ozellik: Antibiyotik nerede, degerler: ["Sıvı besiyerinde iki kat azalan sulandırımlar hâlinde", "Agar içine konur, petri plaklarına dökülür"] }
  - { ozellik: Kap, degerler: ["Makro: test tüpleri; mikro: U ya da V tabanlı mikroplate", "Petri plakları"] }
  - { ozellik: Besiyeri, degerler: ["Katyon eklenmiş Mueller-Hinton buyyon", "Agar"] }
  - { ozellik: İnokulum, degerler: ["1 × 10⁶ KOB/mL standart inokulum", "0,5 McFarland, sonra 1:10 sulandırma, 1-2 µL"] }
  - { ozellik: İnkübasyon, degerler: ["35 °C'de bir gece", "35-37 °C'de 18-24 saat"] }
  - { ozellik: Sonucun okunması, degerler: ["Bulanıklık yönünden inceleme", "Üremenin engellendiği en düşük konsantrasyon"] }
```

:::bilgi Besiyeri kontrolü niçin konur?
Tüp dilüsyonda bakteri inoküle edilmemiş, yalnız besiyeri konmuş bir tüp ya da çukur da hazırlanır. Bu tüp, bulanıklığın bakteri üremesinden mi yoksa besiyerinin kendisinden mi geldiğini ayırt etmeyi sağlayan karşılaştırma noktasıdır.
:::

```sirala
baslik: Disk difüzyon testinin basamaklarını sırala
ogeler: ["Mikroorganizmayı trypticase soy buyyonda 37 °C'de 2 saat inkübe et", "Bulanıklığı 0,5 McFarland'a ayarla", "Süspansiyonu steril eküvyonla Mueller-Hinton agara inoküle et", "Diskleri steril pensle agar yüzeyine yerleştir", "35-37 °C'de 18-24 saat inkübe et", "İnhibisyon zonlarını milimetre olarak ölç", "CLSI ya da EUCAST sınırlarına göre değerlendir"]
```

```esles
baslik: Kavramı tanımıyla eşleştir
ciftler:
  - [MİK, Üremeyi önleyen en düşük ilaç konsantrasyonu]
  - [Kirby-Bauer testi, Kâğıt disklerle yapılan kalitatif difüzyon testi]
  - [E-test, Gradient şeritle MİK saptayan difüzyon testi]
  - ["0,5 McFarland", Testlerde kullanılan standart bulanıklık]
  - [Mueller-Hinton agar, Difüzyon testlerinde kullanılan katı besiyeri]
  - [CLSI ve EUCAST, Zon sınırlarının alındığı uluslararası kılavuzlar]
```

```kartlar
baslik: Sayılar ve koşullar
kartlar:
  - { on: "Ön inkübasyon (disk difüzyon)", arka: "Trypticase soy buyyonda 37 °C'de 2 saat" }
  - { on: "Standart bulanıklık", arka: "0,5 McFarland" }
  - { on: "Difüzyon testlerinde besiyeri", arka: "Mueller-Hinton agar" }
  - { on: "Plakların inkübasyonu", arka: "35-37 °C'de 18-24 saat" }
  - { on: "Tüp dilüsyonda inokulum", arka: "1 × 10⁶ KOB/mL" }
  - { on: "Tüp dilüsyonda besiyeri", arka: "Katyon (Ca ve Mg) eklenmiş Mueller-Hinton buyyon" }
  - { on: "Agar dilüsyonda ekilen hacim", arka: "1-2 µL (0,5 McFarland'ın 1:10 sulandırımından)" }
  - { on: "MİK", arka: "Üremeyi önleyen en düşük ilaç konsantrasyonu" }
```

:::ozet Bölümün özeti
Antibiyotik duyarlılık testleri, bir antimikrobiyalin belli bir bakteri türüne karşı in vitro etkinliğini saptar. İki ana metot difüzyon ve dilüsyondur. Disk difüzyon (Kirby-Bauer) testi katı besiyerinde yapılan, kalitatif, ucuz ve en sık kullanılan testtir; 0,5 McFarland inokulum Mueller-Hinton agara yayılır, diskler yerleştirilir, 35-37 °C'de 18-24 saat inkübasyondan sonra zonlar milimetre olarak ölçülür ve CLSI ile EUCAST sınırlarına göre dirençli, duyarlı ya da orta derecede duyarlı diye yorumlanır. E-test difüzyonla MİK veren kantitatif bir testtir. Dilüsyon testlerinde tüp dilüsyonda katyon eklenmiş Mueller-Hinton buyyonda iki kat azalan sulandırımlar ve 1 × 10⁶ KOB/mL inokulum kullanılır, sonuç bulanıklıkla okunur; agar dilüsyonda antibiyotik agarın içine konur ve MİK, üremenin engellendiği en düşük konsantrasyondur.
:::
