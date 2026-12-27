import { useMemo, useState } from 'react'

type Grup = 'dsDNA' | 'ssDNA' | 'ssRNA (+)' | 'ssRNA (−)' | 'segmentli (−)' | 'dsRNA' | 'Retro'
type Satir = { grup: Grup; aile: string; altaile?: string; cins: string; tur: string }

const V: Satir[] = [
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Mastadenovirus', tur: 'Mastadenovirus bovidae, M. canidae (infeksiyöz köpek hepatitisi), M. equi' },
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Aviadenovirus', tur: 'Aviadenovirus gallinae, A. gallopavoprimum' },
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Barthadenovirus', tur: 'Barthadenovirus galloanserae (Egg drop sendromu 76)' },
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Ichtadenovirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Testadenovirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Adenoviridae', cins: 'Siadenovirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Alphaherpesvirinae', cins: 'Simplexvirus', tur: 'Herpes simplexvirus 1 ve 2, BoHV-2' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Alphaherpesvirinae', cins: 'Varicellovirus', tur: 'HHV-3, BoHV-1, BoHV-5, CpHV-1, EHV-1, EHV-4, SuHV-1' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Alphaherpesvirinae', cins: 'Mardivirus', tur: 'GaHV-2 ve GaHV-3' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Alphaherpesvirinae', cins: 'Iltovirus', tur: 'GaHV-1' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Alphaherpesvirinae', cins: 'Scutavirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Betaherpesvirinae', cins: 'Cytomegalovirus', tur: 'HHV-5 (human cytomegalovirus)' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Betaherpesvirinae', cins: 'Muromegalovirus', tur: 'Fare herpesvirus tip 1 (Murid herpesvirus 1)' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Betaherpesvirinae', cins: 'Proboscivirus', tur: 'Fil herpesvirus tip 1 (elephant endotheliotropic herpesvirus)' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Betaherpesvirinae', cins: 'Roseolovirus', tur: 'HHV-6' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Gammaherpesvirinae', cins: 'Lymphocryptovirus', tur: 'HHV-4 (Epstein-Barr virus, Burkitt lenfoması)' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Gammaherpesvirinae', cins: 'Macavirus', tur: 'OvHV-2, CpHV-2, AlHV-1 ve 2' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Gammaherpesvirinae', cins: 'Rhadinovirus', tur: 'Saimiri herpesvirus 1 (maymun herpesvirusu)' },
  { grup: 'dsDNA', aile: 'Orthoherpesviridae', altaile: 'Gammaherpesvirinae', cins: 'Percavirus', tur: 'EHV-2' },
  { grup: 'dsDNA', aile: 'Alloherpesviridae', cins: '-', tur: 'Balık herpesvirüsleri' },
  { grup: 'dsDNA', aile: 'Malacoherpesviridae', cins: '-', tur: 'Deniz kabuklularının herpesvirüsleri' },
  { grup: 'dsDNA', aile: 'Papillomaviridae', altaile: 'Firstpapillomavirinae', cins: '-', tur: '-' },
  { grup: 'dsDNA', aile: 'Papillomaviridae', altaile: 'Secondpapillomavirinae', cins: '-', tur: '-' },
  { grup: 'dsDNA', aile: 'Papillomaviridae', cins: '-', tur: 'İnsanda 100’den fazla, sığırda 14 papillomavirus cinsi (BPV 1-14); at, kedi ve tavşanda da enfeksiyon görülür' },
  { grup: 'dsDNA', aile: 'Poxviridae', altaile: 'Chordopoxvirinae', cins: 'Orthopoxvirus', tur: 'Cowpox virus, Vaccinia virus, Smallpox virus (Variola), Monkeypox virus' },
  { grup: 'dsDNA', aile: 'Poxviridae', altaile: 'Chordopoxvirinae', cins: 'Parapoxvirus', tur: 'Orf virus, Bovine papular stomatitis virus, Pseudocowpox virus' },
  { grup: 'dsDNA', aile: 'Poxviridae', altaile: 'Chordopoxvirinae', cins: 'Capripoxvirus', tur: 'Koyun çiçeği virusu, Keçi çiçeği virusu, Lumpy skin disease virus' },
  { grup: 'dsDNA', aile: 'Poxviridae', altaile: 'Entomopoxvirinae', cins: '-', tur: 'İnsektlerde bulunan poksvirüsler' },
  { grup: 'dsDNA', aile: 'Hepadnaviridae', cins: 'Orthohepadnavirus', tur: 'Hepatitis B virus' },
  { grup: 'dsDNA', aile: 'Hepadnaviridae', cins: 'Avihepadnavirus', tur: 'Slaytta Chicken anemia virus yazıyor; ördek hepatit B virüsü olması beklenir, hocana sor' },
  { grup: 'dsDNA', aile: 'Iridoviridae', altaile: 'Alphairidovirinae', cins: 'Lymphocystivirus, Ranavirus, Megalocytivirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Iridoviridae', altaile: 'Betairidovirinae', cins: 'Iridovirus, Chloriridovirus, Decapodiridovirus', tur: '-' },
  { grup: 'dsDNA', aile: 'Asfarviridae', cins: 'Asfivirus', tur: 'Asfivirus haemorrhagiae (Afrika domuz vebası virusu)' },
  { grup: 'dsDNA', aile: 'Polyomaviridae', cins: 'Alpha-, Beta-, Delta-, Epsilon-, Gamma- ve Zetapolyomavirus', tur: '-' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Amdoparvovirus', tur: 'Amdoparvovirus carnivore 1' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Aveparvovirus', tur: 'Aveparvovirus galliform 1' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Bocaparvovirus', tur: 'Bocaparvovirus carnivoran 1, 2, 3; Bocaparvovirus ungulate 1, 2' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Copiparvovirus', tur: 'Copiparvovirus ungulate 1, 2, 5' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Dependoparvovirus', tur: 'Dependoparvovirus anseriform 1' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Protoparvovirus', tur: 'Protoparvovirus carnivoran 1, Protoparvovirus ungulate 1' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Tetraparvovirus', tur: 'Tetraparvovirus ungulate 1, 2' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Parvovirinae', cins: 'Erythroparvovirus', tur: 'Erythroparvovirus ungulate 1, Erythroparvovirus primate 1' },
  { grup: 'ssDNA', aile: 'Parvoviridae', altaile: 'Densovirinae', cins: '-', tur: '-' },
  { grup: 'ssDNA', aile: 'Circoviridae', cins: '-', tur: 'Sirküler ssDNA genom, 17-23 nm virion' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Caphthovirinae', cins: 'Aphthovirus', tur: 'Aphthovirus vesiculae (şap virusu), Bovine rhinitis A ve B virus, Equine rhinitis A virus' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Caphthovirinae', cins: 'Cardiovirus', tur: 'Encephalomyocarditis virus' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Caphthovirinae', cins: 'Erbovirus', tur: 'Equine rhinovirus B' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Paavivirinae', cins: 'Avihepatovirus', tur: 'Ördek hepatitis A virusu' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Ensavirinae', cins: 'Enterovirus', tur: 'Human enterovirus A, B, C, D; human rhinovirus A, B, C; Bovine enterovirus, Porcine enterovirus, poliovirus 1, 2, 3' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Ensavirinae', cins: 'Erbovirus', tur: 'Equine rhinovirus B' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Ensavirinae', cins: 'Hepatovirus', tur: 'Hepatitis A virus' },
  { grup: 'ssRNA (+)', aile: 'Picornaviridae', altaile: 'Heptrevirinae', cins: 'Hepatovirus', tur: 'Hepatitis A virus' },
  { grup: 'ssRNA (+)', aile: 'Caliciviridae', cins: 'Lagovirus', tur: 'Lagovirus europaeus (tavşanların hemorajik hastalık virusu)' },
  { grup: 'ssRNA (+)', aile: 'Caliciviridae', cins: 'Vesivirus', tur: 'Vesivirus felis, Vesivirus exanthema (domuzların veziküler ekzantem virusu)' },
  { grup: 'ssRNA (+)', aile: 'Astroviridae', cins: 'Avastrovirus', tur: 'Avastrovirus 1-3' },
  { grup: 'ssRNA (+)', aile: 'Astroviridae', cins: 'Mamastrovirus', tur: 'Mamastrovirus 1-19' },
  { grup: 'ssRNA (+)', aile: 'Coronaviridae', altaile: 'Letovirinae', cins: '-', tur: '-' },
  { grup: 'ssRNA (+)', aile: 'Coronaviridae', altaile: 'Orthocoronavirinae', cins: 'Alphacoronavirus', tur: 'Feline coronavirus, Canine coronavirus' },
  { grup: 'ssRNA (+)', aile: 'Coronaviridae', altaile: 'Orthocoronavirinae', cins: 'Betacoronavirus', tur: 'Bovine coronavirus, Equine coronavirus, Beta coronavirus 1 (SARS, MERS)' },
  { grup: 'ssRNA (+)', aile: 'Coronaviridae', altaile: 'Orthocoronavirinae', cins: 'Gammacoronavirus', tur: 'Avian coronavirus' },
  { grup: 'ssRNA (+)', aile: 'Coronaviridae', altaile: 'Orthocoronavirinae', cins: 'Deltacoronavirus', tur: '-' },
  { grup: 'ssRNA (+)', aile: 'Arteriviridae', cins: 'Alphaarterivirus', tur: 'Equine arteritis virus (EAV), domuzların solunum ve üreme sendromu virusu, Simian hemorrhagic fever virus' },
  { grup: 'ssRNA (+)', aile: 'Togaviridae', cins: 'Alphavirus', tur: 'Western, Eastern ve Venezuelan equine encephalitis virus, Semliki Forest virus, Barmah Forest virus, Salmon alphavirus' },
  { grup: 'ssRNA (+)', aile: 'Flaviviridae', cins: 'Flavivirus', tur: 'Yellow fever virus, West Nile virus, Louping ill virus, Dengue virus, Japanese encephalitis virus, Tick-borne encephalitis virus' },
  { grup: 'ssRNA (+)', aile: 'Flaviviridae', cins: 'Pestivirus', tur: 'Border disease virus, Bovine viral diarrhea virus 1 ve 2, Classical swine fever virus' },
  { grup: 'ssRNA (+)', aile: 'Flaviviridae', cins: 'Hepacivirus', tur: 'Hepatitis C virus' },
  { grup: 'ssRNA (+)', aile: 'Flaviviridae', cins: 'Pegivirus', tur: '-' },
  { grup: 'ssRNA (−)', aile: 'Filoviridae', cins: 'Ebolavirus', tur: 'Zaire, Sudan, Reston, Tai Forest ve Bundibugyo ebolavirus' },
  { grup: 'ssRNA (−)', aile: 'Filoviridae', cins: 'Marburgvirus', tur: 'Marburg marburgvirus' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Avulavirinae', cins: '-', tur: 'Newcastle hastalığı virusu (avian paramyxovirus 1), avian paramyxovirus 2-9' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Orthoparamyxovirinae', cins: 'Morbillivirus', tur: 'Sığır vebası, köpek gençlik hastalığı, küçük ruminantların vebası (PPR), kızamık' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Orthoparamyxovirinae', cins: 'Respirovirus', tur: 'Bovine parainfluenza virus 3, human parainfluenza 1 ve 3, Sendai virus' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Orthoparamyxovirinae', cins: 'Aquaparamyxovirus', tur: 'Atlantic salmon paramyxovirus' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Orthoparamyxovirinae', cins: 'Henipavirus', tur: 'Nipah virus, Hendra virus' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Metaparamyxovirinae', cins: 'Synodonvirus', tur: '-' },
  { grup: 'ssRNA (−)', aile: 'Paramyxoviridae', altaile: 'Rubulavirinae', cins: 'Orthorubulavirus', tur: 'Kabakulak (mumps) virusu' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Alpharhabdovirinae', cins: 'Vesiculovirus', tur: 'Vesicular stomatitis virus' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Alpharhabdovirinae', cins: 'Lyssavirus', tur: 'Kuduz (rabies) virusu' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Alpharhabdovirinae', cins: 'Ephemerovirus', tur: 'Bovine ephemeral fever virus' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Alpharhabdovirinae', cins: 'Sprivivirus', tur: 'Spring viremia of carp virus' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Betarhabdovirinae', cins: '-', tur: '-' },
  { grup: 'ssRNA (−)', aile: 'Rhabdoviridae', altaile: 'Gammarhabdovirinae', cins: 'Novirhabdovirus', tur: 'Piscine, salmonid ve hirame novirhabdovirus' },
  { grup: 'ssRNA (−)', aile: 'Bornaviridae', cins: 'Orthobornavirus', tur: 'Mammalian 1 ve 2 orthobornavirus, Elapid 1 orthobornavirus, Passeriform 1 orthobornavirus' },
  { grup: 'ssRNA (−)', aile: 'Pneumoviridae', cins: '-', tur: 'Helikal simetrili, zarflı, 150-200 nm virion' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Alphainfluenzavirus (8 segment)', tur: 'İnfluenza A virus' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Betainfluenzavirus (8 segment)', tur: 'İnfluenza B virus' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Gammainfluenzavirus (7 segment)', tur: 'İnfluenza C virus' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Deltainfluenzavirus (7 segment)', tur: 'İnfluenza D virus' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Isavirus (8 segment; slaytta Isovirus)', tur: 'Infectious salmon anemia virus' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Quaranjavirus (6 segment)', tur: '-' },
  { grup: 'segmentli (−)', aile: 'Orthomyxoviridae', cins: 'Thogotovirus (6 segment)', tur: '-' },
  { grup: 'segmentli (−)', aile: 'Arenaviridae', cins: 'Mamarenavirus', tur: 'Lassa virus, Junin virus, lenfositik koriomeningitis virusu' },
  { grup: 'segmentli (−)', aile: 'Nairoviridae', cins: 'Orthonairovirus', tur: 'Kırım-Kongo kanamalı ateşi virusu' },
  { grup: 'segmentli (−)', aile: 'Peribunyaviridae', cins: 'Orthobunyavirus', tur: 'Akabane virus' },
  { grup: 'segmentli (−)', aile: 'Phenuiviridae', cins: 'Phlebovirus', tur: 'Rift Valley virusu' },
  { grup: 'segmentli (−)', aile: 'Hantaviridae', cins: 'Orthohantavirus', tur: 'Hantaan virus' },
  { grup: 'dsRNA', aile: 'Sedoreoviridae', cins: 'Orbivirus (10 segment)', tur: 'At vebası virusu, mavi dil virusu, Epizootic haemorrhagic fever virus' },
  { grup: 'dsRNA', aile: 'Sedoreoviridae', cins: 'Rotavirus (11 segment)', tur: 'Buzağı rotavirusu, human rotavirus' },
  { grup: 'dsRNA', aile: 'Spinareoviridae', cins: 'Aquareovirus (11 segment)', tur: '-' },
  { grup: 'dsRNA', aile: 'Spinareoviridae', cins: 'Coltivirus (12 segment)', tur: 'Colorado tick fever virus' },
  { grup: 'dsRNA', aile: 'Spinareoviridae', cins: 'Orthoreovirus (10 segment)', tur: 'Memeli ve reptil reovirüsleri, piscine orthoreovirus' },
  { grup: 'dsRNA', aile: 'Birnaviridae', cins: 'Aquabirnavirus', tur: 'İnfeksiyöz pankreatik nekrozis virus, Yellow tail ascites virus, Tellina virus' },
  { grup: 'dsRNA', aile: 'Birnaviridae', cins: 'Avibirnavirus', tur: 'İnfeksiyöz bursal hastalık virusu' },
  { grup: 'dsRNA', aile: 'Birnaviridae', cins: 'Entomobirnavirus', tur: '-' },
  { grup: 'dsRNA', aile: 'Birnaviridae', cins: 'Blosnavirus', tur: '-' },
  { grup: 'dsRNA', aile: 'Picobirnaviridae', cins: 'Picobirnavirus', tur: 'Equine picobirnavirus, human picobirnavirus' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Lentivirus', tur: 'BIV, CAEV, EIAV, FIV, HIV 1 ve 2, Puma lentivirus, SIV, Visna Maedi virus' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Alpharetrovirus', tur: 'Avian leukosis virus' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Betaretrovirus', tur: 'Jaagsiekte sheep retrovirus' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Deltaretrovirus', tur: 'Bovine leukemia virus' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Gammaretrovirus', tur: 'Feline leukemia virus (FeLV)' },
  { grup: 'Retro', aile: 'Retroviridae', altaile: 'Orthoretrovirinae', cins: 'Epsilonretrovirus', tur: '-' },
]

const GRUPLAR: Grup[] = ['dsDNA', 'ssDNA', 'ssRNA (+)', 'ssRNA (−)', 'segmentli (−)', 'dsRNA', 'Retro']
const sade = (s: string) =>
  s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')

export default function AileTablosu() {
  const [q, setQ] = useState('')
  const [grup, setGrup] = useState<Grup | 'hepsi'>('hepsi')

  const liste = useMemo(() => {
    const a = sade(q.trim())
    return V.filter((s) => (grup === 'hepsi' || s.grup === grup) && (!a || sade(`${s.aile} ${s.altaile ?? ''} ${s.cins} ${s.tur}`).includes(a)))
  }, [q, grup])

  return (
    <div className="text-[var(--ink)]">
      <h4 className="font-[650] text-lg">Virüs aileleri, alt aileleri ve cinsleri</h4>
      <p className="mt-1 text-sm text-[var(--ink-2)]">
        Derste geçen aileler, alt aileler, cinsler ve örnek virüsler. Aile, cins ya da virüs adı yazarak ara, genom grubuna göre süz.
      </p>

      <label className="mt-3 block">
        <span className="sr-only">Tabloda ara</span>
        <input
          type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Örnek: kuduz, Aphthovirus, herpes, rotavirus"
          className="girdi w-full"
        />
      </label>

      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setGrup('hepsi')} aria-pressed={grup === 'hepsi'}
          className={'dugme px-3 text-sm' + (grup === 'hepsi' ? ' dugme-ana' : '')}>Hepsi</button>
        {GRUPLAR.map((g) => (
          <button key={g} type="button" onClick={() => setGrup(g)} aria-pressed={grup === g}
            className={'dugme px-3 text-sm' + (grup === g ? ' dugme-ana' : '')}>{g}</button>
        ))}
      </div>

      <p className="mt-2 text-sm text-[var(--ink-2)]" aria-live="polite">{liste.length} kayıt</p>

      <ul className="mt-1 max-h-[30rem] divide-y divide-[var(--line)] overflow-y-auto rounded-[10px] border border-[var(--line)]" tabIndex={0} aria-label="Virüs aileleri listesi">
        {liste.map((s, i) => (
          <li key={i} className="grid gap-x-4 gap-y-0.5 px-3 py-2.5 @2xl:grid-cols-[1fr_1fr_1.6fr]">
            <span className="text-sm text-[var(--ink-2)] @2xl:order-1">
              <em>{s.aile}</em>{s.altaile && <> › <em>{s.altaile}</em></>}
            </span>
            <strong className="font-[620] @2xl:order-2">{s.cins === '-' ? <span className="font-normal text-[var(--ink-2)]">Cins verilmemiş</span> : <em>{s.cins}</em>}</strong>
            <span className="text-[.95rem] @2xl:order-3">{s.tur === '-' ? <span className="text-[var(--ink-2)]">Örnek virüs verilmemiş</span> : s.tur}</span>
          </li>
        ))}
        {!liste.length && <li className="px-3 py-3">Aramaya uyan kayıt yok.</li>}
      </ul>
    </div>
  )
}
