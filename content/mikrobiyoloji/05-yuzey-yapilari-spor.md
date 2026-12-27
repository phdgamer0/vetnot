---
baslik: Kapsül, flagella, fimbria, spor ve antijenler
ozet: Her bakteride bulunmayan ama tutunmayı, hareketi, korunmayı ve tanıyı belirleyen yapılar.
grup: Genel mikrobiyoloji
sure: 28
slaytlar: "177-208"
hedefler:
  - Kapsül ile glikokaliksi yapı ve görev açısından ayırabilmek
  - Flagella dizilişlerini tanıyıp adlandırabilmek, hareketi gösteren yöntemleri sayabilmek
  - Fimbria ve pilusun enfeksiyondaki ve gen aktarımındaki rolünü açıklayabilmek
  - Spor oluşumunu, sporun katlarını ve dayanıklılığının nedenini anlatabilmek
  - O, K, Vi ve H antijenlerini bulundukları yapıyla eşleştirebilmek
---

Hücre duvarı, zar, ribozom ve nükleoid her bakterinin yaşaması için gereklidir. Bu bölümdeki yapılar ise zorunlu değildir; bir bakteride bulunur, öbüründe bulunmaz. Ama bir bakterinin dokuya tutunup tutunamayacağını, yutulmaktan kurtulup kurtulamayacağını, kuruda ve sıcakta yaşayıp yaşayamayacağını çoğu zaman bunlar belirler.

## Kapsül

**Kapsül**, bazı bakterilerin hücre duvarını dışarıdan saran kattır. Üç özelliği öne çıkar:

- **Fagositozu önler.** Kapsüllü bakteriyi savunma hücreleri kolay yutamaz.
- **Tutunmada (adezyon)** görev alır.
- **Virülansla ilişkilidir.** Kapsülünü yitiren bakteri genellikle virülansını da yitirir.

Bu üç özellik birbirine bağlıdır. Fagositler bakteriyi yutup ortadan kaldırmaya çalışır; kapsül onu bundan korur, tutunma da bulunduğu yerde kalmasını sağlar. Kapsülün kaybı bu iki üstünlüğün kaybı demektir, virülansın genellikle onunla birlikte yitirilmesi bundandır.

### Yapısı

Kapsül genellikle **polisakkarit** yapıdadır. *Klebsiella pneumoniae*, *Pasteurella multocida*, *Clostridium welchii* ve *Streptococcus pneumoniae* bunun örnekleridir. Önemli istisna ***Bacillus anthracis***'tir: Kapsülü **protein** yapıdadır, poli-D-glutamik asitten oluşur.

### Nasıl gösterilir?

Kapsülün varlığı **negatif boyama** ile gösterilir; genelde çini mürekkebi ya da nigrosin kullanılır. Yöntemin adı mantığını anlatır: Boya kapsüle değil, bakterilerin çevresindeki **zemine** renk verir. Koyu zeminde bakterinin çevresinde açık renkli bir halka belirir, o halka kapsüldür.

```svg
baslik: Negatif boyamada kapsülün görünümü
aciklama: Koyu zemin üzerinde, bakterilerin çevresindeki boyanmamış açık halka kapsülü gösterir.
kod: |
  <svg viewBox="0 0 520 250">
    <rect x="10" y="10" width="330" height="230" rx="14" fill="color-mix(in oklab, var(--c1) 22%, black)"/>
    <g fill="color-mix(in oklab, var(--c1) 8%, white)"><ellipse cx="90" cy="70" rx="44" ry="28"/><ellipse cx="220" cy="62" rx="50" ry="30"/><ellipse cx="130" cy="160" rx="50" ry="32" transform="rotate(-20 130 160)"/><ellipse cx="262" cy="172" rx="46" ry="30" transform="rotate(25 262 172)"/></g>
    <g fill="var(--c1)"><rect x="70" y="62" width="40" height="16" rx="8"/><rect x="196" y="54" width="48" height="16" rx="8"/><rect x="106" y="152" width="48" height="16" rx="8" transform="rotate(-20 130 160)"/><rect x="240" y="164" width="44" height="16" rx="8" transform="rotate(25 262 172)"/></g>
    <g stroke="var(--c4)" stroke-width="2.5" fill="none"><path d="M244 62H362"/><path d="M300 176L362 144"/><path d="M328 226H362"/></g>
    <g fill="var(--ink)" font-size="17"><text x="370" y="68">Bakteri</text><text x="370" y="146">Kapsül (açık</text><text x="370" y="167">halka)</text><text x="370" y="220">Boyanmış</text><text x="370" y="241">zemin</text></g>
  </svg>
```

### Tanıda kullanımı

Kapsül serolojik ayrımda işe yarar, çünkü yapısı aynı türün suşları arasında bile değişebilir. Kapsüllü bakteriler **kapsül şişme deneyi (Quellung)** ile tiplendirilebilir. Katı besiyerinde ise **M tipi (mukoid)** koloniler oluştururlar; koloninin sümüksü görünmesi kapsülü düşündürür.

