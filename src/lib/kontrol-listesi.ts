const baslikSatiri = /<thead\b[^>]*>\s*<tr\b[^>]*>([\s\S]*?)<\/tr>/;
const kontrolBasligi = /<th\b[^>]*>\s*Kontrol\s*<\/th>\s*$/;
const eskiBaslikSatiri = /<tbody>\s*<tr>((?:\s*<td><strong>[^<]+<\/strong><\/td>){3}\s*)<\/tr>/;
const eskiKontrolBasligi = /<td><strong>\s*Kontrol\s*<\/strong><\/td>\s*$/;
const yukumlulukHucresi = /^\s*<(?:td|th scope="row")>([\s\S]*?)<\/(?:td|th)>/;
const kontrolHucresi = /<td>\s*(<input\b[^>]*\btype="checkbox"[^>]*>)?\s*<\/td>\s*$/;

export function kontrolListesiniDuzenle(html: string) {
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, (tablo) => {
    // Canlı içerikte başlık hücreleri eski tablo biçimindedir.
    const baslikliTablo = tablo.replace(eskiBaslikSatiri, (kayit, satir: string) => {
      if (!eskiKontrolBasligi.test(satir)) return kayit;
      const basliklar = satir.replace(/<td><strong>([^<]+)<\/strong><\/td>/g, '<th scope="col">$1</th>');
      return `<thead><tr>${basliklar}</tr></thead><tbody>`;
    });
    if (!kontrolBasligi.test(baslikliTablo.match(baslikSatiri)?.[1] ?? '')) return tablo;

    return baslikliTablo.replace(/^<table\b/, '<table data-kontrol-tablosu')
      .replace(/<tr>([\s\S]*?)<\/tr>/g, (kayit, satir: string) => {
        const yukumluluk = satir.match(yukumlulukHucresi)?.[1];
        if (!yukumluluk || !kontrolHucresi.test(satir)) return kayit;

        const duzenliSatir = satir.replace(yukumlulukHucresi, '<th scope="row">$1</th>')
          .replace(kontrolHucresi, (_, mevcutKutu?: string) => {
            const ad = yukumluluk.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
              .replace(/\s+/g, ' ').trim().replaceAll('"', '&quot;');
            const kutu = mevcutKutu ?? `<input type="checkbox" aria-label="${ad} kontrol edildi" />`;
            return `<td><label class="kontrol-hedefi">${kutu}</label></td>`;
          });
        return `<tr>${duzenliSatir}</tr>`;
      });
  }).replace(
    /<div class="tablo-kap">(?=\s*<table data-kontrol-tablosu\b)/g,
    '<div class="tablo-kap" role="region" aria-label="Kaydırılabilir tablo" tabindex="0">',
  );
}
