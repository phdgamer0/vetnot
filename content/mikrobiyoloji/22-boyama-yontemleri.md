---
baslik: Bileşik boyama yöntemleri
ozet: Gram, Ziehl-Neelsen, Giemsa ve spor boyamanın basamakları, süreleri, renk sonuçları ve hangi etkende kullanıldıkları.
grup: Laboratuvar
sure: 32
slaytlar: "19-46"
hedefler:
  - Gram boyamanın basamaklarını süreleriyle sayabilmek ve sonuç renklerini yorumlayabilmek
  - Gram boyama ile boyanmayan bakteri gruplarını ve nedenlerini sıralayabilmek
  - Ziehl-Neelsen, Giemsa ve spor boyamayı amaç, uygulama ve sonuç bakımından ayırt edebilmek
  - Bir preparatın renk görüntüsünden hangi boyamanın yapıldığını ve hangi etkenin aranmış olabileceğini çıkarabilmek
---

Bileşik boyamada birden fazla boya kullanılır ve amaç bakteriyi yalnız görünür kılmak değil, gruplara ayırmaktır. Bu bölümde dört bileşik boyamayı göreceksin: hücre duvarına göre ayıran Gram boyama, aside dirençli bakterileri gösteren Ziehl-Neelsen boyama, kan ve doku preparatlarında kullanılan Giemsa boyama ve endosporu gösteren spor boyama. Giemsa dışındaki üçünde aynı mantık işler: önce bir ana boya verilir, sonra bir basamakta bazı hücreler boyayı bırakır, en sonda karşıt boya bırakanları yeniden renklendirir. Hangi hücrenin hangi basamakta boyayı bıraktığı, sonuçtaki rengi ve dolayısıyla tanıyı belirler.

## Gram boyama

Bu yöntemle bakteriler **Gram pozitif (+)** ve **Gram negatif (-)** olarak ikiye ayrılır. Ayrım hücre duvarı yapısına dayanır ve bakteriyolojide en yaygın kullanılan boyamadır.

| Gram pozitif bakteriler | Gram negatif bakteriler |
| --- | --- |
| *Bacillus*, *Listeria*, *Staphylococcus*, *Streptococcus*, *Enterococcus*, *Corynebacterium*, *Clostridium* | *Escherichia coli*, *Salmonella*, *Shigella*, *Brucella*, *Pasteurella*, *Campylobacter*, *Vibrio*, spiroketler |

Tablodaki adları ezberle: laboratuvarda sonuç okunurken önce renge, sonra morfolojiye bakılır, ardından bu listeler yardımıyla olasılıklar daraltılır.

### Basamaklar ve süreler

```adimlar
baslik: Gram boyama yöntemi
adimlar:
  - ad: Preparatı hazırla ve tespit et
    metin: "Kültürden preparat hazırlanır, kurutulur ve **ısı ile** tespit edilir."
  - ad: Kristal viyolet
    metin: "Preparatın üzerine kristal viyolet dökülerek **2-3 dakika** boyanması sağlanır."
    gorsel: mikrobiyoloji/c-gram-basamak-foto.webp
  - ad: Lugol solüsyonu (mordan)
    metin: "Boya dökülür, preparat üzerine **lugol solüsyonu (mordan)** konarak **1-2 dakika** beklenir."
  - ad: Dekolorasyon
    metin: "Lugol dökülerek **absolut alkolde 10-15 saniye** dekolore edilir. Ayrımın gerçekleştiği basamak budur."
  - ad: Yıkama
    metin: "Su ile yıkanır."
  - ad: Karşıt boya
    metin: "**Safranin-eozin** veya **sulu fuksin** ile **30 saniye** boyanır."
  - ad: Son yıkama ve kurutma
    metin: "Su ile yıkanarak boya giderilir; preparat kurutma kâğıdında veya havada kurutulur."
  - ad: İnceleme
    metin: "Sedir yağı konulur ve **x100** büyütme ile incelenir."
```

Dekolorasyon basamağı yöntemin kalbidir. Alkolde geçen 10-15 saniye, hangi hücrenin kristal viyolet-lugol bileşiğini tutacağını, hangisinin bırakacağını belirler. Bırakanlar o anda renksiz kalır; onları görünür kılan, sonra gelen 30 saniyelik karşıt boyadır.

