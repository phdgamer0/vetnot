---
baslik: Glikoneojenez, glikojen ve pentoz fosfat yolu
ozet: Karaciğerin kana glikoz verme yolları, Cori ve glikoz-alanin döngüleri, pentoz fosfat yolu ile glutatyon, glukuronat ve glikojen metabolizması.
grup: Karbonhidrat metabolizması
sure: 45
slaytlar: "365-404"
hedefler:
  - Kana glikoz sağlayan üç hepatik mekanizmayı açıklayabilmek
  - Glikoneojenezin glikolizden ayrıldığı basamakları enzimleriyle yazabilmek
  - Cori ve glikoz-alanin döngülerini karşılaştırabilmek
  - Pentoz fosfat yolunun ürünlerini ve G6PD eksikliğinin sonucunu açıklayabilmek
  - Glikojenez ve glikojenolizin basamaklarını enzimleriyle sıralayabilmek
---

## Kana glikoz sağlayan karaciğer mekanizmaları

Kan şekeri düştüğünde karaciğer üç yoldan glikoz verir:

1. **Glikojenoliz:** karaciğer glikojeninin glikoza kadar parçalanması.
2. **Bazı monosakkaritlerin glikoza çevrilmesi:** mannoz, fruktoz, galaktoz.
3. **Glikoneojenez:** karbonhidrat olmayan maddelerden glikoz yapımı.

:::onemli Karaciğer glikojeni kana, kas glikojeni kasa çalışır
Karaciğer glikojeninin son ürünü **glikozdur**. Kas glikojeninin son ürünü ise **piruvat veya laktattır**. Kasta glikoz-6-fosfataz bulunmadığı için kas, glikojeninden kana glikoz veremez.
:::

### Diğer monosakkaritler glikoza nasıl döner?

**Mannoz** heksokinaz ve ATP ile mannoz-6-fosfat olur. Fosfomannoz izomeraz bunu fruktoz-6-fosfata çevirir; molekül böylece glikolizin ortak yoluna katılır. Mannoz-6-fosfat ayrıca mannoz-1-fosfat üzerinden GTP ile GDP-mannoza gider; bundan fukoz ve glikoproteinler yapılır.

**Pentozlar** önce fosforlanır, heksozlara çevrilir, sonra glikolitik yola girerek glikoza dönüşür.

**Galaktozun** yolu daha uzundur ve UDP'li ara ürünlerden geçer:

```akis
baslik: Galaktozdan UDP-glikoza
yon: dikey
dugumler:
  - ad: Galaktoz
    ok: "galaktokinaz: ATP → ADP"
  - ad: Galaktoz-1-fosfat
    ok: "galaktoz-1-P üridil transferaz: UDP-glikoz alır, glikoz-1-P verir"
  - ad: UDP-galaktoz
    not: Laktoz ve glukokonjugat yapımına da girebilir
    ok: "UDP-galaktoz 4-epimeraz"
  - ad: UDP-glikoz
    not: Glikojen sentezine katılır
```

:::klinik Galaktozemi
**Galaktoz-1-fosfat üridil transferazın** doğuştan yokluğunda görülür. Galaktoz-1-fosfat birikir, fosforu bağladığı için hücrede **ATP tükenir**; karaciğer, böbrek ve beyin için çok toksiktir. Biriken galaktoz da aldoz redüktazla **galaktikole** çevrilir.

Belirtiler süt alındıktan birkaç gün sonra başlar ve ilerler: kusma, ishal, sarılık, ağır karaciğer bozukluğu, renal tubüler bozukluk. Tedavi edilmezse bir iki ay sonra galaktikol birikimine bağlı **iki taraflı katarakt** gelişir. Ölüm karaciğer ve böbrek yetersizliğindendir.
:::

## Glikoneojenez: glikoz olmayandan glikoz

Glikoneojenez; glisin, serin, valin, histidin gibi **glikojenik amino asitler**, **laktat**, **propiyonat** ve **gliserol** gibi karbonhidrat olmayan maddelerden glikoz sentezidir. Karbonhidrattan fakir beslenmede glikolize ve TCA döngüsüne glikoz sağladığı için önemlidir.

Yaklaşık **8 saatlik açlıktan** sonra, karaciğerin glikojen deposu tükenmeye başlayınca devreye girer. Tetikleyen, kan glikozunun düşmesidir. Büyük bölümü karaciğerde yapılır: **%90 karaciğer, %10 böbrek korteksi**.

Glikoneojenez glikolizin basitçe geri çevrilmiş hâli değildir. Yolun ortasındaki basamaklar iki yönde de çalışır, ama üç basamak geri dönüşsüzdür. Glikoneojenez bunları **kendi enzimleriyle** aşar.

