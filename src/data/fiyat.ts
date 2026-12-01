// Fiyatlar. Kaynak: https://www.segika.com/program-ozellikleri/fiyatlandirma/
// Sayfanın kendi fiyat betiği 1 Aralık 2026 Salı günü okundu.
// Betikte 25 ile 500 çalışan arası 7 basamak vardır. 500 üstü için Segika teklif verir.
// Fiyatlar aylıktır. Kaynakta KDV durumu yazmıyor.

export type PaketKodu = 'otomasyon' | 'tesvik' | 'tesvikOtomasyon';

export const fiyatBasamaklari = [25, 50, 100, 200, 300, 400, 500] as const;

export const fiyatlar: Record<PaketKodu, number[]> = {
  tesvik: [1850, 3000, 4800, 7300, 9600, 10750, 11850],
  otomasyon: [1600, 2550, 4150, 6250, 8200, 9200, 10150],
  tesvikOtomasyon: [2600, 4250, 6850, 10400, 13650, 15300, 16900],
};

// Kaydırıcının durakları. Aralar büyüdükçe genişler (uzun kuyruk).
// Kullanıcı kararıyla kaydırıcı 100 çalışandan başlar (1 Aralık 2026 Salı).
// 25 ve 50 çalışan fiyatları kaynakla uyum için veride kalır. Sayfada gösterilmez.
// 500 üstündeki duraklarda fiyat yazmaz. Segika teklif verir.
export const kaydiriciDuraklari = [
  100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000, 7500, 10000,
] as const;

// Sayfada gösterilen ilk basamak: 100 çalışan.
export const ilkBasamak = fiyatBasamaklari.indexOf(100);

export const fiyatBul = (paket: PaketKodu, calisan: number): number | null => {
  const i = fiyatBasamaklari.findIndex((b) => calisan <= b);
  return i === -1 ? null : fiyatlar[paket][i];
};

export const paketler: {
  kod: PaketKodu;
  ad: string;
  ozet: string;
  maddeler: string[];
  oneri?: boolean;
}[] = [
  {
    kod: 'otomasyon',
    ad: 'SGK Otomasyon',
    ozet: 'Her ay tekrarlanan bildirimleri Segika yapar.',
    maddeler: [
      'SGK yardımcı araçlar',
      'SGK vizite sistemi',
      'Emniyet ve Jandarma kimlik bildirimi',
      'İŞKUR işgücü çizelgesi ve bildirimi',
      'MYK belge sorgulama ve işyeri analizi',
      'İK raporları ve araçları',
    ],
  },
  {
    kod: 'tesvik',
    ad: 'SGK Teşvik',
    ozet: 'Teşvik hesabını ve raporlarını Segika hazırlar.',
    maddeler: [
      'SGK teşvik hesaplama',
      'Teşvik raporları ve teşvikli personel listesi',
      'Hatalı ve potansiyel teşvik sorgulama',
      'Teşvik simülasyonu',
      'Yatırım teşvik belgesi',
    ],
  },
  {
    kod: 'tesvikOtomasyon',
    ad: 'SGK Teşvik ve Otomasyon',
    ozet: 'İki paketin hepsi ve bordro entegrasyonları.',
    maddeler: [
      'SGK Teşvik paketinin tamamı',
      'SGK Otomasyon paketinin tamamı',
      'Toplu SGK teşvik sorgulama',
      'Luca, Mikro, ETA ve özel entegrasyon',
    ],
    oneri: true,
  },
];

// Karşılaştırma tablosu. Kaynak: segika.com fiyat sayfasındaki paket içerikleri.
export const karsilastirma: {
  grup: string;
  satirlar: { ad: string; alt?: string; var: PaketKodu[] }[];
}[] = [
  {
    grup: 'Teşvik',
    satirlar: [
      { ad: 'SGK teşvik hesaplama ve raporları', alt: 'Teşvikli personel listesi, simülasyon, yatırım belgesi', var: ['tesvik', 'tesvikOtomasyon'] },
      { ad: 'Hatalı ve potansiyel teşvik sorgulama', var: ['tesvik', 'tesvikOtomasyon'] },
      { ad: 'Toplu SGK teşvik sorgulama', var: ['tesvikOtomasyon'] },
    ],
  },
  {
    grup: 'SGK otomasyonu',
    satirlar: [
      { ad: 'SGK yardımcı araçlar', alt: 'Tahakkuk, hizmet listesi, borç, emanet, e-borcu yoktur, müfredat kartı, asgari ücret desteği', var: ['otomasyon', 'tesvikOtomasyon'] },
      { ad: 'SGK vizite sistemi', alt: 'Sağlık raporu takibi ve otomatik onay, iş kazası takibi, mahsuplaşma onayı ve raporu', var: ['otomasyon', 'tesvikOtomasyon'] },
      { ad: 'Emniyet ve Jandarma kimlik bildirimi', var: ['otomasyon', 'tesvikOtomasyon'] },
      { ad: 'İŞKUR işgücü çizelgesi ve otomatik bildirimi', var: ['otomasyon', 'tesvikOtomasyon'] },
      { ad: 'MYK belge sorgulama ve işyeri analizi', var: ['otomasyon', 'tesvikOtomasyon'] },
      { ad: 'İK raporları ve araçları', alt: 'Aktif çalışanlar, turnover, demografi, deneme süresi, maaş ve tazminat hesabı', var: ['otomasyon', 'tesvikOtomasyon'] },
    ],
  },
  {
    grup: 'Entegrasyon',
    satirlar: [{ ad: 'Luca, Mikro, ETA ve özel entegrasyon', var: ['tesvikOtomasyon'] }],
  },
];

export const tl = (n: number) => `${n.toLocaleString('tr-TR')} TL`;
