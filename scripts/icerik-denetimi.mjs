// Blog ve wiki içerik denetimi.
// Kullanım: node scripts/icerik-denetimi.mjs [dosya.json ...]
// Dosya verilmezse src/icerik/blog ve src/icerik/wiki altındaki bütün dosyalar denetlenir.
// Hata varsa çıkış kodu 1 olur.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { blogKategorileri, wikiKategorileri, kitleler as kitleAdlari, ayrilmisSluglar } from '../src/data/icerik-kategorileri.mjs';
export { blogKategorileri, wikiKategorileri };
export const kitleler = Object.keys(kitleAdlari);

function gecerliTarih(deger) {
  if (typeof deger !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(deger)) return false;
  const tarih = new Date(deger);
  return Number.isFinite(tarih.getTime()) && tarih.toISOString().slice(0, 10) === deger;
}

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sayKelime = (s) => (s.match(/[\p{L}\p{N}’']+/gu) || []).length;
const govdeMetni = (m) => [
  ...(m.kisa ? [m.kisa] : []),
  ...m.bolumler.flatMap((b) => [...(b.paragraflar || []), ...(b.maddeler || [])]),
  ...(m.sss || []).flatMap((x) => [x.s, x.c]),
];
const izinliKaynak = (u) => /^https:\/\/([a-z0-9-]+\.)*(gov\.tr|tobb\.org\.tr|tbmm\.gov\.tr)(\/|$)/.test(u);

export function denetle(dosyalar) {
  const hatalar = [];
  const sluglar = new Map();
  const wikiSluglar = new Set();
  const ilgililer = [];
  const basliklar = new Map();
  let toplam = 0;
  for (const d of dosyalar) {
    const tur = d.includes(`${path.sep}wiki${path.sep}`) ? 'wiki' : 'blog';
    const kategori = path.basename(d, '.json');
    const katListesi = tur === 'wiki' ? wikiKategorileri : blogKategorileri;
    if (!katListesi[kategori]) { hatalar.push(`${d}: bilinmeyen kategori ${kategori}`); continue; }
    let veri;
    try { veri = JSON.parse(fs.readFileSync(d, 'utf8')); } catch (e) { hatalar.push(`${d}: JSON okunamadı: ${e.message}`); continue; }
    if (!Array.isArray(veri)) { hatalar.push(`${d}: kök bir dizi olmalı`); continue; }
    for (const m of veri) {
      toplam++;
      const ad = `${d}#${m.slug}`;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(m.slug || '')) hatalar.push(`${ad}: slug yalnız küçük ASCII harf, rakam ve tire içermeli`);
      if (ayrilmisSluglar.includes(m.slug)) hatalar.push(`${ad}: bu slug ayrılmıştır`);
      if (sluglar.has(`${tur}:${m.slug}`)) hatalar.push(`${ad}: slug tekrar ediyor (${sluglar.get(`${tur}:${m.slug}`)})`);
      sluglar.set(`${tur}:${m.slug}`, d);
      if (tur === 'wiki') wikiSluglar.add(m.slug);
      const baslik = tur === 'wiki' ? m.terim : m.baslik;
      const anahtar = `${tur}:${(baslik || '').toLocaleLowerCase('tr-TR')}`;
      if (basliklar.has(anahtar)) hatalar.push(`${ad}: aynı başlık başka maddede de var (${basliklar.get(anahtar)}). Sayfa başlıkları tekrar etmemeli.`);
      basliklar.set(anahtar, ad);
      if (!baslik || baslik.length > 90) hatalar.push(`${ad}: ${tur === 'wiki' ? 'terim' : 'baslik'} zorunlu ve en çok 90 karakter`);
      if (tur === 'blog') {
        if (!gecerliTarih(m.yayinTarihi)) hatalar.push(`${ad}: geçerli bir yayın tarihi gerekli`);
        if (m.guncellemeTarihi !== undefined && (!gecerliTarih(m.guncellemeTarihi) || m.guncellemeTarihi < m.yayinTarihi)) {
          hatalar.push(`${ad}: güncelleme tarihi geçerli olmalı ve yayından önce olamaz`);
        }
        if (!m.ozet || m.ozet.length > 170) hatalar.push(`${ad}: ozet zorunlu ve en çok 170 karakter`);
        if (!Array.isArray(m.kitle) || !m.kitle.length || m.kitle.some((k) => !kitleler.includes(k))) hatalar.push(`${ad}: kitle ${kitleler.join(', ')} değerlerinden seçilmeli`);
        if (!Array.isArray(m.etiketler) || m.etiketler.length < 2) hatalar.push(`${ad}: en az 2 etiket gerekli`);
      } else {
        if (!m.kisa || m.kisa.length > 220) hatalar.push(`${ad}: kisa tanım zorunlu ve en çok 220 karakter`);
        if (m.ilgili) for (const s of m.ilgili) ilgililer.push([ad, s]);
      }
      if (!Array.isArray(m.bolumler) || m.bolumler.length < 2) hatalar.push(`${ad}: en az 2 bölüm gerekli`);
      for (const b of m.bolumler || []) {
        if (!b.baslik) hatalar.push(`${ad}: her bölümün başlığı olmalı`);
        if (!(b.paragraflar?.length || b.maddeler?.length)) hatalar.push(`${ad}: "${b.baslik}" bölümü boş`);
      }
      if (!Array.isArray(m.kaynaklar) || !m.kaynaklar.length) hatalar.push(`${ad}: en az 1 resmî kaynak gerekli`);
      for (const k of m.kaynaklar || []) if (!k.ad || !izinliKaynak(k.url || '')) hatalar.push(`${ad}: kaynak resmî olmalı (gov.tr): ${k.url}`);
      const metin = [baslik, m.ozet || '', ...govdeMetni(m), ...(m.bolumler || []).map((b) => b.baslik || ''), ...(m.etiketler || []), ...(m.kaynaklar || []).map((k) => k.ad || '')].join(' ');
      // SSS cevabı HTML olarak çizilir. İçerikte HTML yazılmaz.
      if ((m.sss || []).some((x) => /[<>]/.test(`${x.s} ${x.c}`)) || /[<>]/.test(metin)) hatalar.push(`${ad}: metinde HTML işareti (< ya da >) kullanılmaz`);
      const kelime = sayKelime(govdeMetni(m).join(' '));
      if (kelime < 100) hatalar.push(`${ad}: gövde ${kelime} kelime, en az 100 olmalı`);
      if (/[;—–]/.test(metin)) hatalar.push(`${ad}: noktalı virgül veya uzun çizgi kullanılmaz`);
      if (/m[ae]kt[ae]d[ıi]r/.test(metin)) hatalar.push(`${ad}: "-mektedir/-maktadır" kalıbı kullanılmaz`);
      if (/\d[\d.,]*\s?(TL|₺|lira)\b/i.test(metin)) hatalar.push(`${ad}: para tutarı yazılmaz, tutarlar her yıl değişir`);
      const uzun = govdeMetni(m).flatMap((p) => p.split(/(?<=[.!?])\s+/)).filter((c) => sayKelime(c) > 22);
      if (uzun.length) hatalar.push(`${ad}: 22 kelimeden uzun cümle var: "${uzun[0].slice(0, 80)}…"`);
    }
  }
  for (const [ad, s] of ilgililer) if (wikiSluglar.size && !wikiSluglar.has(s)) hatalar.push(`${ad}: ilgili madde bulunamadı: ${s}`);
  return { hatalar, toplam };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const verilen = process.argv.slice(2);
  const tumu = ['blog', 'wiki'].flatMap((t) => {
    const k = path.join(kok, 'src/icerik', t);
    return fs.existsSync(k) ? fs.readdirSync(k).filter((f) => f.endsWith('.json')).map((f) => path.join(k, f)) : [];
  });
  const dosyalar = verilen.length ? verilen.map((f) => path.resolve(f)) : tumu;
  // İlgili madde denetimi bütün wiki dosyalarını görmelidir.
  const { hatalar, toplam } = denetle(verilen.length ? [...new Set([...dosyalar, ...tumu.filter((f) => f.includes('/wiki/'))])] : dosyalar);
  const ilgiliHata = verilen.length ? hatalar.filter((h) => dosyalar.some((d) => h.startsWith(d))) : hatalar;
  for (const h of ilgiliHata) console.log(h);
  console.log(`${toplam} madde denetlendi. ${ilgiliHata.length} hata.`);
  process.exit(ilgiliHata.length ? 1 : 0);
}
