# Kaynaklar ve doğrulama notları

Bu not 1 Aralık 2026 Salı günü yazıldı.

## 1. Kaynaklar

1. **segika.com.** Site 1 Aralık 2026 Salı günü okundu. Site haritasındaki 63 adresin hepsi indirildi. Ana sayfa da indirildi.
2. **segika.com fiyat betiği.** Fiyat sayfasındaki betik 25 ile 500 çalışan arası 7 basamak içerir. Fiyatlar bu betikten alındı.
3. **segika.com görselleri.** Program ekran görüntüleri, 7 tanıtım videosu ve PDF broşür segika.com’dan alındı.
4. **Ekip taslakları.** Dört çevrimiçi taslak ve bir HTML dosyası incelendi. Taslaklardaki sayı ve iddia siteye alınmadı. Yalnız tasarım fikirleri kullanıldı.
5. **19ekim deposu.** İş ortaklığı ve kariyer sayfaları bu depodan gelir. Kullanılan dosyalar şunlardır:
   - `src/data/satisOrtakligi.ts`: rol kartları
   - `src/data/politikalar/segika/` klasöründeki `cozum.ts`, `tavsiye.ts`, `elci.ts`, `kadrolu.ts` ve `oncu.ts`: görev, sınır ve adımlar
   - `brosur/segika/metin.md`: Segika’nın taahhütleri
   Bütün veriler `src/data/ortaklik.ts` dosyasında toplanır.

## 2. Kullanıcı kararları

Bu kararlar 1 Aralık 2026 Salı günü verildi.

1. Kod MIT lisanslıdır. İçerik CC BY 4.0 lisanslıdır.
2. Fiyat kaydırıcısı 25 çalışandan 10.000 çalışana kadar gider. Aralar büyüdükçe genişler. Fiyatlar segika.com’dan gelir.
3. Form veriyi ileride uzak bir PHP sunucusuna gönderecek. Sunucu adresi şimdilik boştur.
4. Reklamlar için iki ayrı karşılama sayfası var: teşvik ve otomasyon.
5. İş ortaklığı için bir ana sayfa ve üç yol sayfası var: çözüm ortağı, arkadaşını getir ve marka elçisi. Ayrıca kariyer sayfası var.
6. Mali müşavir ve İK ortaklarına komisyon ya da kazanç sözü yazılmaz. `cozum.ts` bunu hukuki inceleme bitene kadar yasaklar. Sayfada bunun yerine şu cümle yazar: “Ortaklık modeli meslek kurallarınıza uygunluk incelendikten sonra yazılı bildirilir.” Bu kuralı `tests/erisim.spec.ts` denetler.
7. Marka elçisi sayfasında “Reklam” etiketinin zorunlu olduğu yazar. Elçinin komisyon oranı sayfada yazmaz. Oranı pazarlama sorumlusu yazılı bildirir.
8. Ortaklık el kitapçığı ve sunumu siteye konmadı. Bu belgeler çözüm ortağına oran yazar.
9. CRM masası siteye konmadı. Bu rol ekip içi bir çalışma yöntemidir.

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

Denetimler 1 Aralık 2026 Salı günü yapıldı.

| Denetim | Komut | Sonuç |
|---|---|---|
| Tip denetimi | `astro check` | pass: 0 hata, 0 uyarı |
| Arayüz kapısı | `node scripts/ui-kapisi.mjs` | pass |
| Birim testleri | `npm run birim` | pass: 11 test |
| Bağlantı ve eski adres | `npm run baglanti` | pass: 76 sayfa, kırık bağlantı yok, 63 eski adresin hepsi açılıyor |
| Tarayıcı testleri | `npx playwright test` | pass: 190 test |
| Canlı site, 320 px | Chromium ile 75 canlı sayfa | pass: hepsi 200 döndü, yatay taşma yok |
| Yalın Türkçe | `yalin-turkce-denetim.mjs` | pass: 0 hata, uyarılar incelendi |
| Bağımsız inceleme | `standards-reviewer` | 16 bulgu, aşağıdaki bölüme bakın |

