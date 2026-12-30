export type DersKodu = 'anatomi' | 'biyokimya' | 'fizyoloji' | 'viroloji' | 'mikrobiyoloji'
export type Gorsel = { src: string; w: number; h: number; alt?: string }
export type Dugum = { ad: string; not?: string; ok?: string }
export type AgacDugum = { ad: string; not?: string; alt?: AgacDugum[] }
export type Blok =
  | { t: 'md'; html: string }
  | { t: 'kutu'; tur: string; baslik: string; html: string }
  | { t: 'resim'; gorseller: Gorsel[] }
  | { t: 'akis'; baslik?: string; yon?: string; dugumler: Dugum[] }
  | { t: 'dongu'; baslik?: string; merkez?: string; dugumler: Dugum[] }
  | { t: 'agac'; baslik?: string; kok: AgacDugum }
  | { t: 'adimlar'; baslik?: string; adimlar: { ad: string; html: string; gorsel?: Gorsel }[] }
  | { t: 'kartlar'; baslik?: string; kartlar: { on: string; arka: string }[] }
  | { t: 'karsilastir'; baslik?: string; sutunlar: string[]; satirlar: { ozellik: string; degerler: string[] }[] }
  | GrafikVeri
  | { t: 'esles'; baslik?: string; ciftler: [string, string][] }
  | { t: 'sirala'; baslik?: string; ogeler: string[] }
  | { t: 'gruplandir'; baslik?: string; gruplar: Record<string, string[]> }
  | { t: 'zaman'; baslik?: string; olaylar: { yil: string; ad: string; not?: string }[] }
  | { t: 'svg'; baslik?: string; aciklama?: string; kod: string }
  | { t: 'etiketli'; baslik?: string; gorsel?: Gorsel; svg?: string; noktalar: { x: number; y: number; ad: string; not?: string }[] }
  | { t: 'widget'; ad: string }
  | { t: 'farklar'; baslik?: string; turler: string[]; farklar: Fark[] }
  | { t: 'kaslar'; baslik?: string; kaslar: Kas[] }
export type Cerceve4 = [number, number, number, number]
export type Fark = { ad: string; metin?: string; degerler: string[]; gorseller?: (Gorsel | null)[]; cerceve?: Cerceve4[][] }
export type Kas = { ad: string; origo?: string; insertio?: string; fonksiyon?: string; innervasyon?: string; not?: string }
export type Isaret = [number, number] | [number, number, string]
export type GrafikVeri = { t: 'grafik'; tur: 'cubuk' | 'cizgi' | 'alan' | 'pasta'; baslik?: string; birim?: string; x: (string | number)[]; seriler: { ad: string; veri: (number | null)[] }[]; not?: string; sematik?: boolean }
type SoruResmi = { g?: Gorsel; n?: Isaret[] }
export type Soru = SoruResmi & (
  | { t: 'dy'; s: string; c: boolean; a?: string }
  | { t: 'bosluk'; s: string; c: string[]; a?: string }
  | { t: 'test'; s: string; o: string[]; c: number; a?: string }
  | { t: 'uzun'; s: string; c: string; olcut: string[] }
)
export type SoruTuru = Soru['t']
export type Kesit = { id: string; baslik: string; bloklar: Blok[] }
export type Bolum = { baslik: string; ozet: string; grup: string; sure: number; hedefler: string[]; kesitler: Kesit[]; sorular: Record<SoruTuru, Soru[]> }
export type BolumMeta = { ad: string; baslik: string; ozet: string; grup: string; sure: number; kesitler: { id: string; baslik: string }[]; soru: number }
export type SinavMeta = { no: number; ad: string; seviye: number; sure: number; aciklama: string; soru: number }
export type Sinav = Omit<SinavMeta, 'soru'> & { sorular: Soru[] }
