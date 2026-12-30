import { dizin, foto, kunye } from 'virtual:dizin'
import { gorselYolu, useBaslik } from '../ortak'
export default function Hakkinda() {
  useBaslik('Kaynaklar | Vetnot')
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 pb-24 sm:px-6">
      <h1 className="text-4xl">Kaynaklar</h1>
      <div className="metin mt-5">
        <p>Ders içeriği yalnızca veteriner fakültesi ders slaytlarından derlendi. Şemalar bu site için yeniden çizildi; fotoğraflar ve mikroskop görüntüleri ders slaytlarından alındı, hakları sahiplerine aittir.</p>
        {dizin.anatomi.bolumler.length > 0 && <p>Anatomi dersinin kaynağı <a href="https://www.veterinaryanatomyacademy.com" target="_blank" rel="noreferrer">Veterinary Anatomy Academy</a> ders notlarıdır; konular burada yeniden yazıldı, şemalar yeniden çizildi. {foto && (import.meta.env.VITE_ONIZLEME ? 'Kemik ve iskelet fotoğrafları Veterinary Anatomy Academy\'ye aittir; bu özel kopya yalnızca kişisel çalışma içindir.' : 'Kemik ve iskelet fotoğrafları Veterinary Anatomy Academy\'ye aittir ve izinle kullanılmıştır.')}</p>}
        <p>Notlar ders çalışmaya yardımcı olmak içindir, dersin kendisinin ve hocalarının verdiği kaynakların yerini tutmaz. Bir çelişki görürsen slaytı ve hocanı esas al.</p>
        <p>Okuma ilerlemen ve sınav puanların yalnızca bu tarayıcıda saklanır, hiçbir yere gönderilmez.</p>
      </div>
      {kunye.length > 0 && <><h2 className="mt-10 mb-3 text-2xl">Açık lisanslı çizimler</h2><p className="mb-4 text-[var(--ink-2)]">Aşağıdaki çizimler <a className="text-[var(--accent)] underline" href="https://bioicons.com" target="_blank" rel="noreferrer">Bioicons</a> derlemesinden alındı.</p>
        <ul className="grid gap-2 sm:grid-cols-2">{kunye.map((k) => <li key={k.ad} className="panel flex items-center gap-3 p-3"><img src={gorselYolu(`ikon/${k.ad}.svg`)} alt="" className="h-12 w-12 rounded bg-white object-contain p-1" loading="lazy" /><span className="min-w-0 text-sm leading-snug"><span className="block truncate font-medium">{k.dosya.replace('.svg', '')}</span>{k.yazar}, {k.lisans}</span></li>)}</ul></>}
    </div>
  )
}