## Glikokaliks (slime tabakası)

Bazı bakteriler kendilerini tam ve homojen olmayan bir örtüyle sarar. Örtü yine koruyucudur, ama kapsül kadar düzenli değildir. Genellikle **glikokaliks** yapısındadır; mukoid, yapışkan niteliği nedeniyle **"slime" faktörü** de denir.

En önemli özelliği yüzeye yapışmasıdır. Bakteri bununla **plastik, cam ve metale tutunur, biyofilm oluşturur**.

- *Staphylococcus epidermidis*: plastik, cam, metal
- *Streptococcus mutans*: yüzeyi dökülmeyen (deskuame olmayan) dokular, örneğin diş ve sikatris (yara izi) dokusu. Tutunan ilk bakterilerin üzerine başka bakteriler de yerleşir.

:::klinik Yabancı cisim enfeksiyonları
Glikokaliks **koagülaz negatif stafilokoklarda** belirgindir. Bu bakteriler glikokaliks sayesinde yabancı cisimlere tutunur ve enfeksiyon oluşturur.
:::

```karsilastir
baslik: Kapsül ve glikokaliks
sutunlar: [Kapsül, Glikokaliks]
satirlar:
  - { ozellik: Örtünün düzeni, degerler: ["Bakteriyi bütünüyle çevreler", "Tam ve homojen değildir"] }
  - { ozellik: Yapısı, degerler: ["Polisakkarit; B. anthracis'te protein", "Polisakkarit"] }
  - { ozellik: Öne çıkan görevi, degerler: ["Fagositozdan korunma", "Yüzeye yapışma, biyofilm"] }
  - { ozellik: Örnek, degerler: ["S. pneumoniae, K. pneumoniae", "S. epidermidis, S. mutans"] }
```

## Flagella (kirpik, kamçı)

**Flagella**, bakterinin hareket organıdır. **Flagellin** adlı protein alt birimlerinden kurulur. Bakteri bu sayede bir uyarana doğru ya da ondan uzağa gidebilir; bu yönlü harekete **kemotaksi** denir.

### Yapısı

Gram negatif bir bakteride flagella üç parçadan oluşur:

1. **Filament:** Dışarı uzanan, dalgalı uzun kısım
2. **Kanca (hook):** Filamenti gövdeye bağlayan kıvrık parça
3. **Bazal cisim:** Dış membran, peptidoglikan ve sitoplazmik membrana gömülü halkalı gövde

```svg
baslik: Gram negatif bakteride flagellanın yapısı
aciklama: Bazal cismin halkaları dış membran, peptidoglikan ve sitoplazmik membranda yer alır; kanca filamenti gövdeye bağlar.
kod: |
  <svg viewBox="0 0 520 330">
    <path d="M150 74 q22 -52 50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="var(--c5)" stroke-width="12" stroke-linecap="round" class="anim-suzul"/>
    <path d="M110 150 V112 Q110 74 150 74" fill="none" stroke="var(--c4)" stroke-width="22" stroke-linecap="round"/>
    <g stroke-width="2"><rect x="10" y="160" width="300" height="20" rx="4" fill="var(--c2-soft)" stroke="var(--c2)"/><rect x="10" y="206" width="300" height="16" rx="4" fill="var(--c1-soft)" stroke="var(--c1)"/><rect x="10" y="256" width="300" height="24" rx="4" fill="var(--c2-soft)" stroke="var(--c2)"/></g>
    <rect x="102" y="146" width="16" height="140" fill="var(--c3)"/>
    <g fill="var(--c3)"><rect x="76" y="162" width="68" height="16" rx="7"/><rect x="82" y="206" width="56" height="16" rx="7"/><rect x="70" y="258" width="80" height="20" rx="8"/></g>
    <g fill="var(--ink)" font-size="16"><text x="322" y="176">Dış membran</text><text x="322" y="220">Peptidoglikan</text><text x="322" y="274">Sitoplazmik membran</text></g>
    <g fill="var(--ink)" font-size="17" font-weight="700"><text x="300" y="130">Filament</text><text x="18" y="96">Kanca</text><text x="60" y="314">Bazal cisim</text></g>
  </svg>
```

Bazal cismin katlara gömülü olması anlamlıdır: Flagella yüzeye yapışmış bir uzantı değil, duvarı ve zarı boydan boya geçerek hücreye tutunan bir yapıdır.

### Dizilişleri

Bakteriler flagellanın sayısına ve çıktığı yere göre adlandırılır:

```svg
baslik: Flagella dizilişleri
aciklama: Atriş, monotriş, amfitriş, lofotriş ve peritriş bakterilerin çizimi.
kod: |
  <svg viewBox="0 0 520 330">
    <g fill="none" stroke="var(--c5)" stroke-width="3" stroke-linecap="round">
      <path d="M300 60 q8 -14 18 0 t18 0"/>
      <path d="M470 60 q8 -14 16 0 t16 0"/><path d="M398 60 q-8 -14 -16 0 t-16 0"/>
      <path d="M170 206 q10 -20 22 -8 t24 -12"/><path d="M172 212 q12 -10 24 0 t26 0"/><path d="M170 218 q10 20 22 8 t24 12"/>
      <path d="M316 188 q-4 -14 4 -20 t0 -18"/><path d="M340 184 q-4 -14 4 -20 t0 -18"/><path d="M364 184 q-4 -14 4 -20 t0 -18"/><path d="M388 188 q-4 -14 4 -20 t0 -18"/>
      <path d="M316 238 q4 14 -4 20 t0 18"/><path d="M340 241 q4 14 -4 20 t0 18"/><path d="M364 241 q4 14 -4 20 t0 18"/><path d="M388 238 q4 14 -4 20 t0 18"/>
      <path d="M402 212 q12 -12 22 0 t20 0"/><path d="M302 212 q-12 -12 -22 0 t-20 0"/>
    </g>
    <g fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="3">
      <rect x="40" y="42" width="72" height="36" rx="18"/><rect x="228" y="42" width="72" height="36" rx="18"/><rect x="398" y="42" width="72" height="36" rx="18"/>
      <rect x="82" y="188" width="90" height="48" rx="24"/><rect x="304" y="186" width="98" height="54" rx="27"/>
    </g>
    <g fill="var(--ink)" font-size="17" font-weight="600" text-anchor="middle"><text x="76" y="112">Atriş</text><text x="268" y="112">Monotriş</text><text x="434" y="112">Amfitriş</text><text x="128" y="302">Lofotriş</text><text x="352" y="302">Peritriş</text></g>
  </svg>
```

| Ad | Tanım |
|---|---|
| Atriş | Hiç flagella yok |
| Monotriş | Tek kutupta tek flagella |
| Amfitriş | Her iki kutupta birer flagella |
| Lofotriş | Bir kutupta ya da her iki kutupta çok sayıda flagella |
| Peritriş | Bakterinin tüm çevresinde flagella |

Kok biçimli bakterilerde genellikle flagella bulunmaz.
Bu nedenle hareketli bir bakteri gördüğünde önce basil ya da spiral biçimli bir bakteri düşünmek yerinde olur. Flagella düzeni, bakterilerin doğal sınıflandırılmasında bakılan morfolojik özelliklerden biridir.

### Hareket nasıl araştırılır?

- Flagellanın kendisi **Leifson yöntemiyle** boyanarak gösterilir.
- Hareket; özel besiyerlerinde, lam-lamel arası preparatta ya da daha iyisi **çukur lamda** araştırılır.
- *Vibrio cholerae* gibi bazı bakteriler kendilerine özgü hareketleriyle tanınabilir.
- Laboratuvarda bazı bakteriler **flagella (H) antijenleriyle** tanımlanır.

### Aksial filament

Spiroketler (*Treponema*, *Leptospira*, *Borrelia* cinsleri) farklı bir düzenekle hareket eder. Hareketi sağlayan **aksial filament**, hücrenin dışında değil **dış membran ile sitoplazmik membran arasında** uzanır. Spiroketin gövdesi bu filamentin etrafına sarılarak spiral biçimini alır; sıvı ortamda filamentin etrafında dönerek ilerler. Yani aksial filament hem hareketi hem şekli açıklar.

