// Eski medya URL'lerini gerçek dosya olarak korur; ağ isteği ve yönlendirme yapmaz.
import { readFile, copyFile, mkdir, realpath, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const sha = (veri) => createHash('sha256').update(veri).digest('hex');
const icinde = (kok, dosya) => {
  const goreli = path.relative(kok, dosya);
  return goreli !== '' && !goreli.startsWith(`..${path.sep}`) && goreli !== '..' && !path.isAbsolute(goreli);
};
function guvenliYol(kok, yol, eski = false) {
  if (typeof yol !== 'string' || !yol.startsWith('/') || /[\\?#%\x00-\x1f]/.test(yol)
      || path.posix.normalize(yol) !== yol || (eski && !/^\/wp-content\/uploads\/\d{4}\/\d{2}\//.test(yol))) {
    throw new Error(`Geçersiz medya yolu: ${yol}`);
  }
  const dosya = path.resolve(kok, `.${yol}`);
  if (!icinde(kok, dosya)) throw new Error(`Medya yolu kök dışında: ${yol}`);
  return dosya;
}

export async function eskiMedyayiKoru({ kaynakKoku, hedefKoku, kayitlar, yalnizKontrol = false }) {
  const kaynak = await realpath(kaynakKoku);
  const hedef = await realpath(hedefKoku);
  const yollar = new Set();
  let kopya = 0;
  for (const kayit of kayitlar) {
    const kaynakDosya = guvenliYol(kaynak, kayit.kaynak);
    const hedefDosya = guvenliYol(hedef, kayit.eskiYol, true);
    if (yollar.has(kayit.eskiYol)) throw new Error(`Yinelenen eski medya yolu: ${kayit.eskiYol}`);
    yollar.add(kayit.eskiYol);
    if (!/^[a-f0-9]{64}$/.test(kayit.sha256) || !Number.isSafeInteger(kayit.bayt) || kayit.bayt < 1) {
      throw new Error(`Geçersiz medya doğrulama kaydı: ${kayit.eskiYol}`);
    }
    if (!icinde(kaynak, await realpath(kaynakDosya))) throw new Error('Medya kaynağı sembolik bağlantıyla kök dışına çıkıyor.');
    const veri = await readFile(kaynakDosya);
    if (veri.length !== kayit.bayt || sha(veri) !== kayit.sha256) throw new Error(`Kaynak medya değişmiş: ${kayit.kaynak}`);
    await mkdir(path.dirname(hedefDosya), { recursive: true });
    if (!icinde(hedef, await realpath(path.dirname(hedefDosya)))) throw new Error('Medya hedefi kök dışına çıkıyor.');
    const mevcut = await stat(hedefDosya).catch((hata) => {
      if (hata.code !== 'ENOENT') throw hata;
      return undefined;
    });
    if (mevcut) {
      if (!icinde(hedef, await realpath(hedefDosya)) || sha(await readFile(hedefDosya)) !== kayit.sha256) {
        throw new Error(`Mevcut medya hedefi kayıtla uyuşmuyor: ${kayit.eskiYol}`);
      }
    } else {
      if (yalnizKontrol) throw new Error(`Eski medya çıktısı eksik: ${kayit.eskiYol}`);
      await copyFile(kaynakDosya, hedefDosya);
      kopya++;
    }
  }
  return { toplam: yollar.size, kopya };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const veri = JSON.parse(await readFile(path.join(kok, 'src/icerik/eski-medya.json'), 'utf8'));
  const sonuc = await eskiMedyayiKoru({
    kaynakKoku: path.join(kok, 'public'),
    hedefKoku: path.resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'dist'),
    kayitlar: veri.dosyalar,
    yalnizKontrol: process.argv.includes('--kontrol'),
  });
  console.log(`Eski medya: ${sonuc.toplam} yol SHA-256 ile doğrulandı; ${sonuc.kopya} uyumluluk kopyası üretildi.`);
}
