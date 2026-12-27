---
baslik: Kan lipidleri ve lipoproteinler
ozet: Kandaki lipidlerin dağılımı, karaciğerdeki yolları ve şilomikron, VLDL, LDL, HDL'nin görevleri ile ateroskleroza giden süreç.
grup: Lipid metabolizması
sure: 38
slaytlar: "72-111"
hedefler:
  - Plazma lipidlerinin miktar ve dağılımını söyleyebilmek
  - Karaciğerde yağ asitlerinin izlediği yolları sıralayabilmek
  - Lipoproteinleri köken, apoprotein, içerik ve görev açısından karşılaştırabilmek
  - LDL'nin hücreye alınmasını ve hücredeki etkilerini açıklayabilmek
  - Köpük hücreden aterosklerotik plağa giden basamakları anlatabilmek
---

## Kan plazmasındaki lipidler

Kan lipidleri başlıca trigliseridler, lipoproteinler, fosfolipidler, kolesterol ve serbest yağ asitlerinden oluşur. Normal bir plazma açlıkta ortalama **500-600 mg/dl** total lipid içerir; sınırlar 350-800 mg/dl arasında değişebilir.

Bu miktarın 1/4'ü trigliserid, 1/3'ü total kolesteroldür. Kolesterolün de 2/3'ü yağ asitleriyle esterleşmiş, 1/3'ü serbesttir. Örneğin 600 mg/dl total lipid içeren bir plazmada yaklaşık 150 mg/dl trigliserid ve 200 mg/dl total kolesterol bulunur.

Hiçbiri plazmada çıplak dolaşmaz. Serbest yağ asitleri albümine, diğer lipidler apoproteinlere bağlanır.

```grafik
tur: pasta
baslik: Plazma kolesterolünün biçimleri
birim: "%"
x: [Esterleşmiş kolesterol, Serbest kolesterol]
seriler:
  - { ad: Kolesterol, veri: [67, 33] }
not: "2/3 ve 1/3 oranlarının yaklaşık yüzde karşılığı."
```

## Yağ asitlerinin karaciğerdeki yolları

Karaciğere gelen yağ asidinin önünde birkaç seçenek vardır. Hangi yolun ağır basacağını hayvanın enerji durumu belirler. Yolların kesiştiği nokta **asetil-KoA**'dır: β-oksidasyonla yağ asidinden, piruvat üzerinden glikozdan ve bazı amino asitlerden gelir; lipojenezle yeniden yağ asidine, steroidojenezle kolesterole, ketojenezle keton cisimlerine gidebilir.

