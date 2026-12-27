---
baslik: Gaz taşınması ve solunumun düzenlenmesi
ozet: Oksijen ve karbondioksitin kanda taşınması, hipoksi ve siyanoz, solunum merkezleri, kuşlarda ve balıklarda solunum.
grup: Solunum sistemi
sure: 38
slaytlar: "168-201"
hedefler:
  - Oksijen-hemoglobin eğrisini okuyup kaydıran etkenleri açıklayabilmek
  - Oksijen ve karbondioksitin taşınma biçimlerini oranlarıyla verebilmek
  - Siyanozun ortaya çıkışını redükte hemoglobin hesabıyla gösterebilmek
  - Dört solunum merkezinin yerini ve görevini eşleştirebilmek
  - CO₂, pH ve O₂ değişimlerinin solunuma etkisini karşılaştırabilmek
  - Kuşta havanın iki döngüde izlediği yolu, balıkta ters akımı anlatabilmek
---

## Havadan alveole: kısmi basınçlar

Her gaz karışım içindeki payı kadar basınç yapar, buna **kısmi basınç** denir. Atmosfer havası alveole ulaşınca bileşimi değişir. Oksijeni azalır, karbondioksiti artar, su buharına doyar.

| Gaz | Atmosfer (mmHg, %) | Alveol (mmHg, %) |
|---|---|---|
| O₂ | 159 (20,84) | **104** (13,6) |
| CO₂ | 0,3 (0,04) | **40** (5,3) |
| N₂ | 597 (78,62) | 569 (74,9) |
| H₂O | 3,7 (0,5) | 47 (6,2) |
| Toplam | 760 (100) | 760 (100) |

Toplam basınç değişmez, yalnızca paylar değişir. Oksijen kana, karbondioksit alveole doğru **yüksek kısmi basınçtan düşüğe** geçer.

## Oksijenin taşınması

### Plazma neden yetmez?

37 °C'de ve 100 mmHg basınçta 100 mL **plazmada** yalnızca **0,3 mL** oksijen çözünür. Eritrositler işin içine girince aynı basınçta 100 mL **kan** **20 mL** oksijen tutar. Aradaki farkı hemoglobin yaratır. Kanın tuttuğu oksijen miktarını üç şey belirler: plazmada erimiş O₂, kandaki **hemoglobin miktarı** ve hemoglobinin **oksijene ilgisi (affinite)**.

Hemoglobin iki α ve iki β zincirinden oluşur. Her zincirde bir **hem grubu**, onun ortasında oksijeni bağlayan **Fe²⁺** bulunur.

| Biçim | Pay | Miktar |
|---|---|---|
| Çözünmüş O₂ | %2 | 3,7 mL O₂/L |
| Hemoglobine bağlı O₂ | %98 | 200 mL O₂/L |

Bağlı miktar şöyle bulunur: litrede 150 g hemoglobin vardır ve 1 g hemoglobin 1,34 mL O₂ taşır. 150 × 1,34 yaklaşık **200 mL O₂/L** eder.

### Doygunluk eğrisi

**O₂ doygunluğu**, oksihemoglobinin toplam hemoglobine oranıdır. Oksijenin hemoglobinden ayrılmasına **dissosiasyon** denir ve bu olay S biçimli bir eğriyle gösterilir.

- **Arteriyel kanda** PO₂ 100 mmHg, doygunluk **%98**
- **Venöz kanda** PO₂ 40 mmHg, doygunluk hâlâ **%75**

Eğrinin S biçimi iki yarar sağlar. **Yüksek PO₂'de** eğri yataydır: PO₂ 100'den 80'e düşse bile doygunluk yalnızca %98'den %95'e iner. Yüksek bir yere çıkan canlı bu sayede akciğerde yeterince oksijen yükleyebilir. **Düşük PO₂'de** eğri diktir: dokuda küçük bir PO₂ düşüşü bol oksijen bıraktırır.

### Eğriyi kaydıran etkenler

