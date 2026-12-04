import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { expect, test } from '@playwright/test';

test('yayımlanan paylaşım etiketleri gerçek görselleri tanımlar', async ({ page, request, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'Üretilen HTML ve görseller tarayıcı projesinden bağımsızdır.');

  const dizin = 'dist';
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  const disktekiDosyalar = await readdir(dizin, { recursive: true });
  const sayfaDosyalari = disktekiDosyalar.filter((dosya) => dosya.endsWith('.html'));

  const sayfalar = await Promise.all(sayfaDosyalari.map(async (dosya) => ({
    dosya,
    html: (await readFile(join(dizin, dosya), 'utf8')).split('</head>', 1)[0],
  })));
  const sayfaMetasi = await page.evaluate((sayfalar) => sayfalar.map(({ dosya, html }) => {
    const belge = new DOMParser().parseFromString(html, 'text/html');
    const icerik = (alan: string, etiket: string) =>
      Array.from(belge.querySelectorAll(`meta[${alan}="${etiket}"]`)).map((oge) => oge.getAttribute('content'));
    return {
      dosya,
      yonlendirme: icerik('http-equiv', 'refresh'),
      kanonik: belge.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      og: icerik('property', 'og:image'),
      genislik: icerik('property', 'og:image:width'),
      yukseklik: icerik('property', 'og:image:height'),
      mime: icerik('property', 'og:image:type'),
      alt: icerik('property', 'og:image:alt'),
      kart: icerik('name', 'twitter:card'),
      x: icerik('name', 'twitter:image'),
      xAlt: icerik('name', 'twitter:image:alt'),
    };
  }), sayfalar);

  const yonlendirmeler = sayfaMetasi.filter(({ yonlendirme }) => yonlendirme.length > 0);
  for (const sayfa of yonlendirmeler) {
    expect(sayfa.yonlendirme, sayfa.dosya).toHaveLength(1);
    expect(sayfa.kanonik, sayfa.dosya).toBeTruthy();
    const hedef = new URL(sayfa.kanonik!);
    expect(sayfa.yonlendirme[0], sayfa.dosya).toBe(`0; url=${hedef.pathname}`);
    expect(sayfa.og, sayfa.dosya).toHaveLength(0);
  }
  const kartlar = sayfaMetasi.filter(({ yonlendirme }) => yonlendirme.length === 0);

  const gorseller = new Map<string, { genislik: number; yukseklik: number; mime: string }>();
  for (const kart of kartlar) {
    expect(kart.og, kart.dosya).toHaveLength(1);
    const [gorsel] = kart.og;
    expect(kart.x, kart.dosya).toEqual([gorsel]);
    expect(kart.alt, kart.dosya).toHaveLength(1);
    expect(kart.alt[0], kart.dosya).toMatch(/\S/);
    expect(kart.xAlt, kart.dosya).toEqual(kart.alt);

    const adres = new URL(gorsel!);
    expect(adres.pathname.startsWith(`${taban}/`), kart.dosya).toBe(true);
    if (!gorseller.has(adres.pathname)) {
      const yanit = await request.get(adres.pathname, { maxRedirects: 0 });
      expect(yanit.status(), adres.pathname).toBe(200);
      const govde = await yanit.body();
      const imza = govde.subarray(0, 8).toString('hex');
      const mime = imza === '89504e470d0a1a0a' ? 'image/png' : imza.startsWith('ffd8ff') ? 'image/jpeg' : '';
      expect(mime, adres.pathname).not.toBe('');
      expect(yanit.headers()['content-type'], adres.pathname).toBe(mime);
      const boyut = await page.evaluate(async ({ veri, mime }) => {
        const gorsel = new Image();
        gorsel.src = `data:${mime};base64,${veri}`;
        await gorsel.decode();
        return { genislik: gorsel.naturalWidth, yukseklik: gorsel.naturalHeight };
      }, { veri: govde.toString('base64'), mime });
      gorseller.set(adres.pathname, { ...boyut, mime });
    }

    const { genislik, yukseklik, mime } = gorseller.get(adres.pathname)!;
    expect(kart.genislik, kart.dosya).toEqual([String(genislik)]);
    expect(kart.yukseklik, kart.dosya).toEqual([String(yukseklik)]);
    expect(kart.mime, kart.dosya).toEqual([mime]);
    expect(kart.kart, kart.dosya).toHaveLength(1);
    expect(['summary', 'summary_large_image'], kart.dosya).toContain(kart.kart[0]);
    const [enAzGenislik, enAzYukseklik] = kart.kart[0] === 'summary_large_image' ? [300, 157] : [144, 144];
    expect(genislik, kart.dosya).toBeGreaterThanOrEqual(enAzGenislik);
    expect(yukseklik, kart.dosya).toBeGreaterThanOrEqual(enAzYukseklik);
  }

  for (const yol of ['author/admin', 'author/ahmet-seker', 'portfolio_category/banner', 'duyurular/page/4']) {
    const kart = kartlar.find(({ dosya }) => dosya === `${yol}/index.html`);
    expect(basename(kart?.og[0] ?? ''), yol).toBe('cropped-segika-logo-512b.png');
    expect(kart?.alt, yol).toEqual(['Segika logosu']);
    expect(kart?.kart, yol).toEqual(['summary']);
  }

  const yazilar = kartlar.filter(({ dosya }) => /^blog\/[^/]+\/index\.html$/.test(dosya) && !dosya.includes('/tum-yazilar/'));
  expect(yazilar.length).toBeGreaterThan(0);
  for (const kart of yazilar) expect(kart.kart, kart.dosya).toEqual(['summary_large_image']);
});