```svg
baslik: "Karaciğerde lipidlerin kavşağı: asetil-KoA"
aciklama: "Yağ asitleri, piruvat ve amino asitlerden gelen asetil-KoA enerjiye, yağa, kolesterole ya da keton cismine gider."
kod: |
  <svg viewBox="0 0 520 396"><rect x="190" y="176" width="140" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><text x="260.0" y="208" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text>
  <rect x="8" y="20" width="150" height="50" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="83.0" y="40" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="83.0" dy="0">Trigliserid ve</tspan><tspan x="83.0" dy="20">fosfolipid</tspan></text>
  <rect x="190" y="20" width="140" height="44" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="260.0" y="48" text-anchor="middle" font-size="17" fill="var(--ink)">Yağ asitleri</text>
  <rect x="366" y="20" width="146" height="44" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="439.0" y="48" text-anchor="middle" font-size="17" fill="var(--ink)">Eikozanoidler</text>
  <line x1="332" y1="42" x2="355.0" y2="42.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="364.0,42.0 355.0,47.5 355.0,36.5" fill="var(--ink-2)"/>
  <line x1="188" y1="42" x2="171.0" y2="42.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="162.0,42.0 171.0,36.5 171.0,47.5" fill="var(--ink-2)"/>
  <text x="172" y="88" text-anchor="middle" font-size="17" fill="var(--ink-2)">esterleşme</text>
  <line x1="236" y1="66" x2="236.0" y2="165.0" stroke="var(--c4)" stroke-width="2.5"/><polygon points="236.0,174.0 230.5,165.0 241.5,165.0" fill="var(--c4)"/>
  <text x="230" y="130" text-anchor="end" font-size="17" fill="var(--ink-2)">β-oksidasyon</text>
  <line x1="286" y1="174" x2="286.0" y2="75.0" stroke="var(--c2)" stroke-width="2.5"/><polygon points="286.0,66.0 291.5,75.0 280.5,75.0" fill="var(--c2)"/>
  <text x="294" y="130" text-anchor="start" font-size="17" fill="var(--ink-2)">lipojenez</text>
  <rect x="8" y="181" width="110" height="44" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="63.0" y="208" text-anchor="middle" font-size="17" fill="var(--ink)">Piruvat</text>
  <rect x="8" y="276" width="110" height="44" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="63.0" y="304" text-anchor="middle" font-size="17" fill="var(--ink)">Glikoz</text>
  <line x1="63" y1="274" x2="63.0" y2="236.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="63.0,227.0 68.5,236.0 57.5,236.0" fill="var(--ink-2)"/>
  <line x1="120" y1="203" x2="179.0" y2="203.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="188.0,203.0 179.0,208.5 179.0,197.5" fill="var(--ink-2)"/>
  <rect x="396" y="181" width="116" height="44" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="454.0" y="208" text-anchor="middle" font-size="17" fill="var(--ink)">Kolesterol</text>
  <line x1="332" y1="203" x2="385.0" y2="203.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="394.0,203.0 385.0,208.5 385.0,197.5" fill="var(--ink-2)"/>
  <path d="M 404 225 L 404 368" stroke="var(--ink-2)" stroke-width="2" fill="none"/>
  <line x1="404" y1="298" x2="411.0" y2="298.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="420.0,298.0 411.0,303.5 411.0,292.5" fill="var(--ink-2)"/>
  <line x1="404" y1="368" x2="411.0" y2="368.0" stroke="var(--ink-2)" stroke-width="2"/><polygon points="420.0,368.0 411.0,373.5 411.0,362.5" fill="var(--ink-2)"/>
  <rect x="422" y="274" width="92" height="48" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="468.0" y="294" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="468.0" dy="0">Steroid</tspan><tspan x="468.0" dy="20">hormon</tspan></text>
  <rect x="422" y="346" width="92" height="44" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="468.0" y="374" text-anchor="middle" font-size="17" fill="var(--ink)">Safra asidi</text>
  <rect x="150" y="300" width="150" height="44" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="225.0" y="328" text-anchor="middle" font-size="17" fill="var(--ink)">TCA döngüsü</text>
  <line x1="240" y1="232" x2="227.9" y2="289.2" stroke="var(--c6)" stroke-width="2.5"/><polygon points="226.0,298.0 222.5,288.1 233.2,290.3" fill="var(--c6)"/>
  <text x="225" y="366" text-anchor="middle" font-size="17" fill="var(--ink-2)">CO₂ + ATP</text>
  <rect x="306" y="300" width="82" height="52" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="347.0" y="322" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="347.0" dy="0">Keton</tspan><tspan x="347.0" dy="20">cisimleri</tspan></text>
  <line x1="292" y1="232" x2="334.7" y2="290.7" stroke="var(--c4)" stroke-width="2.5"/><polygon points="340.0,298.0 330.3,294.0 339.2,287.5" fill="var(--c4)"/></svg>
```

1. **CO₂'ye oksidasyon ve ATP üretimi.** Yağ asitleri etkinleşip oksitlenir, asetil-KoA ve ATP verir. Asetil-KoA sitrik asit döngüsünde yıkılır, oksidatif fosforilasyonla ATP elde edilir. Yağ asitleri karaciğerin başlıca oksidatif yakıtıdır.
2. **Keton cisimlerinin yapımı.** Asetil-KoA'dan asetoasetat ve β-hidroksibütirik asit oluşur. Bunları periferik dokular enerji için kullanır; **karaciğerin kendisi kullanmaz**.
3. **Kolesterol ve safra asidi yapımı.** Asetil-KoA'nın bir kısmı kolesterole, kolesterol de safra asitlerine gider.
4. **Plazma lipoproteinlerinin yapımı.** Yağ asitleri triaçilgliserole çevrilir ve yağ dokusuna lipid taşıyan lipoproteinlerin lipid kısmını oluşturur.
5. **Serbest yağ asidi olarak kana verilme.** Serum albüminine bağlı yağ asitleri iskelet ve kalp kasına gider, yakıt olur.

:::bilgi Safra asitlerine kısa bakış
Çoğu türde primer safra asitleri kolik asit ve kenodeoksikolik asittir. Sentezden sonra amino asitle (taurin) konjuge edilir, safra kesesinde bekletilir ve besin alımından sonra ince bağırsağa dökülür.
:::

## Lipoproteinin yapısı

