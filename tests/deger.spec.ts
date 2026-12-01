import { test, expect } from '@playwright/test';

// Değer önerileri. Kaynak: Segika destek ekibiyle toplantı, 1 Aralık 2026.

test('ana sayfa en çok kullanılan üç otomasyonu sırayla gösterir', async ({ page }) => {
  await page.goto('');
  const liste = page.locator('[data-en-cok] h3');
  await expect(liste).toHaveText([/Sağlık raporu/, /İŞKUR/, /Kimlik bildirimi/]);
  await expect(page.locator('[data-en-cok]')).toContainText('SMS kodunu beklemezsiniz');
});

test('sağlık raporu kampanya sayfası tek hedefe gider ve dizine girmez', async ({ page }) => {
  await page.goto('kampanya/saglik-raporu/');
  await expect(page.locator('h1')).toContainText('SMS kodunu');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('form[data-form]')).toHaveAttribute('data-kaynak', 'kampanya-saglik-raporu');
  await expect(page.locator('input[name="ilgi"][value="otomasyon"]')).toBeChecked();
});

test('iş kazası sayfası Segika’nın onaylamadığını açıkça söyler', async ({ page }) => {
  await page.goto('program-ozellikleri/sgk-is-kazasi-takibi/');
  await expect(page.locator('main')).toContainText('Segika iş kazasını sizin yerinize onaylamaz.');
});

test('İŞKUR ve kimlik bildirimi sayfaları zaman kazancını anlatır', async ({ page }) => {
  await page.goto('program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/');
  await expect(page.locator('main')).toContainText('İŞKUR sitesine girip şifre yazmazsınız.');
  await page.goto('program-ozellikleri/otomatik-kimlik-bildirimi/');
  await expect(page.locator('main')).toContainText('her gece');
});

test('MYK sayfası belgenin teşvik süresine etkisini anlatır', async ({ page }) => {
  await page.goto('program-ozellikleri/myk-analizi-ve-takibi/');
  await expect(page.locator('main')).toContainText('teşvik süresi 6 aya kadar uzayabilir');
});

test('İŞKUR çizelgesi sayfası 10 işçi sınırını ve süreyi yazar', async ({ page }) => {
  await page.goto('program-ozellikleri/iskur-isgucu-cizelgesi/');
  await expect(page.locator('main')).toContainText('Aynı ilde en az 10 işçi çalıştıran özel sektör işvereni çizelgeyi her ay verir.');
  await expect(page.locator('main')).toContainText('takip eden ayın sonuna kadar');
});
