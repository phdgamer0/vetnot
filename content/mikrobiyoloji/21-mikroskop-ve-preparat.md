---
baslik: Mikroskop, preparat hazırlama ve basit boyama
ozet: Işık mikroskobunun bölümleri ve kullanımı, lam üzerinde preparat hazırlama, tespit yöntemleri, negatif ve basit boyama.
grup: Laboratuvar
sure: 26
slaytlar: "1-18"
hedefler:
  - Işık mikroskobunun optik, aydınlatma ve mekanik bölümlerini ve görevlerini sayabilmek
  - Toplam büyütmeyi hesaplayabilmek ve immersiyon yağının işlevini açıklayabilmek
  - Sıvı kültürden ya da koloniden preparat hazırlayıp doğru tespit yöntemini seçebilmek
  - Negatif boyama ile basit boyamayı ilke, uygulama ve sonuç bakımından ayırt edebilmek
---

Mikroorganizmaların çoğu çıplak gözle görülemeyecek kadar küçüktür. Mikrobiyoloji laboratuvarında ilk basamak, bu canlıları önce görünür kılmak, sonra renklendirerek birbirinden ayırmaktır. Bu bölümde mikroskobun kendisini, lam üzerinde preparat hazırlamayı, tespit yöntemlerini ve ilk iki boyamayı, yani negatif ve basit boyamayı göreceksiniz. Üçü birbirine bağlıdır: hangi tespiti yaptığınız hangi boyamayı yapabileceğinizi, hangi boyamayı yaptığınız da mikroskopta ne göreceğinizi belirler.

## Mikroskop nedir, kaç tipi vardır?

**Mikroskop**, çıplak gözle görülemeyecek kadar küçük mikroorganizmaların objektif ve oküler adı verilen mercekler sistemiyle büyütülerek ayrıntılı görüntüsünün incelenmesini sağlayan alettir. Slaytlarda belirtildiğine göre ilk mikroskop 1660'ta Hollandalı Leeuwenhoek tarafından yapılmıştır. Mikrobiyolojik tanı laboratuvarlarında en çok **ışık mikroskopları** kullanılır.

Başlıca mikroskop tipleri şunlardır: ışık mikroskobu, karanlık saha mikroskobu, faz kontrast mikroskobu, floresans mikroskobu ve elektron mikroskobu.

```agac
baslik: Mikroskop tipleri
kok:
  ad: Mikroskoplar
  alt:
    - ad: Işık mikroskobu
      not: Tanı laboratuvarlarında en çok kullanılan tip
    - ad: Karanlık saha mikroskobu
    - ad: Faz kontrast mikroskobu
    - ad: Floresans mikroskobu
    - ad: Elektron mikroskobu
```

## Işık mikroskobunun bölümleri

![Işık mikroskobunun optik, aydınlatma ve mekanik kısımları](mikrobiyoloji/c-mikroskop-parcalar.webp)

### Optik kısım

Objeleri büyüten kısımdır. **Oküler**, gözle bakılan mercektir; büyütmesine göre 5X, 7X, 10X, 15X, 20X, 25X gibi numaralar taşır. **Objektif**, revolver üzerinde bulunur ve büyütme amacına göre 4 ya da 5 mercekten oluşur: 4X (scanning power), 10X (low power), 40X (high power) ve 100X (immersiyon objektifi).

Objektif ile lam arasına, kırıcılık katsayısı camınkiyle aynı olan bir sıvı (immersiyon yağı ya da sedir yağı) konduğunda, bu sıvı ışığın lam çıkışında kırılmasını önler ve ışığın düz olarak yoluna devam etmesini sağlar.

:::onemli Toplam büyütme
Mikroskobun toplam büyütmesi = objektif büyütmesi × oküler büyütmesi. Örneğin 10X oküler ile 100X immersiyon objektifi birlikte 1000 kat, aynı okülerle 40X high power objektifi 400 kat büyütme verir.
:::

Objektifler revolver üzerinde sıralıdır; revolver çevrilerek istenen büyütmedeki mercek iş konumuna alınır. Boyalı bakteriyolojik preparatlar 100X immersiyon objektifiyle incelenir ve bu objektifte yağ kullanmak zorunludur.

| Objektif | Diğer adı | Büyütme |
| --- | --- | --- |
| 4X | scanning power | 4 kat |
| 10X | low power | 10 kat |
| 40X | high power | 40 kat |
| 100X | immersiyon objektifi | 100 kat |

