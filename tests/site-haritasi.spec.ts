import { expect, test } from '@playwright/test';
import eski from '../src/icerik/eski-site-haritasi.json' with { type: 'json' };

const taban = (process.env.SITE_BASE ?? '/segikaraca').replace(/\/$/, '');
const site = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const adres = (yol: string) => new URL(taban + yol, site).href;

test('XML haritası kanonik adresleri ve eski tarihleri korur', async ({ request }) => {
  const yanit = await request.get('sitemap.xml');
  expect(yanit.ok()).toBeTruthy();
  const xml = await yanit.text();
  const girdiler = new Map(
    [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)]
      .map(([, url, veri]) => [url, veri]),
  );
  expect(Object.keys(eski)).toHaveLength(65);
  expect(girdiler.size).toBeGreaterThan(600);
  for (const [yol, kayit] of Object.entries(eski)) {
    expect(girdiler.get(adres(yol)), yol).toBe(
      `<lastmod>${kayit.lastmod}</lastmod><changefreq>${kayit.changefreq}</changefreq><priority>${kayit.priority}</priority>`,
    );
  }
  expect(girdiler.get(adres('/blog/ar-ge-personeli-destegi/'))).toMatch(/^<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>$/);
  expect(girdiler.get(adres('/wiki/spek/'))).toBe('');
  expect(girdiler.has(adres('/fiyatlar/'))).toBeFalsy();
  expect(girdiler.has(adres('/kampanya/tesvik/'))).toBeFalsy();
});

test('eski harita adresleri yerel ve kullanılabilir', async ({ request }) => {
  const dizin = await request.get('sitemap_index.xml');
  expect(dizin.ok()).toBeTruthy();
  expect(await dizin.text()).toContain(`<loc>${adres('/sitemap.xml')}</loc>`);
  for (const harita of ['sitemap-misc', 'page-sitemap', 'post-sitemap', 'author-sitemap',
    'category-sitemap', 'avada_portfolio-sitemap', 'portfolio_category-sitemap']) {
    const yanit = await request.get(`${harita}.xml`);
    expect(yanit.ok(), harita).toBeTruthy();
    expect(await yanit.text(), harita).toContain(`<loc>${adres('/')}`);
  }
  for (const harita of ['sitemap-misc', 'page-sitemap', 'post-sitemap']) {
    const yanit = await request.get(`${harita}.html`);
    expect(yanit.ok(), harita).toBeTruthy();
    expect(await yanit.text(), harita).toContain(`rel="canonical" href="${adres('/sitemap.html')}"`);
  }
  if (!taban) {
    const yanit = await request.get('robots.txt');
    expect(yanit.ok()).toBeTruthy();
    expect(await yanit.text()).toContain(`Sitemap: ${adres('/sitemap.xml')}`);
  }
});

test('HTML haritasında konulara ve içeriğe gidilebilir', async ({ page }) => {
  await page.goto('sitemap.html');
  await expect(page.getByRole('heading', { name: 'Site haritası', level: 1 })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', adres('/sitemap.html'));
  await page.getByRole('navigation', { name: 'Site haritası bölümleri' }).getByRole('link', { name: 'Wiki' }).click();
  await expect(page).toHaveURL(/sitemap\.html#wiki$/);
  await expect(page.locator('#wiki a').filter({ hasText: /SGK/ }).first()).toBeVisible();
  await page.locator('#wiki a[href$="/wiki/spek/"]').click();
  await expect(page).toHaveURL(/\/wiki\/spek\/$/);
});
