import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fiyatBul, fiyatBasamaklari, fiyatlar, ilkBasamak, ilkCalisanSayisi, kaydiriciDuraklari } from '../src/data/fiyat.ts';

test('50 alt sınırdır, açılış ve karşılaştırma 100 çalışanı korur', () => {
  assert.equal(kaydiriciDuraklari[0], 50);
  assert.equal(ilkCalisanSayisi, 100);
  assert.equal(fiyatBasamaklari[ilkBasamak], 100);
  assert.deepEqual(['otomasyon', 'tesvik', 'tesvikOtomasyon'].map(p => fiyatlar[p][ilkBasamak]), [4150, 4800, 6850]);
});
test('50 çalışan fiyatı, 100 fiyatından ve 500 üstü tekliften ayrılır', () => {
  assert.deepEqual(['otomasyon', 'tesvik', 'tesvikOtomasyon'].map(p => fiyatBul(p, 50)), [2550, 3000, 4250]);
  assert.equal(fiyatBul('tesvik', 51), 4800);
  assert.equal(fiyatBul('tesvik', 500), 11850);
  assert.equal(fiyatBul('tesvik', 501), null);
});
