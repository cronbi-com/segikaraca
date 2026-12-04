import seoVerisi from '../icerik/gecis-seo.json' with { type: 'json' };
import arsivVerisi from '../icerik/gecis-arsiv.json' with { type: 'json' };

type SeoKaydi = {
  title: string;
  description: string;
  ogType: string;
  ogTitle?: string;
  ogImage: string;
  ogImageSecure?: true;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageType: string;
  ogImageAlt: string;
  ogUpdatedTime?: string;
  author?: string;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleSection?: string;
  articleTags?: string[];
  previous?: string;
  next?: string;
  schema?: 'WebPage' | 'CollectionPage' | 'ProfilePage' | 'AboutPage' | 'ContactPage';
  schemaProfile?: string;
  schemaPublished?: string;
};
type ArsivGorseli = { path: string; alt: string; width: number; height: number };
type ArsivOgesi = { title: string; href: string; date?: string; description?: string; image?: ArsivGorseli };
export type ArsivKaydi = { title: string; items: ArsivOgesi[] };

export const gecisSeo = seoVerisi as Record<string, SeoKaydi | undefined>;
export const gecisRobots = 'index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large';
export const gecisArsivleri: Record<string, ArsivKaydi> = arsivVerisi;

export const duyuruYollari = [
  '/duyurular/',
  '/duyurular/page/2/',
  '/duyurular/page/3/',
  '/duyurular/page/4/',
  '/duyurular/page/5/',
];
