// Derlemeden sonra dist klasöründen site haritası ve robots.txt üretir.
// Dizine girmeyen sayfalar (noindex) ve yönlendirme sayfaları haritaya girmez.
import fs from 'node:fs';
import path from 'node:path';

const SITE = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const BASE = (process.env.SITE_BASE ?? '/segikaraca').replace(/\/$/, '');
const dist = path.resolve('dist');
const adresler = [];

const gez = (klasor) => {
  for (const ad of fs.readdirSync(klasor, { withFileTypes: true })) {
    const yol = path.join(klasor, ad.name);
    if (ad.isDirectory()) gez(yol);
    else if (ad.name === 'index.html') {
      const html = fs.readFileSync(yol, 'utf8');
      if (/<meta name="robots" content="noindex"/.test(html) || /http-equiv="refresh"/.test(html)) continue;
      const goreli = path.relative(dist, path.dirname(yol)).split(path.sep).join('/');
      adresler.push(`${SITE}${BASE}/${goreli ? `${goreli}/` : ''}`);
    }
  }
};
gez(dist);
adresler.sort();
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler.map((a) => `  <url><loc>${encodeURI(a)}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml);
// robots.txt yalnız alan adının kökünde okunur. Site alt klasördeyse dosya yazılmaz.
if (!BASE) fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}${BASE}/sitemap.xml\n`);
console.log(`Site haritası: ${adresler.length} adres.`);
