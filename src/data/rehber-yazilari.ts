// Özetler ve konu bağlantıları, segika.com SGK İşveren Rehberi yazılarının 3 Aralık 2026 karşılaştırmasına dayanır.
export type RehberYaziBilgisi = {
  ozet: string;
  ilgili: string[];
};

const yazilar: Record<string, RehberYaziBilgisi> = {
  'alt-isverenle-calismak': {
    ozet: 'Alt işverenle çalışırken SGK tescilinin nasıl ele alındığını ve asıl işverenle alt işverenin ortak sorumluluklarını inceleyin.',
    ilgili: ['is-yerini-bildirme-yukumlulugu', 'gecici-is-devri', 'sgk-kontrol-listesi'],
  },
  'gecici-is-devri': {
    ozet: 'Geçici iş ilişkisinde çalışanı devreden ve geçici olarak çalıştıran işverenlerin SGK sorumluluklarını inceleyin.',
    ilgili: ['alt-isverenle-calismak', 'sigortaliyi-bildirme-yukumlulugu', 'sigorta-primleri-odeme-yukumlulugu'],
  },
  'hastalik-ve-gecici-is-goremezlik': {
    ozet: 'Sağlık raporu, geçici iş göremezlik ödeneği ve raporlu çalışanın durumuna ilişkin işveren bildirimlerini inceleyin.',
    ilgili: ['is-kazasi-ve-meslek-hastaligi', 'sgk-kontrol-listesi', 'sgk-idari-para-cezalari'],
  },
  'is-kazasi-ve-meslek-hastaligi': {
    ozet: 'İş kazası veya meslek hastalığı halinde işverenin bildirim ve sigortalıya yardım yükümlülüklerini inceleyin.',
    ilgili: ['hastalik-ve-gecici-is-goremezlik', 'is-yeri-denetim-nedenleri', 'sgk-idari-para-cezalari'],
  },
  'is-yeri-denetim-nedenleri': {
    ozet: 'İş kazası ve meslek hastalığı, kayıt dışı istihdam ve sigorta suistimali gibi SGK iş yeri denetimi nedenlerini inceleyin.',
    ilgili: ['is-yeri-denetimi', 'is-yeri-denetim-sekilleri', 'is-yeri-denetim-sonuclarina-itiraz'],
  },
  'is-yeri-denetim-sekilleri': {
    ozet: 'Fiili denetim, kayıtların incelenmesi, kayıt ibrazı ve asgari işçilik uygulaması gibi SGK denetim aşamalarını inceleyin.',
    ilgili: ['is-yeri-denetim-nedenleri', 'is-yeri-denetim-sonuclarina-itiraz', 'sgk-kontrol-listesi'],
  },
  'is-yeri-denetim-sonuclarina-itiraz': {
    ozet: 'SGK denetimi sonucunda bildirilen prim borçları ve idari para cezalarına ilişkin itiraz yollarını inceleyin.',
    ilgili: ['is-yeri-denetim-sekilleri', 'sigorta-primleri-odeme-yukumlulugu', 'sgk-idari-para-cezalari'],
  },
  'is-yeri-denetimi': {
    ozet: 'İş yerini ve iş yeri kayıtlarını kimlerin denetleyebildiğini, denetimin kapsamını ve işverenin rolünü inceleyin.',
    ilgili: ['is-yeri-denetim-nedenleri', 'is-yeri-denetim-sekilleri', 'is-yeri-denetim-sonuclarina-itiraz'],
  },
  'is-yerini-bildirme-yukumlulugu': {
    ozet: 'SGK iş yeri bildirgesini, iş yeri tescili ve sicil numarasını, ayrıca inşaat iş yerlerine ilişkin başlıkları inceleyin.',
    ilgili: ['sigortaliyi-bildirme-yukumlulugu', 'alt-isverenle-calismak', 'sgk-kontrol-listesi'],
  },
  'sgk-idari-para-cezalari': {
    ozet: 'SGK idari para cezalarının hangi bildirim, kayıt ve denetim yükümlülükleriyle ilişkili olduğunu inceleyin.',
    ilgili: ['sgk-kontrol-listesi', 'is-yeri-denetim-sonuclarina-itiraz', 'is-yeri-denetimi'],
  },
  'sgk-kontrol-listesi': {
    ozet: 'İş yeri tescili, sigortalı bildirimleri, primler, iş kazası ve denetim kayıtlarını SGK kontrol listesiyle gözden geçirin.',
    ilgili: ['sgk-rehberi', 'sigortaliyi-bildirme-yukumlulugu', 'sgk-idari-para-cezalari'],
  },
  'sgk-rehberi': {
    ozet: 'İşverenin temel SGK yükümlülüklerini, teşvik ve destekleri, ayrıca iş yeri denetimlerini bir arada inceleyin.',
    ilgili: ['sgk-kontrol-listesi', 'is-yerini-bildirme-yukumlulugu', 'is-yeri-denetimi'],
  },
  'sigorta-primleri-odeme-yukumlulugu': {
    ozet: 'Sigorta primi ödeme yükümlülüğünü, prim oranlarının ele alındığı başlıkları ve prim borçlarına ilişkin süreci inceleyin.',
    ilgili: ['sigortaliyi-bildirme-yukumlulugu', 'is-yeri-denetim-sonuclarina-itiraz', 'sgk-idari-para-cezalari'],
  },
  'sigortalinin-isten-ayrilmasi': {
    ozet: 'Sigortalının işten ayrılış bildirgesini, işten çıkış kodlarını ve bu süreçteki işveren yükümlülüklerini inceleyin.',
    ilgili: ['sigortaliyi-bildirme-yukumlulugu', 'sigorta-primleri-odeme-yukumlulugu', 'sgk-kontrol-listesi'],
  },
  'sigortaliyi-bildirme-yukumlulugu': {
    ozet: 'Sigortalı işe giriş bildirgesini, sigortalıyı bildirme yükümlülüğünü ve yabancıların çalışma iznine ilişkin başlıkları inceleyin.',
    ilgili: ['is-yerini-bildirme-yukumlulugu', 'sigortalinin-isten-ayrilmasi', 'sgk-idari-para-cezalari'],
  },
};

export const rehberYaziBilgileri: Partial<Record<string, RehberYaziBilgisi>> = Object.fromEntries(
  Object.entries(yazilar).map(([slug, bilgi]) => [`/sgk-isveren-rehberi/${slug}/`, bilgi]),
);