Tarayıcı testleri şu profillerde çalıştı:

- Chromium masaüstü, 1366 px genişlik
- WebKit masaüstü, 1366 px genişlik
- Chromium telefon (Pixel 7 öykünmesi)
- WebKit telefon (iPhone 14 öykünmesi)

Masaüstü profilleri ayrıca 320, 360, 375 ve 390 px genişlikte denendi. Firefox kullanıcı kararıyla çalıştırılmadı.

Çalıştırılmayanlar:

- Gerçek iPhone ve Android cihaz: not_run
- Gerçek okur denemesi: not_run

## 8. Bağımsız incelemenin bulguları

İncelemeyi uygulayıcıdan ayrı bir ajan yaptı. Düzeltilen bulgular şunlardır. Her biri için önce başarısız olan test yazıldı. Testler `tests/erisim.spec.ts` dosyasındadır.

1. Telefon menüsü başlığın içine sıkışabiliyordu. Bulanık zemin ayrı katmana taşındı.
2. Menü açıkken odak sayfaya kaçıyordu. Menü dışı artık `inert` olur. Odak ilk öğeye gider. Escape menüyü kapatır ve odağı düğmeye döndürür.
3. Kapalı alt menüdeki bağlantılar odak alıyordu. Kapalı panel artık gizlidir.
4. Masaüstünde fareyle açılan menü tıklayınca kapanıyordu. Artık açık kalır.
5. Odak çizgisi yuvarlak düğmede eğri çiziliyordu. Odaklı öğenin alt köşeleri radiussuz olur. Koyu zeminde açık renk odak çizgisi kullanılır.
6. İçeriğe geç bağlantısı bütün metnin altını çizebiliyordu. Düzeltildi.
7. Fiyat adım düğmesi uçta odağı kaybediyordu. `disabled` yerine `aria-disabled` kullanıldı.
8. Telefonda sekme düğmeleri geçersiz `aria-selected` taşıyordu. Telefonda `aria-current` kullanılır.
9. Döngülü hareketi durdurmanın yolu yoktu. “Hareketi durdur” düğmesi eklendi. Kullanıcı bu düğmeyi sonra kaldırttı. Ayrıntı `docs/erisilebilirlik.md` dosyasındadır.
10. Ayrıca şu küçük bulgular düzeltildi: eksik `id`, akordeonun gizli metni, yapışık düğmenin odak alması, üç kez okunan fiyat, azaltılmış harekette sıra gecikmesi, betik yüklenmezse gizli kalan içerik ve alt menüde eksik `aria-current`.

## 9. Entegrasyon logoları

Logolar 1 Aralık 2026 Salı günü ekip taslağından alındı. Taslağın adresi şudur: https://ahmeetseker.github.io/segika-onizleme/v2/assets/int/

