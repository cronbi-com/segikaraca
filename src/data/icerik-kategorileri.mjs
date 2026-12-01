// Blog ve wiki kategorileri. Denetim betiği ve sayfalar bu dosyayı ortak kullanır.
// Her kategorinin görseli public/gorsel/stok/<kod>.jpg dosyasıdır.

export const blogKategorileri = {
  'isveren-olmak': { ad: 'İşveren olmak ve şirket kurmak', aciklama: 'Şirket kurarken ve ilk çalışanı alırken yapılacak işler.' },
  'ise-alim': { ad: 'İşe alım ve işe giriş', aciklama: 'İlandan ilk iş gününe kadar belgeler, sözleşme ve bildirimler.' },
  'bordro-ucret': { ad: 'Bordro ve ücret', aciklama: 'Bordroyu okumak, ücreti doğru ve zamanında ödemek.' },
  'izin-calisma-suresi': { ad: 'İzinler ve çalışma süreleri', aciklama: 'Yıllık izin, doğum izni, fazla çalışma ve tatil günleri.' },
  'isten-cikis': { ad: 'İşten çıkış ve tazminat', aciklama: 'İstifa, fesih, tazminat ve çıkış bildirimi.' },
  'sgk-bildirimleri': { ad: 'SGK bildirimleri ve süreleri', aciklama: 'Hangi bildirimin ne zaman ve nereye yapılacağı.' },
  'tesvik-destek': { ad: 'Teşvikler ve devlet destekleri', aciklama: 'SGK, İŞKUR ve KOSGEB desteklerinin genel mantığı.' },
  'isg': { ad: 'İş sağlığı ve güvenliği', aciklama: 'Risk değerlendirmesi, eğitim, muayene ve iş kazası.' },
  'kvkk-ik': { ad: 'KVKK ve özlük dosyası', aciklama: 'Çalışan verisini toplamak, saklamak ve korumak.' },
  'zorunlu-belgeler': { ad: 'Zorunlu belgeler ve kayıtlar', aciklama: 'İşyerinde bulunması gereken belgeler, kuralları ve nedenleri.' },
  'mali-musavir': { ad: 'Mali müşavirler için', aciklama: 'Birçok müşterinin SGK ve bordro işini düzenli yürütmek.' },
  'dijital-ik': { ad: 'İK’da düzen ve verimlilik', aciklama: 'Takvim, kontrol listesi, rapor ve otomasyon alışkanlıkları.' },
};

export const wikiKategorileri = {
  'isten-cikis-kodlari': { ad: 'SGK işten çıkış kodları', aciklama: 'Her çıkış kodunun anlamı ve çalışanın haklarına etkisi.' },
  'eksik-gun-kodlari': { ad: 'Eksik gün nedeni kodları', aciklama: 'Prim günü 30’dan az olunca kullanılan kodlar.' },
  'belge-turleri': { ad: 'SGK belge türleri', aciklama: 'Aylık prim ve hizmet belgesindeki belge türleri.' },
  'sgk-terimleri': { ad: 'SGK terimleri', aciklama: 'SGK işlemlerinde sık geçen kavramlar.' },
  'bordro-terimleri': { ad: 'Bordro terimleri', aciklama: 'Ücret ve bordro hesabında geçen kavramlar.' },
  'is-hukuku-terimleri': { ad: 'İş hukuku terimleri', aciklama: 'Sözleşme, izin, fesih ve tazminat kavramları.' },
  'sirket-vergi-terimleri': { ad: 'Şirket ve vergi terimleri', aciklama: 'Şirket kuruluşu, defter ve beyanname kavramları.' },
  'isg-terimleri': { ad: 'İş sağlığı ve güvenliği terimleri', aciklama: 'İSG mevzuatında geçen kavramlar.' },
};

export const kitleler = {
  isveren: 'İşveren',
  ik: 'İK ve bordro',
  'mali-musavir': 'Mali müşavir',
  girisimci: 'Girişimci',
};

// Bu sluglar sayfa yollarıyla çakışır. İçerikte kullanılamaz.
export const ayrilmisSluglar = ['tum-yazilar', 'tum-maddeler', 'kategori', 'index'];