Eğri **sağa** kayarsa hemoglobin aynı PO₂'de daha az oksijen tutar, yani dokuya daha çok bırakır. Şu durumlarda sağa kayar:

- **pH düşmesi ve CO₂ artışı.** Buna **Bohr etkisi** denir.
- **Isı artışı.**
- **2,3-BPG artışı.** Bu madde oksijeni hemoglobinden ayrılmaya zorlar.

Çalışan doku zaten böyle bir yerdir: sıcaktır, CO₂ üretir, pH'sı düşer. Yani oksijen en çok ihtiyaç duyulan yerde daha kolay bırakılır.

```widget
ad: fizyoloji/OksijenEgrisi
```

```gruplandir
baslik: Eğri hangi yöne kayar?
gruplar:
  Sağa: [pH düşmesi, PCO₂ artışı, Isı artışı, "2,3-BPG artışı"]
  Sola: [pH yükselmesi, PCO₂ azalması, Isı düşmesi, "2,3-BPG azalması"]
```

## Karbondioksitin taşınması

CO₂ kanda üç biçimde taşınır. Büyük bölümü bikarbonata çevrilir.

```grafik
tur: pasta
baslik: CO₂'nin taşınma biçimleri
birim: "%"
x: [Bikarbonat (HCO₃⁻), Çözünmüş CO₂, Karbaminohemoglobin]
seriler:
  - { ad: Pay, veri: [90, 5, 5] }
not: "Çözünmüş CO₂ 26 mL/L'dir."
```

### Dokuda: CO₂ alınır

CO₂ dokudan kılcala geçer. Küçük bir bölümü plazmada yavaşça HCO₃⁻'e döner, çünkü **plazmada karbonik anhidraz (CA) yoktur**. Asıl iş eritrosittedir. CO₂ zardaki kanaldan eritrosite girer ve üç yol izler:

1. Bir kısmı **çözünmüş** kalır.
2. Bir kısmı hemoglobinin amino grubuna bağlanıp **karbaminohemoglobin** olur.
3. Çoğu suyla birleşir. **Karbonik anhidraz** tepkimeyi yaklaşık 20 000 kat hızlandırır, HCO₃⁻ ve H⁺ oluşur.

Açığa çıkan H⁺ iyonlarını **hemoglobin tamponlar**. HCO₃⁻ plazmaya çıkar, yerine **Cl⁻** girer. Böylece elektrik yükü dengede kalır.

```svg
baslik: Dokuda eritrositin içinde olanlar
aciklama: Karbondioksit eritrosite girer, karbonik anhidrazla bikarbonata çevrilir. Bikarbonat dışarı çıkarken klor içeri girer, hidrojen iyonunu hemoglobin tamponlar.
kod: |
  <svg viewBox="0 0 520 350">
    <defs><marker id="p7k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
    <rect x="0" y="0" width="520" height="46" fill="var(--c3-soft)"/>
    <rect x="0" y="46" width="520" height="304" fill="var(--surface-2)"/>
    <path d="M110 112 C170 92 230 118 270 118 C330 118 390 92 440 112 C520 145 510 270 435 288 C380 300 320 272 270 272 C220 272 165 300 110 288 C35 268 30 145 110 112Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="3"/>
    <g stroke="var(--ink)" stroke-width="2.4" fill="none">
      <path d="M60 32 V160" marker-end="url(#p7k)"/>
      <path d="M96 176 H190" marker-end="url(#p7k)"/>
      <path d="M160 218 H222" marker-end="url(#p7k)"/>
      <path d="M262 232 V318" marker-end="url(#p7k)" class="anim-akis" stroke-dasharray="8 6"/>
      <path d="M360 322 V240" marker-end="url(#p7k)" class="anim-akis" stroke-dasharray="8 6"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="75" y="30" font-weight="700">CO₂</text><text x="505" y="30" text-anchor="end">Doku</text>
      <text x="505" y="70" text-anchor="end">Kılcal damar, plazma</text>
      <text x="268" y="146" text-anchor="middle" font-weight="700">Eritrosit</text>
      <text x="55" y="182" font-size="15">CO₂</text>
      <text x="196" y="182">+ Hb → karbaminohemoglobin</text>
      <text x="66" y="224">CO₂ + H₂O</text><text x="190" y="208" text-anchor="middle" font-weight="700" fill="var(--c5)">CA</text>
      <text x="228" y="224">HCO₃⁻ + H⁺ (Hb tamponlar)</text>
      <text x="250" y="316" text-anchor="end">HCO₃⁻ çıkar</text><text x="372" y="316">Cl⁻ girer</text>
    </g>
  </svg>
```