```svg
baslik: "Glikoneojenez üç noktada glikolizden ayrılır"
aciklama: "Ortadaki basamaklar iki yönlüdür; üç geri dönüşsüz basamağı glikoneojenez kendi enzimleriyle aşar."
kod: |
  <svg viewBox="0 0 450 634"><text x="96" y="22" text-anchor="middle" font-size="17" fill="var(--c4)" font-weight="700">Glikoliz ↓</text>
  <text x="354" y="22" text-anchor="middle" font-size="17" fill="var(--c5)" font-weight="700">Glikoneojenez ↑</text>
  <rect x="128" y="36" width="194" height="38" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="60" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <rect x="128" y="126" width="194" height="38" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz-6-fosfat</text>
  <rect x="128" y="198" width="194" height="38" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="222" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fruktoz-6-fosfat</text>
  <rect x="128" y="288" width="194" height="38" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="312" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fruktoz-1,6-bisfosfat</text>
  <rect x="128" y="360" width="194" height="38" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="384" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Trioz fosfatlar</text>
  <rect x="128" y="432" width="194" height="38" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="225.0" y="456" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Fosfoenolpiruvat (2)</text>
  <rect x="128" y="588" width="194" height="38" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="225.0" y="612" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Piruvat (2)</text>
  <path d="M 160 74 C 140 90, 140 108, 156 117" fill="none" stroke="var(--c4)" stroke-width="2.8"/><polygon points="162.0,124.0 152.3,119.8 161.3,113.5" fill="var(--c4)"/>
  <path d="M 290 126 C 310 110, 310 92, 294 83" fill="none" stroke="var(--c5)" stroke-width="2.8"/><polygon points="288.0,76.0 297.7,80.2 288.7,86.5" fill="var(--c5)"/>
  <text x="136" y="105" text-anchor="end" font-size="16" fill="var(--c4)" font-style="italic">heksokinaz</text>
  <text x="314" y="96" text-anchor="start" font-size="16" fill="var(--c5)" font-style="italic"><tspan x="314" dy="0">glikoz-6-</tspan><tspan x="314" dy="18">fosfataz</tspan></text>
  <path d="M 160 236 C 140 252, 140 270, 156 279" fill="none" stroke="var(--c4)" stroke-width="2.8"/><polygon points="162.0,286.0 152.3,281.8 161.3,275.5" fill="var(--c4)"/>
  <path d="M 290 288 C 310 272, 310 254, 294 245" fill="none" stroke="var(--c5)" stroke-width="2.8"/><polygon points="288.0,238.0 297.7,242.2 288.7,248.5" fill="var(--c5)"/>
  <text x="136" y="258" text-anchor="end" font-size="16" fill="var(--c4)" font-style="italic"><tspan x="136" dy="0">fosfofrukto-</tspan><tspan x="136" dy="18">kinaz-1</tspan></text>
  <text x="314" y="258" text-anchor="start" font-size="16" fill="var(--c5)" font-style="italic"><tspan x="314" dy="0">fruktoz-1,6-</tspan><tspan x="314" dy="18">bisfosfataz</tspan></text>
  <line x1="218" y1="165" x2="218.0" y2="188.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="218.0,197.0 212.5,188.0 223.5,188.0" fill="var(--ink-2)"/>
  <line x1="234" y1="197" x2="234.0" y2="174.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="234.0,165.0 239.5,174.0 228.5,174.0" fill="var(--ink-2)"/>
  <line x1="218" y1="327" x2="218.0" y2="350.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="218.0,359.0 212.5,350.0 223.5,350.0" fill="var(--ink-2)"/>
  <line x1="234" y1="359" x2="234.0" y2="336.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="234.0,327.0 239.5,336.0 228.5,336.0" fill="var(--ink-2)"/>
  <line x1="218" y1="399" x2="218.0" y2="422.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="218.0,431.0 212.5,422.0 223.5,422.0" fill="var(--ink-2)"/>
  <line x1="234" y1="431" x2="234.0" y2="408.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="234.0,399.0 239.5,408.0 228.5,408.0" fill="var(--ink-2)"/>
  <path d="M 160 470 C 128 500, 128 560, 154 581" fill="none" stroke="var(--c4)" stroke-width="2.8"/><polygon points="162.0,587.0 151.6,585.1 159.0,576.9" fill="var(--c4)"/>
  <text x="126" y="532" text-anchor="end" font-size="16" fill="var(--c4)" font-style="italic"><tspan x="126" dy="0">piruvat</tspan><tspan x="126" dy="18">kinaz</tspan></text>
  <rect x="222" y="508" width="130" height="38" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="287.0" y="532" text-anchor="middle" font-size="16" fill="var(--ink)">Oksaloasetat</text>
  <line x1="290" y1="586" x2="290.0" y2="557.0" stroke="var(--c5)" stroke-width="2.8"/><polygon points="290.0,548.0 295.5,557.0 284.5,557.0" fill="var(--c5)"/>
  <line x1="290" y1="506" x2="290.0" y2="481.0" stroke="var(--c5)" stroke-width="2.8"/><polygon points="290.0,472.0 295.5,481.0 284.5,481.0" fill="var(--c5)"/>
  <text x="300" y="572" text-anchor="start" font-size="15" fill="var(--c5)" font-style="italic">piruvat karboksilaz</text>
  <text x="300" y="494" text-anchor="start" font-size="15" fill="var(--c5)" font-style="italic">PEP karboksikinaz</text></svg>
```

