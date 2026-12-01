// Arayüz kapısının ihlali yakaladığını doğrular. Kapı ihlalde 1 ile çıkmalıdır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const calistir = (stil) => {
  const kok = mkdtempSync(join(tmpdir(), 'kapi-'));
  mkdirSync(join(kok, 'src'));
  writeFileSync(join(kok, 'src', 'ornek.css'), stil);
  return spawnSync(process.execPath, [join(process.cwd(), 'scripts/ui-kapisi.mjs')], { cwd: kok, encoding: 'utf8' });
};

test('temiz stil geçer', () => assert.equal(calistir('.a { color: var(--renk-murekkep); transition: opacity var(--sure-kisa) var(--egri); }').status, 0));
test('çevreleyen odak halkası yakalanır', () => assert.equal(calistir('.a:focus-visible { outline: 2px solid var(--renk-odak); }').status, 1));
test('sabit renk yakalanır', () => assert.equal(calistir('.a { color: #ff0000; }').status, 1));
test('doğrusal eğri yakalanır', () => assert.equal(calistir('.a { transition: transform 200ms linear; }').status, 1));
test('14 px altı yazı yakalanır', () => assert.equal(calistir('.a { font-size: 12px; }').status, 1));
test('tek kenar vurgu çizgisi yakalanır', () => assert.equal(calistir('.a { border-left: 4px solid var(--renk-yesil); }').status, 1));
test('ease anahtar kelimesi yakalanır', () => assert.equal(calistir('.a { transition: opacity var(--sure-kisa) ease; }').status, 1));
test('ham yarıçap yakalanır', () => assert.equal(calistir('.a { border-radius: 10px; }').status, 1));
test('token yarıçap geçer', () => assert.equal(calistir('.a { border-radius: var(--r-panel) 0 0 var(--r-panel); }').status, 0));
