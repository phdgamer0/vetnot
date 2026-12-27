---
baslik: Keton cisimleri ve etil alkol metabolizması
ozet: Keton cisimlerinin yapımı, ketozisin açlıkta ve diyabette ortaya çıkışı; etil alkolün yıkımı ve NADH artışının sonuçları.
grup: Lipid metabolizması
sure: 30
slaytlar: "228-245, 302-312"
hedefler:
  - Üç keton cismini ve biyosentez basamaklarını enzimleriyle yazabilmek
  - Açlık ve diyabette ketozisin neden geliştiğini oksaloasetat üzerinden açıklayabilmek
  - Ketonemi, ketonüri, ketozis ve ketoasidoz terimlerini ayırt edebilmek
  - Etil alkolün yıkım yollarını ve NADH/NAD⁺ artışının etkilerini yorumlayabilmek
---

## Keton cisimleri nedir?

Keton cisimleri, karaciğerde yağ asidi oksidasyonunun **normal** son ürünleridir. Üç tanedir:

| Keton cismi | Yapı | Özelliği |
|---|---|---|
| Asetoasetik asit (asetoasetat) | CH₃-CO-CH₂-COOH | İlk oluşan keton cismi |
| β-hidroksibütirik asit (β-hidroksibütirat) | CH₃-CHOH-CH₂-COOH | Asetoasetatın indirgenmesiyle oluşur |
| Aseton | CH₃-CO-CH₃ | Asetoasetattan CO₂ ayrılmasıyla oluşur; uçucu ve toksiktir |

Karaciğerde sentezlenir, kana verilir ve öteki organlara gönderilir. Asetoasetat ile β-hidroksibütirat kalp, iskelet kası, böbrek ve beyin için enerji kaynağıdır. Karaciğer, yağ asidini kendi yakamadığı kadarını bu küçük, suda çözünür yakıta çevirerek başka dokulara devreder.

Az miktarda bulunmaları olağandır. Sorun, üretimin kullanımı aşmasıyla başlar: kanda birikir, idrara geçerler.

## Biyosentez: iki asetil-KoA'dan keton cismine

Yolun tümü karaciğer mitokondrisinin **matriksinde** yürür. Başlangıç maddesi asetil-KoA'dır; enerji metabolizmasının önemli bir ara ürünü olan bu madde yağ asitlerinden, amino asitlerden ve glikozdan gelebilir.

```svg
baslik: "Keton cisimlerinin biyosentezi"
aciklama: "Yol karaciğer mitokondrisinde yürür; asetoasetat önce oluşur, diğer iki keton cismi ondan türer."
kod: |
  <svg viewBox="0 0 430 524"><rect x="87.0" y="6" width="250" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">2 asetil-KoA</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">2C + 2C</text>
  <line x1="212" y1="62" x2="212.0" y2="91.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,100.0 206.5,91.0 217.5,91.0" fill="var(--accent)"/>
  <text x="198" y="86" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">tiyolaz</text>
  <line x1="215" y1="75" x2="253.0" y2="78.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,79.0 252.6,83.7 253.5,72.8" fill="var(--c4)"/>
  <text x="268" y="84" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <rect x="87.0" y="102" width="250" height="54" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="126" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetoasetil-KoA</text><text x="212.0" y="146" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">4C</text>
  <line x1="212" y1="158" x2="212.0" y2="211.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,220.0 206.5,211.0 217.5,211.0" fill="var(--accent)"/>
  <text x="198" y="194" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">HMG-KoA sentaz</text>
  <path d="M 262 170 C 198 172, 198 206, 254 208" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,208.5 253.0,214.0 253.0,203.0" fill="var(--c4)"/>
  <text x="268" y="174" text-anchor="start" font-size="16" fill="var(--ink)">asetil-KoA + H₂O</text>
  <text x="268" y="214" text-anchor="start" font-size="16" fill="var(--ink)">KoA-SH</text>
  <rect x="87.0" y="222" width="250" height="72" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="246" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">HMG-KoA</text><text x="212.0" y="266" text-anchor="middle" font-size="15.5" fill="var(--ink-2)"><tspan x="212.0" dy="0">β-hidroksi-β-metilglutaril-</tspan><tspan x="212.0" dy="18">KoA</tspan></text>
  <line x1="212" y1="296" x2="212.0" y2="325.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,334.0 206.5,325.0 217.5,325.0" fill="var(--accent)"/>
  <text x="198" y="320" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">HMG-KoA liyaz</text>
  <line x1="215" y1="309" x2="253.0" y2="312.2" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,313.0 252.6,317.7 253.5,306.8" fill="var(--c4)"/>
  <text x="268" y="318" text-anchor="start" font-size="16" fill="var(--ink)">asetil-KoA</text>
  <rect x="87.0" y="336" width="250" height="54" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="212.0" y="360" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetoasetat</text><text x="212.0" y="380" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">ilk keton cismi</text><line x1="150" y1="392" x2="100.9" y2="466.5" stroke="var(--accent)" stroke-width="2.5"/><polygon points="96.0,474.0 96.4,463.5 105.5,469.5" fill="var(--accent)"/>
  <line x1="274" y1="392" x2="323.1" y2="466.5" stroke="var(--accent)" stroke-width="2.5"/><polygon points="328.0,474.0 318.5,469.5 327.6,463.5" fill="var(--accent)"/>
  <text x="100" y="426" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">dekarboksi-</text>
  <text x="100" y="445" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic">lasyon: CO₂</text>
  <text x="312" y="426" text-anchor="start" font-size="16" fill="var(--ink)">NADH + H⁺</text>
  <text x="312" y="445" text-anchor="start" font-size="16" fill="var(--ink)">→ NAD⁺</text>
  <rect x="8" y="476" width="170" height="42" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="93.0" y="502" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Aseton</text>
  <rect x="222" y="476" width="200" height="42" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="322.0" y="502" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">β-hidroksibütirat</text></svg>
```

