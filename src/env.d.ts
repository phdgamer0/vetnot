/// <reference types="vite/client" />
declare module 'virtual:dizin' {
  import type { BolumMeta, SinavMeta, Bolum, Sinav, DersKodu } from './tipler'
  export const foto: boolean
  export const dizin: Record<DersKodu, { bolumler: BolumMeta[]; sinavlar: SinavMeta[] }>
  export const kunye: { ad: string; dosya: string; lisans: string; yazar: string }[]
  export const bolumYukle: Record<string, () => Promise<{ default: Bolum }>>
  export const sinavYukle: Record<string, () => Promise<{ default: Sinav[] }>>
}
declare module '*.css'
declare module '@fontsource-variable/*'