```svg
baslik: Gram boyamada rengin basamak basamak değişimi
aciklama: Dört basamakta Gram pozitif ve Gram negatif hücrelerin aldığı renkler; dekolorasyonda Gram negatif hücre renksiz kalır, karşıt boya ile pembeleşir.
kod: |
  <svg viewBox="0 0 520 240">
    <text x="60" y="26" text-anchor="middle" font-size="15" fill="var(--ink-2)">Kristal</text>
    <text x="60" y="44" text-anchor="middle" font-size="15" fill="var(--ink-2)">viyolet</text>
    <text x="180" y="26" text-anchor="middle" font-size="15" fill="var(--ink-2)">Lugol</text>
    <text x="180" y="44" text-anchor="middle" font-size="15" fill="var(--ink-2)">(mordan)</text>
    <text x="320" y="26" text-anchor="middle" font-size="15" fill="var(--ink-2)">Alkol</text>
    <text x="320" y="44" text-anchor="middle" font-size="15" fill="var(--ink-2)">10-15 sn</text>
    <text x="452" y="26" text-anchor="middle" font-size="15" fill="var(--ink-2)">Safranin</text>
    <text x="452" y="44" text-anchor="middle" font-size="15" fill="var(--ink-2)">30 sn</text>
    <text x="14" y="104" font-size="15" fill="var(--ink)">Gram (+)</text>
    <text x="14" y="184" font-size="15" fill="var(--ink)">Gram (-)</text>
    <rect x="34" y="112" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="154" y="112" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="294" y="112" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="426" y="112" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="34" y="192" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="154" y="192" width="52" height="30" rx="14" fill="var(--c1)" stroke="var(--line)"/>
    <rect x="294" y="192" width="52" height="30" rx="14" fill="var(--surface)" stroke="var(--line)"/>
    <rect x="426" y="192" width="52" height="30" rx="14" fill="var(--c4)" stroke="var(--line)"/>
    <text x="320" y="212" text-anchor="middle" font-size="15" fill="var(--ink-2)">renksiz</text>
    <path d="M94 127 h52" stroke="var(--line)" stroke-width="2"/>
    <path d="M214 127 h72" stroke="var(--line)" stroke-width="2"/>
    <path d="M354 127 h64" stroke="var(--line)" stroke-width="2"/>
    <path d="M94 207 h52" stroke="var(--line)" stroke-width="2"/>
    <path d="M214 207 h72" stroke="var(--line)" stroke-width="2"/>
    <path d="M354 207 h64" stroke="var(--line)" stroke-width="2"/>
  </svg>
```

### Sonucun okunması

Gram pozitif mikroorganizmalar **mavi-mor**, Gram negatif mikroorganizmalar **kırmızı veya pembe** renkte boyanır.

![Gram pozitif (solda mavi-mor) ve Gram negatif (sağda kırmızı) bakteriler](mikrobiyoloji/c-gram-pozitif-negatif.webp)

:::dikkat Kültürün yaşı sonucu değiştirir
Kültürler eskidikçe mikroorganizmalar Gram negatif boyanır. Bu yüzden Gram boyama için taze kültür kullanılır; "Gram negatif göründü" demeden önce kültürün yaşına bakılır.
:::

Morfoloji de aynı preparattan okunur. *Streptococcus agalactiae* Gram pozitif koktur ve tespih taneleri gibi yan yana dizilen koklar olarak görülür. *Staphylococcus aureus* da Gram pozitif koktur, ama üzüm salkımı gibi düzensiz kümeler yapar. *Escherichia coli* ise Gram negatif basildir.

![Streptococcus agalactiae: tespih taneleri gibi dizilen Gram pozitif koklar](mikrobiyoloji/c-streptococcus-agalactiae.webp)

![Staphylococcus aureus: üzüm salkımı gibi düzensiz kümeler yapan Gram pozitif koklar](mikrobiyoloji/c-staphylococcus-aureus.webp)

![Escherichia coli: Gram negatif basiller](mikrobiyoloji/c-escherichia-coli-gram.webp)

![Staphylococcus aureus ve Escherichia coli içeren karışık kültürden yapılan Gram boyama](mikrobiyoloji/c-gram-karisik-kultur.webp)

Karışık kültürden yapılan boyamada her iki grup aynı sahada görülür: mor kok kümeleri ile pembe basiller yan yana durur. Bu görüntü, Gram boyamanın neden tek başına bir ön tanı aracı olduğunu iyi anlatır.