| Aşılan basamak | Glikolizde | Glikoneojenezde |
|---|---|---|
| Fosfoenolpiruvat ↔ piruvat | Piruvat kinaz | Piruvat karboksilaz + PEP karboksikinaz |
| Fruktoz-6-P ↔ fruktoz-1,6-bisfosfat | Fosfofruktokinaz-1 | Fruktoz-1,6-bisfosfataz |
| Glikoz ↔ glikoz-6-P | Heksokinaz | Glikoz-6-fosfataz |

**Birinci engel iki adımda aşılır.** Piruvat karboksilaz ATP harcayarak piruvatı oksaloasetata çevirir. PEP karboksikinaz da GTP harcayarak oksaloasetattan fosfoenolpiruvat yapar. Oksaloasetat burada kilit maddedir; şiddetli açlıkta tükenmesi, asetil-KoA'nın keton cismine yönelmesini açıklar.

**İkinci ve üçüncü engelde** fosfat, su ile koparılır ve Pᵢ olarak ayrılır. Kinazın harcadığı ATP geri kazanılmaz.

### Ön maddeler yola nereden girer?

- **Laktat** piruvata çevrilerek en alttan girer.
- **Amino asitlerin karbon iskeletleri** (α-keto asitler) TCA döngüsü üzerinden oksaloasetata ulaşır.
- **Gliserol** dihidroksiaseton fosfat üzerinden, üç karbonlu şekerlerin bulunduğu orta basamaktan girer.

### Glikoz-6-fosfataz kimde var?

Son basamağın enzimi her dokuda bulunmaz. **İskelet kasında yoktur**; glikoneojenez orada glikoza kadar ilerleyemez, laktat oluşur. **Beyinde de yoktur**. Beynin ana yakıtı glikoz olduğu hâlde onu kendisi üretemez, kan yoluyla almak zorundadır.

## Cori döngüsü

İskelet kasında glikoliz, karaciğerde glikoneojenez çok etkindir. Bu iki dokunun zarı laktat ve piruvata karşı geçirgendir. Kasta oluşan laktat kana geçer, karaciğere gider, orada glikoza çevrilir. Glikoz yine kanla kasa döner. Bu dolaşıma **Cori döngüsü** denir.

```svg
baslik: "Cori döngüsü"
aciklama: "Kasın ürettiği laktat karaciğerde glikoza çevrilip kasa döner."
kod: |
  <svg viewBox="0 0 450 330"><rect x="4" y="6" width="190" height="318" rx="22" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="99" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text>
  <rect x="256" y="6" width="190" height="318" rx="22" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/><text x="351" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">İskelet kası</text>
  <rect x="30" y="52" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="78" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <rect x="282" y="52" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="78" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <rect x="30" y="166" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="192" text-anchor="middle" font-size="17" fill="var(--ink)">2 piruvat</text>
  <rect x="282" y="166" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="192" text-anchor="middle" font-size="17" fill="var(--ink)">2 piruvat</text>
  <rect x="30" y="266" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="292" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2 laktat</text>
  <rect x="282" y="266" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="292" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2 laktat</text>
  <line x1="170" y1="72" x2="271.0" y2="72.0" stroke="var(--c5)" stroke-width="3" class="anim-akis"/><polygon points="280.0,72.0 271.0,77.5 271.0,66.5" fill="var(--c5)"/>
  <line x1="280" y1="286" x2="179.0" y2="286.0" stroke="var(--c2)" stroke-width="3" class="anim-akis"/><polygon points="170.0,286.0 179.0,280.5 179.0,291.5" fill="var(--c2)"/>
  <line x1="99" y1="264" x2="99.0" y2="217.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="99.0,208.0 104.5,217.0 93.5,217.0" fill="var(--ink-2)"/>
  <line x1="99" y1="164" x2="99.0" y2="103.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="99.0,94.0 104.5,103.0 93.5,103.0" fill="var(--ink-2)"/>
  <line x1="351" y1="94" x2="351.0" y2="155.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="351.0,164.0 345.5,155.0 356.5,155.0" fill="var(--ink-2)"/>
  <line x1="351" y1="208" x2="351.0" y2="255.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="351.0,264.0 345.5,255.0 356.5,255.0" fill="var(--ink-2)"/>
  <text x="109" y="134" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">− 6 ATP</text>
  <text x="361" y="134" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">+ 2 ATP</text>
  <text x="225" y="62" text-anchor="middle" font-size="15" fill="var(--ink-2)">kan</text>
  <text x="225" y="276" text-anchor="middle" font-size="15" fill="var(--ink-2)">kan</text>
  <text x="109" y="242" text-anchor="start" font-size="15" fill="var(--ink-2)" font-style="italic">LDH</text>
  <text x="361" y="242" text-anchor="start" font-size="15" fill="var(--ink-2)" font-style="italic">LDH</text></svg>
```