### Akciğerde: CO₂ bırakılır

Akciğerde her tepkime tersine döner. Oksijen hemoglobine bağlanınca **H⁺ ayrılır** (O₂ + HHb → HbO₂ + H⁺). Plazmadan eritrosite HCO₃⁻ girer, Cl⁻ dışarı çıkar. H⁺ ile HCO₃⁻ birleşip H₂CO₃ olur, karbonik anhidraz bunu **CO₂ ve suya** ayırır. CO₂ alveole geçer. Karbaminohemoglobin de bağladığı CO₂'yi bırakır.

```karsilastir
baslik: Aynı eritrosit, iki farklı yer
sutunlar: [Dokuda, Akciğerde]
satirlar:
  - { ozellik: Hemoglobin, degerler: ["O₂ bırakır, H⁺ bağlar", "O₂ bağlar, H⁺ bırakır"] }
  - { ozellik: HCO₃⁻, degerler: [Eritrositten çıkar, Eritrosite girer] }
  - { ozellik: Cl⁻, degerler: [Eritrosite girer, Eritrositten çıkar] }
  - { ozellik: Karbonik anhidrazın yönü, degerler: ["CO₂ + H₂O → HCO₃⁻ + H⁺", "HCO₃⁻ + H⁺ → CO₂ + H₂O"] }
```

## Akciğerde yerel düzenleme

Gaz değişimi, havalanan bölgeye yeterli kan gelmesine bağlıdır. **Ventilasyon/perfüzyon oranı (V/Q)** bu uyumu gösterir. İnsan örneğinde alveolar ventilasyon 5000 mL/dk, akciğer kan akımı 6000 mL/dk'dır, oran yaklaşık **0,8** çıkar. Az oksijenli bölgede damarların büzülmesine **hipoksik vazokonstriksiyon** denir. Kan böylece iyi havalanan bölgeye yönelir.

Kanın akciğer kılcalında kalma süresi de önemlidir. Dinlenirken bu süre yaklaşık **0,75 saniyedir**. Sağlıklı akciğerde kanın PO₂'si 40'tan 100 mmHg'ya bu sürenin ilk üçte birinde (yaklaşık 0,25 saniye) ulaşır. Geriye güvenlik payı kalır. Fiziksel aktivitede temas süresi yarıya iner, ama kan yine de doyar.

Gaz geçişi yavaşsa eğri kesikli çizgideki gibi yavaş yükselir. Kan dinlenirken son anda 100 mmHg'ya yetişir, **aktivite sırasında ise yetişemez** ve yaklaşık 87 mmHg'da kalır.

```grafik
tur: cizgi
baslik: Kılcalda temas süresi ve PO₂
birim: mmHg
x: ["0 s", "0,08 s", "0,25 s", "0,37 s (aktivite)", "0,75 s (dinlenme)"]
seriler:
  - { ad: Normal geçiş, veri: [42, 87, 100, 100, 100] }
  - { ad: Yavaş geçiş, veri: [42, 55, 80, 87, 100] }
not: Değerler slayttaki eğriden yaklaşık okunmuştur.
```

## Hipoksi ve siyanoz

**Hipoksi**, dokuların yeterince oksijen alamamasıdır. Dört tipi vardır: **hipoksik, anemik, stagnant (iskemik) ve histotoksik** hipoksi.

**Siyanoz**, deri ve mukozanın pembe rengini kaybedip **mavimsi** olmasıdır. Rengi belirleyen, kılcallardaki **redükte (oksijensiz) hemoglobin** miktarıdır. Siyanozun görülmesi için 100 mL kılcal kanda **5 g'dan fazla** redükte hemoglobin bulunmalıdır.

