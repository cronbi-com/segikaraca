// Kaynak ve yayın çıktısını denetler. Anahtar değerlerini hata çıktısına yazmaz.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const cspMeta = /<meta\b[^>]*http-equiv="content-security-policy"[^>]*>/gi;
const scriptler = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const cozumle = (s) => s.replace(/&(?:quot|apos|amp|lt|gt);|&#(?:x[0-9a-f]+|\d+);/gi, (e) => {
  if (e.startsWith('&#')) return String.fromCodePoint(Number.parseInt(e.slice(e[2]?.toLowerCase() === 'x' ? 3 : 2, -1), e[2]?.toLowerCase() === 'x' ? 16 : 10));
  return { '&quot;': '"', '&apos;': "'", '&amp;': '&', '&lt;': '<', '&gt;': '>' }[e.toLowerCase()];
});

export function cspyiOneAl(html) {
  const metalar = [...html.matchAll(cspMeta)];
  if (metalar.length !== 1) throw new Error('Yayında tek bir Astro CSP meta etiketi gerekli.');
  const meta = metalar[0][0];
  const govde = html.replace(cspMeta, '');
  const karakter = /<meta\s+charset=[^>]+>/i;
  if (!karakter.test(govde)) throw new Error('CSP öncesinde karakter kodlaması gerekli.');
  return govde.replace(karakter, (s) => s + meta);
}

export function gizliBilgiBulgulari(metin) {
  const bulgular = [];
  if (/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/.test(metin)) bulgular.push('özel anahtar');
  if (/\b(?:ghp_|gho_|ghu_|ghs_|ghr_|github_pat_)[A-Za-z0-9_]{25,}\b/.test(metin)) bulgular.push('GitHub erişim anahtarı');
  if (/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/.test(metin)) bulgular.push('AWS erişim anahtarı');
  return bulgular;
}

export function htmlGuvenlikBulgulari(html) {
  const bulgular = [];
  const metalar = [...html.matchAll(cspMeta)];
  if (metalar.length !== 1) return ['CSP eksik veya yinelenmiş'];
  const politika = cozumle(metalar[0][0].match(/\bcontent="([^"]*)"/i)?.[1] ?? '');
  const kurallar = new Map(politika.split(';').map((d) => d.trim().split(/\s+/)).filter((d) => d[0]).map(([k, ...v]) => [k, v]));
  const betikIzinleri = kurallar.get('script-src') ?? [];
  if (betikIzinleri.some((p) => ['*', "'unsafe-inline'", "'unsafe-eval'", 'data:', 'https:'].includes(p))) bulgular.push('Geniş betik çalıştırma izni');
  if (!betikIzinleri.includes("'self'")) bulgular.push('Yerel betik politikası eksik');
  for (const [ad, deger] of [['default-src', "'self'"], ['base-uri', "'none'"], ['object-src', "'none'"], ['form-action', "'self'"]]) {
    if (!kurallar.get(ad)?.includes(deger)) bulgular.push(`CSP ${ad} eksik`);
  }
  if (!/<meta\b[^>]*name="referrer"[^>]*content="strict-origin-when-cross-origin"/i.test(html)) bulgular.push('Referrer politikası eksik');
  const ilkBetik = html.search(/<script\b/i);
  if (ilkBetik >= 0 && metalar[0].index > ilkBetik) bulgular.push('CSP ilk betikten sonra geliyor');
  for (const [, nitelikler, govde] of html.matchAll(scriptler)) {
    const tur = nitelikler.match(/\btype="([^"]*)"/i)?.[1]?.toLowerCase();
    if (tur && !['module', 'text/javascript', 'application/javascript'].includes(tur)) continue;
    if (/\bsrc=/.test(nitelikler)) {
      const src = cozumle(nitelikler.match(/\bsrc="([^"]+)"/i)?.[1] ?? '');
      if (!src.startsWith('/') || src.startsWith('//')) bulgular.push('Yerel olmayan betik kaynağı');
    } else if (govde.trim()) {
      const hash = `'sha256-${createHash('sha256').update(govde).digest('base64')}'`;
      if (!betikIzinleri.includes(hash)) bulgular.push('Özeti doğrulanmayan inline betik');
    }
  }
  const isaretleme = html.replace(scriptler, '').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '');
  for (const [etiket] of isaretleme.matchAll(/<[a-z][^>]*>/gi)) {
    if (/\son[a-z]+\s*=/i.test(etiket)) bulgular.push('Inline olay işleyicisi');
    for (const [, deger] of etiket.matchAll(/\b(?:href|src)\s*=\s*["']([^"']*)["']/gi)) {
      const url = cozumle(deger).replace(/[\x00-\x20]/g, '').toLowerCase();
      if (/^(?:javascript:|vbscript:|data:text\/html)/.test(url)) bulgular.push('Çalıştırılabilir bağlantı');
    }
  }
  return [...new Set(bulgular)];
}

function gez(kok) {
  return fs.readdirSync(kok, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(kok, d.name);
    if (d.isSymbolicLink()) throw new Error(`Yayın çıktısında sembolik bağlantı: ${p}`);
    return d.isDirectory() ? gez(p) : [p];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = path.resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'dist');
  const dosyalar = gez(dist);
  const sorunlar = [];
  let sayfa = 0;
  for (const dosya of dosyalar) {
    const goreli = path.relative(dist, dosya).split(path.sep).join('/');
    if (/(^|\/)(?:\.env(?:\.|$)|\.git(?:\/|$)|.*\.(?:pem|key|p12)$)/i.test(goreli)) sorunlar.push(`${goreli}: hassas dosya yayınlanıyor`);
    if (!/\.(?:html|js|mjs|css|json|svg|xml|txt)$/i.test(dosya)) continue;
    let metin = fs.readFileSync(dosya, 'utf8');
    if (dosya.endsWith('.html')) {
      if (process.argv.includes('--hazirla')) {
        metin = cspyiOneAl(metin);
        fs.writeFileSync(dosya, metin);
      }
      sayfa++;
      for (const s of htmlGuvenlikBulgulari(metin)) sorunlar.push(`${goreli}: ${s}`);
    }
    if (dosya.endsWith('.svg') && /<script\b|\son[a-z]+\s*=|javascript\s*:|<foreignObject\b/i.test(metin)) sorunlar.push(`${goreli}: etkin SVG içeriği`);
    for (const s of gizliBilgiBulgulari(metin)) sorunlar.push(`${goreli}: ${s}`);
  }
  const gitDosyalari = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8', maxBuffer: 10_000_000 }).split('\0').filter(Boolean);
  for (const dosya of new Set(gitDosyalari)) {
    if (!fs.existsSync(dosya)) continue;
    if (/(^|\/)\.env(?:\.|$)/.test(dosya) && !/\.(?:example|sample)$/.test(dosya)) sorunlar.push(`${dosya}: ortam dosyası Git kapsamında`);
    if (!/\.(?:astro|ts|js|mjs|json|yml|yaml|md|html|svg|pem|key)$/i.test(dosya)) continue;
    for (const s of gizliBilgiBulgulari(fs.readFileSync(dosya, 'utf8'))) sorunlar.push(`${dosya}: ${s}`);
  }
  console.log(`Güvenlik kapısı: ${sayfa} HTML, ${gitDosyalari.length} kaynak yolu; ${sorunlar.length} bulgu.`);
  if (sorunlar.length) { console.error(sorunlar.join('\n')); process.exitCode = 1; }
}
