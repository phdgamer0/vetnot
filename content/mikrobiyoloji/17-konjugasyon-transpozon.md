---
baslik: Konjugasyon ve yer değiştiren genetik elementler
ozet: F faktörünün üç hâli, konjugasyonla gen aktarımı ve haritalama; insersiyon sekansları, transpozonlar, Mu fajı ve integronlar.
grup: Bakteri genetiği
sure: 30
slaytlar: "586-602, 617-634"
hedefler:
  - Seks pilusunu normal pilustan ayırıp konjugasyonun aşamalarını sıralayabilmek
  - F⁺, Hfr ve F' vericileriyle yapılan çaprazların sonucunu tahmin edebilmek
  - Kesintili konjugasyonla gen haritası çıkarmanın mantığını açıklayabilmek
  - IS elementlerinin yapısını (IR, DR, transpozaz) çizebilmek ve transpozonlardan ayırabilmek
  - Transpozisyonun üç biçimini ve sonuçlarını açıklayabilmek
---

## Konjugasyon nedir?

**Konjugasyon**, verici hücre DNA'sının tümünün veya bir parçasının **seks pilusu** aracılığıyla alıcıya aktarılmasıdır. Transformasyondan farkı, iki canlı hücrenin birbirine temas etmesidir.

Köprüyü verici kurar. Seks pilusunun yapımını hücredeki özel genler yönetir. Bu pilus sıradan piluslardan ayrılır:

```karsilastir
baslik: Seks pilusu ve normal pilus
sutunlar: [Seks pilusu, Normal pilus (fimbria)]
satirlar:
  - { ozellik: Boyut, degerler: [Daha uzun ve kalın, Daha kısa ve ince] }
  - { ozellik: Gen aktarımı, degerler: ["İçi boştur, köprü olur; genetik materyal içinden geçer", Rolü yoktur] }
```

```svg
baslik: Seks pilusuyla birleşen iki bakteri
aciklama: Vericideki F plazmidinin tek iplikçiği konjugasyon köprüsünden geçerek alıcıya ulaşır.
kod: |
  <svg viewBox="0 0 520 210">
    <rect x="12" y="40" width="200" height="110" rx="52" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="3"/>
    <rect x="308" y="40" width="200" height="110" rx="52" fill="var(--c5-soft)" stroke="var(--c5)" stroke-width="3"/>
    <path d="M210 84H310M210 106H310" stroke="var(--c2)" stroke-width="3"/>
    <ellipse cx="84" cy="96" rx="38" ry="24" fill="none" stroke="var(--ink-2)" stroke-width="4"/><ellipse cx="438" cy="96" rx="38" ry="24" fill="none" stroke="var(--ink-2)" stroke-width="4"/>
    <circle cx="164" cy="95" r="17" fill="none" stroke="var(--c4)" stroke-width="4"/>
    <path d="M181 95H372" stroke="var(--c4)" stroke-width="4" class="anim-akis" stroke-dasharray="8 6"/><path d="M364 87L376 95L364 103z" fill="var(--c4)"/>
    <g text-anchor="middle" font-size="16" fill="var(--ink)"><text x="112" y="26" font-weight="700">verici (donör)</text><text x="408" y="26" font-weight="700">alıcı (resipient)</text><text x="260" y="72">seks pilusu</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink-2)"><text x="112" y="176">kromozom ve F plazmidi</text><text x="260" y="134">tek iplikçik</text><text x="408" y="176">kromozom</text></g>
    <path d="M164 114V160" stroke="var(--c4)" stroke-width="1.5" opacity="0"/>
  </svg>
```

## F faktörü ve üç hâli

Seks pilusu yapma yeteneğini **F plazmidi (F faktörü)** verir. F plazmidi hangi bakteriye geçerse o bakteri seks pilusu yapar, yani verici olur. F plazmidi yaklaşık **100 kb**'dir ve şu bölgeleri taşır:

- **tra operonu:** 21 genlik bölgedir, pilus yapımını ve aktarımı kodlar.
- **oriV:** plazmidin replikasyon orijinidir (RO).
- **oriT:** transferin başladığı yerdir.
- **IS2, IS3 ve γδ (Tn1000):** insersiyon sekansları ve bir transpozondur.

![Halkasal plazmid (temsilî çizim). Farklı renkli bölüm, plazmidin taşıdığı ek geni gösterir.](ikon/b-plazmid.svg)

F faktörü hücrede üç hâlde bulunabilir. Bir hâlden ötekine geçiş çift yönlüdür:

```svg
baslik: F faktörünün üç hâli
aciklama: F faktörü bağımsız plazmid (F artı), kromozoma katılmış (Hfr) veya kromozomdan parça alarak ayrılmış (F üssü) hâlde bulunur.
kod: |
  <svg viewBox="0 0 520 260">
    <g fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="2"><rect x="12" y="44" width="136" height="160" rx="34"/><rect x="192" y="44" width="136" height="160" rx="34"/><rect x="372" y="44" width="136" height="160" rx="34"/></g>
    <g fill="none" stroke-width="5"><circle cx="80" cy="146" r="38" stroke="var(--c5)"/><circle cx="80" cy="78" r="16" stroke="var(--c4)"/>
      <path d="M232 112A38 38 0 1 0 288 112" stroke="var(--c5)"/><path d="M232 112A38 38 0 0 1 288 112" stroke="var(--c4)"/>
      <path d="M424 116A38 38 0 1 0 456 116" stroke="var(--c5)"/><path d="M424 116A38 38 0 0 1 456 116" stroke="var(--c5)"/><path d="M432 66A17 17 0 1 0 450 68" stroke="var(--c4)"/><path d="M432 66A17 17 0 0 1 450 68" stroke="var(--c5)"/></g>
    <path d="M152 124H188M160 116L150 124L160 132M180 116L190 124L180 132M332 124H368M340 116L330 124L340 132M360 116L370 124L360 132" fill="none" stroke="var(--ink-2)" stroke-width="2.5"/>
    <g text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)"><text x="80" y="30">F⁺</text><text x="260" y="30">Hfr</text><text x="440" y="30">F'</text></g>
    <g text-anchor="middle" font-size="15" fill="var(--ink)"><text x="80" y="226">bağımsız plazmid</text><text x="260" y="226">kromozoma katılı</text><text x="260" y="245">(epizom)</text><text x="440" y="226">konak geni taşıyan</text><text x="440" y="245">plazmid</text></g>
  </svg>
```

1. **F⁺:** F faktörü sitoplazmada bağımsız bir plazmiddir.
2. **Hfr:** F faktörü konak kromozomuna katılmıştır. Kromozoma katılabilen bu tür elemente **epizom** denir. F'nin başlattığı aktarıma kromozom genleri de katıldığı için bu hücrelerde **gen transferi yüksektir**.
3. **F' (F prime):** Kromozoma katılmış F faktörü ayrılırken yanındaki kromozom parçasını da birlikte koparır. Yeniden bağımsız plazmid olur, ama artık bir konak geni taşır.

F⁻ ise F faktörü taşımayan, yani **alıcı** hücredir.

### Aktarım nasıl olur?

Dört temel olay bütün çaprazlarda ortaktır:

```adimlar
baslik: F⁺ × F⁻ konjugasyonu
adimlar:
  - ad: Çift oluşumu
    metin: "Verici, seks pilusuyla alıcıya bağlanır ve **konjugasyon köprüsü** kurulur."
  - ad: Çentik
    metin: "F faktörünün bir iplikçiği **oriT** bölgesinden kopar."
  - ad: Geçiş
    metin: "Ayrılan iplikçik **5' ucu önde** olmak üzere köprüden alıcıya geçer. Vericide kalan iplikçik üzerinde **dönen çember** replikasyonu sürer, böylece verici plazmidini kaybetmez."
  - ad: Tamamlama
    metin: "Alıcıda gelen tek iplikçiğin karşısına tamamlayıcısı sentezlenir. DNA önce çift iplikçikli, sonra halkasal olur."
  - ad: Sonuç
    metin: "F plazmidi alıcının sitoplazmasında kalır. **İki hücre de F⁺** olur."
```

