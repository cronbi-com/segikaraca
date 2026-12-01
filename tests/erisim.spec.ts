import { test, expect } from '@playwright/test';

// Bağımsız incelemenin bulduğu hatalar için regresyon testleri (1 Aralık 2026 Salı).

test('telefon menüsü ekranı kaplar ve odak menüde kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü gerekir.');
  await page.goto('');
  const dugme = page.locator('[data-mobil-dugme]');
  await dugme.click();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  const nav = page.locator('#mobil-menu');
  const kutu = await nav.boundingBox();
  const vp = page.viewportSize()!;
  expect(kutu!.height).toBeGreaterThan(vp.height * 0.6);
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await expect(nav.locator('[data-menu-dugme]').first()).toBeFocused();
  // Kapalı alt paneldeki bağlantılar odak almaz.
  await expect(nav.locator('#menu-0 a').first()).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(dugme).toHaveAttribute('aria-expanded', 'false');
  await expect(dugme).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('masaüstünde üzerine gelip tıklayınca menü açık kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Fare gerekir.');
  await page.goto('');
  const dugme = page.locator('[data-menu-dugme]').first();
  await dugme.hover();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  await dugme.click();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
});

test('fiyat adım düğmesi uçta odağı kaybetmez', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  const azalt = page.locator('[data-azalt]');
  await page.locator('[data-arttir]').click();
  await azalt.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(azalt).toHaveAttribute('aria-disabled', 'true');
  await expect(azalt).toBeFocused();
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('100');
});

test('telefonda sekme düğmeleri aria-selected taşımaz', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü gerekir.');
  await page.goto('');
  await expect(page.locator('[data-sekme][aria-selected]')).toHaveCount(0);
  await expect(page.locator('[data-sekme][aria-current="true"]')).toHaveCount(1);
});

test('masaüstünde sekmeler tab rolü taşır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Fare gerekir.');
  await page.goto('');
  await expect(page.locator('[data-sekme-liste]')).toHaveAttribute('role', 'tablist');
  await expect(page.locator('[data-sekme][role="tab"]')).toHaveCount(7);
});

test('odak çizgisi yuvarlak düğmede düz kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('');
  // Safari Tab ile bağlantılara gitmez. Bu yüzden klavye modu Tab ile açılır, odak sonra verilir.
  await page.keyboard.press('Tab');
  await page.locator('.kh .dugme--ana').focus();
  const s = await page.locator('.kh .dugme--ana').evaluate((e) => { const c = getComputedStyle(e); return { borderBottomLeftRadius: c.borderBottomLeftRadius, borderBottomRightRadius: c.borderBottomRightRadius, outlineStyle: c.outlineStyle }; });
  expect(s.borderBottomLeftRadius).toBe('0px');
  expect(s.borderBottomRightRadius).toBe('0px');
  expect(s.outlineStyle).toBe('none');
});

test('içeriğe geç bağlantısı bütün metnin altını çizmez', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  const cizgi = await page.locator('main').evaluate((e) => getComputedStyle(e).textDecorationLine);
  expect(cizgi).toBe('none');
});

test('hareketi durdur düğmesi döngülü hareketi durdurur', async ({ page }) => {
  await page.goto('');
  const dugme = page.locator('[data-hareket-dugme]').first();
  await dugme.click();
  await expect(dugme).toHaveAttribute('aria-pressed', 'true');
  const durum = await page.locator('.ls__iz').first().evaluate((e) => getComputedStyle(e).animationPlayState);
  expect(durum).toBe('paused');
});

// Mali müşavir ve İK ortaklarına komisyon ya da kazanç sözü yazılmaz (19ekim, cozum.ts).
test('çözüm ortağı sayfası komisyon oranı ve kazanç sözü içermez', async ({ page }) => {
  for (const yol of ['is-ortakligi/', 'is-ortakligi/cozum-ortagi/']) {
    await page.goto(yol);
    const metin = await page.locator('main').innerText();
    expect(metin).toContain('Ortaklık modeli meslek kurallarınıza uygunluk incelendikten sonra yazılı bildirilir.');
    expect(metin).not.toMatch(/%\s?\d|\d\s?%|48 aya|kazanç getirir/);
  }
});

test('marka elçisi sayfası Reklam etiketini zorunlu tutar', async ({ page }) => {
  await page.goto('is-ortakligi/marka-elcisi/');
  await expect(page.locator('main')).toContainText('“Reklam” etiketi zorunludur.');
});

test('fiyat kartının üst satırı virgülle başlamaz', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  for (const satir of await page.locator('.fh__ust').allInnerTexts()) expect(satir.trim()).not.toMatch(/^,/m);
  await expect(page.locator('[data-paket="otomasyon"] .fh__ust')).toContainText('100 çalışana kadar, aylık');
});

test('logo dalgası süstür ve azaltılmış harekette durur', async ({ page }) => {
  await page.goto('');
  const logo = page.locator('.ust__logo');
  await expect(logo).toHaveAccessibleName('Segika ana sayfa');
  expect(await page.locator('.ust__logo .logo__halka').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('logo-halka');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await page.locator('.ust__logo .logo__halka').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
});

test('ana yazı tipi Roboto, etiket yazısı özel sabit genişlikli yazı', async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.locator('h1').evaluate((e) => getComputedStyle(e).fontFamily)).toContain('Roboto Variable');
  expect(await page.evaluate(() => document.fonts.check('700 32px "Roboto Variable"'))).toBe(true);
  expect(await page.locator('.ust-etiket').first().evaluate((e) => getComputedStyle(e).fontFamily)).toContain('ui-monospace');
});

test('entegrasyon şeridinde her markanın logosu ve adı var', async ({ page }) => {
  await page.goto('');
  await page.locator('.ls').scrollIntoViewIfNeeded();
  for (const ad of ['Luca', 'Logo', 'Mikro', 'ETA', 'Zirve', 'Orca', 'SAP', 'Canias']) {
    const genislik = await page.locator(`.ls img[alt="${ad}"]`).first().evaluate(async (e: HTMLImageElement) => { e.loading = 'eager'; await e.decode(); return e.naturalWidth; });
    expect(genislik, ad).toBeGreaterThan(0);
  }
  await expect(page.locator('.ls__not')).toContainText('sahiplerine aittir');
});
