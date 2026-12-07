import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { baglantilariDenetle } from '../scripts/baglanti-denetimi.mjs';

async function ortam(t) {
  const dist = await mkdtemp(join(tmpdir(), 'segika-baglanti-'));
  t.after(() => rm(dist, { recursive: true, force: true }));
  const yaz = async (dosya, metin = '') => {
    await mkdir(join(dist, dosya, '..'), { recursive: true });
    await writeFile(join(dist, dosya), metin);
  };
  return { dist, yaz };
}

test('tam www/apex/protokolsüz site adresindeki eksik hedefler atlanmaz', async (t) => {
  const o = await ortam(t);
  await o.yaz('index.html', `<a href="https://www.segika.com/portfolio-items/">Portfolio</a>
    <a href='http://segika.com/eksik/'>Eski HTTP</a><a href=//www.segika.com/eksik-2/>Eksik</a>`);
  const r = baglantilariDenetle(o);
  assert.equal(r.kirik.length, 3);
  assert.equal(r.kirik[0].adres, 'https://www.segika.com/portfolio-items/');
});

test('göreli, kökten, tam adres, sorgu ve HTML karakterleri doğru çözülür', async (t) => {
  const o = await ortam(t);
  await o.yaz('index.html', `<a href="/segikaraca/var/?a=1&amp;b=2#baslik">Var</a>
    <a href='https://segika.com/var/'>Var</a><a href="https://cronbi-com.github.io/segikaraca/var/">Var</a>
    <a href=https://www.segika.com/var/>Var</a><img src="/segikaraca/a&amp;b.svg">
    <a href="https://baska.example/eksik">Dış</a><a href="mailto:ornek@example.com">E-posta</a>
    <!-- <a href="/olmayan">Yorum</a> --><script>const text='<a href="/olmayan">';</script>`);
  await o.yaz('var/index.html', '<a href="../">Geri</a><a href="?q=test">Sorgu</a>');
  await o.yaz('a&b.svg');
  assert.deepEqual(baglantilariDenetle(o).kirik, []);
});

test('alt detayın bulunması arşiv kökünün bulunduğu anlamına gelmez; eski liste benzersiz sayılır', async (t) => {
  const o = await ortam(t);
  await o.yaz('index.html');
  await o.yaz('portfolio-items/detay/index.html');
  const options = { ...o, eskiAdresler: ['/portfolio-items/', '/portfolio-items/', '', '# açıklama'] };
  let r = baglantilariDenetle(options);
  assert.equal(r.eskiSayisi, 1);
  assert.deepEqual(r.eksik, ['/portfolio-items/']);
  await o.yaz('portfolio-items/index.html');
  assert.deepEqual(baglantilariDenetle(options).eksik, []);
});

test('üretim kökünde www ve apex aynı site sayılır, dış host aynı slug ile gizlenmez', async (t) => {
  const o = await ortam(t);
  await o.yaz('index.html', `<a href="https://segika.com/var/">Var</a>
    <a href="http://www.segika.com/var/">Var</a><a href="https://www.segika.com/eksik/">Eksik</a>
    <a href="https://www.segika.com.baska.example/eksik/">Gerçekten dış</a>`);
  await o.yaz('var/index.html');
  const r = baglantilariDenetle({ ...o, taban: '/', site: 'https://www.segika.com' });
  assert.deepEqual(r.kirik.map((x) => x.adres), ['https://www.segika.com/eksik/']);
});

test('önizleme tabanı dışına çıkan veya bozuk kodlanmış adres geçmez', async (t) => {
  const o = await ortam(t);
  await o.yaz('index.html', '<a href="/segikaraca/../disari/">Dışarı</a><a href="/segikaraca/%ZZ/">Bozuk</a>');
  assert.equal(baglantilariDenetle(o).kirik.length, 2);
});
