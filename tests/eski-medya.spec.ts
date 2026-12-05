import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import medya from '../src/icerik/eski-medya.json' with { type: 'json' };

test('eski medya URL’leri aynı dosya içeriğini yönlendirmesiz sunar; video ve PDF kısmi istekleri çalışır', async ({ request, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'HTTP çıktısı tarayıcıdan bağımsızdır.');
  test.setTimeout(60_000);
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  for (const kayit of medya.dosyalar) {
    const url = taban + kayit.eskiYol;
    const yanit = await request.get(url, { maxRedirects: 0 });
    expect(yanit.status(), url).toBe(200);
    expect(yanit.headers()['content-type']?.split(';')[0], url).toBe(kayit.tur);
    const veri = await yanit.body();
    expect(veri.length, url).toBe(kayit.bayt);
    expect(createHash('sha256').update(veri).digest('hex'), url).toBe(kayit.sha256);
    if (/\.(webm|pdf)$/.test(kayit.eskiYol)) {
      const parca = await request.get(url, { headers: { Range: 'bytes=0-63' }, maxRedirects: 0 });
      expect(parca.status(), url).toBe(206);
      expect(parca.headers()['content-range'], url).toBe(`bytes 0-63/${kayit.bayt}`);
      expect(await parca.body(), url).toEqual(veri.subarray(0, 64));
    }
  }
});