Laktat ile piruvat arasındaki dönüşümü iki dokuda da laktat dehidrojenaz (LDH) yapar. Döngünün enerji hesabı eşit değildir: kas bir glikozdan 2 ATP kazanır, karaciğer aynı glikozu yeniden yapmak için 6 ATP harcar. Yani karaciğer, kasın yükünün bir kısmını üstlenmiş olur.

## Glikoz-alanin döngüsü

Kasta protein yıkılınca yalnız karbon değil, **azot** da açığa çıkar. Glikoz-alanin döngüsü bu azotu zararsız biçimde karaciğere taşır. Özellikle açlık ve egzersizde önem kazanır.

```svg
baslik: "Glikoz-alanin döngüsü"
aciklama: "Alanin kasın hem karbonunu hem azotunu karaciğere taşır; azot üreye çevrilir."
kod: |
  <svg viewBox="0 0 450 412"><rect x="4" y="6" width="190" height="400" rx="22" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="99" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text>
  <rect x="256" y="6" width="190" height="400" rx="22" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/><text x="351" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">İskelet kası</text>
  <rect x="30" y="52" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="78" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <rect x="282" y="52" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="78" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <rect x="30" y="166" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="192" text-anchor="middle" font-size="17" fill="var(--ink)">2 piruvat</text>
  <rect x="282" y="166" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="192" text-anchor="middle" font-size="17" fill="var(--ink)">2 piruvat</text>
  <rect x="30" y="266" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="99.0" y="292" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2 alanin</text>
  <rect x="282" y="266" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="292" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2 alanin</text>
  <rect x="30" y="350" width="138" height="40" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="99.0" y="376" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Üre</text>
  <rect x="282" y="350" width="138" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="351.0" y="376" text-anchor="middle" font-size="16" fill="var(--ink)">Amino asitler</text>
  <line x1="170" y1="72" x2="271.0" y2="72.0" stroke="var(--c5)" stroke-width="3" class="anim-akis"/><polygon points="280.0,72.0 271.0,77.5 271.0,66.5" fill="var(--c5)"/>
  <line x1="280" y1="286" x2="179.0" y2="286.0" stroke="var(--c2)" stroke-width="3" class="anim-akis"/><polygon points="170.0,286.0 179.0,280.5 179.0,291.5" fill="var(--c2)"/>
  <line x1="99" y1="264" x2="99.0" y2="217.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="99.0,208.0 104.5,217.0 93.5,217.0" fill="var(--ink-2)"/>
  <line x1="99" y1="164" x2="99.0" y2="103.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="99.0,94.0 104.5,103.0 93.5,103.0" fill="var(--ink-2)"/>
  <line x1="351" y1="94" x2="351.0" y2="155.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="351.0,164.0 345.5,155.0 356.5,155.0" fill="var(--ink-2)"/>
  <line x1="351" y1="208" x2="351.0" y2="255.0" stroke="var(--ink-2)" stroke-width="2.2"/><polygon points="351.0,264.0 345.5,255.0 356.5,255.0" fill="var(--ink-2)"/>
  <line x1="99" y1="308" x2="99.0" y2="339.0" stroke="var(--c6)" stroke-width="2.2"/><polygon points="99.0,348.0 93.5,339.0 104.5,339.0" fill="var(--c6)"/>
  <line x1="351" y1="348" x2="351.0" y2="317.0" stroke="var(--c6)" stroke-width="2.2"/><polygon points="351.0,308.0 356.5,317.0 345.5,317.0" fill="var(--c6)"/>
  <text x="109" y="134" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">− 6 ATP</text>
  <text x="361" y="134" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">+ 2 ATP</text>
  <text x="109" y="242" text-anchor="start" font-size="15" fill="var(--ink-2)" font-style="italic">ALT</text>
  <text x="361" y="242" text-anchor="start" font-size="15" fill="var(--ink-2)" font-style="italic">ALT</text>
  <text x="109" y="334" text-anchor="start" font-size="16" fill="var(--c4)" font-weight="700">− 4 ATP</text>
  <text x="361" y="334" text-anchor="start" font-size="15" fill="var(--ink-2)">azot</text>
  <text x="92" y="334" text-anchor="end" font-size="15" fill="var(--ink-2)">azot</text>
  <text x="225" y="62" text-anchor="middle" font-size="15" fill="var(--ink-2)">kan</text>
  <text x="225" y="276" text-anchor="middle" font-size="15" fill="var(--ink-2)">kan</text></svg>
```