**Lipoprotein = protein + lipid.** Protein kısmına **apoprotein** (apolipoprotein) denir; α- ve β-globulin yapısındadır. Başlıcaları AI, AII, B, CI, CII, CIII, D ve E'dir. Lipidler apoproteine **kovalent olmayan** bağlarla tutunur.

```etiketli
baslik: Lipoprotein taneciği
svg: |
  <svg viewBox="0 0 520 380"><line x1="394" y1="187" x2="362" y2="188" stroke="var(--c1)" stroke-width="2"/>
  <line x1="394" y1="193" x2="362" y2="192" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="400" cy="190" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="393" y1="208" x2="361" y2="204" stroke="var(--c1)" stroke-width="2"/>
  <line x1="392" y1="214" x2="360" y2="208" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="398" cy="212" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="388" y1="229" x2="358" y2="219" stroke="var(--c1)" stroke-width="2"/>
  <line x1="386" y1="234" x2="356" y2="224" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="393" cy="233" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="381" y1="248" x2="352" y2="234" stroke="var(--c1)" stroke-width="2"/>
  <line x1="378" y1="253" x2="350" y2="238" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="385" cy="254" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="370" y1="266" x2="344" y2="248" stroke="var(--c1)" stroke-width="2"/>
  <line x1="367" y1="271" x2="341" y2="252" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="373" cy="272" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="357" y1="283" x2="334" y2="261" stroke="var(--c1)" stroke-width="2"/>
  <line x1="353" y1="287" x2="331" y2="264" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="359" cy="289" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="341" y1="297" x2="322" y2="271" stroke="var(--c1)" stroke-width="2"/>
  <line x1="336" y1="300" x2="318" y2="274" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="342" cy="303" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="323" y1="308" x2="308" y2="280" stroke="var(--c1)" stroke-width="2"/>
  <line x1="318" y1="311" x2="304" y2="282" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="324" cy="315" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="304" y1="316" x2="294" y2="286" stroke="var(--c1)" stroke-width="2"/>
  <line x1="299" y1="318" x2="289" y2="288" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="303" cy="323" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="284" y1="322" x2="278" y2="290" stroke="var(--c1)" stroke-width="2"/>
  <line x1="278" y1="323" x2="274" y2="291" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="282" cy="328" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="263" y1="324" x2="262" y2="292" stroke="var(--c1)" stroke-width="2"/>
  <line x1="257" y1="324" x2="258" y2="292" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="260" cy="330" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="242" y1="323" x2="246" y2="291" stroke="var(--c1)" stroke-width="2"/>
  <line x1="236" y1="322" x2="242" y2="290" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="238" cy="328" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="221" y1="318" x2="231" y2="288" stroke="var(--c1)" stroke-width="2"/>
  <line x1="216" y1="316" x2="226" y2="286" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="217" cy="323" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="202" y1="311" x2="216" y2="282" stroke="var(--c1)" stroke-width="2"/>
  <line x1="197" y1="308" x2="212" y2="280" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="196" cy="315" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="184" y1="300" x2="202" y2="274" stroke="var(--c1)" stroke-width="2"/>
  <line x1="179" y1="297" x2="198" y2="271" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="178" cy="303" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="167" y1="287" x2="189" y2="264" stroke="var(--c1)" stroke-width="2"/>
  <line x1="163" y1="283" x2="186" y2="261" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="161" cy="289" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="153" y1="271" x2="179" y2="252" stroke="var(--c1)" stroke-width="2"/>
  <line x1="150" y1="266" x2="176" y2="248" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="147" cy="272" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="142" y1="253" x2="170" y2="238" stroke="var(--c1)" stroke-width="2"/>
  <line x1="139" y1="248" x2="168" y2="234" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="135" cy="254" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="134" y1="234" x2="164" y2="224" stroke="var(--c1)" stroke-width="2"/>
  <line x1="132" y1="229" x2="162" y2="219" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="127" cy="233" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="128" y1="214" x2="160" y2="208" stroke="var(--c1)" stroke-width="2"/>
  <line x1="127" y1="208" x2="159" y2="204" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="122" cy="212" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="126" y1="193" x2="158" y2="192" stroke="var(--c1)" stroke-width="2"/>
  <line x1="126" y1="187" x2="158" y2="188" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="120" cy="190" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="127" y1="172" x2="159" y2="176" stroke="var(--c1)" stroke-width="2"/>
  <line x1="128" y1="166" x2="160" y2="172" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="122" cy="168" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="132" y1="151" x2="162" y2="161" stroke="var(--c1)" stroke-width="2"/>
  <line x1="134" y1="146" x2="164" y2="156" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="127" cy="147" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="139" y1="132" x2="168" y2="146" stroke="var(--c1)" stroke-width="2"/>
  <line x1="142" y1="127" x2="170" y2="142" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="135" cy="126" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="150" y1="114" x2="176" y2="132" stroke="var(--c1)" stroke-width="2"/>
  <line x1="153" y1="109" x2="179" y2="128" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="147" cy="108" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="163" y1="97" x2="186" y2="119" stroke="var(--c1)" stroke-width="2"/>
  <line x1="167" y1="93" x2="189" y2="116" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="161" cy="91" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="179" y1="83" x2="198" y2="109" stroke="var(--c1)" stroke-width="2"/>
  <line x1="184" y1="80" x2="202" y2="106" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="178" cy="77" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="197" y1="72" x2="212" y2="100" stroke="var(--c1)" stroke-width="2"/>
  <line x1="202" y1="69" x2="216" y2="98" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="196" cy="65" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="216" y1="64" x2="226" y2="94" stroke="var(--c1)" stroke-width="2"/>
  <line x1="221" y1="62" x2="231" y2="92" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="217" cy="57" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="236" y1="58" x2="242" y2="90" stroke="var(--c1)" stroke-width="2"/>
  <line x1="242" y1="57" x2="246" y2="89" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="238" cy="52" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="257" y1="56" x2="258" y2="88" stroke="var(--c1)" stroke-width="2"/>
  <line x1="263" y1="56" x2="262" y2="88" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="260" cy="50" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="278" y1="57" x2="274" y2="89" stroke="var(--c1)" stroke-width="2"/>
  <line x1="284" y1="58" x2="278" y2="90" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="282" cy="52" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="299" y1="62" x2="289" y2="92" stroke="var(--c1)" stroke-width="2"/>
  <line x1="304" y1="64" x2="294" y2="94" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="303" cy="57" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="318" y1="69" x2="304" y2="98" stroke="var(--c1)" stroke-width="2"/>
  <line x1="323" y1="72" x2="308" y2="100" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="324" cy="65" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="336" y1="80" x2="318" y2="106" stroke="var(--c1)" stroke-width="2"/>
  <line x1="341" y1="83" x2="322" y2="109" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="342" cy="77" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="353" y1="93" x2="331" y2="116" stroke="var(--c1)" stroke-width="2"/>
  <line x1="357" y1="97" x2="334" y2="119" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="359" cy="91" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="367" y1="109" x2="341" y2="128" stroke="var(--c1)" stroke-width="2"/>
  <line x1="370" y1="114" x2="344" y2="132" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="373" cy="108" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="378" y1="127" x2="350" y2="142" stroke="var(--c1)" stroke-width="2"/>
  <line x1="381" y1="132" x2="352" y2="146" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="385" cy="126" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="386" y1="146" x2="356" y2="156" stroke="var(--c1)" stroke-width="2"/>
  <line x1="388" y1="151" x2="358" y2="161" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="393" cy="147" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <line x1="392" y1="166" x2="360" y2="172" stroke="var(--c1)" stroke-width="2"/>
  <line x1="393" y1="172" x2="361" y2="176" stroke="var(--c1)" stroke-width="2"/>
  <circle cx="398" cy="168" r="8.5" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="2"/>
  <rect x="367" y="233" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(115 373 242)"/>
  <rect x="297" y="297" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(160 303 306)"/>
  <rect x="202" y="294" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(205 208 303)"/>
  <rect x="138" y="224" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(250 144 233)"/>
  <rect x="141" y="129" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(295 147 138)"/>
  <rect x="211" y="65" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(340 217 74)"/>
  <rect x="306" y="68" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(385 312 77)"/>
  <rect x="370" y="138" width="12" height="18" rx="4" fill="var(--c2)" transform="rotate(430 376 147)"/>
  <circle cx="262" cy="216" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="234" cy="210" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="307" cy="211" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="324" cy="154" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="264" cy="152" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="218" cy="180" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="278" cy="267" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="295" cy="125" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="236" cy="250" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="251" cy="115" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="278" cy="173" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="207" cy="149" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="284" cy="228" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="296" cy="189" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="231" cy="158" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="331" cy="175" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="193" cy="232" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="263" cy="242" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="251" cy="268" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="252" cy="175" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="261" cy="195" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="201" cy="201" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="309" cy="233" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="298" cy="257" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="185" cy="170" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="215" cy="246" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="232" cy="133" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="301" cy="161" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="334" cy="223" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="220" cy="225" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="340" cy="200" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <circle cx="275" cy="113" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="181" cy="195" r="9" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="2"/>
  <circle cx="242" cy="230" r="9" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="2"/>
  <path d="M 176 70 A 146 146 0 0 1 290 47" fill="none" stroke="var(--c4)" stroke-width="22" stroke-linecap="round"/>
  <path d="M 389 208 A 130 130 0 0 1 329 300" fill="none" stroke="var(--c4)" stroke-width="30" stroke-linecap="round"/></svg>
noktalar:
  - { x: 50, y: 48, ad: "Çekirdek: trigliserid ve kolesterol esteri", not: "Apolar lipidler suya değmeyen iç kısımda durur. Turuncu daireler trigliserid, mavi daireler kolesterol esteridir." }
  - { x: 23, y: 45, ad: Fosfolipid, not: "Amfipatiktir. Polar başı plazmaya, apolar kuyrukları çekirdeğe bakar." }
  - { x: 38, y: 82, ad: Serbest kolesterol, not: "Fosfolipidlerin arasında, dış tabakada yer alır." }
  - { x: 45, y: 13, ad: "Yüzeyel (periferik) apoprotein", not: "ApoA, apoC ve apoE bu gruptadır. Lipoproteinler arasında aktarılabilir." }
  - { x: 72, y: 66, ad: İntegral apoprotein, not: "ApoB-48 ve apoB-100 gibi, dış tabakaya gömülü proteinlerdir." }
```

