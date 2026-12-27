---
baslik: Solunum yolları, mekanik ve akciğer hacimleri
ozet: Havanın alveole ulaştığı yol, pleura basınçları, inspirasyon ve ekspirasyon, akciğer volüm ve kapasiteleri.
grup: Solunum sistemi
sure: 30
slaytlar: "143-167"
hedefler:
  - Solunum yollarını ekstratorasik ve intratorasik bölümler olarak ayırabilmek
  - İletici bölge ile gaz değişim bölgesinin sınırını gösterebilmek
  - Solunum döngüsünde intrapleural ve intrapulmoner basınç değişimini yorumlayabilmek
  - Solunum tiplerini tanımlayıp örüntüsünden tanıyabilmek
  - Akciğer volüm ve kapasitelerini tanımlayıp hesaplayabilmek
  - Dakika ve alveolar ventilasyonu hesaplayabilmek
  - Sürfektanın görevlerini açıklayabilmek
---

## Türler farklı, amaç aynı

Solunum sistemi oksijeni alıp karbondioksiti verir. Türler bunu farklı organlarla yapar: memelilerde akciğer, balıkta operkulumun altındaki **solungaç** yaprakları, kuşta akciğere bağlı **hava keseleri** görev alır. Yılanda gövde boyunca uzanan bir sağ akciğer dikkat çeker. Memeliler arasında bile giriş kapısı değişir, atın, sığırın, koyunun, domuzun ve köpeğin burun deliği biçimce birbirine benzemez.

Atın baş kesitinde hava burun boşluğundaki **dorsal ve ventral konkaların** arasından geçer, farinkse ulaşır, **epiglottis** ve **glottisin** önünden trakeaya girer. Yumuşak damak ağız boşluğunu bu yoldan ayırır. Yemek borusu trakeanın üst (dorsal) tarafında uzanır.

## Solunum yolları

Solunum yolları göğüs boşluğunun dışında ve içinde kalmasına göre ikiye ayrılır.

```agac
baslik: Solunum yollarının bölümleri
kok:
  ad: Solunum yolları
  alt:
    - ad: Üst (ekstratorasik)
      alt:
        - ad: Burun ve ağız boşluğu
        - ad: Farinks
        - ad: Larinks
        - ad: Trakeanın göğüs dışındaki kısmı
    - ad: Alt (intratorasik)
      alt:
        - ad: Trakeanın göğüs içindeki kısmı
        - ad: Bronşlar
        - ad: Bronşiyoller
        - ad: Alveoller
```

**Trakea iki listede de vardır.** Bir bölümü boyunda, bir bölümü göğüs boşluğunda kaldığı için hem üst hem alt solunum yoluna girer.

![Trakea ve bronş ağacı](ikon/trakea-bronslar.svg)
![Akciğer lobları](ikon/akciger.svg)

### İletici bölge ve gaz değişim bölgesi

İşleve göre ikinci bir ayrım daha yapılır. **İletici bölge** havayı yalnızca taşır. **Solunum bölgesi** gaz değişiminin yapıldığı yerdir.