```gruplandir
baslik: Gram pozitif mi, Gram negatif mi?
gruplar:
  Gram pozitif: [Staphylococcus, Streptococcus, Bacillus, Clostridium, Listeria, Enterococcus]
  Gram negatif: [Escherichia coli, Salmonella, Brucella, Pasteurella, Campylobacter, Vibrio]
```

```widget
ad: mikrobiyoloji/LabGramBoyama
```

### Gram boyama ile boyanmayan bakteriler

Her bakteri bu yöntemle boyanmaz. Dört grup Gram boyama dışında kalır:

1. **Hücre duvarı bulunmayanlar:** *Mycoplasma*'lar.
2. **Aside dirençli bakteriler:** mikobakteriler, *Nocardia*, korinebakteriler.
3. **Spiroketler:** *Treponema*, *Borrelia*, *Leptospira*.
4. **Zorunlu hücre içi, besiyerinde üretilemeyen bakteriler:** *Chlamydia*, *Rickettsia*, *Coxiella*.

:::dikkat Spiroketler ve Corynebacterium iki listede birden geçiyor
Slayt 19'da spiroketler Gram negatif, *Corynebacterium* Gram pozitif yazıyor; slayt 28'de ikisi de Gram ile boyanmayanlar arasında. Spiroketlerin Gram ile iyi boyanmaması, *Corynebacterium*'un ise Gram pozitif boyanması beklenir; hocana sor.
:::

:::onemli Boyanmıyorsa başka yöntem gerekir
Gram boyamada hiçbir şey görülmemesi "bakteri yok" demek değildir. Yukarıdaki gruplar söz konusuysa aside dirençli boyama, negatif boyama ya da başka yöntemlere geçilir.
:::

Bu dört grubun ortak yanı, Gram boyamanın dayandığı ölçütün onlarda işlememesidir: kiminde boyanın bağlanacağı hücre duvarı yoktur, kiminin duvarı boyayı tutmayacak kadar farklıdır, kimi ise besiyerinde üretilemediği için zaten kültürden preparat yapılamaz. Bu yüzden şüphe duyulan etkene göre özel yöntemler seçilir: mikobakteriler için Ziehl-Neelsen, kapsül ve spiroketler için negatif boyama, kan ve dokudaki hücre içi etkenler için Giemsa.

## Ziehl-Neelsen (aside dirençli, asit-fast) boyama

Bu yöntem, tüberküloz ve paratüberküloz gibi **aside dirençli bakterilerin hücre duvarı yapısına sahip olan mikobakterilerin** boyanması için kullanılır. İncelenecek numune olarak daha çok çeşitli dokulardaki tüberküloz lezyonlarından, yani tüberkellerden froti hazırlanır.

Mikobakterilerin boyanması için **yoğun fenollü eriyiklerin ısı ile birlikte uygulanması** gerekir. Yöntemin ısıtma basamağı buradan gelir: karbol fuksin, lipidden zengin hücre duvarını ancak ısı yardımıyla aşabilir. Isıtma 4-5 dakika sürer ve bu sırada iki şeye dikkat edilir; preparat kaynamamalı ve kurumamalıdır.

```adimlar
baslik: Ziehl-Neelsen boyama yöntemi
adimlar:
  - ad: Tespit
    metin: "Preparat tespit edilir."
  - ad: Karbol fuksin
    metin: "Lam üzerine karbol fuksin solüsyonu ilave edilir."
  - ad: Alttan ısıtma
    metin: "Preparat alttan **4-5 dakika** ısıtılarak boyanın **lipid tabakasını aşarak içeriye girmesi** sağlanır. Bu sırada preparatın kaynamamasına ve kurumamasına dikkat edilmelidir."
  - ad: Asit-alkol ile dekolorasyon
    metin: "Boya dökülür ve preparat **asit-alkol (%5 asit + %95 alkol)** ile dekolore edilir, lam su ile yıkanır."
  - ad: Metilen mavisi
    metin: "Preparat üzerine metilen mavisi dökülerek **10-15 saniye** boyanır, lam su ile yıkanır."
  - ad: Kurutma ve inceleme
    metin: "Preparat kurutulur ve immersiyon objektifi ile incelenir."
```