Dizilişin mantığı suyla ilişkidir. Trigliserid ve kolesterol esteri tümüyle apolardır, suya değmemesi gerekir; bu yüzden çekirdektedir. Fosfolipid ve serbest kolesterol **amfipatiktir**, yani hem suyu seven hem sudan kaçan kısım taşır; bu yüzden kabuktadır. Kabuğun hidrofilik dış yüzü taneciğe plazmada çözünürlük kazandırır. Apoproteinler ayrıca hangi lipidin nereye girip çıkacağını düzenler. Apo-A, B, C ve E sınıflarının her birinin alt grupları vardır; yapıldıkları yer ve bulundukları lipoprotein farklıdır.

## Dört ana sınıf ve bir ara basamak

Plazma lipoproteinleri içerdikleri lipide ve yoğunluklarına göre ayrılır. Trigliserid oranı arttıkça tanecik büyür ve yoğunluğu düşer; protein oranı arttıkça küçülür ve yoğunlaşır. Şilomikron bu dizinin bir ucunda, HDL öbür ucundadır. Dört ana grup ile bir ara grup (IDL) vardır; ağırlıklarının %50-90'ı lipiddir.

| Lipoprotein | Oluştuğu yer | Öne çıkan içerik | Görevi |
|---|---|---|---|
| Şilomikron (CM) | Bağırsak | Besinsel trigliserid | Trigliseridi bağırsaktan dokulara taşır |
| VLDL (çok düşük dansiteli) | Karaciğer | Endojen trigliserid | Trigliseridi karaciğerden yağ dokusuna taşır |
| IDL (ara dansiteli) | VLDL'den | Eşite yakın trigliserid ve kolesterol | Geçiş biçimi |
| LDL (düşük dansiteli) | VLDL'nin lipid kaybıyla, plazmada | En çok kolesterol | Kolesterolü karaciğer dışı dokulara taşır |
| HDL (yüksek dansiteli) | Karaciğer, bağırsak | Protein ve fosfolipid | Kolesterolü dokulardan karaciğere taşır |