```svg
baslik: Trakeadan alveole
aciklama: Trakea, bronş, bronşiyol ve terminal bronşiyol iletici bölgedir. Solunum bronşiyolü, alveol kanalı ve alveol keseleri gaz değişim bölgesidir.
kod: |
  <svg viewBox="0 0 520 440">
    <rect x="0" y="0" width="520" height="236" fill="var(--c5-soft)"/>
    <rect x="0" y="236" width="520" height="204" fill="var(--c4-soft)"/>
    <g fill="none" stroke="var(--c5)" stroke-linecap="round">
      <path d="M140 15 V62" stroke-width="30"/>
      <path d="M140 62 L95 105 M140 62 L185 105" stroke-width="22"/>
      <path d="M95 105 L62 138 M95 105 L112 142 M185 105 L165 142 M185 105 L215 142" stroke-width="14"/>
      <path d="M215 142 L198 182 M215 142 L240 182 V214" stroke-width="9"/>
    </g>
    <path d="M240 214 V262 L225 292" fill="none" stroke="var(--c4)" stroke-width="9" stroke-linecap="round"/>
    <g fill="var(--surface)" stroke="var(--c4)" stroke-width="3">
      <circle cx="254" cy="256" r="9"/><circle cx="227" cy="266" r="9"/><circle cx="244" cy="282" r="9"/>
      <circle cx="212" cy="302" r="13"/><circle cx="236" cy="308" r="13"/><circle cx="212" cy="326" r="13"/><circle cx="236" cy="332" r="13"/>
      <circle cx="200" cy="354" r="17"/><circle cx="230" cy="364" r="17"/><circle cx="204" cy="386" r="17"/><circle cx="234" cy="394" r="17"/><circle cx="180" cy="374" r="17"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="290" y="30" font-weight="700">İletici bölge</text>
      <text x="290" y="66">Trakea</text><text x="290" y="104">Bronşlar</text><text x="290" y="150">Bronşiyoller</text><text x="290" y="204">Terminal bronşiyoller</text>
      <text x="290" y="262" font-weight="700">Solunum bölgesi</text>
      <text x="290" y="292">Solunum bronşiyolleri</text><text x="290" y="326">Alveol kanalları</text><text x="290" y="384">Alveol keseleri</text>
    </g>
  </svg>
```

Aşağı indikçe duvar değişir. Bronşiyoller küçüldükçe **kıkırdak ve titrek tüylü epitel azalıp kaybolur**. Terminal bronşiyolün duvarındaki **düz kas**, alveollere giren ve çıkan havayı ayarlar. Alveol zarı ile kılcal damar endotelinin toplam kalınlığı yalnızca **0,5 µm**'dir, gazlar bu incecik engelden geçer.

Kan yolu da akılda kalsın: **pulmoner arter** sağ ventrikülden **venöz kanı** akciğere getirir, **pulmoner venler** oksijenlenmiş kanı **sol atriyuma** götürür.

## Pleura ve negatif basınç

Göğüs boşluğunun içi **parietal pleurayla** döşelidir. Bu yaprak göğüs duvarını, diyaframı ve iki akciğerin arasındaki mediastinumu kaplar. Bu zar kıvrılıp akciğerin üzerini sarar, bu kez adı **viseral pleura** olur. İkisinin arasında **pleura boşluğu** kalır. Boşluk kılcal incelikte bir aralıktır, içinde ince bir sıvı tabakası ve **negatif basınç** vardır.

Negatif basınç akciğeri göğüs duvarına bağlı tutar. Göğüs genişlerse akciğer de genişlemek zorunda kalır. Akciğerin kendi kası olmadan havalanabilmesi bu bağa dayanır.

:::klinik Pnömotoraks ve pulmoner kollaps
Göğüs duvarı delinip pleura boşluğuna hava girerse negatif basınç kaybolur. Akciğeri duvara çeken güç ortadan kalkar ve akciğer söner (**pulmoner kollaps**).
:::

## İnspirasyon ve ekspirasyon

**İnspirasyon** (soluk alma), göğüs kafesinin ve ona bağlı akciğerlerin genişlemesiyle atmosfer havasının alveollere ulaşmasıdır. İki etken belirler: **diyaframın kasılması** ve **kostaların hareketi**.

**Ekspirasyon** (soluk verme), göğüs kafesi ve akciğer hacminin küçülmesiyle havanın dışarı çıkmasıdır. **Pasif** ya da **aktif** olabilir. Pasif ekspirasyonu kostalar, kıkırdaklar, akciğerler ve karın kaslarının eski durumuna dönme eğilimi sağlar. Bütün ekspirasyon boyunca ekspiratorik kasların etkinliği de söz konusudur.

### Üç basınç, tek döngü

Havayı içeri çeken şey basınç farkıdır. Atmosfer basıncını (760 mmHg) sıfır kabul edersek:

| Basınç | Nerede ölçülür? | Dinlenme | İnspirasyon | Ekspirasyon |
|---|---|---|---|---|
| **İntrapleural** | Pleura boşluğu | −4 mmHg (756) | −7 mmHg'ya iner (753) | Yeniden −4 mmHg |
| **İntrapulmoner** | Alveol içi | 0 (760) | −1 mmHg'ya iner (759) | +1 mmHg'ya çıkar (761) |
| **Transpulmoner** | Alveol ile pleura basıncı arasındaki fark | | Büyür | Küçülür |

