import { globSync, readFileSync } from 'node:fs';
import { relative, sep } from 'node:path';
import { expect, test } from '@playwright/test';
import { formKaynaklari } from '../src/data/form-kaynaklari';

test('derlenen başvuru formları kayıtlı sayfalarda aynı CRM adresini kullanır', ({}, bilgi) => {
  test.skip(bilgi.project.name !== 'chromium-masaustu', 'Derlenmiş HTML tarayıcıdan bağımsızdır.');
  const formlar = globSync('dist/**/*.html').flatMap((dosya) => {
    const html = readFileSync(dosya, 'utf8');
    const yol = '/' + relative('dist', dosya).split(sep).slice(0, -1).map((parca) => parca + '/').join('');
    return Array.from(html.matchAll(/<form\b[^>]*\sdata-form(?=\s|>)[^>]*>/g), ([etiket]) => ({
      yol,
      id: etiket.match(/\sid="([^"]*)"/)?.[1],
      kaynak: etiket.match(/\sdata-kaynak="([^"]*)"/)?.[1],
      adresOzniteligi: etiket.match(/\sdata-adres(?:="([^"]*)")?(?=\s|>)/),
    }));
  });
  expect(formlar.map(({ yol, id, kaynak }) => ({ yol, id, kaynak })).sort((a, b) => a.yol.localeCompare(b.yol))).toEqual(
    Array.from(formKaynaklari, ([kaynak, { yol }]) => ({ yol, id: `form-${kaynak}`, kaynak })).sort((a, b) => a.yol.localeCompare(b.yol)),
  );
  const adres = formlar.find((form) => form.kaynak === 'iletisim')?.adresOzniteligi?.[1] ?? '';
  for (const { yol, adresOzniteligi } of formlar) {
    expect(Boolean(adresOzniteligi), `${yol} CRM adresi özelliği eksik`).toBe(true);
    expect((adresOzniteligi?.[1] ?? '') === adres, `${yol} CRM adresi iletişim formuyla eşleşmeli`).toBe(true);
  }
});

test('Arkadaşını getir formu alanları ve onayı gönderir, doğrulanan kodu gösterir', async ({ page }) => {
  const yol = 'is-ortakligi/arkadasini-getir/';
  const yerelAdres = '/__crm-formu-test';
  await page.route('**/*', (rota) => (
    rota.request().method() === 'POST' ? rota.abort() : rota.fallback()
  ));
  await page.route(`**/${yol}`, async (rota) => {
    const html = readFileSync(`dist/${yol}index.html`, 'utf8').replace(/(<form\b[^>]*\sdata-adres)(?:="[^"]*")?(?=\s|>)/, `$1="${yerelAdres}"`);
    await rota.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
  });
  await page.route(`**${yerelAdres}`, async (rota) => {
    const veri = rota.request().postDataJSON();
    await rota.fulfill({ json: { ok: true, basvuruId: veri.basvuruId } });
  });

  await page.goto(yol);
  const form = page.locator('#form-ortak-tavsiye');
  await form.locator('[name="ad"]').fill('Yerel Başvuru Testi');
  await form.locator('[name="telefon"]').fill('0555 000 00 00');
  await form.locator('[name="eposta"]').fill('ornek@example.test');
  await form.locator('[name="firma"]').fill('Örnek Firma');
  await form.locator('[name="calisan"][value="101–500"]').check();
  await form.locator('[name="ilgi"][value="tesvik"]').check();
  await form.locator('[name="onay"]').check();

  const cevapBekleniyor = page.waitForResponse((cevap) => cevap.url().endsWith(yerelAdres) && cevap.request().method() === 'POST');
  await form.locator('button[type="submit"]').click();
  const cevap = await cevapBekleniyor;
  const veri = cevap.request().postDataJSON();
  expect(veri).toEqual({
    ad: 'Yerel Başvuru Testi',
    telefon: '0555 000 00 00',
    eposta: 'ornek@example.test',
    firma: 'Örnek Firma',
    calisan: '101–500',
    ilgi: ['Teşvik hesabı'],
    kaynak: 'ortak-tavsiye',
    onay: true,
    basvuruId: expect.stringMatching(/^[\da-f-]{36}$/),
  });
  await expect(form.getByRole('status')).toContainText(`Başvuru kodunuz ${veri.basvuruId}.`);
  await expect(form.locator('[name="ad"]')).toHaveValue('');
});