```widget
ad: biyokimya/LipoproteinBilesimi
```

Büyüklük sırası **şilomikron > VLDL > LDL > HDL** biçimindedir: en büyük şilomikron, en küçük HDL'dir. Elektroforezde şilomikron başlangıçta kalır, HDL anoda en çok yaklaşır. Göç sırası azdan çoğa şöyledir: şilomikron, LDL (β), VLDL (pre-β), HDL (α). Dikkat edersen bu sıra büyüklük sırasıyla aynı değildir; VLDL, LDL'den büyük olduğu hâlde daha uzağa gider.

![Şilomikron: en büyük tanecik, neredeyse tamamı trigliserid](ikon/biyo-silomikron.svg)
![VLDL: karaciğerde yapılan trigliserid taşıyıcısı](ikon/biyo-vldl.svg)
![LDL: kolesterolce en zengin tanecik](ikon/biyo-ldl.svg)
![HDL: en küçük tanecik, protein oranı yüksek](ikon/biyo-hdl.svg)

```esles
baslik: Lipoproteini görevle eşleştir
ciftler:
  - [Şilomikron, Besin trigliseridini dokulara götürür]
  - [VLDL, Karaciğerin yaptığı trigliseridi yağ dokusuna götürür]
  - [IDL, VLDL ile LDL arasındaki geçiş biçimidir]
  - [LDL, Kolesterolü karaciğer dışı dokulara taşır]
  - [HDL, Kolesterolü karaciğere geri getirir]
```

