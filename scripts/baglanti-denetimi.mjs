// Üretilen HTML'yi ayrıştırır; yerel ve kendi alan adına ait tam URL'leri denetler.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'parse5';

export function baglantilariDenetle({ dist = 'dist', taban = '/segikaraca', site = 'https://cronbi-com.github.io', eskiAdresler = [] } = {}) {
  const kok = resolve(dist);
  const temel = taban.replace(/\/$/, '');
  const origin = new URL(site).origin;
  const sayfalar = [];
  const kirik = [];
  const yerelYol = (pathname) => {
    try {
      const yol = decodeURIComponent(pathname);
      if (/[\\\x00-\x1f]/.test(yol)) return;
      if (temel && yol !== temel && !yol.startsWith(`${temel}/`)) return;
      const ic = temel ? yol.slice(temel.length) : yol;
      const hedef = resolve(kok, `.${ic || '/'}`);
      const goreli = relative(kok, hedef);
      if (goreli === '..' || goreli.startsWith(`..${sep}`)) return;
      return hedef;
    } catch { /* Geçersiz yüzde kodlaması kabul edilmez. */ }
  };
  const varMi = (pathname) => {
    const hedef = yerelYol(pathname);
    return Boolean(hedef && existsSync(hedef) && (statSync(hedef).isFile() || existsSync(resolve(hedef, 'index.html'))));
  };
  const gez = (klasor) => {
    for (const oge of readdirSync(klasor, { withFileTypes: true })) {
      const dosya = resolve(klasor, oge.name);
      if (oge.isDirectory()) gez(dosya);
      else if (oge.name.endsWith('.html')) sayfalar.push(dosya);
    }
  };
  gez(kok);
  for (const dosya of sayfalar) {
    const goreli = relative(kok, dosya).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
    const sayfaUrl = new URL(`${temel}/${goreli}`, origin);
    const denetle = (deger) => {
      if (!deger || deger.startsWith('#')) return;
      try {
        const adres = new URL(deger, sayfaUrl);
        if (!['http:', 'https:'].includes(adres.protocol)) return;
        let pathname = adres.pathname;
        const segika = !adres.port && ['segika.com', 'www.segika.com'].includes(adres.hostname);
        if (adres.origin !== origin) {
          if (!segika) return;
          // Eski tam segika.com bağlantısı önizlemede aynı site yoluna eşlenir.
          pathname = temel + pathname;
        }
        if (!varMi(pathname)) kirik.push({ dosya: relative(kok, dosya), adres: deger });
      } catch {
        kirik.push({ dosya: relative(kok, dosya), adres: deger });
      }
    };
    const tara = (dugum) => {
      for (const nitelik of dugum.attrs ?? []) {
        if (['href', 'src', 'poster'].includes(nitelik.name)) denetle(nitelik.value);
      }
      for (const cocuk of dugum.childNodes ?? []) tara(cocuk);
      if (dugum.content) tara(dugum.content); // template içeriği de bağlantı taşıyabilir.
    };
    tara(parse(readFileSync(dosya, 'utf8')));
  }
  const eski = [...new Set(eskiAdresler.map((a) => a.trim()).filter((a) => a && !a.startsWith('#')))];
  const eksik = eski.filter((yol) => !varMi(temel + yol));
  return { sayfaSayisi: sayfalar.length, kirik, eskiSayisi: eski.length, eksik };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const sonuc = baglantilariDenetle({
    dist: process.argv[2] ?? 'dist',
    taban: process.env.SITE_BASE ?? '/segikaraca',
    site: process.env.SITE_URL ?? 'https://cronbi-com.github.io',
    eskiAdresler: readFileSync(new URL('../docs/eski-adresler.txt', import.meta.url), 'utf8').split('\n'),
  });
  console.log(`${sonuc.sayfaSayisi} sayfa denetlendi.`);
  console.log(`Kırık iç bağlantı: ${sonuc.kirik.length}`);
  sonuc.kirik.slice(0, 40).forEach(({ dosya, adres }) => console.log(`  ${dosya}: ${adres}`));
  console.log(`Eski segika.com adresi (benzersiz): ${sonuc.eskiSayisi}, karşılığı olmayan: ${sonuc.eksik.length}`);
  sonuc.eksik.forEach((e) => console.log('  ' + e));
  if (sonuc.kirik.length || sonuc.eksik.length) process.exitCode = 1;
}