### Normalde ne kadar redükte hemoglobin var?

```adimlar
baslik: Siyanoz eşiğini hesapla
adimlar:
  - ad: Tam doymuş kan
    metin: "100 mL kan **%100** doysaydı **20 mL** O₂ taşırdı. Alveol basıncında doygunluk %95-97'dir ve arter kanı **19 mL** O₂ taşır."
  - ad: Hemoglobinin kapasitesi
    metin: "1 g Hb 1,34 mL O₂ taşır. Başka deyişle **0,75 g Hb, 1 mL O₂** taşır."
  - ad: Arter kanındaki açık
    metin: "Arter kanı 1 mL daha O₂ alabilirdi (20 − 19). Demek ki **0,75 g** Hb redükte durumdadır."
  - ad: Venöz kandaki açık
    metin: "Venöz kan 14 mL O₂ taşır, 6 mL'lik yer boştur. 6 × 0,75 = **4,5 g** Hb redüktedir."
  - ad: Kılcaldaki ortalama
    metin: "(0,75 + 4,5) / 2 yaklaşık **2,5 g** eder. Bu, 5 g'lık eşiğin yarısıdır, o yüzden sağlıklı mukoza pembedir."
```

:::dikkat Kendine sor
Hipoksi tiplerinin hangilerinde siyanoz görülür, hangilerinde görülmez? Cevabı ararken tek soruya bak: o tipte 100 mL kılcal kanda **5 g'dan fazla redükte hemoglobin** birikebilir mi? Örneğin hemoglobini zaten çok azalmış bir hayvanda bu eşiğe ulaşmak zordur. Dokular oksijensiz kaldığı hâlde siyanoz görülmeyebilir.
:::

### Akut anoksi: zamanla yarış

Oksijen birden kesilirse hücreler belirli bir süre dayanır, sonra bozulma basamak basamak ilerler:

1. Tolere edilebilir zaman aralığı
2. Hücre işlevlerinin sınırlanması
3. Hücre işlevlerinin kaybı
4. Hücre hasarı
5. Hücre ölümü

İlk üç basamak **geri dönüşümlü (reverzibl)**, son ikisi **geri dönüşümsüzdür (irreverzibl)**.

### Dalıcı memeliler nasıl dayanır?

Dalıcı memeliler oksijensizliğe uyum sağlamıştır. **Hemoglobin ve miyoglobinleri daha fazladır**, yani oksijen depoları büyüktür. Dalarken inspirasyonu keser, ekspirasyonla akciğerlerini boşaltırlar. İkincil organlarda oksijen tüketimini azaltırlar. Bazı türler anaerobik metabolizmaya geçer.

## Solunum merkezleri

Solunumu beyin sapındaki dört bölge yönetir.

| Merkez | Yeri | Görevi |
|---|---|---|
| **Dorsal solunum grubu (DRG)** | Dorsal medulla | Temel olarak **inspirasyon** |
| **Ventral solunum grubu (VRG)** | Ventral medulla | İki evrede de etkin, esas olarak **ekspirasyon** |
| **Pnömotaksik merkez (PM)** | Ponsun rostral bölümü | İnspirasyonu **durdurur**, hacmini ve solunum sıklığını düzenler |
| **Apnöstik merkez** | Kaudal pons | İnspirasyonu sürekli **uyarır** |

DRG'den çıkan uyarılar **frenik sinirle** diyaframa gider ve inspirasyon başlar. DRG'ye gelen bilgi ise **vagus ve glossofaringeal** sinirlerle taşınır: akciğerin gerilmesi ve çevresel kemoreseptörlerin ölçtükleri bu yolla ulaşır.

### Fren ve gaz pedalı