```svg
baslik: Spirokette aksial filament
aciklama: Aksial filament, dış kılıf ile sitoplazmik membran arasında hücre boyunca uzanır.
kod: |
  <svg viewBox="0 0 520 210">
    <path d="M34.0 90.6 L37.2 95.6 L40.5 100.7 L43.7 105.8 L46.9 110.8 L50.1 115.4 L53.4 119.6 L56.6 123.2 L59.8 126.1 L63.1 128.3 L66.3 129.6 L69.5 130.0 L72.7 129.6 L76.0 128.2 L79.2 126.1 L82.4 123.2 L85.7 119.6 L88.9 115.4 L92.1 110.8 L95.3 105.8 L98.6 100.7 L101.8 95.5 L105.0 90.5 L108.3 85.8 L111.5 81.5 L114.7 77.7 L117.9 74.6 L121.2 72.3 L124.4 70.7 L127.6 70.0 L130.9 70.2 L134.1 71.3 L137.3 73.2 L140.5 76.0 L143.8 79.4 L147.0 83.4 L150.2 87.9 L153.5 92.8 L156.7 97.9 L159.9 103.1 L163.1 108.1 L166.4 112.9 L169.6 117.4 L172.8 121.3 L176.1 124.6 L179.3 127.2 L182.5 128.9 L185.7 129.9 L189.0 129.9 L192.2 129.1 L195.4 127.4 L198.7 124.9 L201.9 121.6 L205.1 117.7 L208.3 113.3 L211.6 108.6 L214.8 103.5 L218.0 98.4 L221.3 93.3 L224.5 88.4 L227.7 83.8 L230.9 79.7 L234.2 76.2 L237.4 73.5 L240.6 71.5 L243.9 70.3 L247.1 70.0 L250.3 70.6 L253.5 72.1 L256.8 74.4 L260.0 77.4 L263.2 81.1 L266.5 85.4 L269.7 90.1 L272.9 95.1 L276.1 100.2 L279.4 105.4 L282.6 110.3 L285.8 115.0 L289.1 119.2 L292.3 122.9 L295.5 125.9 L298.7 128.1 L302.0 129.5 L305.2 130.0 L308.4 129.6 L311.7 128.4 L314.9 126.3 L318.1 123.5 L321.3 119.9 L324.6 115.8 L327.8 111.2 L331.0 106.3 L334.3 101.2 L337.5 96.0 L340.7 91.0 L343.9 86.2 L347.2 81.9 L350.4 78.1 L353.6 74.9 L356.9 72.5 L360.1 70.8 L363.3 70.1 L366.5 70.2 L369.8 71.2 L373.0 73.0 L376.2 75.7 L379.5 79.0 L382.7 83.0 L385.9 87.5 L389.1 92.3 L392.4 97.4 L395.6 102.6 L398.8 107.6 L402.1 112.5 L405.3 117.0 L408.5 120.9 L411.7 124.3 L415.0 127.0 L418.2 128.8 L421.4 129.8 L424.7 129.9 L427.9 129.2 L431.1 127.6 L434.3 125.1 L437.6 122.0 L440.8 118.1 L444.0 113.8 L447.3 109.0 L450.5 104.0 L453.7 98.9 L456.9 93.7 L460.2 88.8 L463.4 84.2 L466.6 80.1 L469.9 76.5 L473.1 73.7 L476.3 71.6 L479.5 70.4 L482.8 70.0 L486.0 70.5" fill="none" stroke="var(--c2)" stroke-width="52" stroke-linecap="round"/>
    <path d="M34.0 90.6 L37.2 95.6 L40.5 100.7 L43.7 105.8 L46.9 110.8 L50.1 115.4 L53.4 119.6 L56.6 123.2 L59.8 126.1 L63.1 128.3 L66.3 129.6 L69.5 130.0 L72.7 129.6 L76.0 128.2 L79.2 126.1 L82.4 123.2 L85.7 119.6 L88.9 115.4 L92.1 110.8 L95.3 105.8 L98.6 100.7 L101.8 95.5 L105.0 90.5 L108.3 85.8 L111.5 81.5 L114.7 77.7 L117.9 74.6 L121.2 72.3 L124.4 70.7 L127.6 70.0 L130.9 70.2 L134.1 71.3 L137.3 73.2 L140.5 76.0 L143.8 79.4 L147.0 83.4 L150.2 87.9 L153.5 92.8 L156.7 97.9 L159.9 103.1 L163.1 108.1 L166.4 112.9 L169.6 117.4 L172.8 121.3 L176.1 124.6 L179.3 127.2 L182.5 128.9 L185.7 129.9 L189.0 129.9 L192.2 129.1 L195.4 127.4 L198.7 124.9 L201.9 121.6 L205.1 117.7 L208.3 113.3 L211.6 108.6 L214.8 103.5 L218.0 98.4 L221.3 93.3 L224.5 88.4 L227.7 83.8 L230.9 79.7 L234.2 76.2 L237.4 73.5 L240.6 71.5 L243.9 70.3 L247.1 70.0 L250.3 70.6 L253.5 72.1 L256.8 74.4 L260.0 77.4 L263.2 81.1 L266.5 85.4 L269.7 90.1 L272.9 95.1 L276.1 100.2 L279.4 105.4 L282.6 110.3 L285.8 115.0 L289.1 119.2 L292.3 122.9 L295.5 125.9 L298.7 128.1 L302.0 129.5 L305.2 130.0 L308.4 129.6 L311.7 128.4 L314.9 126.3 L318.1 123.5 L321.3 119.9 L324.6 115.8 L327.8 111.2 L331.0 106.3 L334.3 101.2 L337.5 96.0 L340.7 91.0 L343.9 86.2 L347.2 81.9 L350.4 78.1 L353.6 74.9 L356.9 72.5 L360.1 70.8 L363.3 70.1 L366.5 70.2 L369.8 71.2 L373.0 73.0 L376.2 75.7 L379.5 79.0 L382.7 83.0 L385.9 87.5 L389.1 92.3 L392.4 97.4 L395.6 102.6 L398.8 107.6 L402.1 112.5 L405.3 117.0 L408.5 120.9 L411.7 124.3 L415.0 127.0 L418.2 128.8 L421.4 129.8 L424.7 129.9 L427.9 129.2 L431.1 127.6 L434.3 125.1 L437.6 122.0 L440.8 118.1 L444.0 113.8 L447.3 109.0 L450.5 104.0 L453.7 98.9 L456.9 93.7 L460.2 88.8 L463.4 84.2 L466.6 80.1 L469.9 76.5 L473.1 73.7 L476.3 71.6 L479.5 70.4 L482.8 70.0 L486.0 70.5" fill="none" stroke="var(--surface)" stroke-width="45" stroke-linecap="round"/>
    <path d="M34.0 90.6 L37.2 95.6 L40.5 100.7 L43.7 105.8 L46.9 110.8 L50.1 115.4 L53.4 119.6 L56.6 123.2 L59.8 126.1 L63.1 128.3 L66.3 129.6 L69.5 130.0 L72.7 129.6 L76.0 128.2 L79.2 126.1 L82.4 123.2 L85.7 119.6 L88.9 115.4 L92.1 110.8 L95.3 105.8 L98.6 100.7 L101.8 95.5 L105.0 90.5 L108.3 85.8 L111.5 81.5 L114.7 77.7 L117.9 74.6 L121.2 72.3 L124.4 70.7 L127.6 70.0 L130.9 70.2 L134.1 71.3 L137.3 73.2 L140.5 76.0 L143.8 79.4 L147.0 83.4 L150.2 87.9 L153.5 92.8 L156.7 97.9 L159.9 103.1 L163.1 108.1 L166.4 112.9 L169.6 117.4 L172.8 121.3 L176.1 124.6 L179.3 127.2 L182.5 128.9 L185.7 129.9 L189.0 129.9 L192.2 129.1 L195.4 127.4 L198.7 124.9 L201.9 121.6 L205.1 117.7 L208.3 113.3 L211.6 108.6 L214.8 103.5 L218.0 98.4 L221.3 93.3 L224.5 88.4 L227.7 83.8 L230.9 79.7 L234.2 76.2 L237.4 73.5 L240.6 71.5 L243.9 70.3 L247.1 70.0 L250.3 70.6 L253.5 72.1 L256.8 74.4 L260.0 77.4 L263.2 81.1 L266.5 85.4 L269.7 90.1 L272.9 95.1 L276.1 100.2 L279.4 105.4 L282.6 110.3 L285.8 115.0 L289.1 119.2 L292.3 122.9 L295.5 125.9 L298.7 128.1 L302.0 129.5 L305.2 130.0 L308.4 129.6 L311.7 128.4 L314.9 126.3 L318.1 123.5 L321.3 119.9 L324.6 115.8 L327.8 111.2 L331.0 106.3 L334.3 101.2 L337.5 96.0 L340.7 91.0 L343.9 86.2 L347.2 81.9 L350.4 78.1 L353.6 74.9 L356.9 72.5 L360.1 70.8 L363.3 70.1 L366.5 70.2 L369.8 71.2 L373.0 73.0 L376.2 75.7 L379.5 79.0 L382.7 83.0 L385.9 87.5 L389.1 92.3 L392.4 97.4 L395.6 102.6 L398.8 107.6 L402.1 112.5 L405.3 117.0 L408.5 120.9 L411.7 124.3 L415.0 127.0 L418.2 128.8 L421.4 129.8 L424.7 129.9 L427.9 129.2 L431.1 127.6 L434.3 125.1 L437.6 122.0 L440.8 118.1 L444.0 113.8 L447.3 109.0 L450.5 104.0 L453.7 98.9 L456.9 93.7 L460.2 88.8 L463.4 84.2 L466.6 80.1 L469.9 76.5 L473.1 73.7 L476.3 71.6 L479.5 70.4 L482.8 70.0 L486.0 70.5" fill="none" stroke="var(--c1-soft)" stroke-width="26" stroke-linecap="round"/>
    <path d="M44.0 121.4 L47.1 127.1 L50.2 130.7 L53.3 132.3 L56.3 132.0 L59.4 130.1 L62.5 127.1 L65.6 123.4 L68.7 119.5 L71.8 116.0 L74.9 113.1 L77.9 111.2 L81.0 110.2 L84.1 110.1 L87.2 110.6 L90.3 111.4 L93.4 112.0 L96.5 112.1 L99.5 111.2 L102.6 109.1 L105.7 105.5 L108.8 100.5 L111.9 94.2 L115.0 87.0 L118.1 79.4 L121.1 72.0 L124.2 65.4 L127.3 60.1 L130.4 56.7 L133.5 55.5 L136.6 56.8 L139.7 60.5 L142.7 66.5 L145.8 74.3 L148.9 83.4 L152.0 93.1 L155.1 102.9 L158.2 112.0 L161.3 119.8 L164.3 125.9 L167.4 130.0 L170.5 132.1 L173.6 132.2 L176.7 130.7 L179.8 127.9 L182.9 124.3 L185.9 120.4 L189.0 116.8 L192.1 113.7 L195.2 111.5 L198.3 110.3 L201.4 110.0 L204.5 110.4 L207.5 111.2 L210.6 111.9 L213.7 112.2 L216.8 111.6 L219.9 109.7 L223.0 106.5 L226.1 101.8 L229.1 95.8 L232.2 88.8 L235.3 81.3 L238.4 73.7 L241.5 66.9 L244.6 61.2 L247.7 57.3 L250.7 55.6 L253.8 56.3 L256.9 59.4 L260.0 64.9 L263.1 72.3 L266.2 81.1 L269.3 90.8 L272.3 100.6 L275.4 109.9 L278.5 118.0 L281.6 124.6 L284.7 129.2 L287.8 131.8 L290.9 132.3 L293.9 131.2 L297.0 128.6 L300.1 125.2 L303.2 121.3 L306.3 117.6 L309.4 114.4 L312.5 112.0 L315.5 110.5 L318.6 110.0 L321.7 110.3 L324.8 111.0 L327.9 111.8 L331.0 112.2 L334.1 111.8 L337.1 110.3 L340.2 107.4 L343.3 103.0 L346.4 97.3 L349.5 90.6 L352.6 83.1 L355.7 75.5 L358.7 68.4 L361.8 62.4 L364.9 58.0 L368.0 55.8 L371.1 55.9 L374.2 58.4 L377.3 63.3 L380.3 70.3 L383.4 78.9 L386.5 88.4 L389.6 98.2 L392.7 107.7 L395.8 116.2 L398.9 123.2 L401.9 128.3 L405.0 131.3 L408.1 132.4 L411.2 131.6 L414.3 129.3 L417.4 126.1 L420.5 122.3 L423.5 118.5 L426.6 115.1 L429.7 112.5 L432.8 110.8 L435.9 110.1 L439.0 110.1 L442.1 110.8 L445.1 111.6 L448.2 112.1 L451.3 112.0 L454.4 110.8 L457.5 108.2 L460.6 104.2 L463.7 98.8 L466.7 92.3 L469.8 84.9 L472.9 77.3 L476.0 70.1" fill="none" stroke="var(--c4)" stroke-width="5" class="anim-akis"/>
    <g stroke="var(--ink-2)" stroke-width="1.5"><path d="M130 178V57"/><path d="M247 28V45"/><path d="M394 178V100"/></g>
    <g fill="var(--ink)" font-size="16" text-anchor="middle"><text x="130" y="198">Aksial filament</text><text x="247" y="20">Dış membran (kılıf)</text><text x="394" y="198">Sitoplazmik membran</text></g>
  </svg>
```