### Aydınlatma kısmı

Aydınlatma kısmı üç parçadan oluşur: objeyi aydınlatmak için **ışık kaynağı**, bu ışığı obje üzerine yansıtan veya yönelten **ayna** (mikroskobun üzerinde ya da içinde) ve ışığı obje üzerinde toplayan **kondansatör**. Aynalar, ışık kaynağından gelen ışınları kondansatöre, dolayısıyla obje üzerine yansıtır.

Işık kaynağından gelen ışık demetinin çapını denetlemek için **diyaframlar** kullanılır. Diyaframın amacı ışığın şiddetini azaltmak değildir; en iyi kontrast ve rezolüsyonu verecek ışık çapını ayarlamaktır.

### Mekanik kısım

Oküler ve objektifleri taşıyan **tüp**, mikroskobu tutmaya yarayan **kol**, preparatı koymak için **tabla** ve mikroskobun zemine oturmasını sağlayan **ayak (taban)** bu bölümü oluşturur. Kol üzerindeki **makrometre ve mikrometre düğmeleri** objeyi tüpe, yani tüpü objeye yaklaştırır veya uzaklaştırır.

```esles
baslik: Mikroskop parçasını görevi ile eşleştir
ciftler:
  - [Oküler, Gözle bakılan büyütücü mercek]
  - [Objektif, Revolver üzerinde duran, 4X-100X arası büyüten mercek]
  - [Kondansatör, Işığı obje üzerinde toplar]
  - [Diyafram, Işık demetinin çapını ayarlar]
  - [Makrometre, Kaba netlik için tüple obje arası mesafeyi değiştirir]
  - [Tabla, Preparatın yerleştirildiği yüzey]
```

```widget
ad: mikrobiyoloji/LabMikroskop
```

:::dikkat Diyafram ışık kısma düğmesi değildir
Öğrencilerin en sık yaptığı hata, saha fazla parlak geldiğinde diyaframı kısmaktır. Diyaframın görevi ışığın şiddetini azaltmak değil, en iyi kontrast ve rezolüsyonu verecek ışık çapını ayarlamaktır. İmmersiyonla çalışırken diyafram tam açık, kondansatör yukarıda olmalıdır.
:::

## Mikroskop nasıl kullanılır?

İmmersiyon objektifiyle inceleme hep aynı sırayla yapılır: preparat tablaya tutturulur, üzerine çok küçük bir damla sedir yağı konur, kondansatör kaldırılıp diyafram açılır, 100X objektif iş konumuna getirilir, önce makrovidayla saha bulunur, sonra mikrovidayla netlik yapılır. Saha bulunduktan sonra tabla vidalarıyla preparatın değişik yerleri taranır, çünkü bakteriler yayma üzerinde her yerde aynı yoğunlukta olmaz. İş bitince objektifteki yağın temizlenmesi de işlemin bir parçasıdır.

```adimlar
baslik: İmmersiyon objektifiyle inceleme
adimlar:
  - ad: Preparatı yerleştir
    metin: "Preparat, tablanın üzerindeki sıkıştırma klipsleri arasına yerleştirilir."
  - ad: Sedir yağı damlat
    metin: "Preparatın üzerine **çok küçük bir damla** sedir yağı konur."
  - ad: Kondansatör ve diyaframı ayarla
    metin: "Kondansatör yukarı kaldırılır, diyafram tam açılır."
  - ad: 100X objektife geç
    metin: "Objektiflerden biri, immersiyon objektifi olan 100X'e getirilir. Okülerden bakılarak **makrovida** ile mikroskop alanı bulunur."
  - ad: Netlik ayarı yap
    metin: "**Mikrovida** ile netlik ayarı yapılır."
  - ad: Sahayı tara
    metin: "Mikroskop sahası üzerindeki vidalarla tabla sağa sola, yukarı aşağı hareket ettirilerek preparatın çeşitli yerleri incelenir."
  - ad: Objektifi temizle
    metin: "İnceleme bitince objektifteki immersiyon yağı temizlenir; bu iş için eter veya ksilen kullanılabilir."
```

:::dikkat Yağ kalırsa görüntü bozulur
İmmersiyon yağı objektifin üzerinde kurumaya bırakılmaz. İnceleme biter bitmez eter ya da ksilenle temizlenir.
:::

## Preparat hazırlama