| Marka | Dosya | Segika ile bağı | Bağın kaynağı |
|---|---|---|---|
| Luca | `luca.png` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Logo | `logo.svg` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Mikro | `mikro.svg` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| ETA | `eta.png` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Zirve | `zirve.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| Orca | `orca.png` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| SAP | `sap.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| Canias | `canias.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |

Lisans durumu şöyledir:

- Bu logolar markalarının sahiplerine aittir. Açık lisanslı değildir.
- Sitede logolar yalnız uyumluluğu göstermek için kullanılır. Şeridin altında bu not yazar.
- Logoların özgün kaynağını taslağın yazarı bildirmedi. Segika, logoları markaların kendi basın kitinden almak isteyebilir.
- “Web API”, “Özel entegrasyon” ve “XML, TXT ve XLS dosyası” marka değildir. Bunlar için sade bir simge kullanıldı.
- Eski şeritte “Excel” yazıyordu. Kaynaklar Excel’i entegrasyon olarak anmaz. Kaynak yalnız dosyanın Excel olarak indirildiğini yazar. Bu yüzden Excel şeritten çıktı. Yerine dosya türleri yazıldı.

## 10. 1 Aralık 2026 Salı günkü ek kararlar

1. Ana yazı tipi Roboto oldu. Roboto siteden sunulur. Lisansı SIL Open Font License 1.1’dir ve `docs/lisanslar/` klasöründedir. Etiketlerdeki sabit genişlikli sistem yazısı özel yazı tipidir ve korundu.
2. Logodaki yeşil noktadan ve yazıdan kendiliğinden dalga yayılır. Dalga 2,4 saniyede bir tekrarlanır. Noktanın dalgası 0,7, yazının dalgası 0,3 opaklıkla başlar.
3. Vurgu renk geçişi tek bir tokendır: `--gecis-acik` ve `--gecis-koyu`. Kontrast `scripts/gecis-kontrast.mjs` ile ölçüldü. Açık zeminde en düşük oran 4,54:1, koyu zeminde 6,48:1 çıktı.
4. Fiyat kaydırıcısı 100 çalışandan başlar. 25 ve 50 çalışan fiyatları veride kaldı, sayfada gösterilmez.
5. 100 çalışan fiyatında iki kaynak farklıdır. segika.com 4.800, 4.150 ve 6.850 TL yazar. 19ekim deposu 6.250, 5.400 ve 8.900 TL yazar. Sitede segika.com fiyatı duruyor. Karar kullanıcıya bırakıldı.

## 11. 1 Aralık 2026 Salı günkü ikinci ek kararlar

1. Sitede 100 çalışandan az çalışanlı veri ve örnek yoktur. Değiştirilen yerler şunlardır:
   - Fiyat verisinden 25 ve 50 çalışan basamakları çıktı.
   - Formdaki çalışan sayısı seçenekleri “100’e kadar, 101–500, 501–2.000, 2.000’den fazla” oldu.
   - Eski fiyat sayfasının aktarılan metni silindi. Bu metinde “25 çalışan” yazıyordu ve sitede gösterilmiyordu.
   - Birim testlerindeki örnek değerler güncellendi.
2. Şu mevzuat eşikleri bilerek yerinde bırakıldı:
   - İŞKUR işgücü çizelgesi: özel sektörde 50 ve üstü çalışan, kamuda 1 ve üstü çalışan.
   - KOSGEB desteği: aynı anda 2 kişi yararlanabilir.
3. Rehber, teşvik, danışmanlık, özellik ve yasal sayfalarda bölümler akordeon oldu. “Bu sayfada” listesi kalktı. Eski `#b-N` adresleri ilgili bölümü açar.
4. Yarıçaplar eş merkezli sisteme bağlandı. Ayrıntı `AGENTS.md` dosyasındadır.
5. İş ortaklığı sayfasındaki adım bölümü seçili adımın ayrıntısını gösterir. Seçili adım koyu zeminle ve “Seçili adım” yazısıyla işaretlidir.
6. Alt bilgi dört katman oldu. Yeni katmanlar iş ortaklığı kartları ve kurumsal bilgilerdir. Çalışma saatleri hafta içi 09:00 ile 18:00 arasıdır. Hafta sonu kapalıdır. Kaynak: kullanıcı kararı, 1 Aralık 2026 Salı.

## 12. Şeritteki simgeler

Marka olmayan üç kutu Phosphor Icons simgesi taşır. Simgeler `@phosphor-icons/core` 2.1.1 paketinin “duotone” setinden alındı. Dosyalar `src/ikonlar/phosphor/` klasöründedir. Lisans MIT’dir ve metni `docs/lisanslar/Phosphor-MIT.txt` dosyasındadır.

| Kutu | Simge |
|---|---|
| Web API | `plugs-connected` |
| Özel entegrasyon | `puzzle-piece` |
| XML, TXT ve XLS dosyası | `file-xls` |

Simge rengi `--renk-turkuaz-koyu` tokenıdır. Bu renk beyaz zeminde 5,99:1 kontrast verir. Şeritteki sekiz markanın hepsinin logosu vardır. Eksik logo yoktur.