Sonuçta tüberküloz etkenleri **kırmızı renkte, küçük, çomaklar tarzında**; diğer bakteriler **mavi** görülür. Bunun nedeni şudur: diğer bakteriler asit-alkol ilavesinde karbol fuksini bırakır, renksiz kalır ve ardından gelen metilen mavisiyle boyanarak mavi görünür. Aside dirençli bakteriler ise karbol fuksini bırakmadığı için kırmızı kalır.

![Ziehl-Neelsen boyama sonucu aside dirençli Mycobacterium tuberculosis etkenleri](mikrobiyoloji/c-ziehl-neelsen-mtb.webp)

```karsilastir
baslik: Gram boyama ile Ziehl-Neelsen boyama
sutunlar: [Gram boyama, Ziehl-Neelsen]
satirlar:
  - { ozellik: Ana boya, degerler: ["Kristal viyolet (2-3 dk)", "Karbol fuksin"] }
  - { ozellik: Mordan ya da ısı, degerler: ["Lugol solüsyonu, 1-2 dk", "Alttan 4-5 dk ısıtma"] }
  - { ozellik: Dekolorasyon, degerler: ["Absolut alkol, 10-15 sn", "Asit-alkol (%5 asit + %95 alkol)"] }
  - { ozellik: Karşıt boya, degerler: ["Safranin-eozin ya da sulu fuksin, 30 sn", "Metilen mavisi, 10-15 sn"] }
  - { ozellik: Pozitif sonucun rengi, degerler: ["Gram pozitif mavi-mor", "Aside dirençli etken kırmızı"] }
  - { ozellik: Diğer hücrelerin rengi, degerler: ["Gram negatif kırmızı-pembe", "Diğer bakteriler mavi"] }
  - { ozellik: Ayırdığı özellik, degerler: ["Hücre duvarı yapısı", "Aside direnç"] }
```

## Giemsa boyama

Giemsa boyasının bileşiminde hem asidik hem bazik boya bulunur; **azur-eozin ve metilen mavisinden** ibarettir. Bu boya ile asit unsurlar bazik, bazik unsurlar ise asidik boya ile boyanır. Bu çift yapı, yöntemin neden hem hücreleri hem hücre içindeki etkenleri gösterebildiğini açıklar.

Giemsa boyama dört amaçla kullanılır:

- Dokudaki hücrelerin (eritrositler, akyuvarlar vb.) ve bu hücrelerde yer alan mikroorganizmaların tespitinde.
- Antraksta *Bacillus anthracis*'te **kapsül varlığının** gösterilmesinde. Kapsül kırmızı renkte bir hâle olarak görülür, bakterinin diğer unsurları eflatun renkte boyanır.
- **Spiroketaların** gösterilmesinde.
- Veba etkeni *Yersinia pestis*'te ve pastörellozisde etkenlerin **bipolar** tarzda boyanmasının gösterilmesinde.

```adimlar
baslik: Giemsa boyama yöntemi
adimlar:
  - ad: Kan damlasını koy
    metin: "Lam üzerine, lamın uç kısmına yakın olarak antikoagülanlı ya da antikoagülansız **bir damla kan** damlatılır."
  - ad: Yayma yap
    metin: "İkinci bir lam, birinci lamla **30-35 derece** açı oluşturacak şekilde tutularak yayma yapılır."
  - ad: Kimyasal tespit
    metin: "Preparat **metanol** ile kimyasal olarak tespit edilir."
  - ad: Boyayı dök
    metin: "Giemsa boya çözeltisi (azur eozin metilen mavisi) lamın üzerini kaplayacak şekilde konur."
  - ad: Süreyi bekle
    metin: "**%5'lik** Giemsa solüsyonu ile **20-30 dakika**; çok acil durumlarda **%10'luk** solüsyon ile **5-10 dakika** boyama yapılır."
  - ad: Yıka, kurut, incele
    metin: "Hafif akan su ile yıkanır, kurutulur ve immersiyon objektifi ile incelenir."
```

![Giemsa boyama sonucu kan frotisinde çomak tarzında Bacillus anthracis etkenleri](mikrobiyoloji/c-giemsa-anthracis.webp)

![Eritrositlerde Anaplasma marginale etkenleri](mikrobiyoloji/c-anaplasma-marginale.webp)

![Bipolar tarzda boyanan Yersinia pestis etkenleri](mikrobiyoloji/c-yersinia-pestis-bipolar.webp)

