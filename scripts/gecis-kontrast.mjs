// Vurgu bulutunun renklerini ve aralarındaki karışımları ölçer.
// Kullanım: node scripts/gecis-kontrast.mjs
const L = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const k = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const karis = (a, b, t) => '#' + hex(a).map((v, j) => Math.round(v + (hex(b)[j] - v) * t).toString(16).padStart(2, '0')).join('');
const enDusuk = (renkler, zeminler) => {
  let min = 99;
  for (const a of renkler) for (const b of renkler) for (let t = 0; t <= 1; t += 0.05) for (const z of zeminler) min = Math.min(min, k(karis(a, b, t), z));
  return min.toFixed(2);
};
const acik = ['#146f39', '#0b6f6c', '#1a55a8', '#1e3a8a'];
const koyu = ['#5fd38d', '#6fdcd6', '#8cc3ff', '#8fb0ea'];
console.log('açık zemin en düşük', enDusuk(acik, ['#ffffff', '#f5f7f5', '#d7f2e1', '#d6e6f1', '#dbefc4', '#dde2da']));
console.log('koyu zemin en düşük', enDusuk(koyu, ['#10272a', '#183538', '#000000']));