## Fimbria ve pilus

**Fimbria**, protein yapıda, küçük tüycüklerdir; bir bakteride **yüzlercesi** bulunur. Görevleri yapışmadır (adezyon). Bakterinin yüzeylere, alyuvarlara, hücre ve dokulara tutunmasını sağladığı için bir **adezindir**.

**Pilus** yapı olarak fimbriayla aynıdır. Tutunmanın yanında ikinci bir işi daha vardır: Konjugasyonda iki bakteriyi bir araya getirir ve **gen aktarımını** sağlar. Bu tipine **seks pilusu** denir.

![Fimbrialı bakterilerin elektron mikroskobu görüntüleri](mikrobiyoloji/a-fimbria.webp)

Fimbria başlıca **gram negatif** bakterilerde, özellikle Enterobacteriaceae familyasında görülür: *Salmonella*, *Escherichia coli*, *Proteus*, *Shigella*, *Klebsiella*. Antijenik özelliktedir.

### Neden bir virülans faktörü?

Enfeksiyonun ilk adımı tutunmadır. Tutunamayan bakteri yerinde kalamaz, çoğalamaz.

```akis
baslik: Fimbriadan enfeksiyona
yon: yatay
dugumler:
  - ad: Tutunma
    not: Konak epitel hücresine
    ok: yerinde kalma
  - ad: Üreme
    not: Tutunduğu bölgede
    ok: çoğalma
  - ad: Kolonizasyon
    not: Fagositlere karşı koyarak
    ok: yayılma
  - ad: Enfeksiyon
```

