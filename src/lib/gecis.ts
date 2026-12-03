import seoVerisi from '../icerik/gecis-seo.json';
import arsivVerisi from '../icerik/gecis-arsiv.json';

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

export const gecisSeo: Record<string, SeoKaydi | undefined> = seoVerisi;
export const gecisArsivleri: Record<string, ArsivKaydi> = arsivVerisi;

export const duyuruYollari = [
  '/duyurular/',
  '/duyurular/page/2/',
  '/duyurular/page/3/',
  '/duyurular/page/4/',
  '/duyurular/page/5/',
];