Kasta piruvat, amino asitlerden gelen azotu alarak **alanine** çevrilir; enzim **ALT**'dir. Alanin kanla karaciğere gider. Orada ALT azotu ayırır, geriye piruvat kalır. Piruvat glikoneojenezle glikoza, azot üre döngüsüyle **üreye** dönüşür.

```karsilastir
baslik: İki döngünün farkı
sutunlar: [Cori döngüsü, Glikoz-alanin döngüsü]
satirlar:
  - { ozellik: Kastan çıkan, degerler: [Laktat, Alanin] }
  - { ozellik: Taşınan, degerler: [Karbon, "Karbon ve azot"] }
  - { ozellik: Karaciğerde harcanan ATP, degerler: ["6 (glikoneojenez)", "6 (glikoneojenez) + 4 (üre)"] }
  - { ozellik: Kazanç, degerler: [Daha yüksek, "Üre döngüsü ATP kullandığı için daha düşük"] }
  - { ozellik: Öne çıktığı durum, degerler: ["Kasta glikolizle laktat oluşması", "Açlık ve egzersizde protein yıkımı"] }
```

## Kandan glikoz çeken karaciğer mekanizmaları

Kan glikozu **140 mg/100 ml**'yi geçince glikozun kandan alınma hızı, kana verilme hızını aşar. Karaciğer glikozu şu yollarla kullanır:

- Glikojenez
- Yağ asitlerine çevirme
- Amino asitlere çevirme
- Diğer karbonhidratlara çevirme
- Enerji için kullanma

## Pentoz fosfat yolu

Diğer adları heksoz monofosfat yolu ve C1 oksidatif geçittir. **Sitozolde** yürür. Amacı ATP üretmek değildir; biyosentez için **NADPH** ve nükleotidler için **riboz-5-fosfat** sağlar. Başlangıç maddesi glikoz-6-fosfattır. Bu madde ya glikozun heksokinaz ve ATP ile fosforlanmasından ya da glikojen yıkımından gelir.

```svg
baslik: "Pentoz fosfat yolu ve NADPH"
aciklama: "Oksidatif evrede iki kez NADPH kazanılır; NADPH glutatyonu indirgenmiş tutar ve biyosenteze gider."
kod: |
  <svg viewBox="0 0 450 400"><rect x="10" y="6" width="180" height="40" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="100.0" y="32" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz-6-fosfat</text>
  <rect x="10" y="126" width="180" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="100.0" y="152" text-anchor="middle" font-size="17" fill="var(--ink)">6-fosfoglukonat</text>
  <rect x="10" y="246" width="180" height="40" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="100.0" y="272" text-anchor="middle" font-size="17" fill="var(--ink)">Ribuloz-5-fosfat</text>
  <rect x="10" y="326" width="180" height="40" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="100.0" y="352" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Riboz-5-fosfat</text>
  <text x="100" y="390" text-anchor="middle" font-size="16" fill="var(--ink-2)">nükleotid, DNA, RNA</text>
  <line x1="100" y1="48" x2="100.0" y2="115.0" stroke="var(--accent)" stroke-width="2.8"/><polygon points="100.0,124.0 94.5,115.0 105.5,115.0" fill="var(--accent)"/>
  <line x1="100" y1="168" x2="100.0" y2="235.0" stroke="var(--accent)" stroke-width="2.8"/><polygon points="100.0,244.0 94.5,235.0 105.5,235.0" fill="var(--accent)"/>
  <line x1="100" y1="288" x2="100.0" y2="315.0" stroke="var(--accent)" stroke-width="2.8"/><polygon points="100.0,324.0 94.5,315.0 105.5,315.0" fill="var(--accent)"/>
  <text x="90" y="92" text-anchor="end" font-size="16" fill="var(--ink)" font-weight="700" font-style="italic">G6PD</text>
  <text x="90" y="212" text-anchor="end" font-size="16" fill="var(--ink)">CO₂</text>
  <text x="196" y="64" text-anchor="start" font-size="16" fill="var(--ink)">NADP⁺</text>
  <text x="196" y="112" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">NADPH</text>
  <path d="M 190 60 C 92 62, 92 106, 180 108" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="189.0,108.0 180.0,113.5 180.0,102.5" fill="var(--c4)"/>
  <text x="196" y="184" text-anchor="start" font-size="16" fill="var(--ink)">NADP⁺</text>
  <text x="196" y="232" text-anchor="start" font-size="16" fill="var(--c2)" font-weight="700">NADPH</text>
  <path d="M 190 180 C 92 182, 92 226, 180 228" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="189.0,228.0 180.0,233.5 180.0,222.5" fill="var(--c4)"/>
  <rect x="300" y="40" width="144" height="58" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="372.0" y="66" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glutatyon</text><text x="372.0" y="86" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">GSSG → 2 GSH</text>
  <rect x="300" y="140" width="144" height="58" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="372.0" y="166" text-anchor="middle" font-size="17" fill="var(--ink)">Peroksitler</text><text x="372.0" y="186" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">suya indirgenir</text>
  <line x1="256" y1="106" x2="290.2" y2="86.5" stroke="var(--c2)" stroke-width="2.5" class="anim-akis"/><polygon points="298.0,82.0 292.9,91.2 287.5,81.7" fill="var(--c2)"/>
  <line x1="372" y1="100" x2="372.0" y2="129.0" stroke="var(--c2)" stroke-width="2.5"/><polygon points="372.0,138.0 366.5,129.0 377.5,129.0" fill="var(--c2)"/>
  <rect x="276" y="232" width="168" height="58" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="360.0" y="258" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Biyosentez</text><text x="360.0" y="278" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">yağ asidi, steroid</text>
  <line x1="256" y1="234" x2="266.9" y2="242.5" stroke="var(--c2)" stroke-width="2.5"/><polygon points="274.0,248.0 263.5,246.8 270.3,238.1" fill="var(--c2)"/></svg>
```

