# Blog ve wiki içerik planı

Bu plan 1 Aralık 2026 Salı günü yazıldı. Plan, programatik SEO için blog ve wiki yapısını anlatır.

## Amaç

Segika bir SGK yazılımıdır. Ama okur arama motoruna "Segika" yazmaz. Okur kendi sorusunu yazar. Örneğin "yıllık izin kaç gün" ya da "işten çıkış kodu 04" yazar.

Blog ve wiki bu sorulara cevap verir. Okur cevabı Segika sitesinde bulur. Böylece Segika'yı tanır.

Örnekler:

- Paraşüt bir muhasebe yazılımıdır. Blogunda "şirket nasıl kurulur" anlatır.
- iyzico bir ödeme şirketidir. E-ticaret sitesinde zorunlu sayfaları anlatır.

Bizim blog da Segika'yı satmaz. Okurun işini kolaylaştırır.

## Hedef kitle

### 1. İşveren ve KOBİ sahibi

- İlk çalışanını alır ya da az sayıda çalışanı vardır.
- İK bölümü yoktur. İşleri kendisi ya da mali müşaviri yürütür.
- En büyük korkusu ceza almaktır.
- Şu soruyu arar: "Ne zaman, neyi, nereye bildirmeliyim?"

### 2. İK ve bordro çalışanı

- Her ay aynı işleri yapar: giriş, çıkış, izin, bordro ve rapor.
- Kod ve süre gibi kesin bilgiye ihtiyaç duyar.
- Şu soruyu arar: "Bu durumda hangi kodu seçmeliyim?"

### 3. Mali müşavir

- Birçok müşterinin SGK ve bordro işini yürütür.
- Zamanı kısıtlıdır. Kontrol listesi ve takvim ister.
- Şu soruyu arar: "Bu ay hangi müşteride ne eksik?"

### 4. Girişimci

- Şirket kurmayı ve işveren olmayı düşünür.
- Kuruluş, vergi ve ilk çalışan konularında soru sorar.
- Şu soruyu arar: "Şahıs şirketi mi, limited şirket mi kurmalıyım?"

## Okura dolaylı yoldan ulaşmak

Okur Segika'yı aramaz. Okur bir sorunu arar. Bu yüzden içerik sorunun etrafında kurulur.

1. Okur bir soru arar. Örneğin "işten ayrılış bildirgesi süresi".
2. Blog yazısı soruyu kısa ve kaynaklı cevaplar.
3. Yazının içinde wiki terimlerine bağlantı vardır. Örneğin "işten çıkış kodu 03".
4. Yazının sonunda konuyla ilgili diğer yazılar vardır.
5. En altta Segika'nın kısa daveti vardır. Davet satış dili kullanmaz.

## Sayfa yapısı

| Sayfa | Adres | Görev |
|---|---|---|
| Blog ana sayfası | `/blog/` | Okur kapıları, kategoriler ve seçme yazılar |
| Blog listesi | `/blog/tum-yazilar/` | Süzgeçli liste: kategori, okur, arama ve sıralama |
| Blog kategorisi | `/blog/kategori/<kod>/` | Kategorinin bütün yazıları |
| Blog yazısı | `/blog/<slug>/` | İçindekiler, bölümler, SSS ve kaynaklar |
| Wiki ana sayfası | `/wiki/` | Kategoriler, kod tabloları ve A'dan Z'ye terimler |
| Wiki listesi | `/wiki/tum-maddeler/` | Süzgeçli liste: kategori, baş harf ve arama |
| Wiki kategorisi | `/wiki/kategori/<kod>/` | Kategorinin bütün maddeleri |
| Wiki maddesi | `/wiki/<slug>/` | Kısa tanım, ayrıntı, ilgili maddeler ve sıralı gezinme |

Süzgeç seçimi adres satırına yazılır. Böylece süzülmüş liste paylaşılabilir. Örnek: `/blog/tum-yazilar/?kitle=mali-musavir`.

Her yazı ve madde yapısal veri taşır. Blog yazısında `Article`, `BreadcrumbList` ve `FAQPage` vardır. Wiki maddesinde `DefinedTerm` vardır. Site haritası derlemede kendiliğinden üretilir.

## Blog kategorileri

