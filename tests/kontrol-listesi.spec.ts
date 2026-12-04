import { test, expect } from '@playwright/test';

for (const genislik of [320, 390, 768, 1366]) {
  test.describe(`${genislik} px`, () => {
    test.use({ viewport: { width: genislik, height: 850 } });

    test('SGK kontrol listesinde başlık, kutular ve tıklama alanları hizalıdır', async ({ page, hasTouch, browserName }) => {
      test.skip(hasTouch && genislik > 390, 'Telefon projesi dar ekranları denetler.');
      await page.goto('sgk-isveren-rehberi/sgk-kontrol-listesi/');

      const kapsayici = page.getByRole('region', { name: 'Kaydırılabilir tablo' });
      const tablo = kapsayici.getByRole('table');
      const baslik = tablo.getByRole('columnheader', { name: 'Kontrol', exact: true });
      const kutular = tablo.getByRole('checkbox');
      await expect(baslik).toBeVisible();
      await expect(kutular).toHaveCount(39);
      await expect(kutular.first()).toHaveAccessibleName('İş yerinin bildirimi ve e-sigorta şifresi alınması kontrol edildi');

      await page.evaluate(() => document.fonts.ready);
      const hizalama = await baslik.evaluate((hucre) => {
        const metin = document.createRange();
        metin.selectNodeContents(hucre);
        const baslikKutusu = metin.getBoundingClientRect();
        const tablo = hucre.closest('table')!;
        const kapsayici = tablo.closest('.tablo-kap')!;
        const ilkBaslik = document.createRange();
        ilkBaslik.selectNodeContents(tablo.querySelector('thead th')!);
        const kutular = Array.from(tablo.querySelectorAll('input[type="checkbox"]'), (input) => {
          const kutu = input.getBoundingClientRect();
          const hedef = input.closest('label')!.getBoundingClientRect();
          const satir = input.closest('tr')!.getBoundingClientRect();
          return {
            ad: input.getAttribute('aria-label'),
            boyut: [kutu.width, kutu.height],
            hedefBoyutu: [hedef.width, hedef.height],
            yatayFark: kutu.x + kutu.width / 2 - (baslikKutusu.x + baslikKutusu.width / 2),
            dikeyFark: kutu.y + kutu.height / 2 - (satir.y + satir.height / 2),
          };
        });
        return {
          baslikYuksekligi: baslikKutusu.height,
          satirYuksekligi: parseFloat(getComputedStyle(hucre).lineHeight),
          baslikFarki: baslikKutusu.top - ilkBaslik.getClientRects()[0].top,
          tabloTasma: kapsayici.scrollWidth - kapsayici.clientWidth,
          sayfaTasma: document.documentElement.scrollWidth - innerWidth,
          kutular,
        };
      });

      expect(hizalama.baslikYuksekligi).toBeGreaterThan(0);
      expect(hizalama.baslikYuksekligi).toBeLessThanOrEqual(hizalama.satirYuksekligi);
      expect(Math.abs(hizalama.baslikFarki)).toBeLessThan(2);
      expect(hizalama.tabloTasma).toBeLessThanOrEqual(0);
      expect(hizalama.sayfaTasma).toBeLessThanOrEqual(0);
      expect(new Set(hizalama.kutular.map(({ ad }) => ad)).size).toBe(39);
      for (const kutu of hizalama.kutular) {
        expect(kutu.ad).toMatch(/.+ kontrol edildi$/);
        expect(kutu.boyut).toEqual([20, 20]);
        expect(kutu.hedefBoyutu).toEqual([44, 44]);
        expect(Math.abs(kutu.yatayFark)).toBeLessThan(1);
        expect(Math.abs(kutu.dikeyFark)).toBeLessThan(1);
      }

      const ilkKutu = kutular.first();
      const sonrakiKutu = kutular.nth(1);
      // macOS WebKit'in varsayılan ayarında Option+Tab tüm denetimleri dolaşır.
      const sekmeTusu = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
      await expect(kapsayici).toHaveAttribute('tabindex', '0');
      await kapsayici.focus();
      await page.keyboard.press(sekmeTusu);
      await expect(ilkKutu).toBeFocused();
      await page.keyboard.press(sekmeTusu);
      await expect(sonrakiKutu).toBeFocused();
      await expect(sonrakiKutu.locator('..')).toHaveCSS('box-shadow', /0px 3px 0px 0px/);
      await page.keyboard.press('Space');
      await expect(sonrakiKutu).toBeChecked();
      await expect(ilkKutu).not.toBeChecked();

      const hedef = ilkKutu.locator('..');
      const konum = { position: { x: 4, y: 4 } };
      if (hasTouch) await hedef.tap(konum);
      else await hedef.click(konum);
      await expect(ilkKutu).toBeChecked();

      await page.setViewportSize({ width: genislik === 320 ? 390 : 320, height: 850 });
      await expect(ilkKutu).toBeChecked();
      await expect(sonrakiKutu).toBeChecked();
    });
  });
}