**1. Asetoasetil-KoA oluşur.** İki molekül asetil-KoA, tiyolaz enzimiyle kondense olur; bir KoA-SH ayrılır. Bu tepkime β-oksidasyonun son basamağının tersi yönündedir. Üç keton cismi de dolaylı olarak bu dört karbonlu maddeden türer.

**2. HMG-KoA oluşur.** Asetoasetil-KoA üçüncü bir asetil-KoA ile birleşir ve **β-hidroksi-β-metilglutaril-KoA** (HMG-KoA) verir. Enzim **HMG-KoA sentazdır**; tepkimede su kullanılır, KoA-SH ayrılır.

**3. Asetoasetat serbestleşir.** **HMG-KoA liyaz**, HMG-KoA'yı serbest asetoasetat ve asetil-KoA'ya parçalar. Karaciğerde ilk oluşan keton cismi bu yüzden asetoasetattır.

**4. Asetoasetat iki yöne gider.**

- **β-hidroksibütirat dehidrojenaz**, bir mitokondri enzimidir. Asetoasetatı **NADH** kullanarak β-hidroksibütirata indirger.
- Karboksil grubunu CO₂ olarak yitiren asetoasetat **asetona** dönüşür. Sağlıklı bireyde bu olay enzimsiz ve çok az miktarda gerçekleşir. Tedavi edilmemiş diyabette asetoasetat çok artar; hem kendiliğinden hem de **asetoasetat dekarboksilaz** ile önemli miktarda aseton oluşur.

```sirala
baslik: Keton cismi yolunu sırala
ogeler: [Asetil-KoA, Asetoasetil-KoA, HMG-KoA, Asetoasetat, β-hidroksibütirat]
```

:::dikkat HMG-KoA iki yolda da var
HMG-KoA kolesterol (sterol) sentezinin de ara ürünüdür. Yolları hücredeki yer ayırır:

- **Mitokondri:** HMG-KoA liyaz burada bulunur, ürün **keton cismidir**.
- **Sitozol:** HMG-KoA'yı sitozolik bir enzim yapar; liyaz bulunmadığı için ürün keton cismi olmaz, yol **mevalonata** gider.
:::

## Asetil-KoA neden keton cismine yönelir?

Asetil-KoA'nın olağan yolu sitrik asit döngüsüdür. Döngüye girebilmesi için **oksaloasetatla** birleşip sitrat oluşturması gerekir. Oksaloasetat yoksa asetil-KoA kapıda kalır. Ketozisin anahtarı burasıdır.

