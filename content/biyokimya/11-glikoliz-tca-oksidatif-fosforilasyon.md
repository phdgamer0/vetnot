---
baslik: Glikoliz, TCA döngüsü ve oksidatif fosforilasyon
ozet: Glikozun piruvata, piruvatın asetil-KoA'ya, oradan CO₂, su ve ATP'ye giden yolu; denetim noktaları, enerji hesabı ve glioksalat döngüsü.
grup: Karbonhidrat metabolizması
sure: 38
slaytlar: "408-427"
hedefler:
  - Glikolizin üç evresini ve on basamağını açıklayabilmek
  - Glikolizi düzenleyen üç enzimi inhibitörleriyle yazabilmek
  - Piruvatın oksijenli ve oksijensiz ortamdaki yollarını ayırt edebilmek
  - TCA döngüsünün ürünlerini ve bir mol glikozun ATP kazancını hesaplayabilmek
  - Elektron taşıma zinciri ile ATP sentazın ilişkisini anlatabilmek
---

## Glikoliz: enerjinin ilk basamağı

Glikoliz, karbonhidratlardan metabolik enerji elde etmenin ilk basamağıdır. Glikoz bir dizi tepkimeyle **piruvata** dönüşür, bu sırada **ATP** üretilir. Doğada en bol bulunan glikoz hemen hemen bütün canlılar için enerji kaynağıdır; bu yüzden glikoliz de yaygın bir yoldur.

Dört özelliğini akılda tut:

- Tümü **sitozolde** gerçekleşir.
- **Oksijen kullanmaz**, yani anaerob bir yoldur.
- Yola 6 karbonlu heksozlar girer.
- Ara ürünlerin tümü **fosforillenmiştir**.

Oksijen glikolizin kendisini değil, ürününün *sonrasını* belirler. Oksijen yeterliyse piruvat mitokondriye girer, CO₂ ve H₂O'ya kadar oksitlenir. Yetersizse piruvat laktata dönüşür. Bazı anaerob organizmalar ise etanol üretir; bu olaya **fermentasyon** denir.

## Glikolizin üç evresi