Boyama, bakteriyolojik tanının ilk basamağıdır; ama boyamadan önce düzgün bir preparat gerekir. Preparat lam üzerinde, iki kaynaktan birinden hazırlanır: sıvı kültür süspansiyonundan ya da katı besiyerinden alınan koloni süspansiyonundan. Katı besiyerinden çalışılacaksa koloni önce steril fizyolojik tuzlu suda süspanse edilir. Her iki durumda da bir öze dolusu materyal alınarak lam üzerine yayılır.

![Katı besiyerinde üreyen koloniler, preparat için kaynak oluşturur](mikrobiyoloji/c-koloni-kanli-agar.webp)

![Lam üzerine yayma yapma ve alevden geçirerek tespit etme basamakları](mikrobiyoloji/c-preparat-hazirlama.webp)

Yayma yapıldıktan sonra preparat **kurutulur**, ardından **tespit (fikzasyon)** edilir. Tespit, kurutmadan sonra, boyamadan önce gelen ara basamaktır. İki tespit yolu vardır:

- **Fiziksel tespit (ısı ile):** preparat alevden üç defa geçirilir.
- **Kimyasal tespit:** metanol, etanol, alkol eter, alkol aseton gibi maddelerle yapılır. Metil alkol ile 3-4 dakika, etil alkol ile 10 dakika tespit edilir, sonra hafif akan suda yıkanır.

:::onemli Hangi tespit, nerede?
Kan ve dokudan yapılan boyamalarda hücrelerin yapısı bozulmasın diye **kimyasal maddeler** (aseton, alkol vb.) kullanılarak tespit yapılır. Kültürlerden preparat hazırlanmasında ise **fiziksel tespit**, yani ısı işlemi uygulanmalıdır.
:::

```karsilastir
baslik: Fiziksel ve kimyasal tespit
sutunlar: [Fiziksel tespit, Kimyasal tespit]
satirlar:
  - { ozellik: Uygulama, degerler: ["Alevden 3 defa geçirme", "Metanol, etanol, alkol eter, alkol aseton"] }
  - { ozellik: Süre, degerler: ["Birkaç saniye", "Metil alkol 3-4 dk, etil alkol 10 dk"] }
  - { ozellik: Sonrasında, degerler: ["Doğrudan boyamaya geçilir", "Hafif akan suda yıkanır"] }
  - { ozellik: Kullanıldığı materyal, degerler: ["Kültürlerden hazırlanan preparatlar", "Kan ve doku preparatları"] }
  - { ozellik: Gerekçe, degerler: ["Hızlı ve pratik", "Hücre yapısı bozulmasın diye"] }
```

Tespit yönteminin seçimi materyale bağlıdır ve bu seçim boyamanın başarısını belirler. Kültürden hazırlanan preparatta hızlı ve pratik olan ısı yeterlidir; kan ve dokuda ise hücrelerin yapısı bozulmasın diye kimyasal tespit gerekir. Kimyasal tespitte süre, kullanılan alkole göre değişir ve süre sonunda preparat hafif akan suda yıkanır.

## İndirekt boyama: negatif boyama

Negatif boyamada lam üzerine bir damla çini mürekkebi ya da nigrosin gibi **negatif yüklü asidik** boyalar konur. Üzerine bir damla bakteri kültürü eklenerek ince bir yayma froti hazırlanır. Bu yöntemde **fikzasyon yapılmaz**. Lam kurutulur ve incelenir.

Sonuç şaşırtıcı görünür ama kuralı tektir: bakteriler boyanmaz, saha boyanır. Mikroorganizmalar koyu zemin üzerinde renksiz ya da parlak görülür. Negatif boyamadan özellikle **kapsül ve spiroketleri** görmek için yararlanılır. Yöntemin üç ayırt edici noktası şudur: boya asidiktir ve negatif yüklüdür, fikzasyon basamağı yoktur, görüntü ters kontrastlıdır.

![Negatif boyamada koyu zeminde renksiz görülen kümeler](mikrobiyoloji/c-negatif-boyama-koklar.webp)

![Negatif boyamada koyu zeminde parlak görülen ince kıvrımlı yapılar](mikrobiyoloji/c-negatif-boyama-spiroket.webp)

:::bilgi Neden boya hücreye girmez?
Asidik, yani negatif yüklü boyalar bakteri yüzeyiyle birleşmez; zemine çöker. Böylece hücrenin kendisi değil, çevresi renklenir.
:::

## Direkt boyama