## 13. Vurgu rengi ve alt bilgi kararları

1. Gökkuşağı geçişi kaldırıldı. Kullanıcı 1 Aralık 2026 Salı günü kırmızı, pembe, magenta ve turuncu tonları istemedi.
2. Vurgu kelimesinin içinde renk bulutları yavaşça kayar. Zemin Segika yeşilidir. Bulutlar turkuaz, mavi ve laciverttir. Mor ve sarıya yakın yeşil de kullanıcı isteğiyle çıkarıldı.
3. Bütün renkler ve karışımları ölçüldü. Sonuçlar `scripts/gecis-kontrast.mjs` betiğindedir.
4. Alt bilgideki yasal bağlantı kabının zemini %35 siyahtır. Segika yeşili bu zeminde 7,24:1 kontrast verir.

## 14. Bölüm zeminleri

Kullanıcı 1 Aralık 2026 Salı günü bölüm zeminlerinin renksiz olmasını istedi. Zeminler artık çok açık soğuk gri tonlardır. Ardışık bölümler yine farklı ton alır. Küçük yazının en düşük kontrastı 4,91:1’dir.

## 15. Logo ve vurgu rengi (1 Aralık 2026 Salı)

1. Logo segika.com’daki özgün logoyla aynıdır. Kaynak dosya `https://www.segika.com/wp-content/uploads/2025/12/segika-logo-512b.png` adresindedir.
2. Harfler Poppins Bold yazı tipinden yol olarak çizildi. Poppins’in lisansı SIL Open Font License 1.1’dir. Metni `docs/lisanslar/Poppins-OFL-1.1.txt` dosyasındadır.
3. Noktanın rengi özgün logodan ölçüldü: `#2CBC63`. Bu renk sitedeki `--renk-yesil` tokenıdır.
4. Karşılaştırma görseli `docs/logo-karsilastirma.png` dosyasındadır.
5. Vurgu bulutunun renkleri şunlardır. Zemin ve büyük bulut yeşildir, en geniş payı bunlar alır.

| Renk | Açık zeminde | Koyu zeminde | Pay |
|---|---|---|---|
| Segika yeşili | `#146F39` | `#2CBC63` | Zemin, en geniş |
| Spotify yeşili | `#0D7437` | `#1DB954` | Büyük bulut |
| Turkuaz | `#0B6F6C` | `#6FDCD6` | Küçük bulut |
| Camgöbeği | `#0E6A80` | `#5FD4EE` | Küçük bulut |
| Parlament mavisi | `#1F3A68` | `#9DB7E6` | En küçük bulut |

Ham Spotify ve Segika yeşili açık zeminde 2,0 ile 2,6:1 kontrast verir. Bu yüzden açık zeminde koyu karşılıkları kullanılır. Bütün renkler ve karışımları ölçüldü. Açık zeminde en düşük oran 4,81:1, koyu zeminde 5,06:1’dir.

## 16. Segika destek ekibi toplantısı (1 Aralık 2026 Salı)

Segika destek ekibinden bir çalışanla toplantı yapıldı. Toplantı kaydı otomatik yazıya döküldü. Kayıttaki bazı kelimeler bozuk. Örneğin "MKY" MYK demektir. "Micron" Mikro muhasebe yazılımıdır. Kayıttan doğrudan alıntı yapılmadı.

Siteye şu bilgiler eklendi:

1. Müşterilerin en çok kullandığı iş sağlık raporu onayıdır. İkinci sırada İŞKUR çizelgesi, üçüncü sırada kimlik bildirimi gelir. Ürün sırası buna göre değişti.
2. Elle onayda SMS kodu yetkilinin telefonuna gider. Segika ile bu kod beklenmez. Onay gece de yapılır.
3. Kimlik bildirimi her gece kendiliğinden gider.
4. İŞKUR çizelgesi tek tuşla hazırlanır ve gönderilir. İŞKUR sitesine şifre yazılmaz.
5. Segika iş kazasını onaylamaz. SGK buna izin vermez. Segika yalnız yetkiliyi e-postayla uyarır.
6. SGK ekranlarının çoğu Segika'dan kısa bağlantıyla, şifre yazmadan açılır. Çalışan bu oranı yaklaşık yüzde 95 diye verdi. Sitede oran yazılmadı.
7. MYK belgesi teşvik süresini 6 aya kadar uzatabilir. Bu bilgiyi kullanıcı 1 Aralık 2026 Salı günü doğruladı.

Şu bilgiler siteye eklenmedi:

- "3 çalışan yerine 1 çalışan" sözü ölçülmemiş bir tahmindir.
- "10 kişinin kimlik bildirimi elle 1 saat sürer" sözü de tahmindir. Zaman hesaplayıcı için ölçüm gerekir.
- Entegrasyon güncellemesinin dolarla ücretlendirilmesi bir iş kararıdır. Yayın için Segika onayı gerekir.
- Kullanıcı bordro listesinin ve logoların aynen kalmasına karar verdi. ETA listede kalır.

İŞKUR çizelgesi sınırı İŞKUR'un kendi sayfasından doğrulandı: https://www.iskur.gov.tr/isveren/isgucu-cizelgesi/ (1 Aralık 2026 Salı günü okundu). Aynı ilde en az 10 işçi çalıştıran özel sektör işvereni çizelgeyi her ay verir. En az 1 işçi çalıştıran kamu kurumu da verir. Çizelge, takip eden ayın sonuna kadar girilir. Dayanak 4904 sayılı Kanunun 21. maddesidir.

## 17. Blog ve wiki (1 Aralık 2026 Salı)

Blog ve wiki maddelerini yardımcı ajanlar yazdı. Her ajan bilgiyi resmî kaynakla karşılaştırdı. Kaynakların çoğu mevzuat.gov.tr'deki kanun metinleridir. Kod listeleri SGK'nın kendi belgelerinden alındı. Plan `docs/icerik-plani.md` dosyasındadır. Yazım kuralları `docs/icerik-yazim-brifi.md` dosyasındadır.

Ajanların bildirdiği önemli noktalar şunlardır:

1. 7578 sayılı Kanun doğum iznini ve babalık iznini değiştirdi. Değişiklik 1 Mayıs 2026 Cuma günü yürürlüğe girdi. Yazılar yeni süreleri kullanır.
2. 5510 sayılı Kanundaki prim indirimi bugün 2 puandır. İmalat sektöründe 5 puandır. Ana sayfadaki "5 puanlık prim indirimi" sözü segika.com'dan gelir. Bu söz uzmanla yeniden kontrol edilmelidir.
3. Yeni İSG eğitim yönetmeliği 2 Nisan 2026 tarihinde yayımlandı. Eğitim süreleri bu yönetmeliğe göre yazıldı.
4. SGK işten ayrılış formunda ve SGK'nın kod listesinde bazı kodlar farklıdır. Örneğin 29, 36 ve 41 kodları yalnız formda vardır. Kod 29 maddesi bu farkı anlatır.
5. Resmî kaynakta görülmeyen kodlar yazılmadı. Bunlar işten çıkış kodu 06 ve 07 ile eksik gün kodu 02, 13, 23, 24 ve 25'tir.
6. Oran ve tutar yazılmadı. Doğrulanamayan süreler de yazılmadı. Okur bu durumlarda resmî kaynağa ya da uzmana yönlendirildi.

Görseller StockSnap kaynağındandır ve lisansları CC0'dır. Kaynak bilgisi `src/data/stok-gorseller.json` dosyasındadır. İlk denemede rawpixel görselleri seçildi. Bu görsellerde filigran vardı. Bu yüzden hepsi kaldırıldı.

İçerik bir iş hukuku uzmanınca okunmadı. Yayından sonra uzman okuması önerilir.
