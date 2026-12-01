// Listeleme kartlarını içerikten üretir.
export type Kart = {
  yol: string; baslik: string; ozet: string; kategori: string; kategoriAdi: string;
  kitle?: string[]; dakika?: number; harf?: string; kod?: string; gorsel?: string; etiketler?: string[];
};
import { blogYazilari, wikiMaddeleri, blogKategorileri, wikiKategorileri, kitleler, blogKategoriAdi, wikiKategoriAdi, stokGorsel, type BlogYazisi, type WikiMaddesi } from './icerik';

export const blogKarti = (b: BlogYazisi): Kart => ({
  yol: b.yol, baslik: b.baslik, ozet: b.ozet, kategori: b.kategori, kategoriAdi: blogKategoriAdi(b.kategori),
  kitle: b.kitle, dakika: b.dakika, gorsel: stokGorsel(b.kategori, true, b.gorselNo), etiketler: b.etiketler,
});
export const wikiKarti = (w: WikiMaddesi): Kart => ({
  yol: w.yol, baslik: w.terim, ozet: w.kisa, kategori: w.kategori, kategoriAdi: wikiKategoriAdi(w.kategori), harf: w.kod ? undefined : w.harf, kod: w.kod,
});

export const blogKategoriListesi = () =>
  Object.entries(blogKategorileri).map(([kod, k]) => ({ kod, ad: k.ad, aciklama: k.aciklama, sayi: blogYazilari.filter((b) => b.kategori === kod).length, yol: `/blog/kategori/${kod}/` })).filter((k) => k.sayi > 0);
export const wikiKategoriListesi = () =>
  Object.entries(wikiKategorileri).map(([kod, k]) => ({ kod, ad: k.ad, aciklama: k.aciklama, sayi: wikiMaddeleri.filter((w) => w.kategori === kod).length, yol: `/wiki/kategori/${kod}/` })).filter((k) => k.sayi > 0);
export const kitleListesi = (yazilar = blogYazilari) =>
  Object.entries(kitleler).map(([kod, ad]) => ({ kod, ad, sayi: yazilar.filter((b) => b.kitle.includes(kod)).length })).filter((k) => k.sayi > 0);
// Kodlu maddeler baş harf süzgecine girmez. Kod maddesinin baş harfi anlam taşımaz.
export const harfListesi = (maddeler = wikiMaddeleri) => [...new Set(maddeler.filter((w) => !w.kod).map((w) => w.harf))].sort((a, b) => a.localeCompare(b, 'tr'));