1. İşveren olmak ve şirket kurmak
2. İşe alım ve işe giriş
3. Bordro ve ücret
4. İzinler ve çalışma süreleri
5. İşten çıkış ve tazminat
6. SGK bildirimleri ve süreleri
7. Teşvikler ve devlet destekleri
8. İş sağlığı ve güvenliği
9. KVKK ve özlük dosyası
10. Zorunlu belgeler ve kayıtlar. Bu kategori iyzico örneğine benzer. Her yazı bir zorunlu belgeyi, kuralını ve nedenini anlatır.
11. Mali müşavirler için
12. İK'da düzen ve verimlilik

## Wiki kategorileri

Wiki iki tür madde içerir.

**Kod maddeleri.** Bunlar programatik SEO'nun çekirdeğidir. Her kod ayrı bir sayfadır. Okur kodu doğrudan arar.

- SGK işten çıkış kodları
- Eksik gün nedeni kodları
- SGK belge türleri

**Terim maddeleri.** Her terim kısa bir tanım ve ayrıntı içerir.

- SGK terimleri
- Bordro terimleri
- İş hukuku terimleri
- Şirket ve vergi terimleri
- İş sağlığı ve güvenliği terimleri

## Yazım ve doğruluk kuralları

Kurallar `docs/icerik-yazim-brifi.md` dosyasındadır. Önemli olanlar şunlardır:

- Her madde en az 100 kelimedir.
- Her maddede en az bir resmî kaynak vardır. Kaynak adresi `gov.tr` ile biter.
- Para tutarı yazılmaz. Tutarlar her yıl değişir.
- Bilgi uydurulmaz. Doğrulanamayan bilgi yazılmaz.
- Her sayfanın altında bilgi notu vardır. Not, metnin hukuki görüş olmadığını söyler.

`scripts/icerik-denetimi.mjs` betiği bu kuralları denetler. Betik `npm run check` içinde ve CI'da çalışır.

## Görseller

Görseller StockSnap kaynağındandır. Lisansları CC0'dır. Kaynak bilgisi `src/data/stok-gorseller.json` dosyasındadır. Her blog kategorisinde üç görsel vardır. Yazılar bu görselleri sırayla kullanır. Her wiki kategorisinde bir görsel vardır.

## Sonraki içerik fırsatları

Sitede henüz olmayan ama okura yarayacak içerikler şunlardır.

1. **Hesaplayıcılar.** Kıdem tazminatı, ihbar süresi, yıllık izin günü ve brütten nete hesaplayıcı. Her hesaplayıcı ayrı bir sayfa olur. Bu sayfalar çok aranır.
2. **Aylık işveren takvimi.** Her ay için bildirim ve beyan günleri. Örnek: "Ocak 2027 işveren takvimi". Her ay yeni bir sayfa olur.
3. **Sektör sayfaları.** Örneğin inşaat, otel, fabrika ve perakende için işveren yükümlülükleri. Tehlike sınıfı ve sık görülen bildirimler sektöre göre değişir.
4. **Belge şablonları.** İstifa dilekçesi, fesih bildirimi, ibraname, izin formu ve aydınlatma metni örnekleri. Şablonlar hukukçu onayından sonra yayımlanmalıdır.
5. **Kontrol listeleri.** İşe giriş, işten çıkış, denetim hazırlığı ve yıl sonu listeleri. Listeler yazdırılabilir olmalıdır.
6. **Mevzuat değişiklik notları.** Örneğin 1 Mayıs 2026 Cuma günü doğum izni ve babalık izni değişti. Her değişiklik kısa bir notla anlatılabilir.
7. **Sık hata sayfaları.** Örneğin "en sık yapılan 10 bordro hatası". Okurlar bu tür listeleri paylaşır.

Bu fırsatlar için tutar ve tarih gibi bilgiler her yıl güncellenmelidir. Güncelleme sorumlusu belirlenmeden yayımlanmamalıdır.

## Bilinen sınırlar

- İçerik bir uzman tarafından gözden geçirilmedi. Yazan ajanlar her bilgiyi resmî kaynakla karşılaştırdı. Yine de yayından önce bir iş hukuku uzmanının okuması önerilir.
- Metinler gerçek okurla denenmedi.
- GitHub Pages alt klasörde çalışır. Bu yüzden `robots.txt` dosyası arama motorlarınca okunmaz. Site segika.com adresine taşınınca dosya çalışır.