```svg
baslik: "Glikolizin on basamağı"
aciklama: "Üst yarıda 2 ATP harcanır, alt yarıda her basamak iki kez döner ve 4 ATP ile 2 NADH kazanılır."
kod: |
  <svg viewBox="0 0 430 974"><rect x="94.0" y="6" width="236" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">6C</text>
  <line x1="212" y1="62" x2="212.0" y2="115.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,124.0 206.5,115.0 217.5,115.0" fill="var(--accent)"/>
  <text x="198" y="98" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">heksokinaz</text>
  <path d="M 262 74 C 198 76, 198 110, 254 112" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,112.5 253.0,118.0 253.0,107.0" fill="var(--c4)"/>
  <text x="268" y="78" text-anchor="start" font-size="16" fill="var(--ink)">ATP</text>
  <text x="268" y="118" text-anchor="start" font-size="16" fill="var(--ink)">ADP</text>
  <rect x="94.0" y="126" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz-6-fosfat</text>
  <line x1="212" y1="164" x2="212.0" y2="193.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,202.0 206.5,193.0 217.5,193.0" fill="var(--accent)"/>
  <text x="198" y="188" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">fosfoglikoz izomeraz</text>
  <rect x="94.0" y="204" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="228" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fruktoz-6-fosfat</text>
  <line x1="212" y1="242" x2="212.0" y2="295.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,304.0 206.5,295.0 217.5,295.0" fill="var(--accent)"/>
  <text x="198" y="278" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">fosfofruktokinaz</text>
  <path d="M 262 254 C 198 256, 198 290, 254 292" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,292.5 253.0,298.0 253.0,287.0" fill="var(--c4)"/>
  <text x="268" y="258" text-anchor="start" font-size="16" fill="var(--ink)">ATP</text>
  <text x="268" y="298" text-anchor="start" font-size="16" fill="var(--ink)">ADP</text>
  <rect x="94.0" y="306" width="236" height="54" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="212.0" y="330" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fruktoz-1,6-bisfosfat</text><text x="212.0" y="350" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">6C, ikiye bölünür</text>
  <line x1="212" y1="362" x2="212.0" y2="403.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,412.0 206.5,403.0 217.5,403.0" fill="var(--accent)"/>
  <text x="198" y="382" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">aldolaz, trioz fosfat</tspan><tspan x="198" dy="19">izomeraz</tspan></text>
  <rect x="94.0" y="414" width="236" height="74" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="212.0" y="438" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700"><tspan x="212.0" dy="0">Gliseraldehit-3-fosfat</tspan><tspan x="212.0" dy="20">(2)</tspan></text><text x="212.0" y="478" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">3C</text>
  <line x1="212" y1="490" x2="212.0" y2="543.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,552.0 206.5,543.0 217.5,543.0" fill="var(--accent)"/>
  <text x="198" y="516" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">gliseraldehit-3-P</tspan><tspan x="198" dy="19">dehidrojenaz</tspan></text>
  <path d="M 262 502 C 198 504, 198 538, 254 540" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,540.5 253.0,546.0 253.0,535.0" fill="var(--c4)"/>
  <text x="268" y="506" text-anchor="start" font-size="16" fill="var(--ink)">NAD⁺ + Pᵢ</text>
  <text x="268" y="546" text-anchor="start" font-size="16" fill="var(--ink)">NADH + H⁺</text>
  <rect x="94.0" y="554" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="578" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">1,3-bisfosfogliserat (2)</text>
  <line x1="212" y1="592" x2="212.0" y2="645.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,654.0 206.5,645.0 217.5,645.0" fill="var(--accent)"/>
  <text x="198" y="628" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">fosfogliserat kinaz</text>
  <path d="M 262 604 C 198 606, 198 640, 254 642" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,642.5 253.0,648.0 253.0,637.0" fill="var(--c4)"/>
  <text x="268" y="608" text-anchor="start" font-size="16" fill="var(--ink)">ADP</text>
  <text x="268" y="648" text-anchor="start" font-size="16" fill="var(--ink)">ATP</text>
  <rect x="94.0" y="656" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="680" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">3-fosfogliserat (2)</text>
  <line x1="212" y1="694" x2="212.0" y2="723.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,732.0 206.5,723.0 217.5,723.0" fill="var(--accent)"/>
  <text x="198" y="718" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">fosfogliserat mutaz</text>
  <rect x="94.0" y="734" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="758" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2-fosfogliserat (2)</text>
  <line x1="212" y1="772" x2="212.0" y2="801.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,810.0 206.5,801.0 217.5,801.0" fill="var(--accent)"/>
  <text x="198" y="796" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">enolaz</text>
  <line x1="215" y1="785" x2="253.0" y2="788.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,789.0 252.6,793.7 253.5,782.8" fill="var(--c4)"/>
  <text x="268" y="794" text-anchor="start" font-size="16" fill="var(--ink)">H₂O</text>
  <rect x="94.0" y="812" width="236" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="836" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fosfoenolpiruvat (2)</text>
  <line x1="212" y1="850" x2="212.0" y2="903.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,912.0 206.5,903.0 217.5,903.0" fill="var(--accent)"/>
  <text x="198" y="886" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">piruvat kinaz</text>
  <path d="M 262 862 C 198 864, 198 898, 254 900" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,900.5 253.0,906.0 253.0,895.0" fill="var(--c4)"/>
  <text x="268" y="866" text-anchor="start" font-size="16" fill="var(--ink)">ADP</text>
  <text x="268" y="906" text-anchor="start" font-size="16" fill="var(--ink)">ATP</text>
  <rect x="94.0" y="914" width="236" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="938" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Piruvat (2)</text><text x="212.0" y="958" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">3C</text></svg>
```

### Aktivasyon

Glikoz önce harcama ister. **Heksokinaz** hücreye giren glikozu ATP ile fosforlar, glikoz-6-fosfat oluşur. Fosfoglikoz izomeraz bunu fruktoz-6-fosfata çevirir. **Fosfofruktokinaz** ikinci bir ATP harcayarak **fruktoz-1,6-bisfosfatı** yapar. Bu evrede 2 ATP gider.

### İkiye bölünme

**Aldolaz**, altı karbonlu fruktoz-1,6-bisfosfatı üçer karbonlu iki parçaya ayırır: **dihidroksiaseton fosfat** ve **gliseraldehit-3-fosfat**. Sonraki basamaklara yalnız gliseraldehit-3-fosfat girebilir. **Trioz fosfat izomeraz** dihidroksiaseton fosfatı da ona çevirir. Böylece 1 mol glikozdan **2 mol gliseraldehit-3-fosfat** elde edilir; bundan sonraki her basamak iki kez döner.