Fimbria bu zincirin ilk halkasını kurduğu için **virülans faktörü** sayılır. Tutunan bakteri yalnızca yerinde kalmaz, fagositik hücrelerin saldırısına da daha iyi karşı koyar.

*E. coli* bunun açık örneğidir. **Enterotoksijenik (ETEC)** suşlar bağırsak epiteline, **üropatojenik (UPEC)** suşlar ürogenital sistem hücrelerine fimbriaları sayesinde bağlanır.

:::dikkat Flagella, fimbria, pilus
**Flagella** hareket içindir, uzun ve dalgalıdır. **Fimbria** tutunma içindir, küçüktür ve yüzlercesi bir aradadır. **Seks pilusu** gen aktarımı içindir. Üçü de protein yapılı uzantıdır ama işleri farklıdır.
:::

## Spor (endospor)

Isı ve besin yetersizliği gibi zorlu koşullarla karşılaşan bazı bakteriler, metabolizması yavaş, dayanıklı bir yapıya dönüşür. Buna **spor** denir. Koşullar düzelince spor yeniden **vejetatif** (üreyen) hâle döner; bu dönüşe **germinasyon** denir. Spor bir çoğalma yolu değil, zor zamanı atlatma yoludur: Bir hücreden bir spor oluşur.

Tıbbi önemi olan iki gram pozitif basil cinsi spor yapar:

- ***Bacillus***: aerop
- ***Clostridium***: anaerop

Sporlu iki cinsi oksijen gereksinimi ayırır: Sporlu bir gram pozitif basil oksijenli ortamda ürüyorsa *Bacillus*, yalnızca oksijensiz ortamda ürüyorsa *Clostridium* akla gelir.

### Yerleşimi

Sporun hücre içindeki yeri tanıda ipucu verir:

| Yer | Adı | Örnek |
|---|---|---|
| Ortada | Santral | *Bacillus anthracis* |
| Uçta | Terminal | *Clostridium tetani* ("davul tokmağı" görünümü) |
| Uca yakın | Subterminal | *Clostridium botulinum* |

![Farklı yerleşimlerde sporlu basiller](mikrobiyoloji/a-spor-yerlesimi.webp)

### Oluşumu (sporogenez)

```adimlar
baslik: Endospor nasıl oluşur?
adimlar:
  - ad: Zar içe kıvrılır
    metin: Kromozom iki kopya hâlindedir. Sitoplazmik membran ve peptidoglikan, hücrenin bir ucuna yakın yerden içeri doğru kıvrılmaya başlar.
  - ad: Septum tamamlanır
    metin: Bir **septum** hücreyi biri küçük, biri büyük iki bölmeye ayırır. Her bölmede bir DNA kopyası vardır.
  - ad: Küçük bölme sarılır
    metin: Büyük bölmenin zarı küçük bölmeyi kuşatır. Gelişen spor artık **iki membranla** çevrilidir.
  - ad: Korteks oluşur
    metin: İki membranın arasına peptidoglikan yerleşir ve **korteks** oluşur.
  - ad: Spor serbest kalır
    metin: Ana hücre parçalanır, **serbest endospor** ortama çıkar.
```

Sürecin mantığı şudur: Hücre önce genetik materyalinin bir kopyasını ayırır, sonra onu kat kat sararak korumaya alır, en son kendini feda ederek sporu dışarı bırakır.

### Katları

```svg
baslik: Sporun katları
aciklama: İçten dışa kor, iç membran, spor duvarı, korteks, dış membran, protein yapılı manto ve ekzosporium.
kod: |
  <svg viewBox="0 0 520 330">
    <ellipse cx="180" cy="165" rx="168" ry="140" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="4"/>
    <ellipse cx="180" cy="165" rx="146" ry="120" fill="var(--c6-soft)" stroke="var(--c6)" stroke-width="3"/>
    <ellipse cx="180" cy="165" rx="116" ry="94" fill="var(--c3-soft)" stroke="var(--c2)" stroke-width="6"/>
    <ellipse cx="180" cy="165" rx="76" ry="60" fill="var(--c1-soft)" stroke="var(--c1)" stroke-width="7"/>
    <ellipse cx="180" cy="165" rx="64" ry="49" fill="var(--c4-soft)" stroke="var(--c2)" stroke-width="4"/>
    <g stroke="var(--ink-2)" stroke-width="1.5" fill="none"><path d="M272 46L366 30"/><path d="M296 78L366 72"/><path d="M290 134L366 116"/><path d="M276 165L366 160"/><path d="M252 184L366 204"/><path d="M232 194L366 248"/><path d="M200 190L366 294"/></g>
    <g fill="var(--ink)" font-size="16"><text x="372" y="35">Ekzosporium</text><text x="372" y="70">Manto (protein</text><text x="372" y="89">tabaka)</text><text x="372" y="121">Dış membran</text><text x="372" y="165">Korteks</text><text x="372" y="209">Spor duvarı</text><text x="372" y="253">İç membran</text><text x="372" y="299">Kor</text></g>
    <text x="180" y="170" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Kor</text>
  </svg>
```

En içte **spor protoplastı (kor)** bulunur; **dipikolinik asit** buradadır. Onu peptidoglikan yapılı **spor duvarı** sarar. Dışarı doğru sırayla **korteks**, **manto** ve **ekzosporium** gelir.

```sirala
baslik: Sporun katlarını içten dışa sırala
ogeler: [Spor protoplastı, Spor duvarı, Korteks, Manto, Ekzosporium]
```

### Neden bu kadar dayanıklı?

- **Suyu çok azdır.** Bu yönüyle vejetatif hücreden ayrılır.
- **Metabolizması çok yavaştır.** Sentez ve buna bağlı mRNA oranı çok düşüktür.
- **Bol kalsiyum ve dipikolinik asit içerir.** Dipikolinik asit normal hücrede bulunmaz, kalsiyumu bağlar (Ca şelatörü). Metabolik yavaşlık ve direnç bu maddeyle ilgilidir.
- **Çok katlıdır.** Peptidoglikan yapılı duvar ve korteks ile protein yapılı manto, koru dışarıdan ayırır.