Göğüs genişleyince pleura basıncı daha da negatifleşir, akciğer açılır. Alveol içi basınç atmosferin altına düşer ve hava içeri girer. İnspirasyonun sonunda alveol basıncı yeniden sıfırdır, hava akışı durur. Ekspirasyonda akciğer küçülür, alveol basıncı atmosferi geçer ve hava çıkar. **İntrapleural basınç normal bir döngü boyunca hep negatif kalır**, intrapulmoner basınç ise işaret değiştirir.

```grafik
tur: cizgi
baslik: Bir solunum döngüsünde basınçlar
birim: mmHg
x: [Başlangıç, İnspirasyon ortası, İnspirasyon sonu, Ekspirasyon ortası, Ekspirasyon sonu]
seriler:
  - { ad: İntrapulmoner, veri: [0, -1, 0, 1, 0] }
  - { ad: İntrapleural, veri: [-4, -6, -7, -4, -4] }
not: Atmosfer basıncı 0 kabul edilmiştir. Ara değerler slayttaki eğriden okunmuştur.
```

```sirala
baslik: Soluk alırken olanları sırala
ogeler: [Diyafram kasılır ve kostalar hareket eder, Göğüs boşluğu genişler, İntrapleural basınç daha da negatifleşir, Akciğer genişler, Alveol basıncı atmosferin altına düşer, Hava alveollere girer]
```

## Solunum tipleri

Hangi hareketin öne çıktığına göre iki tip solunum vardır:

- **Abdominal solunum:** Asıl işi **diyafram** yapar.
- **Torakal (kostal) solunum:** Asıl işi **kostalar** yapar.

Torakal solunumda inspirasyonu **m. intercostalis externus** ile m. intercostalis internus'un **kıkırdaklar arasındaki (interkartilaginöz)** bölümü sağlar. Şemada köpekte **m. serratus dorsalis** ve **m. scalenus** da gösterilir. Ekspirasyonda ise kas gücünden çok şu etkenler çalışır:

- Kostaların ağırlığı ve çarpık durumdan geri dönmesi
- Bükülmüş kosta kıkırdaklarının eski hâline gelmesi
- Karın kaslarının ve akciğerlerin normal durumuna dönme isteği

### Solunumun sıklığı ve derinliği

```svg
baslik: Solunum örüntüleri
aciklama: Tepe yüksekliği derinliği, tepelerin sıklığı solunum sayısını gösterir. Çizim şematiktir.
kod: |
  <svg viewBox="0 0 520 470">
    <g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round">
      <path d="M180 62 l24 -30 l24 30 l24 -30 l24 30 l24 -30 l24 30 l24 -30 l24 30 l24 -30 l24 30 l24 -30 l24 30"/>
      <path d="M180 132 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30 l12 -30 l12 30"/>
      <path d="M180 216 l24 -52 l24 52 l24 -52 l24 52 l24 -52 l24 52 l24 -52 l24 52 l24 -52 l24 52 l24 -52 l24 52"/>
      <path d="M180 278 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13 l12 -13 l12 13"/>
      <path d="M180 350 l24 -30 l24 30 l24 -30 l24 30 h96 l24 -30 l24 30 l24 -30 l24 30"/>
    </g>
    <g font-size="16" fill="var(--ink)">
      <text x="8" y="44" font-weight="700">Eupnea</text><text x="8" y="64" font-size="15" fill="var(--ink-2)">dinlenirken normal</text>
      <text x="8" y="112" font-weight="700">Hyperpnea</text><text x="8" y="132" font-size="15" fill="var(--ink-2)">sayısı artmış</text>
      <text x="8" y="190" font-weight="700">Hyperpnea</text><text x="8" y="210" font-size="15" fill="var(--ink-2)">derinliği artmış</text>
      <text x="8" y="262" font-weight="700">Polypnea</text><text x="8" y="282" font-size="15" fill="var(--ink-2)">sık ve yüzeysel</text>
      <text x="8" y="332" font-weight="700">Apnea</text><text x="8" y="352" font-size="15" fill="var(--ink-2)">kısa süreli duruş</text>
      <text x="8" y="412" font-weight="700">Dyspnea</text><text x="8" y="433" font-size="15" fill="var(--ink-2)">Güç solunum. Çok çeşidi vardır, tek bir örüntüsü yoktur.</text>
    </g>
  </svg>
```