### Oksidasyon

**Gliseraldehit-3-fosfat dehidrojenaz**, molekülü oksitlerken NAD⁺'yi NADH'ye çevirir ve inorganik fosfatı bağlar; 1,3-bisfosfogliserat oluşur. **Fosfogliserat kinaz** buradaki fosfatı ADP'ye aktarır, ilk ATP kazanılır. Fosfogliserat mutaz fosfatın yerini değiştirir, **enolaz** su ayırarak fosfoenolpiruvatı yapar. **Piruvat kinaz** son fosfatı ADP'ye verir; ikinci ATP ve piruvat oluşur.

| Kalem | Hesap | Sonuç |
|---|---|---|
| Harcanan ATP | Heksokinaz + fosfofruktokinaz | 2 |
| Üretilen ATP | 2 basamak × 2 | 4 |
| Net ATP | 4 − 2 | **2** |
| NADH | 1 basamak × 2 | **2** |

```sirala
baslik: Glikolizin duraklarını sırala
ogeler: [Glikoz, Glikoz-6-fosfat, Fruktoz-6-fosfat, "Fruktoz-1,6-bisfosfat", Gliseraldehit-3-fosfat, Fosfoenolpiruvat, Piruvat]
```

### Üç denetim noktası

Glikoliz sıkı denetlenir. Denetleyen üç enzimin üçü de geri dönüşsüz basamaklarda çalışır; bunlar glikoneojenezin ayrı enzimle aştığı basamaklardır.

| Enzim | Yaptığı iş | İnhibitörü |
|---|---|---|
| Heksokinaz | Glikoz → glikoz-6-fosfat | Glikoz-6-fosfat |
| Fosfofruktokinaz | Fruktoz-6-fosfat → fruktoz-1,6-bisfosfat | ATP, sitrat |
| Piruvat kinaz | Fosfoenolpiruvat → piruvat + ATP | ATP, asetil-KoA, alanin |

**En kritik kontrol noktası fosfofruktokinazdır.** İnhibitörlere bakınca mantık görünür: heksokinaz kendi ürünüyle, ötekiler ise yolun ilerisindeki bolluk işaretleriyle yavaşlar. ATP yeterliyse, sitrat ve asetil-KoA birikmişse daha çok glikoz yakmaya gerek yoktur.

## Piruvat: yolların kesiştiği nokta

Piruvat; karbonhidrat, yağ ve protein metabolizmasının kesiştiği kavşaktır. Sitoplazmada hem glikozun parçalanmasıyla hem de alanin gibi amino asitlerin yıkımıyla oluşur.

