---
baslik: Marazi madde alımı ve işlenmesi
ozet: Marazi maddenin tanımı, doğru örnek alma kuralları, örnek türlerine göre alım yöntemleri, soğuk zincirle gönderim ve laboratuvar muayenesinin basamakları.
grup: Laboratuvar
sure: 30
slaytlar: "132-154"
hedefler:
  - Marazi madde kavramını ve hangi amaçlarla alındığını açıklayabilmek
  - Teşhis zincirinin basamaklarını sırayla sayabilmek
  - Örnek türüne göre doğru alma, saklama ve gönderme kurallarını uygulayabilmek
  - Hangi muayene için hangi materyalin gönderileceğini eşleştirebilmek
---

**Marazi madde**, anamnez, klinik bulgular ve otopsi bulguları değerlendirilerek enfeksiyonun kesin tanısı amacıyla laboratuvar incelemeleri yapılan materyal, yani numunedir. Laboratuvarın verdiği sonuç, eline geçen örnekten daha iyi olamaz; bu yüzden doğru örneği, doğru zamanda, doğru biçimde almak tanının en kritik basamaklarından biridir.

## Marazi maddeye neden ihtiyaç duyulur?

- Hastalık teşhisi.
- Araştırma amaçlı çalışmalar.
- Hastalığın gelişmesinin (prognoz), tedavisinin ve komplikasyonların izlenmesi.
- Survey ve epidemiyolojik çalışmalar.
- İthalat ve ari (hastalıktan arınmış) işletme kontrolü.
- Kalıntı izleme.
- Gıda ve ilaç denetimi.

## Teşhis zinciri

İnceleme örnekleri hasta canlıyken ya da öldükten sonra alınır. Enfeksiyonların teşhisinde şu sıra izlenir:

```akis
baslik: Laboratuvarda hastalık teşhisinin sırası
yon: dikey
dugumler:
  - ad: Anamnez
    not: Hastanın geçmişi ve sürünün durumu
  - ad: Klinik bulgular
    not: Genel ve özel semptomlar
  - ad: Otopsi bulguları
    not: Ölen hayvanda organların değerlendirilmesi
  - ad: Doğru marazi maddenin alınması
    not: Zinciri taşıyan basamak
  - ad: Laboratuvar muayenesi
    not: İzolasyon ve identifikasyon
```

**Anamnezde** hastaların yaşı, cinsiyeti, hastalığın ne zaman ve nasıl başladığı, nasıl geliştiği, sürüde enfeksiyon görülüyorsa ölen hayvanların olup olmadığı, ölenler varsa ölmeden önce hangi belirtileri gösterdikleri ve hayvanlara aşı uygulanıp uygulanmadığı gibi sorular sorulur.

**Klinik bulgular** ikiye ayrılır: genel semptomlar (iştahsızlık, durgunluk, titreme, ateş, kabızlık gibi) ve özel semptomlar (solunum, sindirim, sinir, ürogenital ve dolaşım sistemi bozukluklarıyla ilgili semptomlar).

**Otopsi bulgularında** hayvanın bütün organları dikkatlice gözden geçirilir. Ancak klinik belirtilere göre üzerinde durulan hastalığın yerleşebileceği sistem veya organlardan örnek alınır.

## Marazi madde alınırken uyulacak kurallar

### 1. Materyalin alınacağı dönem

İnceleme örneği hastalığın **akut döneminde**, yani tipik klinik belirtilerin görüldüğü dönemde alınmalıdır. Bu dönemde kanda fazla miktarda etken saptanabileceğinden kan alınmalıdır.

**Kronik dönemde** ise etken kanda yoktur. Etken doku ve organlara yerleşir, buralarda bozukluklar oluşturur ve sekretlerle (süt, sperma, tükürük gibi) ya da ekskretlerle (idrar, gaita, balgam, burun ve uterus akıntıları gibi) dışarı atılır. Bu dönemde incelenecek örnekler bu sekret ve ekskretlerdir.

```karsilastir
baslik: Akut ve kronik dönemde örnek seçimi
sutunlar: [Akut dönem, Kronik dönem]
satirlar:
  - { ozellik: Klinik tablo, degerler: ["Tipik klinik belirtiler var", "Etken doku ve organlara yerleşmiş"] }
  - { ozellik: Etkenin yeri, degerler: ["Kanda fazla miktarda bulunur", "Kanda yoktur"] }
  - { ozellik: Alınacak örnek, degerler: ["Kan", "Sekretler (süt, sperma, tükürük) ve ekskretler (idrar, gaita, balgam, burun ve uterus akıntıları)"] }
```

