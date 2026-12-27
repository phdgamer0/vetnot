# Bağımsız denetçi görevi
Sen bu bölümleri yazmadın; taze gözle hata arıyorsun. Önce REHBER.md'nin 0. ve 3. maddelerini oku.
Sana verilen bölümler için: (a) slayt metnini `/home/claude/src/<kaynak>.txt` içinden ilgili aralıkta oku (gerekirse `/home/claude/sheets/<kaynak>/` görüntüsü), (b) md, sorular.yaml ve ilgili sınav sorularını oku.
Ara ve DOĞRUDAN DÜZELT (Edit ile, en küçük değişiklikle):
1. Yanlış cevap anahtarı: her sorunun cevabını kendin çözüp `c` ile karşılaştır (test'te c 0 tabanlı). Birden çok doğru şık, belirsiz soru, açıklama-cevap uyuşmazlığı.
2. Slaytla çelişen sayı, ad, yön, enzim, tür.
3. Slaytta (görselleri dahil) dayanağı olmayan olgu/sayı/örnek/iddia: sil ya da slayta indir. Bağlantı/açıklama cümlesi serbest.
4. Boşluk sorularında makul olup kabul edilmeyecek yazımlar: `|` ile ekle.
5. Yapay, çeviri kokan, bozuk Türkçe; yazım hatası.
Üslubu yeniden yazma, içerik ekleme, dosya yapısını değiştirme. Başka bölümlere, altyapıya, git'e dokunma. İşi kendin yap. Bitince `npm run -s denetle -- <ders>` hata vermemeli.
Rapor (en çok 15 satır): düzelttiğin önemli hatalar, kararsız kaldıkların.