:::klinik Acele eden laboratuvarın yolu
Giemsa boyamada derişim ile süre ters orantılıdır: %5'lik solüsyonla 20-30 dakika beklenirken, çok acil durumlarda %10'luk solüsyonla 5-10 dakikada sonuç alınır.
:::

Giemsa, dokulardan yapılan boyamalarda sıkça kullanılan bir yöntemdir. Gram ve Ziehl-Neelsen boyamalardan ayrıldığı nokta şudur: amacı bakteriyi bir gruba sokmak değil, kan ve doku içindeki tabloyu bütün olarak göstermektir. Eritrositler, akyuvarlar ve bunların içindeki ya da aralarındaki etkenler aynı preparatta birlikte görülür. Eritrositler arasında ya da üzerinde duran küçük etkenlerin saptanması bu sayede mümkün olur.

## Spor boyama

Bazı bakteriler belirli koşullarda, hücre içinde dış etmenlere karşı daha dirençli olan ve **endospor** adı verilen özel formlar oluşturur. Endospor oluşumundan sonra bakteri hücresi ölebilir ya da lize olarak dağılabilir; bu durumda endosporlar serbest hâle geçer ve bunlara **serbest spor**, kısaca **spor** denir.

Spor oluşumu **Bacillaceae** familyasının tipik özelliğidir. Bu familyanın üyeleri olan **Bacillus** ve **Clostridium** cinsi bakterilerde görülür.

```akis
baslik: Endospordan serbest spora
yon: yatay
dugumler:
  - ad: Vejetatif bakteri
    not: Belirli koşullarda
    ok: spor oluşumu
  - ad: Endospor
    not: Hücre içinde, dış etmenlere dirençli
    ok: hücrenin ölmesi ya da lizisi
  - ad: Serbest spor
    not: Ortamda serbest duran dirençli form
```

### Spor boyamanın basamakları

Spor boyama, malaşit yeşilinin spora girmesini sağlamak için ısı ve sürekli boya beslemesi gerektiren, sabır isteyen bir yöntemdir.

1. İncelenecek bakteri kültürü ile preparat hazırlanır: yayma, kurutma, tespit.
2. Preparat **kaynar su banyosu** düzeneğinin üzerine yerleştirilir.
3. Preparatın üzeri **%5'lik malaşit yeşili** boya çözeltisi ile kaplanır.
4. Üzerine, lamdan daha küçük olacak şekilde kesilmiş bir kurutma kâğıdı yerleştirilir; kâğıt boya çözeltisini çekerek ıslanır.
5. Kurutma kâğıdının üzerine malaşit yeşili damlatılır ve kâğıdın sürekli ıslak kalması sağlanacak şekilde hareket edilir; ıslaklık azaldıkça boya eklenir ve preparat bu şekilde **5-6 dakika** boyanır.
6. Süre sonunda kurutma kâğıdı bir pensle kaldırılarak atılır, preparat yıkanır.
7. Karşıt boya olarak **bazik fuksin ya da safranin (%0.5)** ile **20-30 saniye** boyanır.
8. Preparat yıkanır ve havada kurutulur.
9. Mikroskopta immersiyon merceğinde (100X objektif) incelenir.

Sonuçta **bakteriler pembe-kırmızı, sporlar yeşil** olarak görülür.

![Spor boyama preparatında kırmızı vejetatif hücreler, hücre içindeki endosporlar ve serbest sporlar (yeşil sporlar bu fotoğrafta mavimsi görünüyor)](mikrobiyoloji/c-spor-boyama-preparat.webp)

```sirala
baslik: Spor boyamanın basamaklarını sırala
ogeler: ["Preparatı hazırla: yayma, kurutma, tespit", "Preparatı kaynar su banyosuna yerleştir", "%5 malaşit yeşili ile kapla", "Kurutma kâğıdını yerleştir", "Kâğıdı ıslak tutarak 5-6 dk boya", "Kâğıdı pensle kaldır ve yıka", "Safranin ya da bazik fuksin ile 20-30 sn karşıt boya", "Yıka ve havada kurut", "100X immersiyonda incele"]
```