Sürü problemlerinde örneklerin genellikle klinik belirti gösteren ve aynı zamanda temas eden hayvanlardan alınması yararlıdır. İnceleme örneğinin, kuşkulanılan mikroorganizmanın **en bol bulunduğu yerden** ve varsa flora bakterileriyle **en az kontamine** olacağı şekilde alınması gerekir. Vücudun derin kısımlarında kapalı ve florasız bölgelerden alınacak örnekler (BOS, periton sıvıları gibi) deri dezenfekte edildikten sonra alınmalıdır. Hayvan ölmüşse çok zaman geçirmeden otopsi yapılır; şüphelenilen ya da lezyonlu doku ve organlardan aseptik koşullarda marazi madde alınır.

### 2. Antibiyotikten önce

Marazi maddeler antibiyotiklerin kullanılmasından **önce** alınmalıdır. Antibiyotik uygulanmışsa, vücuttan atılım süresi beklendikten sonra steril malzeme (makas, pens, numune kapları) kullanılarak örnek alınmalı ve gönderilmelidir.

### 3. Fikse edilmez

Mikrobiyolojik incelemelerde kullanılacak örnekler kesinlikle fikse edilmemeli, formol ve benzeri koruyucu kimyasallarla gönderilmemelidir.

### 4. Aseptik alım ve etiketleme

Marazi maddeler aseptik koşullarda alınmalı ve steril kaplara konmalıdır. Numune kabının ağzı sıkıca kapatılarak üzerindeki etikete numunenin cinsi, alınma tarihi, hayvanın bilgileri ve şüphelenilen hastalık gibi bilgiler yazılmalıdır.

### 5. Soğuk zincir

Gönderilecek materyalin türü ne olursa olsun ve ne kadar mesafeden gönderilirse gönderilsin, mutlaka **soğuk zincirde** (kapalı bir kutu ya da termos içine yerleştirilmiş buz kalıpları arasında) gönderilmelidir. Materyaller **+4 °C'de en fazla 18 saat** bekletilebilir. Halk sağlığı göz önünde bulundurularak, taşıyıcıları ve laboratuvar çalışanlarını koruyacak şekilde paketlenmeli ve uyarı etiketleri yazılmalıdır. Kırılabilecek cam malzemelerin kullanımından kaçınılmalıdır.

![Ağzı sıkıca kapanan numune kapları](mikrobiyoloji/c-numune-kaplari.webp)

![Değişik hacimlerde steril numune kapları](mikrobiyoloji/c-numune-kaplari-2.webp)

![Buz kalıplı materyal taşıma kutuları](mikrobiyoloji/c-tasima-kutusu.webp)

:::onemli Beş kural, tek cümlede
Doğru marazi madde; doğru dönemde, antibiyotikten önce, aseptik koşullarda, fikse edilmeden, etiketli ve soğuk zincirde gönderilen örnektir.
:::

```sirala
baslik: Örnek alımından laboratuvara giden yol
ogeler: ["Anamnez ve klinik bulguları değerlendir", "Uygun dönemde ve doğru bölgeden örnek al", "Aseptik koşullarda steril kaba koy", "Kabın ağzını kapat ve etiketi doldur", "Uyarı etiketiyle sızdırmaz biçimde paketle", "Soğuk zincirde laboratuvara gönder"]
```

## Marazi madde türleri

### Kan

Kan, antikoagülan madde (sodyum sitrat, heparin, EDTA vb.) içeren antikoagülanlı tüplerde gönderilir. Serolojik teşhis amacıyla ise antikoagülan içermeyen normal tüpler kullanılır. **Serum**: kan oda sıcaklığında bekletildiğinde kısa sürede pıhtılaşır ve 1-2 saat içinde serum kandan ayrılır; ayrılan serum steril başka bir tüpe alınarak laboratuvara gönderilir.

![Antikoagülanlı ve antikoagülansız kan tüpleri](mikrobiyoloji/c-kan-tupleri.webp)

### Froti

Hastalığın teşhisi için kan frotisi hazırlanır: bir damla kandan ince bir froti yapılır. Kan, kulağa yapılan bir kesitle kulak venasından ya da enjektörle herhangi bir venadan alınabilir. Froti havada kurutulduktan sonra mutlaka **alevde fikse edilmelidir**. Ayrıca ağız, burun, anüs ve vulvadan kan geliyorsa steril svablara emdirilmiş kan örneği tüp içinde laboratuvara gönderilmelidir.

:::dikkat Kan frotisi nasıl tespit edilir?
Slayt 143'te kan frotisinin alevde fikse edilmesi yazıyor; slayt 13 ve 36'da ise kan yayması metanol gibi maddelerle kimyasal olarak tespit edilir. Kanda hücre yapısı korunsun diye kimyasal tespit beklenir; hocana sor.
:::

