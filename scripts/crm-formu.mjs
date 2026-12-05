import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { formKaynaklari } from '../src/data/form-kaynaklari.ts';
import { calisanAraliklari, dogrula, ilgiAdi } from '../src/scripts/form.ts';

const yol = '/api/segika/iletisim';
const crmYolu = '/api/resource/CRM%20Lead';
const basvuruAlani = 'custom_segika_basvuru_id';
const ayrintiAlani = 'custom_segika_form_ayrintilari';
const basvuruDeseni = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const ilgiAlanlari = Object.values(ilgiAdi);
const metinSinirlari = { ad: 120, telefon: 40, eposta: 140, firma: 140, calisan: 30, not: 1500 };
const govdeSiniri = 16_384;

async function govdeyiOku(istek) {
  if (Number(istek.headers['content-length']) > govdeSiniri) return;
  const tamponlar = [];
  let boyut = 0;
  for await (const parca of istek.iterator({ destroyOnReturn: false })) {
    boyut += parca.length;
    if (boyut > govdeSiniri) {
      istek.resume();
      return;
    }
    tamponlar.push(parca);
  }
  return JSON.parse(Buffer.concat(tamponlar).toString('utf8'));
}

function formuDogrula(veri) {
  if (!veri || !formKaynaklari.has(veri.kaynak) || veri.onay !== true ||
      typeof veri.basvuruId !== 'string' || !basvuruDeseni.test(veri.basvuruId) ||
      !Array.isArray(veri.ilgi) || veri.ilgi.length > ilgiAlanlari.length ||
      !veri.ilgi.every((ilgi) => ilgiAlanlari.includes(ilgi))) return;

  for (const [alan, sinir] of Object.entries(metinSinirlari)) {
    if (alan === 'not' && veri.not === undefined) continue;
    if (typeof veri[alan] !== 'string' || veri[alan].length > sinir) return;
  }
  if (!calisanAraliklari.includes(veri.calisan) || Object.keys(dogrula(veri)).length) return;
  return veri;
}

function adayVerisi(veri, kaynak, durum, sahip) {
  const form = formKaynaklari.get(veri.kaynak);
  const adlar = veri.ad.trim().split(/\s+/);
  const soyad = adlar.length > 1 ? adlar.pop() : undefined;
  const telefon = veri.telefon.replace(/\D/g, '');
  return {
    first_name: adlar.join(' '),
    last_name: soyad,
    email: veri.eposta.trim() || undefined,
    mobile_no: veri.telefon.trim().startsWith('+') ? `+${telefon}` : telefon,
    source: kaynak,
    status: durum,
    lead_owner: sahip,
    [basvuruAlani]: veri.basvuruId,
    [ayrintiAlani]: [
      `Kaynak: Segika web sitesi ${form.yol}`,
      `Başvuru amacı: ${form.amac}`,
      veri.firma.trim() && `Firma: ${veri.firma.trim()}`,
      `Çalışan sayısı: ${veri.calisan}`,
      veri.ilgi.length > 0 && `İlgilenilen konular: ${veri.ilgi.join(', ')}`,
      veri.not?.trim() && `Not: ${veri.not.trim()}`,
      'Geri arama onayı: Evet',
    ].filter(Boolean).join('\n'),
  };
}