```svg
baslik: "Açlıkta asetil-KoA neden keton cismine gider?"
aciklama: "Glikoneojenez oksaloasetatı tüketir; TCA döngüsüne giremeyen asetil-KoA keton cismine yönelir."
kod: |
  <svg viewBox="0 0 450 380"><rect x="4" y="4" width="442" height="372" rx="16" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="18" y="28" text-anchor="start" font-size="17" fill="var(--ink)" font-weight="700">Karaciğer hücresi</text>
  <rect x="16" y="150" width="110" height="50" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="71.0" y="180" text-anchor="middle" font-size="17" fill="var(--ink)">Yağ asitleri</text>
  <rect x="176" y="150" width="120" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><text x="236.0" y="180" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text>
  <line x1="128" y1="175" x2="165.0" y2="175.0" stroke="var(--c1)" stroke-width="3" class="anim-akis"/><polygon points="174.0,175.0 165.0,180.5 165.0,169.5" fill="var(--c1)"/>
  <text x="150" y="140" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">β-oksidasyon</text>
  <rect x="156" y="50" width="160" height="44" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="236.0" y="78" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Keton cisimleri</text>
  <line x1="236" y1="148" x2="236.0" y2="106.0" stroke="var(--c4)" stroke-width="5" class="anim-akis"/><polygon points="236.0,97.0 241.5,106.0 230.5,106.0" fill="var(--c4)"/>
  <text x="248" y="128" text-anchor="start" font-size="15.5" fill="var(--c4)" font-weight="700">yol genişler</text>
  <rect x="338" y="150" width="100" height="50" rx="10" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="1.5"/><text x="388.0" y="170" text-anchor="middle" font-size="17" fill="var(--ink)"><tspan x="388.0" dy="0">TCA</tspan><tspan x="388.0" dy="20">döngüsü</tspan></text>
  <line x1="298" y1="175" x2="327.0" y2="175.0" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="6 5"/><polygon points="336.0,175.0 327.0,180.5 327.0,169.5" fill="var(--ink-2)"/>
  <text x="318" y="222" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">az miktar</text>
  <rect x="296" y="244" width="142" height="42" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="367.0" y="270" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Oksaloasetat</text>
  <line x1="388" y1="242" x2="388.0" y2="212.0" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="6 5"/><polygon points="388.0,203.0 393.5,212.0 382.5,212.0" fill="var(--ink-2)"/>
  <rect x="150" y="318" width="150" height="44" rx="10" fill="var(--c3-soft)" stroke="var(--c3)" stroke-width="1.5"/><text x="225.0" y="346" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Glikoz</text>
  <line x1="350" y1="288" x2="298.2" y2="312.2" stroke="var(--c3)" stroke-width="3" class="anim-akis"/><polygon points="290.0,316.0 295.8,307.2 300.5,317.2" fill="var(--c3)"/>
  <text x="336" y="322" text-anchor="start" font-size="15.5" fill="var(--ink-2)" font-style="italic">glikoneojenez</text>
  <text x="16" y="240" text-anchor="start" font-size="16" fill="var(--ink)">Oksaloasetat çekilince</text>
  <text x="16" y="260" text-anchor="start" font-size="16" fill="var(--ink)">asetil-KoA döngüye</text>
  <text x="16" y="280" text-anchor="start" font-size="16" fill="var(--ink)">giremez, birikir.</text></svg>
```

### Açlıkta

Açlıkta karaciğer kan glikozunu korumak için glikoneojenez yapar. Bunun için sitrik asit döngüsünden oksaloasetat çekilir. **Şiddetli açlıkta** glikoneojenez oksaloasetatı tüketir; karaciğer mitokondrisinde oksaloasetat derişimi çok düşer. Aynı anda yağ dokusundan gelen yağ asitleri bol asetil-KoA üretir. Asetil-KoA'nın ancak küçük bir bölümü döngüye girebilir, **çoğu keton cismine** gider.

### Tedavi edilmemiş diyabette

İnsülin yetersizdir; karaciğer dışı dokular kanda bol glikoz olduğu hâlde onu yeterince alamaz. Hücre glikozsuz kaldığı için enerjiyi yağdan karşılamaya çalışır, yağ asidi oksidasyonu artar. Fazla asetil-KoA'nın bir kısmı keton cismi yapımına sapar. Sonuç açlıktakine benzer, ama kan glikozu yüksektir.