![Lam üzerine kan frotisi hazırlama](mikrobiyoloji/c-kan-frotisi.webp)

![Taşıma besiyerli steril eküvyon çubukları](mikrobiyoloji/c-ekuvyon-svap.webp)

### İdrar

İdrar normalde sterildir. Kateter veya sonda ile alınır; ilk idrar atılır, sonraki steril bir tüpe ya da kaba alınır ve hemen laboratuvara gönderilir. Büyük hayvanlarda 10 cc, küçük hayvanlarda 5 cc idrar inceleme için yeterlidir. Laboratuvarda en geç 2 saat içinde işlenmelidir. Kanlı agara ve EMB agara idrardan direkt ve tortudan ekimler yapılır; tortu için idrar 3000 devirde 20 dakika santrifüj edilir. Ekimler 37 °C'de 24-48 saat inkübe edilir ve üreyen bakterilerin identifikasyonu yapılır.

![İdrardan kanlı agara yapılan ekim](mikrobiyoloji/c-idrar-kanli-agar.webp)

![İdrardan EMB agara yapılan ekim](mikrobiyoloji/c-idrar-emb.webp)

### Gaita

Canlı veya ölü hayvandan, ele eldiven takılarak rektumdan alınan ceviz büyüklüğünde gaita parçaları dışkı kaplarına konur; küçük hayvanlardan kloakal svap aracılığıyla örnek alınır. Bağırsak patojenlerine özgü seçici besiyeri kullanılır ve zenginleştirme metodlarıyla analiz edilir. Enterotoksemi teşhisi amacıyla toksin tespiti için en az **2 mL ince bağırsak (ileum) içeriği** alınır.

### Süt

Süt numuneleri, mastitisin (meme yangısı) ilk semptomları görüldükten sonra mümkün olan en kısa zamanda ve **sistemik veya meme içi antibiyotik kullanımından önce**, her memeden ayrı ayrı steril tüplere ya da kullanılmamış 5-10 mL'lik enjektöre alınır. Meme ve meme başlarının temizliği ve asepsisi sağlanır. Birkaç sağım süt dışarı sağılıp atılır, bir sonraki sağımdan 3-5 mL süt örneği alınır ve tüpün kapağı bekletilmeden kapatılır. Alınan süt örnekleri soğuk zincirde laboratuvara gönderilir.

### Vücut sıvıları ve deri örnekleri

Karın ve göğüs boşluklarından, eklemlerde ve deri altında toplanan sıvılar asepsi kurallarına uyularak steril bir enjektörle çekilir, steril bir tüpe konarak gönderilir.

Deri örnekleri lezyonlu bölgelerden alınır. Püstül veya vezikül varsa yüzeyi %70'lik alkolle dezenfekte edilir, kurutulur ve steril bir şırıngayla içerik alınarak gönderilir. Mantardan şüpheleniliyorsa lezyonlu bölgedeki kıllar koparılır, bir skalpel yardımıyla kabuk kaldırılarak derin bir kazıntı alınır; kıllar ve kazıntıdan elde edilen kabuklar steril bir kap içinde laboratuvara gönderilir.

### Organ örnekleri

Asepsi ve antisepsi kurallarına uyularak lezyonlu bölgeden, steril kap içinde veya naylon poşetlerde, her bir organ ayrı ayrı soğuk zincirde gönderilir.

Atık (abort) vakalarında tüm fötus ya da fötusa ait akciğer, dalak, karaciğer ve mide içeriği (enjektöre çekilerek), birkaç kotiledon (5-6 adet) ile birlikte plasentadan bir parça gönderilir; plasenta parçası klamidyozisin teşhisi için gereklidir. Sığır tüberkülozunun teşhisi için lezyonlu doku ve organlar (akciğer, karaciğer, dalak, barsaklar, uterus, böbrek vb. ile lenf yumruları) gönderilir.

:::dikkat Antraks şüphesinde nekropsi yapılmaz
Antraks şüpheli hayvanlara **nekropsi yapılmaz**. Teşhis için kan frotisi hazırlanır: bir damla kandan ince bir froti yapılır; kan, kulağa yapılan bir kesitle kulak venasından ya da enjektörle herhangi bir venadan alınabilir. Ayrıca ağız, burun, anüs ve vulvadan kan geliyorsa steril svablara emdirilmiş kan örneği tüplerde laboratuvara gönderilmelidir.
:::

## Hangi muayene için hangi materyal?