**Oksidatif evrede** NADPH kazanılır. Glikoz-6-fosfat dehidrojenaz (G6PD) ilk NADPH'yi, 6-fosfoglukonatın oksidasyonu ikincisini verir; ikinci basamakta CO₂ ayrılır. **Oksidatif olmayan evrede** riboz-5-fosfat, gliseraldehit-3-fosfat ve heksoz şekerler oluşur. Transketolaz ve transaldolaz, kullanılmayan pentoz fosfatları yeniden glikoz-6-fosfata çevirebilir.

Yolun yararları:

1. Yağ asidi ve steroid sentezi için NADPH üretir. Memelilerde **meme bezi, karaciğer, yağ dokusu ve böbrek üstü bezinde** glikozun yaklaşık %10'u bu yoldan geçer.
2. Nükleotid sentezinin başlangıç maddesi olan **riboz-5-fosfatı** verir.
3. Tam işlerse glikoz ve ATP üretimine gidecek gliseraldehit-3-fosfat da oluşur.
4. Sonda oluşan glikoz ve fruktoz glikolize girer.
5. Bitkilerde bu yolla glikoz sentezlenir.

Eritrosit, kornea hücresi ve göz merceği gibi doğrudan oksijenle karşılaşan ya da serbest radikal hasarına açık hücreler de bu yolu kullanır. Nedeni bir sonraki başlıktadır.

## Glutatyon ve oksidatif denge

**Glutatyon (GSH)**; glutamik asit, sistein ve glisinden oluşan, hücre içi derişimi yüksek bir **tripeptittir**. İki basamakta yapılır ve her basamak bir ATP harcar:

```akis
baslik: Glutatyon sentezi
yon: yatay
dugumler:
  - ad: Glutamat + sistein
    ok: "γ-glutamilsistein sentetaz, ATP"
  - ad: γ-glutamilsistein
    ok: "glutatyon sentetaz, glisin + ATP"
  - ad: Glutatyon (GSH)
```

Glutatyon güçlü bir indirgen ve antioksidandır. Hücrenin oksidoredüksiyon dengesini korur, proteinlerin -SH gruplarını saklar, bazı tepkimelerde koenzim olur; amino asit taşınmasında, protein ve DNA sentezinde rol alır.

Çalışma biçimi bir döngüdür. **Glutatyon peroksidaz**, 2 GSH kullanarak H₂O₂'yi suya, organik peroksitleri (ROOH) alkol ve suya indirger; glutatyon oksitlenip **GSSG** olur. **Glutatyon redüktaz**, NADPH harcayarak GSSG'yi yeniden 2 GSH'ye çevirir. NADPH biterse döngü durur.

:::klinik G6PD eksikliğinde eritrosit neden parçalanır?
Eritrositte glutatyonu indirgenmiş tutan NADPH, **G6PD**'nin başlattığı pentoz fosfat yolundan gelir. Enzim eksikse ilaç ya da enfeksiyon gibi bir oksidan yük karşısında glutatyon indirgenmiş kalamaz. Hemoglobin denatüre olur, **akut hemoliz** gelişir. Hemolitik anemilerde eritrositin 120 günlük olağan ömrü kısalır.
:::

![Zarı hasar gören eritrositin içeriğini dışarı bırakması](ikon/biyo-hemoliz.svg)

### Oksidatif stres

**Serbest radikaller** enerji üretimi gibi olağan olayların yan ürünüdür. Elektronları eksik olduğu için çok tepkilidirler ve çevredeki sağlam hücrelere zarar verebilirler. **Antioksidanlar** onları etkisizleştirir. Denge bozulup radikaller baskın çıkarsa **oksidatif stres** başlar; zar lipidleri, proteinler ve nükleik asitler hasar görür.

