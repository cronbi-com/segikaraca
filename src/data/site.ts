// Sitenin bütün sabit bilgileri bu dosyadadır.
// Her bilginin kaynağı yanında yazar. Kaynağı olmayan bilgi buraya eklenmez.

export const iletisim = {
  // Kaynak: https://www.segika.com/iletisim/ (1 Aralık 2026 Salı günü okundu)
  ofisAdi: 'İstanbul merkez ofis',
  adres: ['İstoç Ticaret Merkezi', 'Öksüzoğulları Plaza Kat 4 No 41', 'Mahmutbey, Bağcılar, İstanbul'],
  telefon: '(0212) 909 99 41',
  telefonHref: 'tel:+902129099941',
  gsm: '(0555) 142 71 71',
  gsmHref: 'tel:+905551427171',
  eposta: 'sgk@turksab.com',
  whatsapp: 'https://wa.me/905551427171',
  // Kaynak: 19ekim deposu, brosur/onboarding/kaynak.mjs. Resmî tatiller tatildir.
  saatler: ['Hafta içi 08:30 ile 18:30 arası', 'Cumartesi 08:30 ile 13:30 arası'],
} as const;

export const sosyal = [
  // Kaynak: segika.com alt bilgisi
  { ad: 'LinkedIn', href: 'https://www.linkedin.com/company/sgktesvik/' },
  { ad: 'Instagram', href: 'https://www.instagram.com/sgktesvikcom/' },
  { ad: 'Facebook', href: 'https://www.facebook.com/sgktesvikcom' },
] as const;

export const uygulama = {
  // Kaynak: segika.com üst bar düğmeleri
  kayit: 'https://app.segika.com/register',
  giris: 'https://app.segika.com/login',
} as const;

// Formların gönderileceği sunucu adresi. Sunucu hazır olunca buraya yazılır.
// Boş kalırsa form veriyi göndermez. Bunun yerine WhatsApp ve e-posta seçeneği sunar.
export const formAdresi = '';

// Kaynak: segika.com istatistik blokları ve Segika tanıtım broşürü.
// Broşüre göre sayılar Temmuz 2025 verileridir. Sayılar Segika'nın kendi beyanıdır.
export const olcekKaynagi = 'Segika tanıtım broşürü, Temmuz 2025 verileri. Sayılar Segika’nın kendi beyanıdır.';

export const olcek = [
  { deger: '1,7 milyon+', aciklama: 'çalışan için her ay işlem' },
  { deger: '61 bin+', aciklama: 'sicil için her ay işlem' },
  { deger: '20 bin+', aciklama: 'firma için her ay işlem' },
  { deger: '360 milyon TL+', aciklama: 'teşvik her ay', not: 'Yalnız 6111, 3294 ve 2828 teşviklerinin toplamıdır. 5510, 14857, 5746 ve 6322 bu tutara dahil değildir.' },
] as const;

export const otomasyonOlcek = [
  { deger: '21 bin+', aciklama: 'sicil için iş kazası takibi' },
  { deger: '16 bin+', aciklama: 'sicil için otomatik rapor onayı' },
  { deger: '8 bin+', aciklama: 'sağlık raporu otomatik onay' },
  { deger: '4 bin+', aciklama: 'iş kazası tespiti' },
  { deger: '5 bin+', aciklama: 'sicil için kimlik bildirimi' },
  { deger: '6 bin+', aciklama: 'personel için kimlik bildirimi' },
] as const;

// Kaynak: segika.com/sgk-tesvik-programi ve program-ozellikleri/sgk-teşvik-hesaplama.
export const entegrasyonlar = {
  bordro: ['Luca', 'Logo', 'Mikro', 'ETA'],
  veriAlma: ['Zirve', 'Orca', 'SAP', 'Canias'],
  diger: ['Web API', 'Özel entegrasyon'],
} as const;