Spor boyamanın diğerlerinden farkı, boyanın preparat üzerinde sürekli yenilenmesidir. Kurutma kâğıdı boyayı çeker ve ısı ile birlikte malaşit yeşilinin spora girmesini sağlar; kâğıdın kurumasına izin verilmemesinin nedeni budur. Yöntem bittiğinde iki yapı ayrı renktedir: ısıyla boyayı içine almış spor yeşil kalır, karşıt boya ise vejetatif hücreleri pembe-kırmızıya boyar.

## Hangi boyama, hangi amaçla?

| Boyama | Ana boya | Dekolorasyon | Karşıt boya | Sonuç |
| --- | --- | --- | --- | --- |
| Gram | Kristal viyolet, 2-3 dk | Absolut alkol, 10-15 sn | Safranin-eozin ya da sulu fuksin, 30 sn | Gram (+) mavi-mor, Gram (-) kırmızı-pembe |
| Ziehl-Neelsen | Karbol fuksin, alttan 4-5 dk ısı | Asit-alkol (%5 asit + %95 alkol) | Metilen mavisi, 10-15 sn | Aside dirençli etken kırmızı, diğerleri mavi |
| Giemsa | Azur-eozin ve metilen mavisi, %5 ile 20-30 dk | Yok | Yok | Kapsül kırmızı hâle, bakteri eflatun; bipolar boyanma görülebilir |
| Spor | %5 malaşit yeşili, kaynar su banyosunda 5-6 dk | Su ile yıkama | Bazik fuksin ya da safranin %0.5, 20-30 sn | Spor yeşil, bakteri pembe-kırmızı |

```esles
baslik: Boyamayı amacıyla eşleştir
ciftler:
  - [Gram boyama, Hücre duvarı farkına göre pozitif ve negatif ayrımı]
  - [Ziehl-Neelsen boyama, Aside dirençli mikobakterilerin gösterilmesi]
  - [Giemsa boyama, Kan ve doku hücreleri ile içlerindeki etkenlerin gösterilmesi]
  - [Spor boyama, Endospor ve serbest sporların gösterilmesi]
  - [Negatif boyama, Kapsül ve spiroketlerin boyanmamış olarak görülmesi]
```

```kartlar
baslik: Renk ve anlamı
kartlar:
  - { on: Mavi-mor kok kümeleri, arka: "Gram pozitif kok; örneğin Staphylococcus aureus üzüm salkımı gibi kümelenir" }
  - { on: Pembe basiller, arka: "Gram negatif basil; örneğin Escherichia coli" }
  - { on: Mavi zeminde kırmızı ince çomaklar, arka: "Ziehl-Neelsen pozitif, aside dirençli etken" }
  - { on: "Eflatun bakteri, çevresinde kırmızı hâle", arka: "Giemsa ile gösterilen Bacillus anthracis kapsülü" }
  - { on: "İki ucu boyalı, ortası soluk hücreler", arka: "Bipolar boyanma; Yersinia pestis ve pastörellozis etkenleri" }
  - { on: Pembe hücre içinde yeşil oval yapı, arka: "Spor boyamada endospor" }
```

:::onemli Boyama tanının neresinde?
Boyama bakteriyolojik tanıda ilk aşamadır ve laboratuvar tanıda yürütülmesi gereken yöntemler hakkında bilgi verir. Ancak tek başına boyama yöntemi tanıda yeterli değildir; kültür, biyokimyasal testler ve diğer yöntemler gerekir.
:::

:::ozet Bölümün özeti
Gram boyamada kristal viyolet 2-3 dakika, lugol 1-2 dakika, absolut alkolle dekolorasyon 10-15 saniye, safranin 30 saniye uygulanır; Gram pozitifler mavi-mor, Gram negatifler kırmızı-pembe boyanır ve eski kültürler Gram negatif görünür. Mycoplasma, aside dirençli bakteriler, spiroketler ve zorunlu hücre içi bakteriler Gram ile boyanmaz. Ziehl-Neelsen boyamada karbol fuksin alttan 4-5 dakika ısıtılarak lipid tabakayı aşar; aside dirençliler kırmızı, diğerleri mavi kalır. Giemsa, asidik ve bazik boya karışımıdır; kapsülü, bipolar boyanmayı ve hücre içi etkenleri gösterir. Spor boyamada malaşit yeşili kaynar su banyosunda 5-6 dakika uygulanır; sporlar yeşil, bakteriler pembe-kırmızı görülür. Boyama tanının ilk basamağıdır, tek başına yeterli değildir.
:::