CO₂ apnöstik merkezi uyarır, apnöstik merkez DRG'yi çalıştırır. DRG bir yandan inspirasyon kaslarını, bir yandan **pnömotaksik merkezi** uyarır. Pnömotaksik merkez ve akciğerdeki **gerilme reseptörleri** ise apnöstik merkezi baskılar. Böylece inspirasyon başladığı anda kendi frenini de devreye sokar.

```svg
baslik: Solunum merkezlerinin birbirine etkisi
aciklama: Karbondioksit apnöstik merkezi, o da dorsal solunum grubunu uyarır. Pnömotaksik merkez ve gerilme reseptörleri apnöstik merkezi baskılar.
kod: |
  <svg viewBox="0 0 520 400">
    <defs>
      <marker id="p7a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c2)"/></marker>
      <marker id="p7e" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="8" orient="auto"><path d="M5 0V10" stroke="var(--c4)" stroke-width="3"/></marker>
    </defs>
    <g stroke-width="2">
      <rect x="180" y="14" width="160" height="42" rx="21" fill="var(--c3-soft)" stroke="var(--c3)"/>
      <rect x="160" y="100" width="200" height="50" rx="12" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="160" y="200" width="200" height="56" rx="12" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="10" y="318" width="220" height="50" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/>
      <rect x="290" y="318" width="220" height="50" rx="12" fill="var(--c1-soft)" stroke="var(--c1)"/>
      <rect x="4" y="176" width="124" height="66" rx="12" fill="var(--c5-soft)" stroke="var(--c5)"/>
    </g>
    <g fill="none" stroke-width="3">
      <path d="M260 56 V92" stroke="var(--c2)" marker-end="url(#p7a)"/>
      <path d="M260 150 V192" stroke="var(--c2)" marker-end="url(#p7a)"/>
      <path d="M215 256 L145 311" stroke="var(--c2)" marker-end="url(#p7a)"/>
      <path d="M305 256 L375 311" stroke="var(--c2)" marker-end="url(#p7a)"/>
      <path d="M460 318 V125 H368" stroke="var(--c4)" stroke-dasharray="8 6" marker-end="url(#p7e)"/>
      <path d="M66 176 V125 H152" stroke="var(--c4)" stroke-dasharray="8 6" marker-end="url(#p7e)"/>
    </g>
    <g font-size="16" fill="var(--ink)" text-anchor="middle">
      <text x="260" y="41" font-weight="700">CO₂ artışı</text>
      <text x="260" y="131">Apnöstik merkez</text>
      <text x="260" y="224" font-weight="700">DRG</text><text x="260" y="246" font-size="15">inspirasyon merkezi</text>
      <text x="120" y="349">İnspirasyon kasları</text><text x="400" y="349">Pnömotaksik merkez</text>
      <text x="66" y="205" font-size="15">Akciğer gerilme</text><text x="66" y="226" font-size="15">reseptörleri</text>
      <text x="420" y="112" fill="var(--c4)" font-weight="700">baskılar</text><text x="100" y="112" fill="var(--c4)" font-weight="700">baskılar</text>
      <text x="260" y="392" font-size="15" fill="var(--ink-2)">Düz ok uyarır, kesikli çizgi baskılar</text>
    </g>
  </svg>
```

```esles
baslik: Merkezi göreviyle eşleştir
ciftler:
  - [DRG, "Diyaframı frenik sinirle çalıştırır"]
  - [VRG, Esas olarak ekspirasyondan sorumludur]
  - [Pnömotaksik merkez, İnspirasyonu durdurur]
  - [Apnöstik merkez, İnspirasyonu sürekli uyarır]
```

## Kimyasal düzenleme

Kemoreseptörler üç yerdedir: **glomus karotikum**, **glomus aortikum** ve **medulla oblongata**. Kandaki CO₂, pH ve O₂'yi izlerler. Üçüne verilen yanıt aynı güçte değildir.

