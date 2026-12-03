// Teşvik, rehber, danışmanlık, sektör ve duyuru listeleri.
// Kaynak: segika.com sayfaları, 1 Aralık 2026 Salı günü okundu.

// Kaynak: /program-ozellikleri/sgk-tesvik-hesaplama/ sayfasındaki "yürürlükte" listesi.
export const yururluktekiTesvikler = [
  { kod: '05510', ad: '5 puanlık SGK prim indirimi', yol: '/sgk-tesvikleri/5510-sgk-tesvik/' },
  { kod: '06111', ad: 'Genç ve kadın istihdamı teşviki', yol: '/sgk-tesvikleri/6111-sgk-tesvik/' },
  { kod: '14857', ad: 'Engelli istihdamı teşviki', yol: '/sgk-tesvikleri/14857-sgk-tesvik/' },
  { kod: '05746', ad: 'Ar-Ge ve tasarım teşviki', yol: '/sgk-tesvikleri/5746-sgk-tesvik/' },
  { kod: '03294', ad: 'Sosyal yardım alanların istihdamı teşviki', yol: '/sgk-tesvikleri/3294-sgk-tesvik/' },
  { kod: '02828', ad: 'Sosyal hizmetlerden yararlanan çocuklar teşviki', yol: '/sgk-tesvikleri/2828-sgk-tesvik/' },
  { kod: '16322 ve 26322', ad: 'Yatırım belgesi teşviki', yol: '/sgk-tesvikleri/6322-sgk-tesvik/' },
] as const;

// Aynı sayfadaki "yürürlükte olmayan" liste. Bunlar geçmiş dönem hesabında kullanılır.
export const gecmisTesvikler = [
  { kod: '17103', ad: 'İlave istihdam (imalat ve bilişim)' },
  { kod: '27103', ad: 'İlave istihdam (diğer sektörler)' },
  { kod: '06645', ad: 'İşbaşı eğitim programı istihdamı' },
  { kod: '07319', ad: 'Kredi ve kâr payı desteği' },
  { kod: '07252', ad: 'Pandemide normalleşme' },
  { kod: '17256', ad: 'İstihdama dönüş' },
  { kod: '27256', ad: 'İlave istihdam' },
  { kod: '46486, 56486 ve 66486', ad: 'Bölgesel ilave 6 puanlık indirim' },
] as const;

export const hesaplamaYollari = [
  { ad: 'Otomatik hesaplama', metin: 'Bildirge yüklemeden hesaplanır. Önceki ayın verisi ve bu ayın giriş çıkışları kullanılır.' },
  { ad: 'Dosya yükleme', metin: 'XML, TXT veya XLS dosyası yüklenir. En çok kullanılan yol budur.' },
  { ad: 'Onay bekleyen belge', metin: 'Belge önce MuhSGK’ya yüklenir. Hesaptan sonra yeniden gönderilir ve onaylanır.' },
  { ad: 'Başka programdan veri', metin: 'Luca, Zirve, Orca, Mikro, Logo, ETA, SAP ve Canias’tan veri alınır.' },
] as const;