## Taşıma yolları

```svg
baslik: "Lipoproteinlerin taşıma yolları"
aciklama: "Şilomikron besin yağını, VLDL karaciğer yağını, LDL kolesterolü dokuya, HDL kolesterolü karaciğere taşır."
kod: |
  <svg viewBox="0 0 520 486"><rect x="188" y="8" width="144" height="48" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="260.0" y="38" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer</text>
  <rect x="8" y="398" width="140" height="46" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="78.0" y="426" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">İnce bağırsak</text>
  <rect x="8" y="272" width="140" height="58" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="78.0" y="298" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Şilomikron</text><text x="78.0" y="318" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">apoB-48</text>
  <rect x="8" y="120" width="140" height="58" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="78.0" y="146" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Kalıntı</text><text x="78.0" y="166" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">apoE</text>
  <line x1="78" y1="396" x2="78.0" y2="343.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="78.0,334.0 83.5,343.0 72.5,343.0" fill="var(--c1)"/>
  <text x="88" y="370" text-anchor="start" font-size="17" fill="var(--ink-2)">lenf</text>
  <line x1="78" y1="270" x2="78.0" y2="191.0" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="78.0,182.0 83.5,191.0 72.5,191.0" fill="var(--c1)"/>
  <text x="88" y="222" text-anchor="start" font-size="17" fill="var(--ink-2)"><tspan x="88" dy="0">LPL: yağ asidi</tspan><tspan x="88" dy="20">dokuya geçer</tspan></text>
  <path d="M 78 118 C 78 60, 120 34, 178 33" fill="none" stroke="var(--c1)" stroke-width="2.5" class="anim-akis"/><polygon points="186.0,33.0 177.0,38.5 177.0,27.5" fill="var(--c1)"/>
  <rect x="372" y="120" width="140" height="58" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="442.0" y="146" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">VLDL</text><text x="442.0" y="166" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">apoB-100</text>
  <rect x="372" y="228" width="140" height="40" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="442.0" y="254" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">IDL</text>
  <rect x="372" y="318" width="140" height="58" rx="10" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="1.5"/><text x="442.0" y="344" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">LDL</text><text x="442.0" y="364" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">apoB-100</text>
  <rect x="332" y="430" width="180" height="46" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="422.0" y="458" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer dışı doku</text>
  <path d="M 332 33 C 400 34, 442 60, 442 110" fill="none" stroke="var(--c2)" stroke-width="2.5" class="anim-akis"/><polygon points="442.0,118.0 436.5,109.0 447.5,109.0" fill="var(--c2)"/>
  <line x1="442" y1="180" x2="442.0" y2="217.0" stroke="var(--c2)" stroke-width="2.5" class="anim-akis"/><polygon points="442.0,226.0 436.5,217.0 447.5,217.0" fill="var(--c2)"/>
  <text x="432" y="209" text-anchor="end" font-size="17" fill="var(--ink-2)">LPL</text>
  <line x1="442" y1="270" x2="442.0" y2="307.0" stroke="var(--c2)" stroke-width="2.5" class="anim-akis"/><polygon points="442.0,316.0 436.5,307.0 447.5,307.0" fill="var(--c2)"/>
  <line x1="442" y1="378" x2="442.0" y2="419.0" stroke="var(--c5)" stroke-width="2.5" class="anim-akis"/><polygon points="442.0,428.0 436.5,419.0 447.5,419.0" fill="var(--c5)"/>
  <text x="432" y="408" text-anchor="end" font-size="17" fill="var(--ink-2)">kolesterol</text>
  <rect x="206" y="318" width="108" height="58" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="260.0" y="344" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">HDL</text><text x="260.0" y="364" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">apoA</text>
  <path d="M 332 453 C 290 453, 260 430, 260 386" fill="none" stroke="var(--c6)" stroke-width="2.5" class="anim-akis"/><polygon points="260.0,378.0 265.5,387.0 254.5,387.0" fill="var(--c6)"/>
  <line x1="260" y1="316" x2="260.0" y2="69.0" stroke="var(--c6)" stroke-width="2.5" class="anim-akis"/><polygon points="260.0,60.0 265.5,69.0 254.5,69.0" fill="var(--c6)"/>
  <text x="268" y="100" text-anchor="start" font-size="17" fill="var(--ink-2)">kolesterol</text>
  <text x="268" y="118" text-anchor="start" font-size="17" fill="var(--ink-2)">geri döner</text></svg>
```

