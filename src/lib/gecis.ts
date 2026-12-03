import { sayfaSeo } from '../data/sayfa-seo';
import seoVerisi from '../icerik/gecis-seo.json' with { type: 'json' };
import arsivVerisi from '../icerik/gecis-arsiv.json' with { type: 'json' };

type SeoKaydi = {
  title: string;
  description: string;
  robots: string;
  ogType: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageWidth?: string;
  ogImageHeight?: string;
  ogImageType?: string;
  ogImageAlt?: string;
  ogSiteName: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schema?: string;
};
type ArsivGorseli = { path: string; alt: string; width: number; height: number };
type ArsivOgesi = { title: string; href: string; date?: string; description?: string; image?: ArsivGorseli };
export type ArsivKaydi = { title: string; items: ArsivOgesi[] };

export const gecisSeo: Record<string, SeoKaydi | undefined> = { ...seoVerisi };
for (const [yol, kayit] of Object.entries(sayfaSeo)) {
  gecisSeo[yol] = {
    ...gecisSeo[yol],
    title: kayit.baslik, description: kayit.aciklama, robots: kayit.robots,
    ogType: kayit.tur, ogTitle: kayit.baslik, ogDescription: kayit.aciklama,
    ogImage: kayit.gorsel, ogImageAlt: kayit.gorselAlt,
    ogImageWidth: String(kayit.gorselGenislik), ogImageHeight: String(kayit.gorselYukseklik),
    ogImageType: kayit.gorselTur, ogSiteName: 'SGK Otomasyon Yazılımı',
    twitterCard: 'summary', twitterTitle: kayit.baslik,
    twitterDescription: kayit.aciklama, twitterImage: kayit.gorsel,
  };
}
export const gecisArsivleri: Record<string, ArsivKaydi> = arsivVerisi;

export const duyuruYollari = [
  '/duyurular/',
  '/duyurular/page/2/',
  '/duyurular/page/3/',
  '/duyurular/page/4/',
  '/duyurular/page/5/',
];