Negatif boyamanın karşısında direkt boyama durur. Direkt boyama, boyanın doğrudan mikroorganizmaya bağlandığı yöntemdir ve ikiye ayrılır. **Basit boyama**, tek bir boya kullanılarak yapılır; mikroorganizmaların morfolojileri ve büyüklükleri hakkında bilgi verir. **Bileşik boyama**, birden fazla boya kullanılarak yapılır ve mikroorganizmaları daha ayrıntılı gruplara ayırmayı sağlar.

```agac
baslik: Boyama yöntemlerinin sınıflandırılması
kok:
  ad: Boyama yöntemleri
  alt:
    - ad: İndirekt (negatif) boyama
      not: "Saha boyanır, bakteri renksiz kalır; fikzasyon yok"
      alt:
        - { ad: Çini mürekkebi }
        - { ad: Nigrosin }
    - ad: Direkt boyama
      alt:
        - ad: Basit boyama
          not: Tek boya; morfoloji ve büyüklük
        - ad: Bileşik boyama
          not: Birden fazla boya; ayrıntılı gruplama
```

Bileşik boyama kendi içinde ikiye ayrılır. **Strüktürel (yapısal) boyama yöntemiyle** mikroorganizmanın sahip olduğu flagella, fimbriya, kapsül ve spor oluşturan türlerde spor gibi yapılar belirlenir. **Diferansiyel (ayırıcı) boyama yöntemiyle** bakterilerin hücre duvarı yapıları ayırt edilir ve aside dirençli (asido-rezistant) ya da duyarlı olarak gruplandırma yapılabilir. Bu iki yöntem bir sonraki bölümün konusudur.

### Basit boyama nasıl yapılır?

Lam üzerinde sıvı kültür süspansiyonu ya da katı besiyerinden alınan koloni süspansiyonu (fizyolojik tuzlu su ile) hazırlanır, havada kurutulur ve tespit edilir. Üzerine **pozitif yüklü bazik boyalardan** biri konur. Boya süreleri boyaya göre değişir: karbol fuksin 5-10 saniye, kristal viyole 20-30 saniye, safranin 20-30 saniye, metilen mavisi 5-8 dakika. Ardından su ile yıkanır, lam kurutma kâğıdıyla ya da havada kurutulur ve immersiyon yağı konularak 100X objektifte incelenir. İncelemede diyafram açık, kondansatör yukarıda olmalıdır.

| Boya | Boyama süresi |
| --- | --- |
| Karbol fuksin | 5-10 saniye |
| Kristal viyole | 20-30 saniye |
| Safranin | 20-30 saniye |
| Metilen mavisi | 5-8 dakika |

Tablodaki farklar rastgele değildir: aynı işi gören boyaların preparat üzerinde kalma süresi birbirinden çok ayrıdır. Karbol fuksin saniyelerle ölçülürken metilen mavisi dakikalarca bekletilir. Süreyi karıştırmak, ya çok soluk ya da aşırı boyanmış bir preparatla sonuçlanır; bu yüzden hangi boyayı kullandığınızı ve o boyanın süresini baştan bilmek gerekir.

```sirala
baslik: Basit boyamanın basamaklarını sırala
ogeler: ["Lam üzerinde süspansiyon hazırla", "Havada kurut", "Tespit et", "Bazik boyayı dök ve süresince bekle", "Su ile yıka", "Kurut", "İmmersiyon yağı ile 100X objektifte incele"]
```

:::klinik Basit boyama ne söyler, ne söylemez?
Basit boyama size bakterinin şeklini ve büyüklüğünü verir: kok mu, basil mi, kümeli mi, zincirli mi. Hücre duvarı farkını, aside direnci ya da sporu söylemez; bunun için bileşik boyamalar gerekir.
:::

:::ozet Bölümün özeti
Işık mikroskobu optik, aydınlatma ve mekanik kısımlardan oluşur; toplam büyütme objektif ile okülerin çarpımıdır ve 100X objektifte immersiyon yağı şarttır. Preparat lam üzerinde sıvı kültürden ya da koloni süspansiyonundan hazırlanır, kurutulur ve tespit edilir; kültürlerde ısı, kan ve dokuda kimyasal tespit kullanılır. Negatif boyamada saha boyanır, bakteri renksiz kalır ve fikzasyon yapılmaz; kapsül ile spiroketleri göstermeye yarar. Direkt boyamanın basit biçimi tek boyayla morfolojiyi, bileşik biçimi birden çok boyayla ayrıntılı gruplamayı verir.
:::
