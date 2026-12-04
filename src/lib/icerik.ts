// Blog ve wiki içeriğini JSON dosyalarından okur.
// Her kategori src/icerik/blog/<kod>.json ya da src/icerik/wiki/<kod>.json dosyasıdır.
import { blogKategorileri, wikiKategorileri, kitleler } from '../data/icerik-kategorileri.mjs';
import { y } from './yol';
import stok from '../data/stok-gorseller.json';

export { blogKategorileri, wikiKategorileri, kitleler };

export type Bolum = { baslik: string; paragraflar?: string[]; maddeler?: string[]; sirali?: boolean };
export type Kaynak = { ad: string; url: string };
type Ortak = { slug: string; bolumler: Bolum[]; sss?: { s: string; c: string }[]; kaynaklar: Kaynak[] };
export type BlogHam = Ortak & {
  baslik: string; ozet: string; kitle: string[]; etiketler: string[];
  yayinTarihi: string; guncellemeTarihi?: string;
};
export type WikiHam = Ortak & { terim: string; kod?: string; kisa: string; ilgili?: string[] };

export type BlogYazisi = BlogHam & { kategori: string; kelime: number; dakika: number; yol: string; gorselNo: number };
export type WikiMaddesi = WikiHam & { kategori: string; kelime: number; harf: string; yol: string };

export const wikiGozdenGecirmeTarihi = '2026-12-01';
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'full', timeZone: 'UTC' });
export const tarihMetni = (iso: string) => tarihBicimi.format(new Date(iso));

const sayKelime = (s: string) => (s.match(/[\p{L}\p{N}’']+/gu) || []).length;
const govde = (m: Ortak & { kisa?: string }) =>
  [m.kisa ?? '', ...m.bolumler.flatMap((b) => [...(b.paragraflar ?? []), ...(b.maddeler ?? [])]), ...(m.sss ?? []).flatMap((x) => [x.s, x.c])].join(' ');
const kod = (dosya: string) => dosya.split('/').pop()!.replace(/\.json$/, '');

const blogDosyalari = import.meta.glob<BlogHam[]>('../icerik/blog/*.json', { eager: true, import: 'default' });
const wikiDosyalari = import.meta.glob<WikiHam[]>('../icerik/wiki/*.json', { eager: true, import: 'default' });

const blogSirasi = Object.keys(blogKategorileri);
const wikiSirasi = Object.keys(wikiKategorileri);

export const blogYazilari: BlogYazisi[] = Object.entries(blogDosyalari)
  .sort(([a], [b]) => blogSirasi.indexOf(kod(a)) - blogSirasi.indexOf(kod(b)))
  .flatMap(([dosya, liste]) =>
    liste.map((m, i) => {
      const kelime = sayKelime(govde(m));
      return { ...m, kategori: kod(dosya), kelime, dakika: Math.max(1, Math.round(kelime / 180)), yol: `/blog/${m.slug}/`, gorselNo: (i % 3) + 1 };
    }),
  );

const harfAl = (s: string) => s.trim().charAt(0).toLocaleUpperCase('tr-TR');

export const wikiMaddeleri: WikiMaddesi[] = Object.entries(wikiDosyalari)
  .sort(([a], [b]) => wikiSirasi.indexOf(kod(a)) - wikiSirasi.indexOf(kod(b)))
  .flatMap(([dosya, liste]) =>
    liste.map((m) => ({ ...m, kategori: kod(dosya), kelime: sayKelime(govde(m)), harf: harfAl(m.terim), yol: `/wiki/${m.slug}/` })),
  );

export const blogKategoriAdi = (k: string) => (blogKategorileri as Record<string, { ad: string }>)[k]?.ad ?? k;
export const wikiKategoriAdi = (k: string) => (wikiKategorileri as Record<string, { ad: string }>)[k]?.ad ?? k;
export const kitleAdi = (k: string) => (kitleler as Record<string, string>)[k] ?? k;

// Kategori görseli. Blog kategorilerinde üç görsel vardır ve yazılar sırayla bunları kullanır.
// Wiki kategorilerinde tek görsel vardır. Kart için küçük kopya kullanılır.
const ucGorselli = (kategori: string) => kategori in blogKategorileri;
export const gorselDosyasi = (kategori: string, no = 1) => (ucGorselli(kategori) ? `${kategori}-${no}` : kategori);
export const stokGorsel = (kategori: string, kucuk = false, no = 1) => y(`/gorsel/stok/${gorselDosyasi(kategori, no)}${kucuk ? '-k' : ''}.jpg`);
type StokBilgi = { dosya: string; yazar: string | null; kaynak: string; sayfa: string };
export const stokBilgisi = (kategori: string, no = 1): StokBilgi | undefined =>
  (stok as Record<string, StokBilgi[]>)[kategori]?.[ucGorselli(kategori) ? no - 1 : 0];

// Aynı kategoriden ve ortak etiketten en yakın yazılar.
export function ilgiliYazilar(yazi: BlogYazisi, adet = 3): BlogYazisi[] {
  return blogYazilari
    .filter((b) => b.slug !== yazi.slug)
    .map((b) => ({ b, puan: (b.kategori === yazi.kategori ? 2 : 0) + b.etiketler.filter((e) => yazi.etiketler.includes(e)).length }))
    .filter((x) => x.puan > 0)
    .sort((a, b) => b.puan - a.puan)
    .slice(0, adet)
    .map((x) => x.b);
}

// Wiki maddesinin ilgili maddeleri. Yazarın verdikleri önce gelir. Eksikse aynı kategoriden tamamlanır.
export function ilgiliMaddeler(madde: WikiMaddesi, adet = 6): WikiMaddesi[] {
  const verilen = (madde.ilgili ?? []).map((s) => wikiMaddeleri.find((w) => w.slug === s)).filter((w): w is WikiMaddesi => !!w);
  const ayni = wikiMaddeleri.filter((w) => w.kategori === madde.kategori && w.slug !== madde.slug && !verilen.includes(w));
  return [...verilen, ...ayni].slice(0, adet);
}

// Blog yazısı ile wiki maddesi arasında köprü: yazının etiketlerinde geçen terimler.
export function yaziyaUygunMaddeler(yazi: BlogYazisi, adet = 4): WikiMaddesi[] {
  const metin = [yazi.baslik, ...yazi.etiketler].join(' ').toLocaleLowerCase('tr-TR');
  return wikiMaddeleri.filter((w) => !w.kod && metin.includes(w.terim.toLocaleLowerCase('tr-TR'))).slice(0, adet);
}

export const etiketSayilari = () => {
  const say = new Map<string, number>();
  for (const b of blogYazilari) for (const e of b.etiketler) say.set(e, (say.get(e) ?? 0) + 1);
  return [...say.entries()].sort((a, b) => b[1] - a[1]);
};
