# Vetnot

Veteriner fakültesi öğrencileri için Türkçe, etkileşimli ders notları: anatomi, biyokimya, fizyoloji, viroloji ve mikrobiyoloji. Bölümler, bölüm sonu soruları ve süreli sınavlar içerir.

## Yapı

- `content/<ders>/NN-ad.md`: bölüm metni ve şema blokları
- `content/<ders>/NN-ad.sorular.yaml`: bölüm soruları
- `content/<ders>/sinavlar/*.yaml`: sınavlar
- `src/widgets/<ders>/`: etkileşimli araçlar
- `REHBER.md`: içerik biçimi

React, TypeScript, Vite, Tailwind CSS ve Motion ile yazıldı.

## Çalıştırma

```bash
npm install
npm run dev       # geliştirme
npm run denetle   # içerik denetimi
npm run build     # dist/ klasörüne derler
```

Yayımlanan sürüm `gh-pages` dalındadır.

## Görseller

Fotoğraf ve mikroskop görüntüleri ders slaytlarından alınmıştır, hakları sahiplerine aittir. Anatomi dersinin kemik ve iskelet fotoğrafları [Veterinary Anatomy Academy](https://www.veterinaryanatomyacademy.com)'ye aittir ve izinle kullanılmıştır; başka yerde kullanmak için kendilerine sorun. Açık lisanslı çizimlerin künyesi sitedeki Kaynaklar sayfasındadır.