```karsilastir
baslik: İki durumda ketozis
sutunlar: [Şiddetli açlık, Tedavi edilmemiş diyabet]
satirlar:
  - { ozellik: Çıkış noktası, degerler: [Glikoz alınmıyor, "İnsülin yetersiz, dokular glikozu alamıyor"] }
  - { ozellik: Yağ asidi oksidasyonu, degerler: [Artar, Artar] }
  - { ozellik: Slaytta vurgulanan neden, degerler: ["Glikoneojenez oksaloasetatı tüketir", "Artan yağ oksidasyonu asetil-KoA fazlası doğurur"] }
  - { ozellik: Sonuç, degerler: ["Asetil-KoA'nın çoğu keton cismine gider", "Asetil-KoA'nın bir kısmı keton cismine sapar"] }
```

## Ketozisin terimleri ve sonuçları

Keton cisimleri bazı metabolizma bozukluklarında kanda artar ve idrarda saptanır.

```kartlar
baslik: Terim kartları
kartlar:
  - { on: Ketonemi, arka: Kanda keton cismi artışı }
  - { on: Ketonüri, arka: İdrarda keton cismi saptanması }
  - { on: Ketozis, arka: "Kanda ve idrarda keton cisimlerinin artması" }
  - { on: Asidoz, arka: "Kan pH'sının düşmesi" }
  - { on: Ketoasidoz, arka: "Asidoz ile ketozisin birlikte bulunması" }
```

Asetoasetat ve β-hidroksibütirat asittir. Kanda artmaları **pH'yı düşürür** ve asidoza yol açar. Ketozis ile asidoz bir araya gelirse tablo **ketoasidoz** adını alır.

:::klinik Nefesteki koku
Aseton toksik ve uçucudur; akciğerlerden nefesle atılır ve nefese kendine özgü bir koku verir. Bu koku bazen hastalığın şiddetini değerlendirmede yararlı olur.
:::

## Etil alkolün emilimi ve ilk oksidasyonu

Etil alkol de asetil-KoA'ya bağlanan bir yakıttır; yıkımı karaciğerin öteki yollarını doğrudan etkiler. İçkiyle alınan etil alkolün %20'si mideden, %50'si ince bağırsaktan emilir. Emilen alkolün **%90'ı karaciğerde** yıkılır.

```svg
baslik: "Etil alkolün karaciğerdeki yolu"
aciklama: "İki oksidasyon basamağının ikisi de NADH üretir; antabus ikinci basamağı durdurur."
kod: |
  <svg viewBox="0 0 430 366"><rect x="97.0" y="6" width="230" height="54" rx="10" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="1.5"/><text x="212.0" y="30" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Etil alkol</text><text x="212.0" y="50" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">etanol</text>
  <line x1="212" y1="62" x2="212.0" y2="115.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,124.0 206.5,115.0 217.5,115.0" fill="var(--accent)"/>
  <text x="198" y="88" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">alkol dehidrojenaz</tspan><tspan x="198" dy="19">(sitozol)</tspan></text>
  <path d="M 262 74 C 198 76, 198 110, 254 112" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,112.5 253.0,118.0 253.0,107.0" fill="var(--c4)"/>
  <text x="268" y="78" text-anchor="start" font-size="16" fill="var(--ink)">NAD⁺</text>
  <text x="268" y="118" text-anchor="start" font-size="16" fill="var(--ink)">NADH + H⁺</text>
  <rect x="97.0" y="126" width="230" height="36" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/><text x="212.0" y="150" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetaldehit</text>
  <line x1="212" y1="164" x2="212.0" y2="217.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,226.0 206.5,217.0 217.5,217.0" fill="var(--accent)"/>
  <text x="198" y="190" text-anchor="end" font-size="16" fill="var(--ink-2)" font-style="italic"><tspan x="198" dy="0">aldehit dehidrojenaz</tspan><tspan x="198" dy="19">(mitokondri)</tspan></text>
  <path d="M 262 176 C 198 178, 198 212, 254 214" fill="none" stroke="var(--c4)" stroke-width="2"/><polygon points="262.0,214.5 253.0,220.0 253.0,209.0" fill="var(--c4)"/>
  <text x="268" y="180" text-anchor="start" font-size="16" fill="var(--ink)">NAD⁺</text>
  <text x="268" y="220" text-anchor="start" font-size="16" fill="var(--ink)">NADH + H⁺</text>
  <rect x="97.0" y="228" width="230" height="36" rx="10" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/><text x="212.0" y="252" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetik asit (asetat)</text>
  <line x1="212" y1="266" x2="212.0" y2="295.0" stroke="var(--accent)" stroke-width="2.5"/><polygon points="212.0,304.0 206.5,295.0 217.5,295.0" fill="var(--accent)"/>
  <rect x="97.0" y="306" width="230" height="54" rx="10" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/><text x="212.0" y="330" text-anchor="middle" font-size="17" fill="var(--ink)" font-weight="700">Asetil-KoA</text><text x="212.0" y="350" text-anchor="middle" font-size="15.5" fill="var(--ink-2)">Krebs döngüsünde CO₂ olur</text></svg>
```