### Ekzojen yol: şilomikron

Şilomikronun trigliseridi kapillerde lipoprotein lipazla (LPL) boşalır; yağ asitleri kasta yakılır, yağ dokusunda depolanır. Şilomikron trigliseridi böbrek dışındaki dokulara taşır. LPL kapiller endotelinde durur; apoC-II ile etkinleşince çalışır. Kasta yağ asidi CO₂ ve H₂O'ya kadar yakılır, yağ dokusunda trigliserid deposuna girer. Gliserol karaciğere döner.

Trigliseridini boşaltan parçacığa **şilomikron kalıntısı** denir. Kalıntı, karaciğer hücresindeki **apoE reseptörlerince** tanınır, endositozla alınır ve yıkılır. Lizozomlarda yağ asidi, kolesterol, amino asit ve gliserole ayrılır.

### Endojen yol: VLDL'den LDL'ye

Slaytlara göre karaciğerde şilomikron kalıntılarından VLDL oluşur. Ayrıca yakıt gereksinimini aşan yağ asidi veya karbonhidrat alındığında karaciğer trigliserid yapar ve bunu da VLDL olarak paketler:

- Fazla **karbonhidrat** → *de novo* lipogenezle yağa dönüşür.
- Fazla **yağ asidi** → trigliseride çevrilir → VLDL olarak kana verilir.

Karbonhidrattan gidiş şöyledir: glikoz glikolizle piruvata iner, bu sırada DHAP'tan gliserol-3-fosfat ayrılır. Piruvat mitokondride asetil-KoA'ya ve oksaloasetata çevrilir; ikisi sitrat olarak sitozole çıkar. Sitozolde asetil-KoA önce malonil-KoA, sonra yağ asidi sentazla palmitat olur. Palmitat açil-KoA'ya çevrilip gliserol-3-fosfatla birleşir. Oluşan trigliserid, apoproteinler ve diğer lipidlerle VLDL hâlinde paketlenir.

Kanda apoC-II, LPL'yi etkinleştirir ve VLDL trigliseridinden yağ asitleri serbestleşir. VLDL trigliseridini yitirdikçe önce trigliserid ve kolesterolü yaklaşık eşit olan **IDL**'ye, sonra **LDL**'ye dönüşür. Başka deyişle LDL ayrıca üretilmez; VLDL'nin yağı boşalmış, kolesterolü kalmış hâlidir. IDL'yi apoE reseptörü, LDL'yi LDL reseptörü tanır; ikisi de karaciğere alınabilir ve orada **hepatik lipazla** daha ileri yıkılır.

:::klinik Lipoprotein yapılamazsa karaciğer yağlanır
Karaciğerde lipoprotein sentezi herhangi bir etkenle durursa endojen trigliserid dışarı çıkamaz, hücrede birikir ve **karaciğer yağlanması** gelişir.
:::

```karsilastir
baslik: Şilomikron ve VLDL
sutunlar: [Şilomikron, VLDL]
satirlar:
  - { ozellik: Sentez yeri, degerler: [Bağırsak, Karaciğer] }
  - { ozellik: Taşıdığı trigliserid, degerler: ["Besinle alınan (ekzojen)", "Karaciğerde yapılan (endojen)"] }
  - { ozellik: Temel apoB, degerler: [ApoB-48, ApoB-100] }
  - { ozellik: Trigliserid payı, degerler: ["%87", "%57"] }
```

### Tok durumda yağ dokusu

Yemekten sonra insülin iki iş görür: glikozun yağ hücresine girişini artırır ve LPL etkinliğini yükseltir. Glikozdan DHAP üzerinden gliserol-3-fosfat yapılır; LPL'nin serbestlediği yağ asitleri açil-KoA'ya çevrilir. İkisi birleşince trigliserid depolanır. İnsülin olmadan bu iki kaynağın ikisi de azalır.

## LDL hücrede ne yapar?

LDL trigliseridce fakir, kolesterol ve esterlerince zengindir; temel apoproteini **apoB-100**'dür. Karaciğer dışı hücrelerin yüzey reseptörleri apoB-100'ü tanır.