Hyperpneada **sayı, derinlik ya da ikisi birden** artabilir. Polypneayı ondan ayıran, solunumun sık olurken **yüzeyselleşmesidir**.

```esles
baslik: Terimi tanımıyla eşleştir
ciftler:
  - [Eupnea, Dinlenirken normal solunum]
  - [Hyperpnea, Sayısı veya derinliği artmış solunum]
  - [Polypnea, Sık ama yüzeysel solunum]
  - [Apnea, Solunumun kısa süre durması]
  - [Dyspnea, Güç solunum]
```

## Akciğer volümleri

Volüm tek bir parçadır, başka parçaya bölünmez. Dört tanedir:

- **Solunum volümü (tidal volüm):** Solunum tipi ne olursa olsun, inspirasyonla alınan ve ekspirasyonla verilen gaz hacmi.
- **İnspirasyon yedek volümü:** Dinlenirken **normal bir inspirasyonun sonundan** başlayarak en derin inspirasyonla alınabilen hava.
- **Ekspirasyon yedek volümü:** Dinlenirken **normal bir ekspirasyonun sonundan** başlayarak en güçlü ekspirasyonla çıkarılabilen hava.
- **Rezidüel volüm:** En kuvvetli ekspirasyondan sonra bile akciğerde **kalan** gaz.

## Akciğer kapasiteleri

Kapasite, birden çok volümün toplamıdır.

| Kapasite | Tanımı | Hangi volümler? |
|---|---|---|
| **İnspirasyon kapasitesi** | Dinlenirken ekspirasyon sonundan başlayan en derin inspirasyonla alınan hava | Tidal + inspirasyon yedek |
| **Fonksiyonel rezidüel kapasite** | Ekspirasyon sonunda akciğerde bulunan hava | Ekspirasyon yedek + rezidüel |
| **Vital kapasite** | En derin inspirasyondan sonra en güçlü ekspirasyonla çıkarılan hava | İnspirasyon yedek + tidal + ekspirasyon yedek |
| **Total akciğer kapasitesi** | En derin inspirasyonun sonunda akciğerdeki tüm hava | Vital kapasite + rezidüel |

### Türlere göre değerler

| Ölçü | At | Köpek (20 kg) | Kedi (4 kg) |
|---|---|---|---|
| İnspirasyon yedek | 24 L | 1,1 L | 0,13 L |
| Tidal | 6 L | 0,2 L | 0,03 L |
| Ekspirasyon yedek | 15 L | 0,7 L | 0,09 L |
| **Vital kapasite** | 45 L | 2 L | 0,25 L |
| Rezidüel | 10 L | 0,5 L | 0,05 L |

Dinlenirken alınan **tidal volüm** şöyledir: at 6000 mL, sığır 3800 mL, insan 500 mL, keçi 350 mL, köpek 200 mL, kedi 30 mL.

```widget
ad: fizyoloji/AkcigerHacimleri
```

:::dikkat Volüm mü, kapasite mi?
Adında "yedek" ya da tek başına "volüm" geçiyorsa bölünmez bir parçadır. "Kapasite" geçiyorsa en az iki volümü toplaman gerekir. **Rezidüel volüm** hiçbir ekspirasyonla çıkarılamadığı için vital kapasiteye girmez.
:::

### Vücut büyüdükçe ne değişir?

Hayvan büyüdükçe akciğer hacmi artar, solunum sıklığı **azalır**. Fare dakikada yüzü çok aşan sıklıkta solurken at 12 kez solur. Bu ilişki denklemle de gösterilir:

- Solunum frekansı = 70 × ağırlık(kg)<sup>−0,25</sup>
- Vital kapasite (L) = 0,056 × ağırlık(kg)<sup>1,02</sup>
- Dakika solunum hacmi (L/dk) = 0,375 × ağırlık<sup>0,75</sup> veya 0,731 × ağırlık<sup>0,75</sup> (iki ayrı tür grubu için)

Üslere bakınca anlam ortaya çıkar. Vital kapasitenin üssü 1'e çok yakındır, yani hacim ağırlıkla neredeyse aynı oranda büyür. Frekansın üssü negatiftir, yani hayvan büyüdükçe sıklık düşer.

## Ventilasyon hesapları

**Dakika akciğer volümü** (akciğer ventilasyonu), bir dakikada akciğere giren ve çıkan havadır:

> Dakika akciğer volümü = tidal volüm × solunum sayısı<br>
> 500 × 12 = **6000 mL/dk**

Bu havanın tümü işe yaramaz. İletici yollarda kalan kısım gaz değişimine katılmaz, bu bölüme **ölü boşluk (ÖB)** denir. Alveole gerçekten ulaşan havayı bulmak için ölü boşluğu çıkarırız:

> Alveolar ventilasyon = (tidal volüm − ölü boşluk) × solunum sayısı<br>
> (500 − 150) × 12 = 350 × 12 = **4200 mL/dk**

Ölü boşluk her solukta yeniden dolduğu için **sık ve yüzeysel** solumak, aynı dakika volümünde **alveolar ventilasyonu düşürür**. Yukarıdaki hesaplayıcıda dene: 250 mL ile 24 solunum da 6000 mL/dk eder ama alveole yalnızca 2400 mL ulaşır.

### Solunum sıklığı duruma bağlıdır

| Hayvan ve durum | Aralık (/dk) | Ortalama |
|---|---|---|
| At, ayakta dinlenirken | 10-14 | 12 |
| Süt ineği, ayakta | 26-35 | 29 |
| Süt ineği, sternal yatışta | 24-50 | 35 |
| Buzağı (52 kg), ayakta | 18-22 | 20 |
| Buzağı (52 kg), yatarken | 21-25 | 22 |
| Domuz (23-27 kg), yatarken | 32-58 | 40 |
| Köpek, uyurken (24 °C) | 18-25 | 21 |
| Köpek, ayakta | 20-34 | 24 |
| Kedi, uyurken | 16-25 | 22 |
| Kedi, uyanık ve yatarken | 20-40 | 31 |
| Koyun, ayakta geviş getirirken (18 °C) | 20-34 | 25 |
| Aynı koyunlar 10 °C'de | 16-22 | 19 |

Aynı hayvanın değeri duruşa, uyanıklığa ve sıcaklığa göre değişir. Solunum sayısını yorumlarken hayvanın o anda ne yaptığını da yazmalısın.

## Solunum mekaniği ve sürfektan

Akciğeri açmak için iki tür direnç yenilir:

- **Elastik dirençler:** elastik yapılar ve **alveol yüzey gerilimi**
- **Visköz dirençler:** hava yolundaki **akım direnci** ve **doku direnci**

Alveolün iç yüzünü saran sıvı, yüzey gerilimi nedeniyle alveolü küçültmeye çalışır. Bu gücü **sürfektan** azaltır. Sürfektan alveoldeki **tip II hücrelerden** salgılanır, yapısında **dipalmitoilfosfatidilkolin** bulunur. Slaytta bileşen olarak lesitin ve sfingomiyelin yazılıdır. Alveol yüzeyinin çoğunu ise tip I hücreler döşer.

:::onemli Sürfektan üç şeyi engeller
1. İnce alveol duvarının çökmesini (kollaps)
2. Alveolün içine plazma dolmasını
3. Alveollerin kararsızlaşmasını
:::

:::ozet Bölümün özü
Trakea iki bölgeye de aittir, gaz değişimi solunum bronşiyolünde başlar. Pleura basıncı hep negatiftir, alveol basıncı −1 ile +1 arasında salınır. Vital kapasite üç, total kapasite dört volümün toplamıdır. Alveolar ventilasyonu bulmak için ölü boşluğu çıkar.
:::