```svg
baslik: "Piruvat bir kavşaktır"
aciklama: "Oksijen durumu ve organizma, piruvatın hangi yola gireceğini belirler."
kod: |
  <svg viewBox="0 0 450 432"><rect x="140" y="150" width="170" height="52" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><text x="225.0" y="182" text-anchor="middle" font-size="19" fill="var(--ink)" font-weight="700">Piruvat</text>
  <rect x="6" y="20" width="140" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="76.0" y="44" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text><text x="76.0" y="64" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glikoliz</text>
  <rect x="304" y="20" width="140" height="54" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="374.0" y="44" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Alanin</text><text x="374.0" y="64" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">transaminasyon</text>
  <line x1="100" y1="76" x2="169.5" y2="141.8" stroke="var(--c1)" stroke-width="2.5"/><polygon points="176.0,148.0 165.7,145.8 173.2,137.8" fill="var(--c1)"/>
  <line x1="290" y1="148" x2="334.8" y2="85.3" stroke="var(--c6)" stroke-width="2.2"/><polygon points="340.0,78.0 339.2,88.5 330.3,82.1" fill="var(--c6)"/>
  <line x1="326" y1="78" x2="279.4" y2="140.8" stroke="var(--c6)" stroke-width="2.2"/><polygon points="274.0,148.0 275.0,137.5 283.8,144.1" fill="var(--c6)"/>
  <rect x="6" y="280" width="140" height="56" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="76.0" y="304" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Laktat</text><text x="76.0" y="324" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">oksijensiz, kas</text>
  <rect x="156" y="280" width="138" height="56" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="225.0" y="304" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text><text x="225.0" y="324" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">oksijenli</text>
  <rect x="304" y="280" width="140" height="56" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="374.0" y="304" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Oksaloasetat</text><text x="374.0" y="324" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">glikoneojenez</text>
  <line x1="176" y1="204" x2="102.6" y2="271.9" stroke="var(--c4)" stroke-width="2.5"/><polygon points="96.0,278.0 98.9,267.9 106.3,275.9" fill="var(--c4)"/>
  <line x1="225" y1="204" x2="225.0" y2="269.0" stroke="var(--c2)" stroke-width="2.5"/><polygon points="225.0,278.0 219.5,269.0 230.5,269.0" fill="var(--c2)"/>
  <line x1="274" y1="204" x2="345.5" y2="271.8" stroke="var(--c3)" stroke-width="2.5"/><polygon points="352.0,278.0 341.7,275.8 349.3,267.8" fill="var(--c3)"/>
  <text x="126" y="234" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">LDH</text>
  <text x="219" y="252" text-anchor="end" font-size="15.5" fill="var(--ink-2)" font-style="italic">PDH</text>
  <text x="326" y="232" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">karboksilaz</text>
  <rect x="6" y="120" width="112" height="60" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="62.0" y="146" text-anchor="middle" font-size="15.5" fill="var(--ink)" font-weight="700">Etanol + CO₂</text><text x="62.0" y="166" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">maya</text>
  <line x1="138" y1="166" x2="129.5" y2="163.0" stroke="var(--c5)" stroke-width="2.5"/><polygon points="121.0,160.0 131.3,157.8 127.7,168.2" fill="var(--c5)"/>
  <rect x="156" y="382" width="138" height="42" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="225.0" y="408" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">TCA döngüsü</text>
  <line x1="225" y1="338" x2="225.0" y2="371.0" stroke="var(--c2)" stroke-width="2.5"/><polygon points="225.0,380.0 219.5,371.0 230.5,371.0" fill="var(--c2)"/></svg>
```

**Oksijenli ortamda** piruvat dehidrojenaz kompleksi piruvatı **asetil-KoA**'ya çevirir; NADH kazanılır, CO₂ ayrılır. Piruvat karboksilaz ise HCO₃⁻ ve ATP kullanarak **oksaloasetat** yapar; bu madde TCA döngüsüne ya da glikoneojeneze gider. Transaminasyonla piruvattan **alanin** de oluşabilir.

### Oksijensiz ortamda iki yol

```karsilastir
baslik: Piruvatın anaerobik akıbeti
sutunlar: [Alkolik fermentasyon, Laktat oluşumu]
satirlar:
  - { ozellik: Nerede?, degerler: ["Maya ve bazı mikroorganizmalar", "İskelet kası"] }
  - { ozellik: Enzimler, degerler: ["Piruvat dekarboksilaz, alkol dehidrojenaz", "Laktat dehidrojenaz"] }
  - { ozellik: Ara ürün, degerler: [Asetaldehit, Yok] }
  - { ozellik: Son ürün, degerler: ["2 etanol + 2 CO₂", "2 laktat"] }
  - { ozellik: Glikoz başına ATP, degerler: ["2", "2"] }
```

İki yolun ortak yanı, glikolizde oluşan NADH'yi yeniden **NAD⁺**'ye çevirmeleridir. Glikolizin sürmesi için NAD⁺ gerekir; oksijen olmayınca bu yenilenme piruvat üzerinden sağlanır.

Ağır egzersizden sonra anaerob laktat birikmesine bağlı kas ağrısı oluşabilir; laktata bu nedenle "kas zehri" de denir.

![İskelet kası: yoğun çalışmada laktat üretir](ikon/biyo-iskelet-kasi.svg)

## Asetil-KoA'nın yolları

Asetil-KoA'ya yalnız glikozdan değil, yağ asitlerinin β-oksidasyonundan ve amino asitlerden de ulaşılır. Buradan dört yöne gidebilir: sitrik asit döngüsünde yakılır, keton cisimlerine, kolesterole ya da NADPH ve ATP harcanarak yeniden yağ asidine çevrilir. Keton cismi ile asetil-KoA arasındaki dönüşüm iki yönlüdür; keton cismini yakan doku onu tekrar asetil-KoA'ya çevirir.

## Sitrik asit döngüsü (TCA, Krebs döngüsü)