export const rehber: { grup: string; sayfalar: { yol: string; ad: string }[] }[] = [
  {
    grup: 'İşveren yükümlülükleri',
    sayfalar: [
      { yol: '/sgk-isveren-rehberi/is-yerini-bildirme-yukumlulugu/', ad: 'İş yerini bildirme yükümlülüğü' },
      { yol: '/sgk-isveren-rehberi/sigortaliyi-bildirme-yukumlulugu/', ad: 'Sigortalıyı bildirme yükümlülüğü' },
      { yol: '/sgk-isveren-rehberi/sigorta-primleri-odeme-yukumlulugu/', ad: 'Sigorta primleri ödeme yükümlülüğü' },
      { yol: '/sgk-isveren-rehberi/is-kazasi-ve-meslek-hastaligi/', ad: 'İş kazası ve meslek hastalığı' },
      { yol: '/sgk-isveren-rehberi/hastalik-ve-gecici-is-goremezlik/', ad: 'Hastalık ve geçici iş göremezlik' },
      { yol: '/sgk-isveren-rehberi/sigortalinin-isten-ayrilmasi/', ad: 'Sigortalının işten ayrılması' },
      { yol: '/sgk-isveren-rehberi/alt-isverenle-calismak/', ad: 'Alt işverenle çalışmak' },
      { yol: '/sgk-isveren-rehberi/gecici-is-devri/', ad: 'Geçici iş devri' },
    ],
  },
  {
    grup: 'İş yeri denetimi',
    sayfalar: [
      { yol: '/sgk-isveren-rehberi/is-yeri-denetimi/', ad: 'İş yeri denetimi' },
      { yol: '/sgk-isveren-rehberi/is-yeri-denetim-nedenleri/', ad: 'İş yeri denetim nedenleri' },
      { yol: '/sgk-isveren-rehberi/is-yeri-denetim-sekilleri/', ad: 'İş yeri denetim şekilleri' },
      { yol: '/sgk-isveren-rehberi/is-yeri-denetim-sonuclarina-itiraz/', ad: 'Denetim sonuçlarına itiraz' },
    ],
  },
  {
    grup: 'Kontrol ve cezalar',
    sayfalar: [
      { yol: '/sgk-isveren-rehberi/sgk-idari-para-cezalari/', ad: 'SGK idari para cezaları' },
      { yol: '/sgk-isveren-rehberi/sgk-kontrol-listesi/', ad: 'SGK kontrol listesi' },
      { yol: '/sgk-isveren-rehberi/sgk-rehberi/', ad: 'SGK rehberi: temel bilgiler' },
    ],
  },
];

export const danismanlik = [
  {
    yol: '/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/',
    ad: 'İş ve Sosyal Güvenlik Hukuku',
    ozet: 'Riskleri önceden bulur. Denetimden uyuşmazlığa kadar süreci birlikte yönetiriz.',
    gorsel: 'is-ve-sosyal-guvenlik-hukuku-danismanligi-800.jpg',
    maddeler: [
      'İş hukuku uyuşmazlıkları', 'Fesih ve ihtar süreçleri', 'Disiplin süreçleri ve kurul', 'İş sözleşmesi tasarımı ve revizyonu',
      'Alt işverenlik ve hizmet alımı', 'Toplu iş sözleşmesi ve sendika süreçleri', 'Sosyal güvenlik uyuşmazlıkları',
      'İşe iade davaları', 'Denetim ve teftiş süreçleri', 'İşyeri yönetmelikleri ve iç mevzuat', 'İş mahkemesi ve arabuluculuk',
    ],
  },
  {
    yol: '/danismanlik/insan-kaynaklari-yonetimi/',
    ad: 'İnsan Kaynakları Yönetimi',
    ozet: 'Organizasyon yapısından performans sistemine kadar İK düzenini kurarız.',
    gorsel: 'insan-kaynaklari-yonetimi-danismanligi-800.jpg',
    maddeler: [
      'Organizasyon yapısı ve kadro planlama', 'İş analizi ve görev tanımı', 'Ücret ve yan haklar', 'Performans değerlendirme sistemi',
      'Kariyer ve yetenek yönetimi', 'Eğitim ve gelişim planlama', 'İşe alım ve yerleştirme', 'Oryantasyon ve işe uyum',
      'Çalışan bağlılığı ve motivasyon', 'İK politikaları ve yönetmelikleri', 'İK süreçlerinin dijitalleşmesi', 'İK denetimi ve mevzuat uyumu',
      'İK raporlama ve analitik', 'Kriz dönemi İK yönetimi', 'İşyeri psikoloğu ve psikososyal destek', 'İşveren markası',
    ],
  },
  {
    yol: '/danismanlik/personel-bulma-ve-ise-alim/',
    ad: 'Personel Bulma ve İşe Alım',
    ozet: 'Mavi yakadan üst yönetime kadar doğru adayı bulur ve yerleştiririz.',
    gorsel: 'personel-bulma-ve-ise-alim-danismanligi-800.jpg',
    maddeler: [
      'İşe alım stratejisi', 'Pozisyon profili ve iş tanımı', 'Aday kaynakları ve havuz', 'Mavi yaka işe alım', 'Beyaz yaka işe alım',
      'Üst düzey (executive) seçim', 'Mülakat ve değerlendirme', 'Psikometrik ve kişilik envanteri', 'Yapay zekâ destekli işe alım',
      'Çeşitlilik ve kapsayıcılık', 'Sektörel işe alım', 'Geçici ve proje bazlı personel', 'Yetenek avcılığı (headhunting)', 'İşe alım süreci denetimi',
    ],
  },
] as const;

