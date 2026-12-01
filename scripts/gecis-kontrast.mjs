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
const acik = ['#146f39', '#0d7437', '#0b6f6c', '#0e6a80', '#1f3a68'];
const koyu = ['#2cbc63', '#1db954', '#6fdcd6', '#5fd4ee', '#9db7e6'];
console.log('açık zemin en düşük', enDusuk(acik, ['#ffffff', '#f6f7f9', '#eceff3', '#f2f4f7', '#e5e9ee', '#d7f2e1']));
console.log('koyu zemin en düşük', enDusuk(koyu, ['#10272a', '#183538', '#000000']));
for (const [ad, r] of Object.entries({ segika: acik[0], spotify: acik[1], turkuaz: acik[2], camgobegi: acik[3], parlament: acik[4] })) console.log('açık', ad, r, ['#ffffff', '#e5e9ee'].map((z) => k(r, z).toFixed(2)).join(' '));
for (const [ad, r] of Object.entries({ segika: koyu[0], spotify: koyu[1], turkuaz: koyu[2], camgobegi: koyu[3], parlament: koyu[4] })) console.log('koyu', ad, r, ['#10272a', '#183538'].map((z) => k(r, z).toFixed(2)).join(' '));
