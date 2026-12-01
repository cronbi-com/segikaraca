// Renk geçişinin her noktasındaki kontrastı ölçer. Kullanım: node scripts/gecis-kontrast.mjs
const L = (h) => { const c = [1,3,5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const k = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const acik = { kirmizi: '#b42318', turuncu: '#a8480a', sari: '#8a6200', yesil: '#157a3e', turkuaz: '#0b6f6c', mavi: '#1a55a8', mor: '#6a3fb0' };
const koyu = { kirmizi: '#ff9c8f', turuncu: '#ffb37a', sari: '#ffd86b', yesil: '#7fe0a4', turkuaz: '#6fdcd6', mavi: '#8cc3ff', mor: '#c8a8ff' };
const zeminA = ['#ffffff', '#f5f7f5', '#d7f2e1', '#eef3f1'], zeminK = ['#10272a', '#183538'];
for (const [ad, r] of Object.entries(acik)) console.log('açık', ad, r, zeminA.map((z) => k(r, z).toFixed(2)).join(' '));
for (const [ad, r] of Object.entries(koyu)) console.log('koyu', ad, r, zeminK.map((z) => k(r, z).toFixed(2)).join(' '));
const duraklar = [['kirmizi', 0], ['kirmizi', 3], ['turuncu', 7], ['turuncu', 14], ['sari', 18], ['yesil', 24], ['yesil', 40], ['turkuaz', 52], ['mavi', 64], ['mavi', 84], ['mor', 92], ['mor', 100]];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const enDusuk = (palet, zeminler) => { let min = 99, yer = 0; for (let p = 0; p <= 100; p += 0.5) { const i = duraklar.findIndex(([, q]) => q >= p); const [a, pa] = duraklar[Math.max(0, i - 1)], [b, pb] = duraklar[i]; const t = pb === pa ? 0 : (p - pa) / (pb - pa); const c = hex(palet[a]).map((v, j) => Math.round(v + (hex(palet[b])[j] - v) * t)); const h = '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); for (const z of zeminler) { const kk = k(h, z); if (kk < min) { min = kk; yer = p; } } } return [min.toFixed(2), yer]; };
console.log('açık en düşük', enDusuk(acik, zeminA), 'koyu en düşük', enDusuk(koyu, zeminK));
