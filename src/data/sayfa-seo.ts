import seoVerisi from '../icerik/gecis-seo.json' with { type: 'json' };

// Aktarılan sayfalarda görünür giriş metninin de kullandığı kaynak açıklama.
export interface SayfaSeo {
  aciklama: string;
}

export const sayfaSeo: Record<string, SayfaSeo> = Object.fromEntries(
  Object.entries(seoVerisi).map(([yol, kayit]) => [yol, { aciklama: kayit.description }]),
);