```adimlar
baslik: LDL'nin hücreye alınması
adimlar:
  - ad: Bağlanma
    metin: "LDL, hücre zarının kaplı bölgesindeki **LDL reseptörüne** apoB-100 ile bağlanır."
  - ad: Endositoz
    metin: "Zar içe çöker, LDL ve reseptörleri taşıyan **kaplı vezikül** oluşur."
  - ad: Lizozomla kaynaşma
    metin: "Vezikül, asit lipaz gibi hidrolitik enzimler taşıyan lizozomla birleşir."
  - ad: Yıkım
    metin: "LDL'den **amino asit, kolesterol ve yağ asidi** açığa çıkar."
  - ad: Denge
    metin: "Hücrede artan kolesterol kendi miktarını düşürecek yanıtları başlatır."
```

Bu düzen hücrenin kolesterol gereksinimini dışarıdan karşılamasını sağlar. İçeride kolesterol yeterince artınca hücre alımı da yapımı da kısar. Serbestleşen kolesterol ya da türevi hücrede şu etkileri yapar:

1. Hücre zarı gibi yapılarda kullanılır.
2. **HMG-KoA redüktaz etkinliğini azaltır**, yeni kolesterol sentezi yavaşlar.
3. **ACAT'yi uyarır**, fazla kolesterol ester olarak depolanır.
4. **LDL reseptörü sentezini azaltır**, hücreye giren LDL düşer.

## HDL ve ters taşıma

HDL α-lipoproteindir ve en küçük tanecik olmasına karşın protein oranı en yüksek olandır. Kolesterol ve triaçilgliserolü çevreden toplayıp karaciğere götürür, kanı bunlardan arındırır. Taşıma yönü LDL'nin tersinedir: LDL kolesterolü dokuya götürür, HDL dokudan alıp karaciğere getirir. Karaciğer bu kolesterolü safra asidine çevirebilir. Bu nedenle HDL **antiaterojenik** etkilidir; HDL düzeyi ile koroner kalp hastalığı riski **ters orantılıdır**.

## Ateroskleroza giden yol

Kanda LDL aşırı artınca süperoksit ve H₂O₂ gibi etkenlerle oksitlenir. E, C ve A vitaminleri bu oksidasyonu baskılar. Oksitlenmiş LDL'yi retiküloendotelyal sistem makrofajları **reseptör aracısız** yutar. Olağan hücre kolesterol artınca LDL reseptörünü azaltıp alımı durdurur; makrofajda ise alım reseptöre bağlı olmadığından bu fren işlemez. Hücre lipidle dolar ve **köpük hücreye** dönüşür.

![Köpük hücre: sitoplazması lipid damlacıklarıyla dolmuş makrofaj](ikon/biyo-kopuk-hucre.svg)

```adimlar
baslik: Damar duvarında plak gelişimi
adimlar:
  - ad: Normal damar
    metin: "Duvar üç katlıdır: intima, media ve adventisya. İçte endotel hücreleri, mediada düz kas hücreleri bulunur."
  - ad: Yağlı çizgiler
    metin: "Köpük hücreler endotelin altında toplanır. Gençlerde de sık görülür; endotel hasarı her zaman belirgin değildir."
  - ad: Çoğalma ve göç
    metin: "Endotel hasarlanınca trombositler kümelenir. Düz kas hücreleri çoğalır ve intimaya göç eder."
  - ad: Fibröz plak
    metin: "Hücreler, plağın üzerinde kapak oluşturan fibröz madde salgılar. İçeride kalan hücreler ölmeye başlar, hücre dışında lipid birikir."
  - ad: İlerlemiş lezyon
    metin: "Ölü doku ve lipid çoğalır, kireçlenme ve kanama görülür."
```

Düz kas hücrelerinde kolesterol esteri birikmesi de arter duvarında aterosklerotik plak gelişimine katkı verir.

:::onemli LDL-kolesterol ve risk
Ateroskleroz, yüksek kolesterole ve özellikle yüksek **LDL-kolesterole** bağlı gelişir. Düşük düzey düşük riski, **130-160 mg/dl** orta riski, **160 mg/dl'nin üzeri** yüksek riski gösterir.
:::

:::ozet Bölüm özeti
Şilomikron besin yağını, VLDL karaciğer yağını taşır; ikisini de LPL boşaltır. VLDL, IDL üzerinden LDL'ye dönüşür. LDL kolesterolü dokuya götürür, HDL geri getirir. Fazla LDL oksitlenirse köpük hücre ve plak oluşur.
:::
