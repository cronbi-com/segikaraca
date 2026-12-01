# Kaynaklar ve doğrulama notları

Bu not 1 Aralık 2026 Salı günü yazıldı.

## 1. Kaynaklar

1. **segika.com.** Site 1 Aralık 2026 Salı günü okundu. Site haritasındaki 63 adresin hepsi indirildi. Ana sayfa da indirildi.
2. **segika.com fiyat betiği.** Fiyat sayfasındaki betik 25 ile 500 çalışan arası 7 basamak içerir. Fiyatlar bu betikten alındı.
3. **segika.com görselleri.** Program ekran görüntüleri, 7 tanıtım videosu ve PDF broşür segika.com’dan alındı.
4. **Ekip taslakları.** Dört çevrimiçi taslak ve bir HTML dosyası incelendi. Taslaklardaki sayı ve iddia siteye alınmadı. Yalnız tasarım fikirleri kullanıldı.
5. **19ekim deposu.** İş ortaklığı sayfasındaki oranlar `brosur/segika/metin.md` dosyasından geldi. Bu dosya 25 Kasım 2026 Çarşamba günkü sürümdür.

## 2. Kullanıcı kararları

Bu kararlar 1 Aralık 2026 Salı günü verildi.

1. Kod MIT lisanslıdır. İçerik CC BY 4.0 lisanslıdır.
2. Fiyat kaydırıcısı 25 çalışandan 10.000 çalışana kadar gider. Aralar büyüdükçe genişler. Fiyatlar segika.com’dan gelir.
3. Form veriyi ileride uzak bir PHP sunucusuna gönderecek. Sunucu adresi şimdilik boştur.
4. Reklamlar için iki ayrı karşılama sayfası var: teşvik ve otomasyon.
5. İş ortaklığı için kısa bir sayfa var.

## 3. Taslaklardan alınan tasarım fikirleri

Kullanıcı hangi parçayı beğendiğini yazdı. Uygulama şöyledir:

| Beğenilen parça | Sitedeki karşılığı |
|---|---|
| Ürün kartları (daha az yer kaplasın) | Ürün grubu sayfalarında sıkı özellik kartları |
| Cesur karşılama alanı | Ana sayfa ve karşılama sayfalarında büyük başlık |
| Fare ile değişen sekmeler | `UrunSekmeleri`: masaüstünde üzerine gelince değişir |
| Telefonda kaydırınca değişen sekmeler | `UrunSekmeleri`: telefonda kaydırınca değişir |
| Hareketli marka kenarı | `.kenar-canli`: yeşil, turkuaz ve mavi |
| Yönetici paneli bileşenleri | `YoneticiPaneli`: maskeli adlar ve durum rozetleri |
| Yatay akordeon | `SektorAkordeonu`: uydurma müşteri yorumu yok |
| İki sıralı logo şeridi | `LogoSeridi`: firma adları yazıyla |
| Hareketli çizgi çizimleri | `CizgiSekil` ve `AdimBantlari` |
| Fiyat kartları ve tablo alt alta | Fiyat sayfası: önce kartlar, sonra tablo |
| Kolay fiyat kaydırıcısı | Büyük düğmeler ve kaydırıcı birlikte |
| Modül matrisi, danışmanlık kartları, alt bilgi, adım listesi | `ModulMatrisi`, `DanismanlikKartlari`, `AltBilgi`, `Adimlar` |

## 4. Bilerek siteye alınmayanlar

- Taslaklardaki müşteri yorumları uydurmadır. Siteye alınmadı.
- “Türkiye’nin en büyük işlem hacmi” sözünün kaynağı yoktur. Siteye alınmadı.
- Eski sitenin çerez metni WordPress ve ölçüm araçlarını anlatıyordu. Yeni sitede bu araçlar yoktur. Çerez sayfası yeniden yazıldı.
- Firma logoları kullanılmadı. Firma adları yazıyla gösterildi.

## 5. Segika’nın doğrulaması gereken çelişkiler

Bu çelişkiler eski segika.com sayfalarındadır. Sitede ilgili sayfada “Doğrulama notu” görünür.

1. Sigortalı bildirimi bir sayfada “işe başladığı gün”, başka sayfada “1 gün önce” yazar.
2. Denetimi engelleme cezası üç sayfada üç farklıdır: 5, 10 ve 15 asgari ücret.
3. Sigortasız çalıştırmanın maliyeti bir sayfada 10 kat, başka sayfada 11 kat yazar.
4. 6111 teşvikinin sayfası 31.12.2020 tarihini anar. Teşvik hesaplama sayfası teşviki yürürlükte sayar.
5. 5746 teşvikinin sayfası 31.12.2023 tarihini anar. Teşvik hesaplama sayfası teşviki yürürlükte sayar.
6. İş yeri sicil numarası için geçici işyerine iki farklı kod yazar: 3 ve 4.
7. İletişim sayfası İstoç, Bağcılar adresini yazar. Kullanım koşulları ve eski çerez metni Şişli adresini yazar. Sitede İstoç adresi kullanıldı.
8. Eski çerez metninde e-posta “sgk@ex.comturksab.com” yazıyordu. Bu yazım hatası “sgk@turksab.com” olarak düzeltildi.
9. Fiyat: segika.com 100 çalışan için 4.800, 4.150 ve 6.850 TL yazar. 19ekim belgelerindeki 100 çalışan fiyatı farklıdır: 6.250, 5.400 ve 8.900 TL. Sitede kullanıcının kararıyla segika.com fiyatı kullanıldı.
10. Hakkımızda sayfası her ay 20.000’den fazla kimlik bildirimi der. Ana sayfa her ay 6.000’den fazla personel kimlik bildirimi der. Sitede ana sayfadaki sayı kullanıldı.
11. Sayılar Temmuz 2025 verisidir. Sitede bu tarih her sayının altında yazar.

## 6. Eski adreslerin karşılığı

`docs/eski-adresler.txt` dosyasında segika.com’un 63 adresi vardır. `npm run baglanti` komutu her adresin yeni sitede açıldığını denetler. Eski adreslerin bazıları yönlendirmedir:

- `/blog/` ve `/kategori/duyurular/` adresleri `/duyurular/` adresine gider.
- `/gizlilik/` adresi `/kurallar/gizlilik-politikasi/` adresine gider.
- `/cerez-politikasi-ab/` adresi `/kurallar/cerez-ayarlari/` adresine gider.
- `/hizmetler/...` adresleri `/danismanlik/...` adreslerine gider.
- `/kategori/program-ozellikleri/` adresi ana sayfadaki ürün bölümüne gider.

## 7. Yapılan denetimler

Denetim sonuçları yayından sonra bu bölüme yazılır.
