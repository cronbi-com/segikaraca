import { expect, test } from '@playwright/test';

const sayfalar = [
  ['is-ve-sosyal-guvenlik-hukuku-danismanligi', 'SGK denetimlerinde'],
  ['insan-kaynaklari-yonetimi', 'görev dağılımınızı'],
  ['personel-bulma-ve-ise-alim', 'aranan yetkinlikleri'],
] as const;

for (const [sayfa, icerik] of sayfalar) {
  test(`${sayfa} danışmanlık özeti kapatılıp açıldığında okunur`, async ({ page }) => {
    await page.goto(`danismanlik/${sayfa}/`);
    const dugme = page.locator('#b-2-dugme');
    const govde = page.locator('#b-2-icerik');
    const paragraf = govde.locator('p');

    await expect(dugme).toHaveAttribute('aria-expanded', 'true');
    await expect(paragraf).toBeVisible();
    await expect(paragraf).toContainText(icerik);

    await dugme.click();
    await expect(dugme).toHaveAttribute('aria-expanded', 'false');
    await expect(govde).toHaveAttribute('hidden', 'until-found');

    await dugme.click();
    await expect(dugme).toHaveAttribute('aria-expanded', 'true');
    await expect(govde).not.toHaveAttribute('hidden', 'until-found');
    await expect(paragraf).toBeVisible();

    const ilkHizmet = page.getByRole('navigation', { name: 'Hizmet başlıkları' }).getByRole('link').first();
    const hedef = page.locator('#b-3-dugme');
    await hedef.click();
    await expect(hedef).toHaveAttribute('aria-expanded', 'false');
    await expect(ilkHizmet).toHaveAttribute('href', '#b-3');
    await ilkHizmet.click();
    await expect(page).toHaveURL(/#b-3$/);
    await expect(hedef).toHaveAttribute('aria-expanded', 'true');
    await hedef.click();
    await expect(hedef).toHaveAttribute('aria-expanded', 'false');
    await ilkHizmet.click();
    await expect(hedef).toHaveAttribute('aria-expanded', 'true');
  });
}
