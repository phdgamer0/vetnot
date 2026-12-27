import { useState } from 'react'

type Asit = 'DNA' | 'RNA'
type Iplik = 'ss' | 'ds'
type Polarite = 'pozitif' | 'negatif'

/** Genom özelliklerini seçtirip virionun hangi enzimi taşıdığını ve örnek aileleri gösterir. */
export default function GenomSinifi() {
  const [asit, setAsit] = useState<Asit>('RNA')
  const [iplik, setIplik] = useState<Iplik>('ss')
  const [pol, setPol] = useState<Polarite>('negatif')
  const [yer, setYer] = useState<'cekirdek' | 'sitoplazma'>('sitoplazma')
  const [retro, setRetro] = useState(false)

  const rnaTek = asit === 'RNA' && iplik === 'ss'

  const sito = iplik === 'ds' && yer === 'sitoplazma'

  let enzim: string, gerekce: string, aileler: string
  if (asit === 'DNA') {
    enzim = sito ? 'Viral DNA bağımlı RNA polimeraz' : 'Virionda enzime gerek yok'
    gerekce =
      sito
        ? 'Sitoplazmada çoğalan dsDNA virüsleri mRNA sentezi için kendi yapılarındaki enzimi kullanır.'
        : 'Çekirdekte çoğalan DNA virüsleri mRNA sentezi için hücresel RNA polimerazı kullanır.'
    aileler = iplik === 'ss' ? 'Parvoviridae, Circoviridae' : sito ? 'Poxviridae, Asfarviridae' : 'Papillomaviridae, Polyomaviridae, Adenoviridae, Herpesviridae'
  } else if (iplik === 'ds') {
    enzim = 'Virionda transkriptaz bulunur'
    gerekce = 'Her segmentin (−) polariteli ipliğinden virionda bulunan transkriptazla (+) polariteli iplikçik yapılır.'
    aileler = 'Reoviridae, Birnaviridae, Picobirnaviridae'
  } else if (retro) {
    enzim = 'RNA bağımlı DNA polimeraz (revers transkriptaz)'
    gerekce = 'Retrovirüslerde RNA genom dsDNA’ya çevrilir ve konak hücre DNA’sına entegre olur.'
    aileler = 'Retroviridae'
  } else if (pol === 'pozitif') {
    enzim = 'Virionda polimeraz taşımaz'
    gerekce = 'Pozitif polariteli genom kendisi mRNA gibi davranır, doğrudan ribozoma gider.'
    aileler = 'Picornaviridae, Caliciviridae, Astroviridae, Togaviridae, Flaviviridae, Arteriviridae, Coronaviridae'
  } else {
    enzim = 'RNA bağımlı RNA polimeraz'
    gerekce = 'Negatif polariteli genom okunamaz; protein sentezi için önce mRNA sentezlenmesi gerekir.'
    aileler = 'Paramyxoviridae, Rhabdoviridae, Bornaviridae, Filoviridae, Orthomyxoviridae, Bunyaviridae, Arenaviridae'
  }

  const Grup = ({ baslik, secenekler, deger, ayarla }: { baslik: string; secenekler: [string, string][]; deger: string; ayarla: (v: string) => void }) => (
    <fieldset className="min-w-0">
      <legend className="text-sm font-[550] text-[var(--ink-2)]">{baslik}</legend>
      <div className="mt-1 flex flex-wrap gap-2">
        {secenekler.map(([v, ad]) => (
          <button
            key={v} type="button" onClick={() => ayarla(v)} aria-pressed={deger === v}
            className={'dugme h-11 px-3 text-sm' + (deger === v ? ' dugme-ana' : '')}
          >
            {ad}
          </button>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-[650] text-lg">Genomdan enzime: virion ne taşımak zorunda?</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">
        Genomun tipini ve çoğalma yerini seç; virionun hangi enzimi taşıması gerektiğini ve örnek aileleri gör.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Grup baslik="Nükleik asit" deger={asit} ayarla={(v) => setAsit(v as Asit)} secenekler={[['DNA', 'DNA'], ['RNA', 'RNA']]} />
        <Grup baslik="İplikçik" deger={iplik} ayarla={(v) => setIplik(v as Iplik)} secenekler={[['ss', 'Tek (ss)'], ['ds', 'Çift (ds)']]} />
        {rnaTek && !retro && (
          <Grup baslik="Polarite" deger={pol} ayarla={(v) => setPol(v as Polarite)} secenekler={[['pozitif', 'Pozitif (+)'], ['negatif', 'Negatif (−)']]} />
        )}
        {asit === 'DNA' && iplik === 'ds' && (
          <Grup baslik="Çoğalma yeri" deger={yer} ayarla={(v) => setYer(v as 'cekirdek' | 'sitoplazma')} secenekler={[['cekirdek', 'Çekirdek'], ['sitoplazma', 'Sitoplazma']]} />
        )}
      </div>

      {rnaTek && (
        <label className="mt-3 flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={retro} onChange={(e) => setRetro(e.target.checked)} className="size-5 accent-[var(--accent)]" />
          <span>Retrovirüs (diploid, pozitif polariteli, konak genomuna entegre olan)</span>
        </label>
      )}

      <div className="mt-4 rounded-[10px] border border-[var(--line)] bg-[var(--surface-2)] p-3">
        <p className="text-sm text-[var(--ink-2)]">Virionda bulunması gereken enzim</p>
        <strong className="text-lg">{enzim}</strong>
        <p className="mt-1 text-sm">{gerekce}</p>
        <p className="mt-2 text-sm">
          <span className="text-[var(--ink-2)]">Örnek aileler: </span>
          <em>{aileler}</em>
        </p>
      </div>
      <p className="mt-3 text-xs text-[var(--ink-2)]">
        Pozitif ve negatif polariteli aileler 225 ve 226. slaytlardaki listelere göredir. 88. slayttaki listeler bunlarla çelişir; hocana sor.
      </p>
    </div>
  )
}