// Kaynak: /program-ozellikleri/sektorler/. Sayılar sayfanın kendi beyanıdır.
export const sektorler = [
  { ad: 'Mali müşavirler', cizim: 'grafik', metin: 'Teşvik kaçırma riski azalır. Teşvik kontrolü ofise yeni bir hizmet olur.' },
  { ad: 'İmalat ve sanayi', cizim: 'disli', metin: 'Personel sirkülasyonu yüksektir. Teşvik tutarı büyük olduğu için tek kişi bile önemlidir.' },
  { ad: 'Tekstil', cizim: 'iplik', metin: 'Personel sayısı fazladır. Çıkış ve girişlerde teşvik süresi uzayabilir.' },
  { ad: 'İnşaat', cizim: 'vinc', metin: 'Taşeron çalışan sayısı teşvik hesabını etkiler. Segika bunu hesaba katar.' },
  { ad: 'Perakende', cizim: 'magaza', metin: 'Mağaza sayısı fazladır. Bütün işyerleri tek panelden izlenir.' },
  { ad: 'Konaklama', cizim: 'gunes', metin: 'Yazın personel artar. Simülasyon ve potansiyel teşvik sorgusu işe yarar.' },
  { ad: 'Sağlık', cizim: 'kalp', metin: 'Fiili hizmet bildirimi 29 nolu belge türüyle yapılır. Segika belge türlerini dikkate alır.' },
  { ad: 'Güvenlik ve temizlik', cizim: 'kalkan', metin: 'İşyeri sayısı ve sirkülasyon yüksektir. Tek panel ve bordro entegrasyonu işi kolaylaştırır.' },
] as const;

// Kaynak: https://www.segika.com/duyurular/
export const duyurular = [
  { tarih: '5 Şubat 2026 Perşembe', baslik: 'MYK analizi ve takibi yayında', yol: '/program-ozellikleri/myk-analizi-ve-takibi/' },
  { tarih: '9 Aralık 2025 Salı', baslik: 'Deneme ve iş güvencesi takibi yayında', yol: '/program-ozellikleri/deneme-ve-is-guvencesi-takibi/' },
  { tarih: '5 Kasım 2025 Çarşamba', baslik: 'Tanıtım videoları ve broşür yayında', yol: '/program-ozellikleri/tanitim-videolari-ve-brosur/' },
] as const;

export const videolar = [
  { dosya: 'segika-sgk-otomasyon-programi.webm', kapak: 'sgk-otomasyon-programi-tanitim-videosu-740x416-1.jpg', ad: 'SGK otomasyon programı', mb: 16.1 },
  { dosya: 'segika-sgk-otomatik-saglik-raporu-onaylama.webm', kapak: 'sgk-saglik-raporu-otomatik-onaylama-824x639-1.jpg', ad: 'Otomatik sağlık raporu onaylama', mb: 6.2 },
  { dosya: 'segika-sgk-otomatik-is-kazasi-bildirimi.webm', kapak: 'sgk-is-kazasi-takibi-917x520-1.jpg', ad: 'Otomatik iş kazası bildirimi', mb: 3.0 },
  { dosya: 'segika-otomatik-kimlik-bildirimi.webm', kapak: 'sgk-otomatik-kimlik-bildirimi-1000x528-1.jpg', ad: 'Otomatik kimlik bildirimi', mb: 5.2 },
  { dosya: 'segika-otomatik-iskur-is-gucu-cizelgesi-bildirimi.webm', kapak: 'sgk-iskur-isgucu-cizelgesi-raporu-1000x815-1.jpg', ad: 'Otomatik İŞKUR işgücü çizelgesi bildirimi', mb: 2.0 },
  { dosya: 'segika-mesleki-yeterlilik-kurumu-analizi-ve-takibi.webm', kapak: 'segika-mesleki-yeterlilik-kurumu-belge-sorgulama-1403x848-1.jpg', ad: 'MYK analizi ve takibi', mb: 5.5 },
  { dosya: 'segika-deneme-suresi-ve-is-guvencesi-takibi.webm', kapak: 'sgk-deneme-suresi-takibi-ve-is-guvencesi-takibi-950x643-1.jpg', ad: 'Deneme süresi ve iş güvencesi takibi', mb: 6.6 },
] as const;