- **CO₂ en güçlü uyarandır.** PaCO₂ 40'tan 70 mmHg'ya çıkınca dakika solunum hacmi birkaç litreden yaklaşık 75 L/dk'ya yükselir. Daha da artarsa solunum **azalmaya** başlar: **CO₂ narkozu**.
- **pH düşüşü** solunumu yavaşça artırır. pH 7,40'tan 7,15'e inince hacim yaklaşık 20 L/dk'ya ulaşır.
- **O₂ azalması** uzun süre belirgin yanıt doğurmaz. PaO₂ yaklaşık 50 mmHg'nın altına inince solunum hızla artar, en uçta **anoksi** vardır.

```grafik
tur: cizgi
baslik: PaCO₂ arttıkça dakika solunum hacmi
birim: L/dk
x: ["40", "50", "60", "70", "80"]
seriler:
  - { ad: Dakika solunum hacmi, veri: [5, 31, 58, 75, 70] }
not: "Yatay eksen PaCO₂ (mmHg). Değerler slayttaki eğriden yaklaşık okunmuştur."
```

## Refleksler ve hareketin etkisi

- **Akciğer gerilim refleksi (Hering-Breuer refleksi):** Akciğer gerilince inspirasyon baskılanır.
- **Koruyucu refleksler:** Hava yolunu korur.
- **Deflasyon refleksi:** Akciğer söndüğünde **iç çekme** ile derin bir soluk alınır.

Koşan dört ayaklıda solunum **adımla eş zamanlıdır**. Dörtnal koşan köpekte gövde toplandığında göğüs basıncı artar ve **ekspirasyon** olur. Gövde uzayıp gerildiğinde basınç düşer ve **inspirasyon** olur.

## Kanatlılarda solunum

Kanatlıda görev aynıdır ama yapı çok farklıdır. Trakeadan sonra bronşlar yalnızca **üç kez** dallanır: **primer, sekonder ve tersiyer bronş (parabronş)**. Gaz değişimi **parabronşlarda** yapılır. **Alveol yoktur**.

### Hava keseleri

Kuşta **9 hava kesesi** vardır: 2 servikal, 1 klaviküler, 2 kraniyal torasik, 2 kaudal torasik, 2 abdominal. Damarları çok zayıftır, bu yüzden **gaz değişimine katılmazlar**. Görevleri havayı akciğere tek yönde itmektir. Türe göre değişmekle birlikte servikal omurlar, bazı torasik omurlar, kostalar, sternum, humerus, pelvis ve femurun baş ve gövdesi, muhtemelen pektoral kaslar da bu keseler aracılığıyla havayla temas eder.

### İki döngüde tek yönlü akış

Bir yudum havanın kuşu terk etmesi **iki solunum döngüsü** sürer:

```adimlar
baslik: Kuşta bir hava paketinin yolculuğu
adimlar:
  - ad: 1. inspirasyon
    metin: "Dışarıdan giren hava **arka (posterior) hava keselerine** dolar."
  - ad: 1. ekspirasyon
    metin: "Hava arka keselerden **akciğere** geçer, parabronşlarda gaz değişimi olur."
  - ad: 2. inspirasyon
    metin: "Hava akciğerden **ön (anterior) hava keselerine** geçer."
  - ad: 2. ekspirasyon
    metin: "Hava ön keselerden **dışarı** atılır."
```

Hava akciğerden hem inspirasyonda hem ekspirasyonda geçer ve hep **aynı yönde** akar. Memelide ise hava alveole girer ve aynı yoldan geri çıkar.

```sirala
baslik: Kuşta havanın yolunu sırala
ogeler: [Trakea, Arka hava keseleri, Akciğer (parabronşlar), Ön hava keseleri, Trakeadan dışarı]
```

## Balıklarda solunum

Balığın işi daha zordur, çünkü suda çok az oksijen çözünür.

| Ortam | Sıcaklık | O₂ | CO₂ |
|---|---|---|---|
| Kısmi basınç (hava) | | 155 mmHg | 3 mmHg |
| Hava | 10 °C | 210 mL/L | 4,4 mL/L |
| Su | 10 °C | **7,7 mL/L** | 4,7 mL/L |
| Hava | 40 °C | 210 mL/L | 4,4 mL/L |
| Su | 40 °C | **4,7 mL/L** | 2,1 mL/L |

