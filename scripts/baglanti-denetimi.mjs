// Derlenen sitedeki iç bağlantıları ve eski segika.com adreslerini denetler.
// Kırık bağlantı ya da eksik eski adres varsa çıkış kodu 1 olur.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const TABAN = process.env.SITE_BASE ?? '/segikaraca';
const dosyalar = [];
const gez = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? gez(p) : p.endsWith('.html') && dosyalar.push(p); });
gez(DIST);

const var_ = (yol) => {
  const temiz = decodeURIComponent(yol.split('#')[0].split('?')[0]);
  if (!temiz.startsWith(TABAN === '/' ? '/' : `${TABAN}/`) && temiz !== TABAN) return false;
  const ic = TABAN === '/' ? temiz : temiz.slice(TABAN.length);
  const p = join(DIST, ic);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

const kirik = [];
for (const f of dosyalar) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const h = m[1];
    if (/^(https?:|mailto:|tel:|data:|#)/.test(h)) continue;
    if (!var_(h)) kirik.push(`${f}: ${h}`);
  }
}
const eski = readFileSync('docs/eski-adresler.txt', 'utf8').split('\n').filter(Boolean);
const eksik = eski.filter((a) => !var_(`${TABAN === '/' ? '' : TABAN}${a}`));

console.log(`${dosyalar.length} sayfa denetlendi.`);
console.log(`Kırık iç bağlantı: ${kirik.length}`);
kirik.slice(0, 40).forEach((k) => console.log('  ' + k));
console.log(`Eski segika.com adresi: ${eski.length}, karşılığı olmayan: ${eksik.length}`);
eksik.forEach((e) => console.log('  ' + e));
if (kirik.length || eksik.length) process.exit(1);
