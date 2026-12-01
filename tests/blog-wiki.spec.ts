import { test, expect, type Page } from '@playwright/test';

// Telefonda süzgeç paneli kapalı başlar. Test önce paneli açar.
const paneliAc = async (page: Page) => {
  const panel = page.locator('[data-lf-panel]');
  if (!(await panel.evaluate((d) => (d as HTMLDetailsElement).open))) await panel.locator('summary').click();
};

test('blog ana sayfası kategorileri ve okur kapılarını gösterir', async ({ page }) => {
  await page.goto('blog/');
  await expect(page.locator('h1')).toContainText('rehberi');
  await expect(page.locator('.bh__kategoriler li')).not.toHaveCount(0);
  await page.locator('.bh__kapilar a').first().click();
  await expect(page).toHaveURL(/tum-yazilar\/\?kitle=/);
});

test('blog listesi kategoriye ve aramaya göre süzülür, seçim adrese yazılır', async ({ page }) => {
  await page.goto('blog/tum-yazilar/');
  const durum = page.locator('[data-lf-durum]');
  const toplam = parseInt((await durum.textContent())!, 10);
  expect(toplam).toBeGreaterThan(100);
  await expect(page.locator('.lf__kart:not([hidden])')).toHaveCount(24);

  await paneliAc(page);
  await page.locator('input[name="kategori"][value="isg"]').check();
  const isg = parseInt((await durum.textContent())!, 10);
  expect(isg).toBeLessThan(toplam);
  await expect(page).toHaveURL(/kategori=isg/);
  for (const k of await page.locator('.lf__kart:not([hidden])').all()) await expect(k).toHaveAttribute('data-kategori', 'isg');

  await page.reload();
  await paneliAc(page);
  await expect(page.locator('input[name="kategori"][value="isg"]')).toBeChecked();
  await expect(durum).toHaveText(`${isg} yazı`);

  await page.locator('input[name="q"]').fill('zzzz-olmayan-kelime');
  await expect(page.locator('[data-lf-bos]')).toBeVisible();
  await page.locator('[data-lf-temizle]').click();
  await expect(durum).toHaveText(`${toplam} yazı`);
});

test('daha fazla düğmesi yeni kartları açar ve odağı ilk yeni karta taşır', async ({ page }) => {
  await page.goto('blog/tum-yazilar/');
  await page.locator('[data-lf-daha]').click();
  await expect(page.locator('.lf__kart:not([hidden])')).toHaveCount(48);
  await expect(page.locator('.lf__kart:not([hidden])').nth(24).locator('a')).toBeFocused();
});

test('blog yazısı içindekiler, kaynak ve yapısal veri taşır', async ({ page }) => {
  await page.goto('blog/tum-yazilar/');
  const ilk = page.locator('.lf__kart a').first();
  await ilk.click();
  await expect(page.locator('h1')).toBeVisible();
  const icindekiler = page.locator('.tb__icindekiler a');
  expect(await icindekiler.count()).toBeGreaterThan(2);
  const hedef = await icindekiler.first().getAttribute('href');
  await expect(page.locator(hedef!)).toBeVisible();
  const kaynaklar = page.locator('.ig__kaynak a');
  expect(await kaynaklar.count()).toBeGreaterThan(0);
  for (const a of await kaynaklar.all()) expect(await a.getAttribute('href')).toMatch(/^https:\/\/([a-z0-9-]+\.)*(gov\.tr|tobb\.org\.tr)(\/|$)/);
  const veri = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(veri[0]['@type']).toBe('Article');
  expect(veri[1]['@type']).toBe('BreadcrumbList');
});

test('wiki kod maddesi kod rozeti, sıralı gezinme ve tanım verisi taşır', async ({ page }) => {
  await page.goto('wiki/isten-cikis-kodu-03/');
  await expect(page.locator('.wm__kod')).toHaveText('03');
  await expect(page.locator('a[rel="prev"]')).toBeVisible();
  await expect(page.locator('a[rel="next"]')).toBeVisible();
  const veri = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(veri[0]['@type']).toBe('DefinedTerm');
  expect(veri[0].termCode).toBe('03');
});

test('wiki listesi baş harfe göre süzülür', async ({ page }) => {
  await page.goto('wiki/tum-maddeler/?harf=K');
  const kartlar = page.locator('.lf__kart:not([hidden])');
  await expect(kartlar.first()).toBeVisible();
  for (const k of (await kartlar.all()).slice(0, 10)) await expect(k).toHaveAttribute('data-harf', 'K');
});

test('site haritası blog ve wiki sayfalarını içerir', async ({ request }) => {
  const yanit = await request.get('sitemap.xml');
  expect(yanit.ok()).toBeTruthy();
  const xml = await yanit.text();
  expect(xml).toContain('/blog/tum-yazilar/');
  expect(xml).toContain('/wiki/isten-cikis-kodu-03/');
  expect((xml.match(/<loc>/g) ?? []).length).toBeGreaterThan(400);
});