Bu döngü karbonhidrat, yağ asidi ve amino asit yıkımının **son oksidatif basamağıdır**. Adı üstünde, başladığı maddeyle biter: oksaloasetat harcanır ve sonunda yeniden oluşur.

```dongu
baslik: Sitrik asit döngüsü
merkez: Mitokondri
dugumler:
  - { ad: Sitrat, not: "Asetil-KoA + oksaloasetat + H₂O. Kondenzasyon, enzim sitrat sentaz; KoA-SH ayrılır." }
  - { ad: İzositrat, not: "Akonitaz önce su ayırır (cis-akonitat), sonra yeniden ekler." }
  - { ad: α-ketoglutarat, not: "İzositrat dehidrojenaz. Oksidatif dekarboksilasyon: 1 NADH kazanılır, ilk CO₂ ayrılır." }
  - { ad: Süksinil-KoA, not: "α-ketoglutarat dehidrojenaz kompleksi. 1 NADH kazanılır, ikinci CO₂ ayrılır." }
  - { ad: Süksinat, not: "Süksinil-KoA sentetaz. Substrat düzeyinde fosforilasyonla 1 GTP oluşur." }
  - { ad: Fumarat, not: "Süksinat dehidrojenaz. 1 FADH₂ kazanılır." }
  - { ad: Malat, not: "Fumaraz su ekler." }
  - { ad: Oksaloasetat, not: "Malat dehidrojenaz. 1 NADH kazanılır; döngü yeniden başlar." }
```

Bir asetil-KoA için döngü **3 NADH, 1 FADH₂, 1 GTP ve 2 CO₂** verir. Bir glikozdan iki asetil-KoA geldiği için bu sayılar ikiyle çarpılır.

```karsilastir
baslik: Glikoliz ve TCA döngüsü
sutunlar: [Glikoliz, TCA döngüsü]
satirlar:
  - { ozellik: Biçim, degerler: [Doğrusal, Dairesel] }
  - { ozellik: Ortam, degerler: [Anaerob, Aerob] }
  - { ozellik: Yer, degerler: [Sitozol, Mitokondri] }
  - { ozellik: Giren, degerler: ["Heksoz (6C)", "Asetil-KoA (2C)"] }
```

### Döngü yalnız yakmaz, malzeme de verir

TCA ara ürünleri başka sentezlerin ön maddesidir:

| Çıkış noktası | Yapılan madde |
|---|---|
| Piruvat | Karbonhidratlar; alanin, valin, lösin |
| Asetil-KoA | Steroidler, yağ asitleri |
| α-ketoglutarat (2-oksoglutarat) | Glutamat üzerinden pürin nükleotidleri |
| Süksinil-KoA | Porfirinler |
| Oksaloasetat | Aspartat üzerinden pirimidin nükleotidleri |

## Bir mol glikozun enerji bilançosu

NADH ve FADH₂ enerjiyi elektron olarak taşır. Bunların oksidatif fosforilasyonla ATP karşılığı şöyledir: 1 mol NADH **3 ATP**, 1 mol FADH₂ **2 ATP**. 1 mol GTP de 1 ATP'ye eşittir. Bunlar slaytlarda kullanılan eski katsayılardır; güncel kaynaklarda NADH ve FADH₂ için daha düşük değerler, dolayısıyla 38'den küçük bir toplam görebilirsin.

| Evre | Ürün | ATP |
|---|---|---|
| Glikoliz | 2 ATP | 2 |
| Glikoliz | 2 NADH × 3 | 6 |
| Piruvat → asetil-KoA | 2 NADH × 3 | 6 |
| TCA | 6 NADH × 3 | 18 |
| TCA | 2 FADH₂ × 2 | 4 |
| TCA | 2 GTP × 1 | 2 |
| **Toplam** | | **38** |

ATP'nin hidrolizinde standart koşullarda yaklaşık **7,3 kcal/mol** enerji açığa çıkar.

```widget
ad: biyokimya/AtpBilancosu
```

## Oksidatif fosforilasyon

Oksidatif fosforilasyon oksijenli solunumun **son evresidir**. Glikoliz ve Krebs döngüsünde NADH ile FADH₂'ye aktarılan hidrojenler, mitokondrinin **iç zarındaki** elektron taşıma sisteminden (ETS) geçer. Sonda oksijenle birleşip su oluşturur; bu geçişte açığa çıkan enerjiyle ATP yapılır.