**Birinci basamak.** Sitozoldeki **alkol dehidrojenaz**, etil alkolü **asetaldehide** oksitler. Koenzim NAD⁺'dir, NADH oluşur.

**İkinci basamak.** Asetaldehit, mitokondrideki **aldehit dehidrojenaz** ya da ksantin oksidaz tarafından **asetik aside** çevrilir. Aldehit dehidrojenaz da NAD⁺ kullanır, yine NADH oluşur.

### Yan yollar

Alkolü asetaldehide çeviren tek enzim alkol dehidrojenaz değildir:

| Yer | Sistem | Kullandığı |
|---|---|---|
| Sitozol | Alkol dehidrojenaz (ADH) | NAD⁺ |
| Mikrozom | Mikrozomal etanol oksitleyici sistem (MEOS, CYP2E1) | NADPH ve O₂ |
| Peroksizom | Katalaz | H₂O₂ |

### Asetat nereye gider?

Oluşan asetatın büyük bölümü karaciğerden çıkar. Karaciğer dışı dokularda asetil-KoA'ya, Krebs döngüsünde de CO₂'ye çevrilir. Karaciğerde kalan asetil-KoA ise **lipid ve steroid sentezinin** öncül maddesi olur.

:::klinik Antabus nasıl çalışır?
Kronik alkolizm tedavisinde kullanılan **antabus** (disülfiram), asetaldehitten asetik asit oluşumunu engeller. Alkol alınırsa asetaldehit birikir; hoşa gitmeyen belirtiler, hatta ağır hastalık tablosu doğar. Bu deneyim alkole karşı tiksinti yaratır ve yeniden içme isteğini kırar.
:::

## NADH/NAD⁺ oranı artınca ne olur?

Alkolün iki oksidasyon basamağı da NAD⁺ tüketip NADH üretir. Oran NADH lehine kayar. NAD⁺ bekleyen yollar yavaşlar, NADH kullanan yollar hızlanır. Dört sonucu vardır.

**1. Laktat artar, ürik asit atılamaz.** Sitrat döngüsünün etkinliği azalır; piruvat laktata çevrilir. Artan laktat, ürik asidin idrarla atılmasını azaltır ve **hiperürisemi** gelişebilir.

**2. Glikoneojenez baskılanır.** Karaciğer yeterince glikoz yapamaz, **hipoglisemi** gelişebilir.

**3. Bağ dokusu artar.** Prolil hidroksilaz etkinleşir, kollajen sentezi artar; karaciğerde bağ dokusu çoğalır.

**4. Karaciğer yağlanır.** Yağ asidi oksidasyonu azalır. Kanda artan yağ asitleri yakılamayınca trigliserid yapımına gider ve karaciğerde birikir.

![Yağlı karaciğer: organ büyümüş, yüzeyi sarı turuncu renk almış](biyokimya/yagli-karaciger.webp)

```esles
baslik: Etkiyi sonucuyla eşleştir
ciftler:
  - [Laktat artışı, Hiperürisemi]
  - [Glikoneojenezin baskılanması, Hipoglisemi]
  - [Prolil hidroksilazın etkinleşmesi, Karaciğerde bağ dokusu artışı]
  - [Yağ asidi oksidasyonunun azalması, Karaciğer yağlanması]
```

:::ozet Bölüm özeti
Asetil-KoA → asetoasetil-KoA → HMG-KoA → asetoasetat yolu karaciğer mitokondrisindedir; β-hidroksibütirat ve aseton asetoasetattan türer. Açlıkta oksaloasetat tükenince, diyabette yağ oksidasyonu artınca keton cismi birikir. Etil alkol iki basamakta asetata oksitlenir; biriken NADH laktat artışı, hipoglisemi, bağ dokusu artışı ve yağlanma doğurur.
:::
