import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { formKaynaklari } from '../src/data/form-kaynaklari.ts';
import { crmFormSunucusu } from '../scripts/crm-formu.mjs';

const origin = 'http://127.0.0.1:8754';
const ornek = {
  ad: 'Segika Entegrasyon TEST',
  telefon: '+90 500 000 00 00',
  eposta: 'segika-test@example.com',
  firma: 'Test Şirketi',
  calisan: '101–500',
  ilgi: ['Teşvik hesabı', 'SGK otomasyonu'],
  kaynak: 'iletisim',
  not: 'Yalnızca entegrasyon testi.',
  onay: true,
};

test('yerel ters vekil modunda istek sayısı istemci IP’sine göre sınırlanır', async (t) => {
  const adres = await baslat(t, crmFormSunucusu({
    crmAdres: 'http://127.0.0.1:1', anahtar: 'mock-key', sir: 'mock-secret', izinliKokenler: [origin],
    kaynak: 'Segika Web Sitesi', yerelVekil: true,
  }));
  const onucus = (koken) => fetch(adres + '/api/segika/iletisim', { method: 'OPTIONS', headers: { Origin: koken } });
  const ayniKoken = await onucus(`${origin}, ${origin}`);
  assert.equal(ayniKoken.status, 204);
  assert.equal(ayniKoken.headers.get('access-control-allow-origin'), origin);
  assert.equal((await onucus(`${origin}, https://diger-sayfa.example`)).status, 403);
  const gonder = async (ip) => {
    const headers = { Origin: origin, 'Content-Type': 'application/json' };
    if (ip) headers['X-Forwarded-For'] = ip;
    const yanit = await fetch(adres + '/api/segika/iletisim', { method: 'POST', headers, body: '{}' });
    await yanit.body.cancel();
    return yanit.status;
  };
  assert.equal(await gonder(), 403);
  for (let i = 0; i < 5; i++) assert.equal(await gonder('192.0.2.5'), 400);
  assert.equal(await gonder('198.51.100.1, 192.0.2.5'), 429);
  assert.equal(await gonder('192.0.2.6'), 400);
});

async function baslat(t, sunucu) {
  await new Promise((resolve) => sunucu.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => sunucu.close(resolve)));
  return `http://127.0.0.1:${sunucu.address().port}`;
}