Üç vericiyle yapılan çaprazların sonucu farklıdır:

| Çapraz | Aktarılan | Alıcının son durumu |
|---|---|---|
| **F⁺ × F⁻** | F plazmidi | F⁺ olur |
| **Hfr × F⁻** | F'nin başlattığı kromozom parçası | **F⁻ kalır**, ama homolog rekombinasyonla yeni kromozom geni kazanabilir |
| **F' × F⁻** | F plazmidi ve taşıdığı konak geni | F' olur, konak genini de kazanır |

**Hfr çaprazında** aktarılan doğrusal parça, alıcı kromozomunun homolog bölgesiyle rekombinasyon geçirirse alıcı yeni özelliği kazanır (örneğin a⁻ iken a⁺ olur). Rekombinasyon olmazsa alıcı eski hâlinde kalır. **F' çaprazında** ise gen plazmid üzerinde taşındığı için alıcı o genden iki kopya bulundurur: biri plazmidde, biri kendi kromozomunda. Slayttaki örnekte F'-*lac*⁺ plazmidi *lac*⁻ bir hücreye geçince hücre *lac*⁺/*lac*⁻ olur.

```widget
ad: mikrobiyoloji/Konjugasyon
```

:::dikkat Hfr alıcısı neden F⁺ olmaz?
F⁺ × F⁻ çaprazında aktarılan şey plazmidin kendisidir, alıcı da verici olur. Hfr × F⁻ çaprazında aktarılan şey esas olarak **kromozom parçasıdır**; alıcı gen kazanır ama F⁻ kalır.
:::

### Konjugasyonla gen haritası

Hfr hücresinde kromozom, F'nin katıldığı noktadan başlayarak hep aynı sırayla alıcıya geçer. Çiftleşme belli dakikalarda kesilirse, o ana kadar geçebilmiş genler alıcıda bulunur. Hangi genin kaçıncı dakikada ortaya çıktığına bakılarak **genlerin kromozomdaki sırası** çıkarılır.

Slayttaki deneyde sıfır anı *thr*⁺ *leu*⁺ genlerinin geçişidir. Ardından sırasıyla *azi*, *ton*, *lac* ve *gal* gelir.

```grafik
tur: cizgi
baslik: Kesintili konjugasyonda genlerin ortaya çıkışı
birim: "%"
x: ["0", "10", "20", "30", "40", "50", "60"]
seriler:
  - { ad: azi, veri: [0, 15, 90, 92, 92, 92, 92] }
  - { ad: ton, veri: [0, 0, 70, 79, 80, 80, 80] }
  - { ad: lac, veri: [0, 0, 12, 40, 43, 44, 44] }
  - { ad: gal, veri: [0, 0, 0, 8, 24, 30, 30] }
not: "Yatay eksen dakika, dikey eksen geni kazanan rekombinantların yüzdesi. Değerler slayttaki grafikten yaklaşık okunmuştur. Erken geçen gen daha çok rekombinantta görülür."
```

## Yer değiştiren genetik elementler

Bazı DNA dizileri genomda sabit durmaz. **Yer değiştirebilen (transposable) genetik elementler**, bir kromozomdan ötekine, aynı kromozomda bir yerden başka yere, kromozom ile plazmid arasında ya da iki plazmid arasında geçebilen küçük, doğrusal ve çift iplikçikli dizilerdir. Bu harekete **transpozisyon** denir.

Ortak özellikleri:

- Hareketleri **rastgeledir (random)**.
- Kendi başlarına **çoğalamazlar**; replikon değildirler. Bir kromozomun veya plazmidin içinde bulunmak zorundadırlar.
- Transpozisyon bölgeye özgü rekombinasyonla olur ve **transpozaz** enzimi gerektirir.
- Transpozisyona **duplikasyon** eşlik edebilir.

Üç tipi vardır: **insersiyon sekansları (IS elementleri)**, **transpozonlar (Tn)** ve **Mu fajı**.

### İnsersiyon sekansları (IS)

IS elementleri en yalın olanlardır. IS1, IS2 gibi numaralanırlar ve transpozisyon için gerekenler dışında gen taşımazlar. Yapıları iç içe üç bölümdür:

```svg
baslik: IS elementinin yapısı
aciklama: Ortada transpozaz geni, iki yanında tersine tekrarlar (IR), en dışta hedef bölgenin direkt tekrarları (DR) bulunur.
kod: |
  <svg viewBox="0 0 520 250">
    <path d="M4 92H516" stroke="var(--ink-2)" stroke-width="3"/>
    <g stroke-width="2"><rect x="24" y="66" width="68" height="52" fill="var(--c3-soft)" stroke="var(--c3)"/><rect x="92" y="66" width="86" height="52" fill="var(--c4-soft)" stroke="var(--c4)"/><rect x="178" y="66" width="164" height="52" fill="var(--c1-soft)" stroke="var(--c1)"/><rect x="342" y="66" width="86" height="52" fill="var(--c4-soft)" stroke="var(--c4)"/><rect x="428" y="66" width="68" height="52" fill="var(--c3-soft)" stroke="var(--c3)"/></g>
    <g text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)"><text x="58" y="98">DR</text><text x="135" y="98">IR</text><text x="260" y="98" font-size="16">transpozaz geni</text><text x="385" y="98">IR</text><text x="462" y="98">DR</text></g>
    <g fill="none" stroke-width="3"><path d="M34 134H82M74 127L84 134L74 141" stroke="var(--c3)"/><path d="M438 134H486M478 127L488 134L478 141" stroke="var(--c3)"/><path d="M102 134H168M160 127L170 134L160 141" stroke="var(--c4)"/><path d="M418 134H352M360 127L350 134L360 141" stroke="var(--c4)"/></g>
    <path d="M92 52V40H428V52" fill="none" stroke="var(--ink-2)" stroke-width="2"/><text x="260" y="28" text-anchor="middle" font-size="16" fill="var(--ink)">IS elementi</text>
    <g font-size="15" fill="var(--ink)"><text x="24" y="176">DR, direkt tekrar: hedef DNA'nın iki kez</text><text x="24" y="195">yazılmış parçası, iki yanda aynı yönde</text><text x="24" y="222">IR, tersine tekrar: elementin kendi ucu,</text><text x="24" y="241">iki yanda ters yönde</text></g>
  </svg>
```

- **Transpozaz geni** ortadadır. Kodladığı enzim elementin sınırlarını tanır ve yer değiştirmeyi sağlar.
- **Tersine tekrarlar (inverted repeat, IR)** elementin iki ucundadır. Slayttaki basit örnekle: bir uç ABCDEFG ise öteki uç GFEDCBA'dır.
- **Direkt tekrarlar (direct repeat, DR)** elementin parçası değildir. En dışta yer alır ve **girilen hedef bölgeye** aittir. İkisi de aynı yöndedir.

DR'lerin nereden geldiği, elementin yerleşme biçiminden anlaşılır. Başlangıçta hedef bölgede kısa bir dizi **tek kopya** hâlindedir:

```adimlar
baslik: IS elementi hedefe nasıl yerleşir?
adimlar:
  - ad: Hedef
    metin: "Konak DNA'sında kısa bir hedef dizi vardır. Slayttaki örnekte bu dizi TAGCT'dir."
  - ad: Asimetrik kesim
    metin: "İki iplikçik aynı hizadan değil, kaydırılmış noktalardan kesilir. Uçlarda tek iplikçikli çıkıntılar kalır ve aralık açılır."
  - ad: Yerleşme
    metin: "IS elementi açılan aralığa girer."
  - ad: Duplikasyon
    metin: "Tek iplikçikli çıkıntıların karşısı tamamlanır. Hedef dizi böylece elementin **iki yanında birer kez** bulunur."
  - ad: Sonuç
    metin: "Element, iki yanında direkt tekrarlarla (DR) konak DNA'sına yerleşmiştir."
```

**IS elementlerinin önemi** üç başlıkta toplanır: **mutasyon** yaratırlar, **plazmidlerin kromozoma katılmasını** sağlarlar ve **faz varyasyonuna** yol açarlar. Faz varyasyonunun örneği *Salmonella*'nın H antijenleridir: H1 ve H2 genleri iki ayrı flagella tipini kodlar, aradaki IS elementi hangisinin çalışacağını değiştirir.

### Transpozonlar (Tn)

Transpozonlar IS elementlerinden daha büyük ve karmaşıktır. Onlarda da uçlarda IR, dışta DR ve ortada transpozaz geni bulunur. Farkları, **ek belirteç genleri** taşımalarıdır: antibiyotiklere, kemoterapötiklere ve metallere direnç gibi. Tn10 gibi adlandırılırlar. İki ucunda birer IS elementi (IS modülü) bulunan transpozonlara **komposit transpozon** denir; direnç geni iki IS arasındadır.

```karsilastir
baslik: IS elementi ve transpozon
sutunlar: [IS elementi, Transpozon]
satirlar:
  - { ozellik: Büyüklük ve yapı, degerler: [Küçük ve basit, Daha büyük ve karmaşık] }
  - { ozellik: Uçlar, degerler: ["IR, dışında DR", "IR, dışında DR; komposit tipte iki uçta IS"] }
  - { ozellik: Transpozaz geni, degerler: [Var, Var] }
  - { ozellik: Ek gen, degerler: [Taşımaz, "Direnç gibi belirteç genleri taşır"] }
  - { ozellik: Adlandırma, degerler: ["IS1, IS2…", "Tn3, Tn10…"] }
```

### Transpozisyonun üç biçimi

- **Replikatif:** Transpozonun **kopyası** hedefe gider, aslı yerinde kalır. Element sayısı artar.
- **Nonreplikatif (direkt):** Transpozon eski yerinden **çıkar**, kesilen hedef bölgeye girer. Sayı artmaz.
- **Konservatif:** Lambda fajında olduğu gibi, karşılıklı diziler arasında çapraz rekombinasyonla **integrasyon** olur.

İlk iki biçimde de hedef dizi kesilir, element araya girer ve iki yanında DR oluşur.

```svg
baslik: Replikatif ve nonreplikatif transpozisyon
aciklama: Replikatif biçimde element kopyalanır ve eski yerinde de kalır. Nonreplikatif biçimde eski yerinden çıkıp yeni yerine geçer.
kod: |
  <svg viewBox="0 0 520 270">
    <text x="16" y="26" font-size="17" font-weight="700" fill="var(--ink)">Replikatif: kopyala, yapıştır</text>
    <g stroke="var(--ink-2)" stroke-width="4"><path d="M16 60H236M284 60H504"/></g>
    <rect x="86" y="46" width="70" height="28" rx="5" fill="var(--c1)"/><rect x="360" y="46" width="70" height="28" rx="5" fill="var(--c1)"/>
    <path d="M122 82C160 122 340 122 390 84" fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/><path d="M382 90L393 80L397 95z" fill="var(--c4)"/>
    <text x="256" y="100" text-anchor="middle" font-size="15" fill="var(--ink)">kopya gider</text>
    <text x="126" y="122" text-anchor="middle" font-size="15" fill="var(--ink-2)">aslı kalır</text>
    <text x="16" y="160" font-size="17" font-weight="700" fill="var(--ink)">Nonreplikatif: kes, yapıştır</text>
    <g stroke="var(--ink-2)" stroke-width="4"><path d="M16 194H236M284 194H504"/></g>
    <rect x="86" y="180" width="70" height="28" rx="5" fill="var(--surface)" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 4"/><rect x="360" y="180" width="70" height="28" rx="5" fill="var(--c1)"/>
    <path d="M122 216C160 256 340 256 390 218" fill="none" stroke="var(--c4)" stroke-width="3" class="anim-akis" stroke-dasharray="7 5"/><path d="M382 224L393 214L397 229z" fill="var(--c4)"/>
    <text x="256" y="234" text-anchor="middle" font-size="15" fill="var(--ink)">kendisi gider</text>
    <text x="126" y="258" text-anchor="middle" font-size="15" fill="var(--ink-2)">yeri boşalır</text>
  </svg>
```

### Yer değiştirmenin sonuçları

Bir element yeni yerine girince oradaki baz sırasını değiştirir. Bunun zincirleme etkileri vardır:

1. Yeni **kodonlar** oluşur, yani mutasyon ortaya çıkar.
2. mRNA değişir, farklı amino asitli **değişik proteinler** yapılır.
3. Araya **stop** veya terminatör dizisi girerse transkripsiyon durabilir ya da **eksik peptid** oluşur.
4. Element bir genin içine girerse genin bütünlüğünü bozar ve onu **inaktive** eder.
5. Element yeni bir **promotor** getirirse, sessiz duran bir gen **etkinleşebilir**.
6. Direnç geni taşıyan transpozon, bakteriye **tek veya çoklu direnç** kazandırır.

### Mu fajı ve integronlar

**Mu fajı (mutator faj)**, *E. coli*'nin bir fajıdır ve bir transpozon gibi davranır: bakteri kromozomunda yer değiştirebilir, çeşitli yerlere girebilir. Büyüklüğü nedeniyle **"dev transpozon"** diye anılır. Girdiği yerde mutasyona yol açtığından *E. coli*'de mutasyon oluşturmak için kullanılır. Bakteriyi enfekte ettikten sonra genoma **nonreplikatif** yolla yerleşir.

**İntegronlar**, birçok direnç geni taşıyan hareketli elementlerdir. Klinik materyalden izole edilen Enterobacteriaceae ailesinde ve pseudomonaslarda bildirilmiştir. Ya bağımsız olarak plazmidlerde ya da **Tn21** transpozon ailesinin bir bölümü olarak bulunurlar. Bakterilere direnç kazandırmada önemli payları vardır.

```esles
baslik: Terimi tanımıyla eşleştir
ciftler:
  - [Hfr, F faktörü kromozoma katılmış hücre]
  - ["F'", Konak geni taşıyan F plazmidi]
  - [IR, Elementin uçlarındaki tersine tekrar]
  - [DR, Hedef dizinin iki yandaki kopyası]
  - [Mu fajı, Dev transpozon]
  - [İntegron, "Birçok direnç geni taşıyan, Tn21 ile ilişkili element"]
```

:::onemli İki direnç taşıyıcısının iş birliği
Transpozon direnç genini kromozomdan plazmide taşır, konjugatif plazmid de onu başka bakteriye geçirir. Transpozon kendi başına çoğalamaz, plazmid ise çoğalır; birlikte direnci hem hücre içinde hem hücreler arasında yayarlar.
:::

:::ozet Bölüm özeti
F⁺ alıcıyı F⁺, F' alıcıyı F' yapar; Hfr alıcıya kromozom geni verir ama onu F⁻ bırakır. Yer değiştiren elementler transpozazla hareket eder. IS yalnızca kendini, transpozon ayrıca direnç gibi genleri taşır. Girdikleri yerde mutasyon, gen susması veya gen etkinleşmesi görülebilir.
:::
