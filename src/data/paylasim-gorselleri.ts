export type PaylasimGorseli = {
  yol: string;
  genislik: number;
  yukseklik: number;
  tur: 'image/jpeg' | 'image/png';
  alt: string;
};

export const markaPaylasimGorseli: PaylasimGorseli = {
  yol: '/wp-content/uploads/2025/12/cropped-segika-logo-512b.png',
  genislik: 512,
  yukseklik: 512,
  tur: 'image/png',
  alt: 'Segika logosu',
};

const stokAltMetinleri: Record<string, string | undefined> = {
  'belge-turleri': 'Masada kâğıtların önünde çalışan kişi',
  'bordro-terimleri': 'Madeni paralar, hesap makinesi ve kâğıtlar',
  'bordro-ucret-1': 'Masada hesap makinesi, kalem ve renkli not kâğıtları',
  'bordro-ucret-2': 'Dizüstü bilgisayarın yanında basılı tablo ve grafikler',
  'bordro-ucret-3': 'Masada hesap makinesi ve kâğıtlarla çalışan kişinin elleri',
  'dijital-ik-1': 'Dizüstü bilgisayarlar ve belgelerle toplantı yapan kişiler',
  'dijital-ik-2': 'Yan yana oturup aynı yöne bakan iki kişi',
  'dijital-ik-3': 'Masa etrafında bir araya gelen ekip',
  'eksik-gun-kodlari': 'Elinde tablet tutan beyaz önlüklü sağlık çalışanı',
  'is-hukuku-terimleri': 'Ahşap masada yazılı belge, gözlük ve kalem',
  'ise-alim-1': 'Sarı koltukların bulunduğu bir odada oturan kişi',
  'ise-alim-2': 'Masa üzerinde el sıkışan iki kişi',
  'ise-alim-3': 'El sıkışan iki kişinin elleri',
  'isg-1': 'Atölyede mavi baret ve reflektörlü yelekle çalışan kişi',
  'isg-2': 'Reflektörlü yelek giymiş çalışanların incelediği plan',
  'isg-3': 'Ahşap yüzeyde sarı baret ve koruyucu gözlük',
  'isg-terimleri': 'Reflektörlü yelek giymiş çalışanların incelediği plan',
  'isten-cikis-1': 'Atölyede karton kutuyla çalışan kişi',
  'isten-cikis-2': 'Masada karton kutu',
  'isten-cikis-3': 'Boş ofis masasında dizüstü bilgisayar',
  'isten-cikis-kodlari': 'Işıklı çıkış levhası',
  'isveren-olmak-1': 'Ofiste kollarını kavuşturmuş kırmızı kazaklı kişi',
  'isveren-olmak-2': 'Ofiste ayakta duran kişi ve arka planda çalışanlar',
  'isveren-olmak-3': 'Yukarıdan görülen çalışma masasında dizüstü bilgisayar ve telefon',
  'izin-calisma-suresi-1': 'Kâğıt üzerinde stetoskop ve kalem',
  'izin-calisma-suresi-2': 'Elde tutulan analog kronometre',
  'izin-calisma-suresi-3': 'Kıyıya vuran dalgalar ve kumsal',
  'kvkk-ik-1': 'Yukarıdan görülen ortak çalışma masası',
  'kvkk-ik-2': 'Ahşap çalışma masasında dijital saat ve yanan lamba',
  'kvkk-ik-3': 'Masada dizüstü bilgisayar, telefon ve not defteri',
  'mali-musavir-1': 'Dizüstü bilgisayarın yanında hesap makinesi kullanan kişi',
  'mali-musavir-2': 'Masada hesap makinesi, kalem ve sarı not kâğıdı',
  'mali-musavir-3': 'Masada hesap makinesi, kalem ve renkli not kâğıtları',
  'sgk-bildirimleri-1': 'Ekranında yeşil grafikler açık olan dizüstü bilgisayar',
  'sgk-bildirimleri-2': 'Dizüstü bilgisayarın klavyesinde yazan kişinin elleri',
  'sgk-bildirimleri-3': 'Yukarıdan görülen dizüstü bilgisayar ve klavyesinde yazan eller',
  'sgk-terimleri': 'Yan yana duran kırmızı dosya klasörleri',
  'sirket-vergi-terimleri': 'İngilizce vergi terimlerinin yazılı olduğu kâğıdın yakın planı',
  'tesvik-destek-1': 'Ahşap masanın üzerindeki madeni paralar',
  'tesvik-destek-2': 'Cam bir yüzeye yazı yazan kişi',
  'tesvik-destek-3': 'Dizüstü bilgisayar ve basılı grafikler üzerinde çalışan eller',
  'zorunlu-belgeler-1': 'Ahşap masada yazılı belge, gözlük ve kalem',
  'zorunlu-belgeler-2': 'Basılı kâğıtların üzerinde duran kalem',
  'zorunlu-belgeler-3': 'Masada kâğıtların önünde çalışan kişi',
};

export function stokPaylasimGorseli(dosya: string): PaylasimGorseli {
  const alt = stokAltMetinleri[dosya];
  if (!alt) throw new Error(`Stok paylaşım görselinin alt metni eksik: ${dosya}`);
  return { yol: `/gorsel/stok/${dosya}.jpg`, genislik: 1200, yukseklik: 675, tur: 'image/jpeg', alt };
}

export function xKartTuru(genislik: number, yukseklik: number) {
  const oran = genislik / yukseklik;
  return genislik >= 300 && yukseklik >= 157 && oran >= 16 / 9 && oran <= 2
    ? 'summary_large_image'
    : 'summary';
}