```svg
baslik: "Elektron taşıma zinciri ve ATP sentaz"
aciklama: "Elektronlar oksijene akarken H⁺ dışarı pompalanır; geri dönen H⁺ ATP sentazı çalıştırır."
kod: |
  <svg viewBox="0 0 450 342"><text x="8" y="24" text-anchor="start" font-size="16" fill="var(--ink)" font-weight="700">Zarlar arası boşluk</text>
  <text x="8" y="330" text-anchor="start" font-size="16" fill="var(--ink)" font-weight="700">Matriks</text>
  <rect x="0" y="120" width="450" height="90" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/>
  <text x="446" y="226" text-anchor="end" font-size="15" fill="var(--ink-2)">iç zar</text>
  <rect x="20" y="112" width="46" height="106" rx="12" fill="var(--c4)" /><circle cx="43.0" cy="166" r="15" fill="var(--surface)"/><text x="43" y="172" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">I</text>
  <rect x="84" y="150" width="40" height="68" rx="12" fill="var(--c4)" /><circle cx="104.0" cy="184" r="15" fill="var(--surface)"/><text x="104" y="190" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">II</text>
  <rect x="146" y="112" width="46" height="106" rx="12" fill="var(--c4)" /><circle cx="169.0" cy="166" r="15" fill="var(--surface)"/><text x="169" y="172" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">III</text>
  <rect x="222" y="112" width="46" height="106" rx="12" fill="var(--c4)" /><circle cx="245.0" cy="166" r="15" fill="var(--surface)"/><text x="245" y="172" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">IV</text>
  <rect x="190" y="98" width="38" height="20" rx="9" fill="var(--c1)"/>
  <text x="209" y="92" text-anchor="middle" font-size="15" fill="var(--ink)">sit c</text>
  <rect x="350" y="112" width="40" height="106" rx="10" fill="var(--c5)"/>
  <circle cx="370" cy="244" r="34" fill="var(--c5)"/>
  <circle cx="370" cy="244" r="25" fill="var(--surface)"/>
  <text x="370" y="241" text-anchor="middle" font-size="15" fill="var(--ink)" font-weight="700">ATP</text>
  <text x="370" y="257" text-anchor="middle" font-size="15" fill="var(--ink)">sentaz</text>
  <line x1="43" y1="108" x2="43.0" y2="67.0" stroke="var(--c6)" stroke-width="3" class="anim-akis"/><polygon points="43.0,58.0 48.5,67.0 37.5,67.0" fill="var(--c6)"/>
  <text x="43" y="50" text-anchor="middle" font-size="16" fill="var(--c6)" font-weight="700">H⁺</text>
  <line x1="169" y1="108" x2="169.0" y2="67.0" stroke="var(--c6)" stroke-width="3" class="anim-akis"/><polygon points="169.0,58.0 174.5,67.0 163.5,67.0" fill="var(--c6)"/>
  <text x="169" y="50" text-anchor="middle" font-size="16" fill="var(--c6)" font-weight="700">H⁺</text>
  <line x1="245" y1="108" x2="245.0" y2="67.0" stroke="var(--c6)" stroke-width="3" class="anim-akis"/><polygon points="245.0,58.0 250.5,67.0 239.5,67.0" fill="var(--c6)"/>
  <text x="245" y="50" text-anchor="middle" font-size="16" fill="var(--c6)" font-weight="700">H⁺</text>
  <path d="M 262 44 C 310 30, 366 34, 369 96" fill="none" stroke="var(--c6)" stroke-width="3" class="anim-akis"/><polygon points="370.0,108.0 364.2,99.2 375.2,98.8" fill="var(--c6)"/>
  <text x="320" y="28" text-anchor="middle" font-size="15" fill="var(--c6)" font-weight="700">H⁺ geri döner</text>
  <text x="43" y="252" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">NADH</text>
  <text x="43" y="271" text-anchor="middle" font-size="15" fill="var(--ink)">→ NAD⁺</text>
  <text x="112" y="252" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">FADH₂</text>
  <text x="112" y="271" text-anchor="middle" font-size="15" fill="var(--ink)">→ FAD</text>
  <text x="236" y="252" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">½ O₂ + 2 H⁺</text>
  <text x="236" y="271" text-anchor="middle" font-size="16" fill="var(--ink)">→ H₂O</text>
  <line x1="245" y1="238" x2="245.0" y2="230.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="245.0,221.0 250.5,230.0 239.5,230.0" fill="var(--ink-2)"/>
  <line x1="43" y1="238" x2="43.0" y2="230.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="43.0,221.0 48.5,230.0 37.5,230.0" fill="var(--ink-2)"/>
  <line x1="104" y1="238" x2="104.0" y2="230.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="104.0,221.0 109.5,230.0 98.5,230.0" fill="var(--ink-2)"/>
  <text x="370" y="300" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="700">ADP + Pᵢ → ATP</text></svg>
```