Sonuçta spor kuruluğa, ısıya ve kimyasal maddelere dayanır, doğada **yıllarca canlı** kalabilir.

:::klinik Sterilizasyon neden spora göre ayarlanır?
Bir yöntemin gerçekten steril ettiğini söyleyebilmek için sporları da öldürmesi gerekir. Kaynatmanın yetersiz sayılması ve otoklavın sporlu bakteriyle denetlenmesi bu yüzdendir.
:::

```gruplandir
baslik: Spor mu, vejetatif hücre mi?
gruplar:
  Spor: [Su oranı çok düşük, Dipikolinik asit içerir, mRNA çok az, Isıya dayanıklı]
  Vejetatif hücre: [Hızlı metabolizma, Bölünerek çoğalır, Isıya duyarlı]
```

## Bakterilerin antijenleri

**Antijen**, bağışıklık yanıtı uyandıran ve antikorla tepkimeye giren yapıdır. Bakterilerde yapısal antijenler ve metabolizmayla ilgili antijenler tanımlanmıştır. Tanımada önemli olanlar **yapısal antijenlerdir**, çünkü her biri bir yüzey yapısının parçasıdır:

- **O antijeni (hücre duvarı):** Gram negatiflerde LPS'nin tekrarlayan polisakkarit dizilerinden oluşur.
- **Kapsül antijeni (K):** Tür içindeki kökenleri ayırmada sık kullanılır.
- **Vi antijeni:** *Salmonella* Typhi'de bulunur. Hücre duvarı antijenlerini **örterek aglütinasyonu engeller**; ısıyla etkisizleştirilebilir.
- **H antijeni (flagellin):** Flagella antijenidir. **Hareketsiz bakterilerde bulunmaz.**

:::onemli Vi antijeni sonucu nasıl yanıltır?
Vi antijeni O antijeninin üstünü örter. O antikoru eklendiğinde hedefine ulaşamaz ve aglütinasyon görülmez; bakteride O antijeni **olduğu hâlde** sonuç negatif çıkar. Isıtma Vi'yi etkisizleştirebilir.
:::

```esles
baslik: Antijeni yeriyle eşleştir
ciftler:
  - [O antijeni, LPS polisakkariti]
  - [H antijeni, Flagella]
  - [K antijeni, Kapsül]
  - [Vi antijeni, Salmonella Typhi'nin örtücü antijeni]
```

## Bütün yapılar tek tabloda

Şimdiye kadar gördüğümüz iç ve dış yapıların tamamı aşağıdadır. Tekrar ederken önce sağ sütunu kapatıp görevi kendin söylemeyi dene.

| Yapı | Bileşimi | Görevi ya da önemi |
|---|---|---|
| **Zorunlu yapılar** | | |
| Peptidoglikan | Şeker iskeleti, çapraz bağlı peptit | Sertlik verir, ozmotik basınçtan korur; penisilin ve sefalosporin hedefidir, lizozimle yıkılır |
| Gram pozitif yüzey lifleri | Teikoik asit | Başlıca yüzey antijeni, tanıda nadir kullanılır |
| Gram negatif dış membranı | Lipid A | Endotoksinin toksik bölümü |
| Gram negatif dış membranı | Polisakkarit | Başlıca yüzey antijeni, tanıda sık kullanılır |
| Sitoplazmik membran | Lipid ve protein, sterolsüz | Oksidatif enzimler ve taşıma enzimleri |
| Ribozom | RNA ve protein (50S, 30S) | Protein sentezi; aminoglikozid, tetrasiklin, eritromisin, kloramfenikol hedefi |
| Nükleoid | DNA | Genetik materyal |
| Mezozom | Zar girintisi | Hücre yapılarına ve sekresyona katılır |
| Periplazmik aralık | İki zarın arası | Hidrolitik enzimler, beta-laktamaz |
| **Zorunlu olmayan yapılar** | | |
| Kapsül | Polisakkarit | Fagositozdan korur |
| Pilus ve fimbria | Glikoprotein | Tutunma; seks pilusunda konjugasyon |
| Flagella | Protein | Hareket |
| Spor | Dipikolinik asit, keratin tabaka | Kuruluğa, ısıya, kimyasallara direnç |
| Plazmid | DNA | Toksin ve antibiyotik direnci genleri |
| Granül | Glikojen, lipid, polifosfat | Besin deposu |
| Glikokaliks | Polisakkarit | Yüzeylere yapışma |

:::ozet Bölümün özü
Kapsül fagositozdan, spor dış koşullardan korur. Glikokaliks ve fimbria tutunmayı, flagella hareketi, seks pilusu gen aktarımını sağlar. Bu yapıların antijenleri (O, K, Vi, H) laboratuvarda bakteriyi tanımaya yarar.
:::