| Dengeyi bozan etkenler | Dengeyi koruyanlar |
|---|---|
| Hava kirliliği, sigara, aşırı alkol | Sigara ve alkolden uzak durmak |
| Uzun süre güneş (UV) | Güneşten koruyucu ürün |
| Sağlıksız beslenme | Antioksidandan zengin beslenme |
| Kronik stres, uyku düzensizliği | Stresi yönetmek, yeterli uyku |
| Yaşlanma, inflamasyon, yüksek O₂ basıncı, kimyasal ajanlar, radyasyon, iskemi-reperfüzyon | Aşırıya kaçmayan düzenli egzersiz |

| Antioksidan | Besin kaynakları |
|---|---|
| C vitamini | Portakal, çilek, kivi, dolmalık biber, brokoli |
| E vitamini | Badem, fındık, ay çekirdeği, ıspanak |
| Selenyum | Ton balığı, somon, yumurta, tam tahıllar |
| Beta karoten | Havuç, tatlı patates, mango, kayısı, lahana |

Oksidatif stres uzun vadede kanser (DNA hasarı), kalp-damar hastalığı (damarda plak), Alzheimer ve Parkinson, böbrek yetmezliği, astım ve KOAH, romatoid artrit gibi hastalıkların gelişiminde rol oynar.

## Glukuronat yolu ve detoksifikasyon

Glikoz-6-fosfat, glikoz-1-fosfata, o da UTP ile UDP-glikoza çevrilir. **UDP-glikoz dehidrojenaz** 2 NAD⁺ kullanarak **UDP-glukuronatı** oluşturur. Bu madde iki yöne gider: proteoglikan, glikozaminoglikan ve glukuronidlerin yapımına ya da glukuronat üzerinden **C vitaminine** (L-askorbat).

**Glukuronil transferaz**, UDP-glukuronattaki glukuronik asidi zararlı ya da atılması gereken maddeye bağlar. Yağda çözünen ve vücuttan güç atılan madde böylece **suda çözünür** hâle gelir. Bu işleme **glukuronidasyon** denir. İlaçların zararsızlaştırılması, steroidlerin atılması ve bilirubin metabolizması için yaşamsaldır. Bilirubin konjuge edilemezse dokularda çöker ve **sarılık** oluşur.

## Glikojen: hızlı kullanılan glikoz deposu

Hayvanlar glikozu yüksek molekül ağırlıklı **glikojen**, bitkiler α-amiloz ve amilopektinden oluşan nişasta olarak depolar. Karaciğer **%8**, kas **%1** oranında glikojen içerir. Oran karaciğerde yüksektir, ama vücutta kas kitlesi çok daha fazla olduğundan **toplam glikojen kasta daha çoktur**.

```svg
baslik: "Glikojenin yapısı"
aciklama: "Düz zincirde α-1,4, dallanma noktasında α-1,6 bağı vardır; uzama ve yıkım uçlardan olur."
kod: |
  <svg viewBox="0 0 450 254"><line x1="92" y1="170" x2="126" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="126" y1="170" x2="160" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="160" y1="170" x2="194" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="194" y1="170" x2="228" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="228" y1="170" x2="262" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="262" y1="170" x2="296" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="296" y1="170" x2="330" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="330" y1="170" x2="364" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="364" y1="170" x2="398" y2="170" stroke="var(--c1)" stroke-width="4"/>
  <line x1="228" y1="170" x2="216" y2="98" stroke="var(--c4)" stroke-width="5"/>
  <line x1="216" y1="98" x2="250" y2="98" stroke="var(--c1)" stroke-width="4"/>
  <line x1="250" y1="98" x2="284" y2="98" stroke="var(--c1)" stroke-width="4"/>
  <line x1="284" y1="98" x2="318" y2="98" stroke="var(--c1)" stroke-width="4"/>
  <line x1="318" y1="98" x2="352" y2="98" stroke="var(--c1)" stroke-width="4"/>
  <circle cx="92" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="126" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="160" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="194" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="228" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="262" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="296" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="330" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="364" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="398" cy="170" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="216" cy="98" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="250" cy="98" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="284" cy="98" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="318" cy="98" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="352" cy="98" r="13" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2.5"/>
  <circle cx="44" cy="170" r="30" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2.5"/>
  <line x1="74" y1="170" x2="79" y2="170" stroke="var(--c5)" stroke-width="4"/>
  <text x="8" y="224" text-anchor="start" font-size="16" fill="var(--ink)" font-weight="700">glikogenin</text>
  <text x="8" y="243" text-anchor="start" font-size="15" fill="var(--ink-2)">(protein çekirdek)</text>
  <text x="206" y="140" text-anchor="end" font-size="17" fill="var(--c4)" font-weight="700">α-1,6</text>
  <text x="310" y="212" text-anchor="middle" font-size="17" fill="var(--c1)" font-weight="700">α-1,4 bağları</text>
  <text x="300" y="66" text-anchor="middle" font-size="16" fill="var(--ink)">yan dal</text>
  <text x="444" y="240" text-anchor="end" font-size="16" fill="var(--ink-2)">indirgeyici olmayan uçlar</text>
  <line x1="420" y1="224" x2="415.6" y2="198.9" stroke="var(--ink-2)" stroke-width="2"/><polygon points="414.0,190.0 421.0,197.9 410.1,199.8" fill="var(--ink-2)"/>
  <line x1="434" y1="224" x2="387.7" y2="120.2" stroke="var(--line)" stroke-width="2"/><polygon points="384.0,112.0 392.7,118.0 382.6,122.5" fill="var(--line)"/></svg>
```