Olay iki parçadan oluşur ve ikisi mitokondri taşıyan bütün hücrelerde birlikte yürür.

**Elektron taşıma zinciri.** NADH elektronlarını I. komplekse, FADH₂ II. komplekse verir. Elektronlar III. komplekse, sitokrom c ile IV. komplekse geçer. IV. komplekste ½ O₂, iki elektron ve iki H⁺ birleşir: **H₂O** oluşur. Bu akış sırasında I, III ve IV. kompleksler matriksten zarlar arası boşluğa **H⁺** çıkarır. II. kompleks H⁺ pompalamaz; FADH₂'nin NADH'den daha az ATP kazandırması bununla uyumludur.

**ATP sentaz.** Dışarıda biriken H⁺, iç zara yapışık olan ve matrikse doğru uzanan ATP sentaz kompleksinin içinden geri döner. Bu akış ADP ile fosfatın birleşmesini sağlar.

Zarların özellikleri de işe uygundur. Dış zar özel **porlar** taşır; pek çok iyon ve küçük molekül buradan geçebilir. İç zar ise zincirin ve ATP sentazın yeridir.

### ATP yapmanın yolları

- **Oksidatif fosforilasyon:** aerobik solunumda, elektron taşıma zinciriyle.
- **Substrat düzeyinde fosforilasyon:** glikoliz ve Krebs döngüsünde, fosfat taşıyan bir substratın fosfatını ADP'ye aktarmasıyla.
- **Fotofosforilasyon:** fotosentezde, bitkilerin ışık enerjisini kimyasal enerjiye çevirmesiyle.

**Kemofosforilasyon** ise kemosentez yapan bakterilerde görülür; bunlar organik besin üretmek için güneş ışığı yerine kimyasal maddeleri enerji kaynağı olarak kullanır.

## Glioksalat döngüsü

Glioksalat döngüsü TCA döngüsünün değişmiş biçimidir. Bitkilerde **lipidlerin karbonhidrata dönüşmesini** sağlar; bitki tohumlarının ve mikroorganizmaların gelişmesinde önemlidir.

İki özel enzimi vardır: **izositrat liyaz** ve **malat sentetaz**. Hayvanlarda bulunmazlar. Bitkide **glioksizom** denen organellerdedirler.

```akis
baslik: Glioksalat döngüsünün kısa yolu
yon: dikey
dugumler:
  - ad: Asetil-KoA + oksaloasetat
    ok: sitrat sentaz
  - ad: Sitrat → izositrat
    ok: "izositrat liyaz: süksinat ayrılır"
  - ad: Glioksalat
    ok: "malat sentetaz: ikinci asetil-KoA"
  - ad: Malat
    ok: malat dehidrojenaz
  - ad: Oksaloasetat
    not: Yeni bir asetil-KoA ile döngüyü başlatır
```

Kısa yolun kazancı şudur: TCA döngüsünün CO₂ çıkan iki basamağı atlanır, karbon yitirilmez. **2 mol asetil-KoA** kullanılır, **1 mol süksinat** oluşur ve başka sentezlerde kullanılır.

:::dikkat Hayvanda bu kısa yol yok
İzositrat liyaz ve malat sentetaz hayvanda bulunmadığı için asetil-KoA bu yolla karbonhidrata çevrilemez. Yağın gliserol kısmı ise glikoneojeneze girebilir.
:::

:::ozet Bölüm özeti
Glikoliz sitozolde glikozu 2 piruvata çevirir; net 2 ATP ve 2 NADH kazandırır, denetimi fosfofruktokinazda yoğunlaşır. Oksijen varsa piruvat asetil-KoA olup TCA'ya girer, yoksa laktata döner. Solunum zinciriyle birlikte 1 mol glikoz 38 mol ATP verir.
:::