function yanit(y, durum, veri) {
  y.writeHead(durum, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  y.end(JSON.stringify(veri));
}

export function crmFormSunucusu({ crmAdres, anahtar, sir, izinliKokenler, kaynak, durum, sahip, yerelVekil = false, hataBildir = console.error }) {
  const crm = new URL(crmYolu, crmAdres);
  const originler = new Set(izinliKokenler.map((adres) => new URL(adres).origin));
  if (!anahtar || !sir || !originler.size ||
      (crm.protocol !== 'https:' && !(crm.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(crm.hostname)))) {
    throw new Error('CRM bağlantısı için geçerli adres, API bilgileri ve form kökeni gerekli.');
  }

  const crmIstegi = async (adres, secenekler = {}) => {
    const cevap = await fetch(adres, {
      ...secenekler,
      headers: { Authorization: `token ${anahtar}:${sir}`, 'Content-Type': 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(5_000),
    });
    if (!cevap.ok) {
      await cevap.body?.cancel();
      throw new Error(`CRM HTTP ${cevap.status}`);
    }
    return (await cevap.json()).data;
  };

  const kaydiBul = async (id) => {
    const sorgu = new URL(crm);
    sorgu.searchParams.set('fields', JSON.stringify(['name', ayrintiAlani]));
    sorgu.searchParams.set('filters', JSON.stringify([[basvuruAlani, '=', id]]));
    sorgu.searchParams.set('limit_page_length', '1');
    const kayitlar = await crmIstegi(sorgu);
    if (!Array.isArray(kayitlar)) throw new Error('CRM arama yanıtı geçersiz.');
    const kayit = kayitlar[0];
    if (kayit && (!kayit.name || !kayit[ayrintiAlani])) {
      throw new Error('Önceki CRM kaydının form ayrıntıları eksik.');
    }
    return kayit?.name;
  };

  const kaydet = async (veri) => {
    if (await kaydiBul(veri.basvuruId)) return;
    let kayit;
    try {
      kayit = await crmIstegi(crm, { method: 'POST', body: JSON.stringify(adayVerisi(veri, kaynak, durum, sahip)) });
    } catch (hata) {
      // CRM kaydı oluşturup yanıtı kaybetmiş olabilir. Aynı kod benzersizdir.
      if (await kaydiBul(veri.basvuruId)) return;
      throw hata;
    }
    if (!kayit?.name || kayit[basvuruAlani] !== veri.basvuruId || !kayit[ayrintiAlani]) {
      throw new Error('CRM kaydı gerekli form alanlarıyla doğrulanamadı.');
    }
  };

  let istekSayisi = 0;
  let pencereSonu = 0;
  let calisanIstekler = 0;
  const istemciIstekleri = new Map();
  return createServer({ requestTimeout: 15_000 }, async (istek, cevap) => {
    cevap.setHeader('X-Content-Type-Options', 'nosniff');
    cevap.setHeader('Referrer-Policy', 'no-referrer');
    cevap.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
    cevap.setHeader('X-Frame-Options', 'DENY');
    if (istek.url !== yol) return yanit(cevap, 404, { ok: false });
    const vekilden = yerelVekil && istek.socket.remoteAddress === '127.0.0.1';
    const kokenBasligi = istek.headers.origin ?? '';
    // Ters vekil aynı Origin değerini iki kez iletebiliyor.
    const kokenler = vekilden ? new Set(kokenBasligi.split(',').map((koken) => koken.trim())) : new Set([kokenBasligi]);
    const [origin] = kokenler;
    cevap.setHeader('Vary', 'Origin');
    if (kokenler.size !== 1 || !originler.has(origin)) return yanit(cevap, 403, { ok: false });
    cevap.setHeader('Access-Control-Allow-Origin', origin);
    if (istek.method === 'OPTIONS') {
      cevap.writeHead(204, { 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' });
      return cevap.end();
    }
    if (istek.method !== 'POST') return yanit(cevap, 405, { ok: false });
    if (istek.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return yanit(cevap, 415, { ok: false });
    }
    if (Date.now() >= pencereSonu) {
      pencereSonu = Date.now() + 60_000;
      istekSayisi = 0;
      istemciIstekleri.clear();
    }
    if (istekSayisi >= 30 || calisanIstekler >= 6) return yanit(cevap, 429, { ok: false });
    if (yerelVekil) {
      // OpenLiteSpeed, doğrudan bağlanan istemcinin IP'sini listenin sonuna ekler.
      const adres = istek.headers['x-forwarded-for']?.split(',').at(-1)?.trim() ?? '';
      if (!vekilden || !isIP(adres)) {
        return yanit(cevap, 403, { ok: false });
      }
      const sayi = istemciIstekleri.get(adres) ?? 0;
      if (sayi >= 5) return yanit(cevap, 429, { ok: false });
      istemciIstekleri.set(adres, sayi + 1);
    }
    istekSayisi++;

    calisanIstekler++;
    try {
      const veri = formuDogrula(await govdeyiOku(istek).catch(() => undefined));
      if (!veri) return yanit(cevap, 400, { ok: false });
      await kaydet(veri);
      yanit(cevap, 200, { ok: true, basvuruId: veri.basvuruId });
    } catch (hata) {
      // Yanıt gövdesi ve form alanları loglara yazılmaz.
      const crmDurumu = /^CRM HTTP \d{3}$/.test(hata.message) ? hata.message : 'CRM bağlantı veya doğrulama hatası';
      hataBildir(crmDurumu);
      yanit(cevap, 502, { ok: false });
    } finally {
      calisanIstekler--;
    }
  });
}

if (import.meta.main) {
  const port = Number(process.env.SEGIKA_FORM_PORT || 8784);
  const sunucu = crmFormSunucusu({
    crmAdres: process.env.SEGIKA_CRM_URL || 'https://mogem.cronbi.com',
    anahtar: process.env.SEGIKA_CRM_API_KEY,
    sir: process.env.SEGIKA_CRM_API_SECRET,
    izinliKokenler: (process.env.SEGIKA_FORM_ORIGINS || 'http://127.0.0.1:8754').split(',').map((x) => x.trim()).filter(Boolean),
    kaynak: process.env.SEGIKA_CRM_LEAD_SOURCE ?? 'Segika Web Sitesi',
    durum: process.env.SEGIKA_CRM_LEAD_STATUS || undefined,
    sahip: process.env.SEGIKA_CRM_LEAD_OWNER || undefined,
    yerelVekil: process.env.SEGIKA_FORM_LOCAL_PROXY === '1',
  });
  sunucu.listen(port, '127.0.0.1', () => console.log(`Segika CRM formu http://127.0.0.1:${port}${yol}`));
}
