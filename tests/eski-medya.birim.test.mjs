import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, symlink } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { eskiMedyayiKoru } from '../scripts/eski-medya.mjs';

async function ortam(t) {
  const kok = await mkdtemp(path.join(tmpdir(), 'segika-medya-birim-'));
  t.after(() => rm(kok, { recursive: true, force: true }));
  const kaynakKoku = path.join(kok, 'public');
  const hedefKoku = path.join(kok, 'dist');
  await mkdir(path.join(kaynakKoku, 'gorsel'), { recursive: true });
  await mkdir(hedefKoku);
  const veri = Buffer.from('Güvenilir kaynak dosyası');
  await writeFile(path.join(kaynakKoku, 'gorsel/resim.png'), veri);
  const kayit = { eskiYol: '/wp-content/uploads/2025/07/resim.png', kaynak: '/gorsel/resim.png',
    bayt: veri.length, sha256: createHash('sha256').update(veri).digest('hex') };
  return { kok, kaynakKoku, hedefKoku, veri, kayit };
}

test('eski dosya yolu aynı byte içeriğiyle üretilir ve ikinci çalışma kopyalamaz', async (t) => {
  const o = await ortam(t);
  assert.deepEqual(await eskiMedyayiKoru({ ...o, kayitlar: [o.kayit] }), { toplam: 1, kopya: 1 });
  assert.deepEqual(await readFile(path.join(o.hedefKoku, o.kayit.eskiYol)), o.veri);
  assert.deepEqual(await eskiMedyayiKoru({ ...o, kayitlar: [o.kayit], yalnizKontrol: true }), { toplam: 1, kopya: 0 });
});

test('değişmiş kaynak ve çakışan çıktı sessizce kabul edilmez', async (t) => {
  const o = await ortam(t);
  await assert.rejects(eskiMedyayiKoru({ ...o, kayitlar: [{ ...o.kayit, sha256: '0'.repeat(64) }] }), /Kaynak medya değişmiş/);
  await eskiMedyayiKoru({ ...o, kayitlar: [o.kayit] });
  await writeFile(path.join(o.hedefKoku, o.kayit.eskiYol), 'farklı');
  await assert.rejects(eskiMedyayiKoru({ ...o, kayitlar: [o.kayit] }), /Mevcut medya hedefi/);
});

test('kök dışına çıkan yollar ve yinelenen kayıtlar reddedilir', async (t) => {
  const o = await ortam(t);
  for (const yol of ['/../gizli', '/wp-content/uploads/2025/07/../../gizli', '/wp-content/uploads/2025/07/%2e%2e/resim.png']) {
    await assert.rejects(eskiMedyayiKoru({ ...o, kayitlar: [{ ...o.kayit, eskiYol: yol }] }), /Geçersiz medya yolu/);
  }
  await assert.rejects(eskiMedyayiKoru({ ...o, kayitlar: [o.kayit, o.kayit] }), /Yinelenen/);
});

test('sembolik bağlantı kaynak kökü dışındaki dosyayı okuyamaz', async (t) => {
  const o = await ortam(t);
  await writeFile(path.join(o.kok, 'disarida.png'), o.veri);
  await symlink(path.join(o.kok, 'disarida.png'), path.join(o.kaynakKoku, 'gorsel/disarida.png'));
  await assert.rejects(eskiMedyayiKoru({ ...o, kayitlar: [{ ...o.kayit, kaynak: '/gorsel/disarida.png' }] }), /kök dışına/);
});