test('CRM bağlantısı alanları aktarır ve aynı başvuru, eşzamanlı gönderimde bile bir kez kaydolur', async (t) => {
  const kayitlar = new Map();
  const hatalar = [];
  let crmKapali = false;
  let yazmaYanitiKayip = false;
  let crmIstegiSayisi = 0;
  const crmAdres = await baslat(t, createServer(async (req, res) => {
    crmIstegiSayisi++;
    assert.equal(req.headers.authorization, 'token mock-key:mock-secret');
    const url = new URL(req.url, 'http://localhost');
    assert.equal(url.pathname, '/api/resource/CRM%20Lead');
    res.setHeader('Content-Type', 'application/json');
    if (crmKapali) {
      res.writeHead(503);
      return res.end(JSON.stringify({ exception: 'Yayımlanmamalı' }));
    }
    if (req.method === 'GET') {
      const [[alan, islem, id]] = JSON.parse(url.searchParams.get('filters'));
      assert.deepEqual([alan, islem], ['custom_segika_basvuru_id', '=']);
      const kayit = kayitlar.get(id);
      const alanlar = JSON.parse(url.searchParams.get('fields'));
      assert.deepEqual(alanlar, ['name', 'custom_segika_form_ayrintilari']);
      return res.end(JSON.stringify({ data: kayit ? [Object.fromEntries(alanlar.map((alan) => [alan, kayit[alan]]))] : [] }));
    }
    let govde = '';
    for await (const parca of req) govde += parca;
    const kayit = JSON.parse(govde);
    const id = kayit.custom_segika_basvuru_id;
    if (kayitlar.has(id)) {
      res.writeHead(409);
      return res.end('{}');
    }
    kayitlar.set(id, { ...kayit, name: 'CRM-LEAD-TEST-00001' });
    if (yazmaYanitiKayip) {
      res.writeHead(502);
      return res.end('{}');
    }
    res.end(JSON.stringify({ data: kayitlar.get(id) }));
  }));
  const formAdresi = await baslat(t, crmFormSunucusu({
    crmAdres, anahtar: 'mock-key', sir: 'mock-secret', izinliKokenler: [origin],
    kaynak: 'Segika Web Sitesi', durum: 'New', sahip: 'test-owner@example.com',
    hataBildir: (mesaj) => hatalar.push(mesaj),
  })) + '/api/segika/iletisim';
  const gonder = (veri, koken = origin) => fetch(formAdresi, {
    method: 'POST',
    headers: { Origin: koken, 'Content-Type': 'application/json' },
    body: JSON.stringify(veri),
  });
  const veri = { ...ornek, basvuruId: randomUUID() };
  const onucus = await fetch(formAdresi, { method: 'OPTIONS', headers: { Origin: origin } });
  assert.equal(onucus.status, 204);
  assert.equal(onucus.headers.get('access-control-allow-origin'), origin);
  assert.equal((await gonder(veri, 'https://diger-sayfa.example')).status, 403);
  assert.equal((await gonder({ ...veri, onay: false })).status, 400);
  assert.equal((await gonder({ ...veri, not: 'x'.repeat(17_000) })).status, 400);
  assert.equal((await gonder({ ...veri, kaynak: 'ortak-bilinmeyen' })).status, 400);
  assert.equal(crmIstegiSayisi, 0);

  for (const yanit of await Promise.all([gonder(veri), gonder(veri)])) {
    assert.equal(yanit.status, 200);
    assert.deepEqual(await yanit.json(), { ok: true, basvuruId: veri.basvuruId });
  }
  assert.equal(kayitlar.size, 1);
  const aday = kayitlar.get(veri.basvuruId);
  assert.equal(aday.first_name, 'Segika Entegrasyon');
  assert.equal(aday.last_name, 'TEST');
  assert.equal(aday.mobile_no, '+905000000000');
  assert.equal(aday.email, 'segika-test@example.com');
  assert.equal(aday.source, 'Segika Web Sitesi');
  assert.equal(aday.status, 'New');
  assert.equal(aday.lead_owner, 'test-owner@example.com');
  assert.match(aday.custom_segika_form_ayrintilari, /Firma: Test Şirketi\nÇalışan sayısı: 101–500/);
  assert.match(aday.custom_segika_form_ayrintilari, /İlgilenilen konular: Teşvik hesabı, SGK otomasyonu/);
  assert.match(aday.custom_segika_form_ayrintilari, /Not: Yalnızca entegrasyon testi.\nGeri arama onayı: Evet/);

  yazmaYanitiKayip = true;
  const belirsizVeri = { ...veri, basvuruId: randomUUID() };
  const dogrulama = await gonder(belirsizVeri);
  assert.equal(dogrulama.status, 200);
  assert.deepEqual(await dogrulama.json(), { ok: true, basvuruId: belirsizVeri.basvuruId });
  assert.equal(kayitlar.size, 2);

  yazmaYanitiKayip = false;
  for (const [kaynak, form] of formKaynaklari) {
    if (kaynak === 'iletisim') continue;
    const basvuruId = randomUUID();
    const yanit = await gonder({ ...veri, kaynak, basvuruId, not: undefined });
    assert.equal(yanit.status, 200, kaynak);
    assert.deepEqual(await yanit.json(), { ok: true, basvuruId });
    const ayrintilar = kayitlar.get(basvuruId).custom_segika_form_ayrintilari.split('\n');
    assert.deepEqual(ayrintilar, [
      `Kaynak: Segika web sitesi ${form.yol}`,
      `Başvuru amacı: ${form.amac}`,
      'Firma: Test Şirketi',
      'Çalışan sayısı: 101–500',
      'İlgilenilen konular: Teşvik hesabı, SGK otomasyonu',
      'Geri arama onayı: Evet',
    ]);
  }
  assert.equal(kayitlar.size, formKaynaklari.size + 1);

  crmKapali = true;
  const hata = await gonder({ ...veri, basvuruId: randomUUID() });
  assert.equal(hata.status, 502);
  assert.deepEqual(await hata.json(), { ok: false });
  assert.deepEqual(hatalar, ['CRM HTTP 503']);
});

test('bozuk ve sınır dışı istekler CRM’e ulaşmadan reddedilir; yanıt güvenlik başlıkları korunur', async (t) => {
  const adres = await baslat(t, crmFormSunucusu({
    crmAdres: 'http://127.0.0.1:1', anahtar: 'mock-key', sir: 'mock-secret', izinliKokenler: [origin],
    kaynak: 'Segika Web Sitesi', hataBildir: () => assert.fail('Geçersiz veri CRM’e ulaşmamalı'),
  })) + '/api/segika/iletisim';
  const veri = { ...ornek, basvuruId: randomUUID() };
  const gonder = (body, type = 'application/json', koken = origin) => fetch(adres, {
    method: 'POST', headers: { Origin: koken, 'Content-Type': type }, body,
  });
  for (const body of ['{', 'null', '[]', JSON.stringify({ ...veri, onay: 'true' }),
    JSON.stringify({ ...veri, ad: 'a'.repeat(121) }), JSON.stringify({ ...veri, ilgi: ['Yabancı konu'] }),
    JSON.stringify({ ...veri, basvuruId: '../gecersiz' }), JSON.stringify({ ...veri, not: 'x'.repeat(20_000) })]) {
    const yanit = await gonder(body);
    assert.equal(yanit.status, 400);
    assert.equal(yanit.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(yanit.headers.get('cache-control'), 'no-store');
    assert.equal(yanit.headers.get('x-frame-options'), 'DENY');
    assert.equal(yanit.headers.get('referrer-policy'), 'no-referrer');
    assert.match(yanit.headers.get('content-security-policy'), /frame-ancestors 'none'/);
    assert.deepEqual(await yanit.json(), { ok: false });
  }
  const tur = await gonder(JSON.stringify(veri), 'text/plain');
  assert.equal(tur.status, 415);
  await tur.body.cancel();
  const koken = await gonder(JSON.stringify(veri), 'application/json', origin + ', https://diger.example');
  assert.equal(koken.status, 403);
  assert.equal(koken.headers.get('access-control-allow-origin'), null);
  await koken.body.cancel();
});