Su ısındıkça tuttuğu oksijen azalır. 10 °C'de litrede 7,7 mL olan oksijen, 40 °C'de 4,7 mL'ye iner. Havadaki derişim ise sıcaklıkla değişmez.

### Suyu solungaçtan geçirmek

Balık suyu iki aşamalı bir pompayla hareket ettirir:

1. **Ağız açık, operkulum kapalı:** Ağız ve solungaç boşluğunun hacmi artar, su içeri girer.
2. **Ağız kapalı, operkulum açık:** Hacim azalır, su solungaç yaprakları arasından dışarı itilir.

Solungaç yapraklarının üzerindeki **lamellerde** su ile kan **ters yönde** akar. Böylece kan, solungacı terk ederken en oksijenli suyla karşılaşır ve suyun son durumundan daha yüksek PO₂'ye ulaşabilir.

```svg
baslik: Solungaçta ters akım (200 g alabalık)
aciklama: Su bir yönde akarken PO2'si 150'den 80,3 mmHg'ya düşer. Kan ters yönde akarken PO2'si 30'dan 99,8 mmHg'ya çıkar.
kod: |
  <svg viewBox="0 0 520 230">
    <defs>
      <marker id="p7s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c5)"/></marker>
      <marker id="p7b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker>
    </defs>
    <rect x="10" y="30" width="500" height="66" rx="12" fill="var(--c5-soft)"/>
    <rect x="10" y="126" width="500" height="66" rx="12" fill="var(--c4-soft)"/>
    <rect x="10" y="100" width="500" height="22" rx="4" fill="var(--surface-2)" stroke="var(--line)"/>
    <path d="M160 82 H355" stroke="var(--c5)" stroke-width="5" stroke-dasharray="12 9" class="anim-akis" marker-end="url(#p7s)"/>
    <path d="M360 142 H165" stroke="var(--c4)" stroke-width="5" stroke-dasharray="12 9" class="anim-akis" marker-end="url(#p7b)"/>
    <g font-size="16" fill="var(--ink)">
      <text x="22" y="69" font-weight="700">150 mmHg</text><text x="498" y="69" text-anchor="end" font-weight="700">80,3 mmHg</text><text x="260" y="58" text-anchor="middle">Su, 40 mL/dk</text>
      <text x="22" y="165" font-weight="700">99,8 mmHg</text><text x="498" y="165" text-anchor="end" font-weight="700">30 mmHg</text><text x="260" y="176" text-anchor="middle">Kan, 4 mL/dk</text>
      <text x="260" y="117" text-anchor="middle" font-size="15">O₂ sudan kana geçer</text>
      <text x="260" y="218" text-anchor="middle" font-size="15" fill="var(--ink-2)">Kan, suyun çıkış değerinden daha yüksek PO₂'ye ulaşır</text>
    </g>
  </svg>
```

| | İnsan akciğeri (70 kg) | Alabalık solungacı (200 g) |
|---|---|---|
| Solunum frekansı | 14/dk | 75/dk |
| Ventilasyon | 7000 mL/dk (alveolar 5000) | 40 mL/dk su |
| Kan akımı | 6000 mL/dk | 4 mL/dk |
| Ventilasyon / perfüzyon | **0,8** | **10** |

Su az oksijen taşıdığı için alabalık, her mL kana karşılık **10 mL su** geçirmek zorundadır. İnsanda bu oran 1'in altındadır. Alabalık bu yolla dakikada 0,13 mL oksijen alır.

:::ozet Bölümün özü
Oksijenin %98'i hemoglobinle, CO₂'nin %90'ı bikarbonat olarak taşınır. pH düşmesi, CO₂, ısı ve 2,3-BPG artışı eğriyi sağa kaydırır. Siyanoz için 100 mL kılcal kanda 5 g'dan çok redükte Hb gerekir. DRG inspirasyonu, VRG ekspirasyonu yönetir. En güçlü kimyasal uyaran CO₂'dir. Kuşta hava iki döngüde tek yönde, balıkta su kana ters yönde akar.
:::