### Glikojenez: yapım

Glikojenez enerji gerektiren bir sentezdir; gereken enerjiyi **UTP** sağlar.

```adimlar
baslik: Glikojenezin dört basamağı
adimlar:
  - ad: Fosforilasyon
    metin: "Glikoz, karaciğerde **glukokinaz**, kasta **heksokinaz** ile glikoz-6-fosfata çevrilir. 1 ATP harcanır."
  - ad: İzomerizasyon
    metin: "**Fosfoglukomutaz**, glikoz-6-fosfatı glikoz-1-fosfata çevirir."
  - ad: Aktivasyon
    metin: "**UDP-glikoz pirofosforilaz**, glikoz-1-fosfatı UTP ile birleştirir; etkin form olan **UDP-glikoz** oluşur, pirofosfat ayrılır."
  - ad: Uzama
    metin: "**Glikojen sentaz**, UDP-glikozdaki glikozu zincirin indirgeyici olmayan ucuna **α-1,4** bağıyla ekler; UDP ayrılır."
  - ad: Dallanma
    metin: "Zincir 8-12 birime ulaşınca **dallandırıcı enzim** (amilo-(1,4→1,6)-transglikozilaz) uçtan 6-7 glikozluk parçayı koparır, **α-1,6** bağıyla yan dal olarak takar."
```

Dallanma glikojenin çözünürlüğünü ve depolama hızını artırır; çünkü uç sayısı çoğalır, glikoz aynı anda birçok uca eklenebilir.

**Glikogenin neden gerekli?** Glikojen sentaz sıfırdan zincir başlatamaz; önünde en az 7-8 birimlik hazır bir zincir bulunmalıdır. Hücrenin glikojeni tümüyle tükenmişse bu başlangıcı **glikogenin** adlı protein oluşturur. Glikogenin ilk glikozu kendi **tirozin** kalıntısına bağlar ve zincirin çekirdeğinde kalır. Glikoz-6-fosfat, glikojen sentazın allosterik aktivatörüdür: elde glikoz varsa sentez hızlanır.

### Glikojenoliz: yıkım

Glikojenoliz glikojenezin tersi gibi görünse de farklı enzimlerle yürüyen katabolik bir yoldur. Sitoplazmada, az miktarda da lizozomlarda olur.

**1. Zincirin kısaltılması (fosforoliz).** **Glikojen fosforilaz**, indirgeyici olmayan uçtaki α-1,4 bağını su ile değil **inorganik fosfatla** koparır; **glikoz-1-fosfat** açığa çıkar. Enzim dallanma noktasına 4 glikoz kala durur. Kalan yapıya **limit dekstrin** denir.

**2. Dalın çözülmesi.** Dal çözücü enzim iki iş yapar. *Transferaz* etkinliğiyle yan daldaki 4 glikozun 3'ünü ana zincirin ucuna α-1,4 bağıyla taşır. *α-1,6-glukozidaz* etkinliğiyle dalda tek kalan glikozu hidrolizle koparır; bu glikoz **serbest glikoz** olarak çıkar.

**3. Glikoz-6-fosfata dönüşüm.** Fosfoglukomutaz glikoz-1-fosfatı glikoz-6-fosfata çevirir. Karaciğerde **glikoz-6-fosfataz** fosfatı ayırır, glikoz kana geçer. Kasta bu enzim olmadığından glikoz-6-fosfat glikolize girer.

```esles
baslik: Enzimi işiyle eşleştir
ciftler:
  - [Glikojen sentaz, "α-1,4 bağı kurar"]
  - [Dallandırıcı enzim, "α-1,6 bağı kurar"]
  - [Glikojen fosforilaz, "α-1,4 bağını fosfatla koparır"]
  - ["α-1,6-glukozidaz etkinliği", Serbest glikoz çıkarır]
  - [Fosfoglukomutaz, Glikoz-1-P ile glikoz-6-P'yi birbirine çevirir]
  - [Glikoz-6-fosfataz, Karaciğerde glikozu serbest bırakır]
```

:::ozet Bölüm özeti
Karaciğer kana glikojenoliz ve glikoneojenezle glikoz verir; kas ve beyinde glikoz-6-fosfataz yoktur. Glikoneojenez üç geri dönüşsüz basamağı kendi enzimleriyle aşar. Pentoz fosfat yolu NADPH ve riboz-5-fosfat üretir; NADPH glutatyonu indirgenmiş tutarak eritrositi korur.
:::