| Muayene | Gönderilecek materyal |
| --- | --- |
| Serolojik | Kan, kan serumu, süt, süt serumu, sperma |
| Histopatolojik | %10 formol içinde organ parçaları |
| Toksikolojik | Ölen hayvanlardan mide, mide içeriği, iç organlar ve kaplayan yağlar, ilaçlar, yem, ot |
| Virolojik | Deri, kan, lenf yumrusu, organ, hayvan, müköz, serum, lezyon kazıntıları |
| Biyokimyasal | Kan, serum/plazma, hasta hayvan veya ölü hayvanlar ve iç organlar |
| Parazitolojik | Dış ve iç parazitler, deri kazıntısı, yün, kıllar, iç organlar, gaita, idrar, kan, kan frotisi, kan serumu |

:::dikkat Formol yalnız histopatoloji için
Mikrobiyolojik incelemede örnek kesinlikle fikse edilmez ve formolle gönderilmez. Formol içinde organ parçası göndermek yalnız histopatolojik muayene için geçerlidir.
:::

```gruplandir
baslik: Örneği doğru muayeneye yönlendir
gruplar:
  Serolojik muayene: [Süt, Süt serumu, Sperma]
  Histopatolojik muayene: ["%10 formol içinde organ parçası"]
  Parazitolojik muayene: [Deri kazıntısı, Yün ve kıllar, Gaita]
```

## Laboratuvar muayenesi

Laboratuvara gelen materyalden bakterinin **izolasyonu** ve **identifikasyonu** yapılır. İzolasyon, bakterilerin elde edilmesidir. İdentifikasyon, izole edilen bakterilerin ayırt edilip isimlendirilmesidir.

Laboratuvar muayenesinin basamakları şunlardır:

1. **Bakteriyoskopi:** basit boyama (metilen mavisi, bazik fuksin gibi) ve bileşik boyama (Gram, Giemsa, Ziehl-Neelsen gibi).
2. **Kültür:** genel ve özel besiyerlerine ekimler yapılır. *Salmonella* izolasyonunda SS ve Brilliant Green Agar, tüberküloz etkenlerinin izolasyonunda Lowenstein-Jensen besiyeri, mikoplazmaların izolasyonunda PPLO agar, mantar etkenlerinin izolasyonunda Sabouraud Dekstroz Agar (SDA) kullanılır.
3. Biyokimyasal özellikler.
4. Patojenite ve toksijenite.
5. Bakteriyofajlara duyarlılık.
6. Serolojik ve allerjik testler.
7. Nükleik asit temelli testler.

```esles
baslik: Etkeni izolasyon besiyeriyle eşleştir
ciftler:
  - [Salmonella, SS ve Brilliant Green Agar]
  - [Tüberküloz etkenleri, Lowenstein-Jensen besiyeri]
  - [Mikoplazmalar, PPLO agar]
  - [Mantar etkenleri, Sabouraud Dekstroz Agar]
```

```kartlar
baslik: Sayılarla marazi madde
kartlar:
  - { on: "+4 °C'de bekletme süresi", arka: "En fazla 18 saat" }
  - { on: "İdrar miktarı", arka: "Büyük hayvanlarda 10 cc, küçük hayvanlarda 5 cc" }
  - { on: "İdrarın işlenme süresi", arka: "Laboratuvarda en geç 2 saat içinde" }
  - { on: "İdrar tortusu için santrifüj", arka: "3000 devirde 20 dakika" }
  - { on: "İdrar ekimlerinin inkübasyonu", arka: "37 °C'de 24-48 saat" }
  - { on: "Süt örneği", arka: "Birkaç sağım atıldıktan sonra 3-5 mL" }
  - { on: "Enterotoksemi için ileum içeriği", arka: "En az 2 mL" }
  - { on: "Atık vakasında kotiledon", arka: "5-6 adet, plasentadan bir parça ile" }
```

:::ozet Bölümün özeti
Marazi madde, kesin tanı için laboratuvara gönderilen materyaldir. Teşhis zinciri anamnez, klinik bulgular, otopsi bulguları, doğru örnek alımı ve laboratuvar muayenesinden oluşur. Örnek akut dönemde kandan, kronik dönemde sekret ve ekskretlerden alınır; antibiyotikten önce, aseptik koşullarda, fikse edilmeden, etiketlenerek ve soğuk zincirde (+4 °C'de en fazla 18 saat) gönderilir. Kan, froti, idrar, gaita, süt, vücut sıvıları, deri ve organ örneklerinin her birinin kendi alma kuralı vardır; antraks şüphesinde nekropsi yapılmaz, kan frotisi hazırlanır. Laboratuvarda önce izolasyon, sonra identifikasyon yapılır; bakteriyoskopi ve kültürü biyokimyasal, serolojik ve moleküler testler izler.
:::
