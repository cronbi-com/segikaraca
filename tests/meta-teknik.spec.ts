import { expect, test } from '@playwright/test';
import seo from '../src/icerik/gecis-seo.json' with { type: 'json' };

test('aktarılan sayfaların paylaşım türü, sayfanın işlevine uyar', async ({ page, request, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'HTTP ve meta etiketleri tarayıcı projesinden bağımsızdır.');
  const sayfaSemalari: Record<string, string> = {
    '/blog/': 'CollectionPage',
    '/hakkimizda/': 'AboutPage',
    '/iletisim/': 'ContactPage',
  };
  for (const yol of Object.keys(seo)) {
    const url = new URL(yol.slice(1), baseURL);
    const yanit = await request.get(url.href, { maxRedirects: 0 });
    expect(yanit.status(), yol).toBe(200);
    const html = await yanit.text();
    const baslik = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return {
        ogTur: [...doc.querySelectorAll('head meta[property="og:type"]')].map((el) => el.getAttribute('content')),
        makaleAlanlari: [...doc.querySelectorAll('head meta[property^="article:"]')].map((el) => el.getAttribute('property')),
        sayfaSemalari: [...doc.querySelectorAll('head script[type="application/ld+json"]')]
          .flatMap((el) => JSON.parse(el.textContent || '{}')['@graph'] ?? [])
          .map((oge) => oge['@type']),
      };
    }, html);
    const makale = /^\/(sgk-isveren-rehberi|sgk-tesvikleri)\//.test(yol);
    const profil = yol.startsWith('/author/');
    expect(baslik.ogTur, yol).toEqual([makale ? 'article' : profil ? 'profile' : 'website']);
    if (makale) {
      expect(baslik.makaleAlanlari, yol).toEqual(expect.arrayContaining([
        'article:published_time', 'article:section',
      ]));
    } else {
      expect(baslik.makaleAlanlari, yol).toEqual([]);
    }
    if (sayfaSemalari[yol]) {
      expect(baslik.sayfaSemalari, yol).toContain(sayfaSemalari[yol]);
    }
  }
});

test('404 belgesinin noindex etiketi var ve geçersiz paylaşım adresi yayımlamıyor', async ({ page, request, baseURL }) => {
  for (const yol of ['404.html', 'meta-teknik-olmayan-sayfa/']) {
    const yanit = await request.get(new URL(yol, baseURL).href, { maxRedirects: 0 });
    if (yol !== '404.html') expect(yanit.status()).toBe(404);
    const html = await yanit.text();
    const baslik = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return {
        title: doc.title,
        robots: [...doc.querySelectorAll('head meta[name="robots"]')].map((el) => el.getAttribute('content')),
        kanonik: doc.querySelectorAll('head link[rel="canonical"]').length,
        ogUrl: doc.querySelectorAll('head meta[property="og:url"]').length,
      };
    }, html);
    expect(baslik, yol).toEqual({
      title: 'Sayfa bulunamadı | Segika',
      robots: ['noindex'],
      kanonik: 0,
      ogUrl: 0,
    });
  }
});
