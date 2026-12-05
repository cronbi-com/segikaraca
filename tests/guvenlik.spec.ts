import { test, expect } from '@playwright/test';

test('CSP izinsiz inline betiği ve dış bağlantı isteğini tarayıcıda engeller', async ({ page }) => {
  await page.goto('./');
  const bulgular = await page.evaluate(async () => {
    const ihlaller: string[] = [];
    document.addEventListener('securitypolicyviolation', (e) => ihlaller.push(e.effectiveDirective));
    const betik = document.createElement('script');
    betik.textContent = 'window.__segikaIzinsiz=true';
    document.body.append(betik);
    try { await fetch('https://izin-verilmeyen.example/segika-test'); } catch { /* CSP engeli bekleniyor. */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
    return { calisti: Boolean((window as any).__segikaIzinsiz), ihlaller };
  });
  expect(bulgular.calisti).toBe(false);
  expect(bulgular.ihlaller.some((s) => s.startsWith('script-src'))).toBe(true);
  expect(bulgular.ihlaller).toContain('connect-src');
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('100');
});

test('arama metni HTML olarak çalıştırılmaz', async ({ page }) => {
  await page.goto('blog/tum-yazilar/');
  const panel = page.locator('[data-lf-panel]');
  if (await panel.getAttribute('open') === null) await panel.locator('summary').click();
  const metin = '<img src=x onerror="window.__segikaArama=true">';
  await page.getByRole('searchbox').fill(metin);
  await expect(page.locator('[data-lf-bos]')).toBeVisible();
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
  expect(await page.evaluate(() => Boolean((window as any).__segikaArama))).toBe(false);
});

test('form hatasında kullanıcı metni çalıştırılmaz; canlı CRM’e istek gitmez', async ({ page }) => {
  await page.route('**/*', (rota) => rota.request().method() === 'POST' ? rota.abort() : rota.fallback());
  await page.goto('iletisim/');
  const form = page.locator('#form-iletisim');
  await form.locator('[name="ad"]').fill('Örnek <img src=x onerror="window.__segikaForm=true">');
  await form.locator('[name="telefon"]').fill('0555 000 00 00');
  await form.locator('[name="onay"]').check();
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('[data-sonuc] a').first()).toBeVisible();
  await expect(form.locator('img[src="x"]')).toHaveCount(0);
  expect(await page.evaluate(() => Boolean((window as any).__segikaForm))).toBe(false);
});
