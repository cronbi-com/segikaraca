# Segika web sitesi

Bu depo Segika’nın web sitesidir. Segika, SGK teşvik hesabını ve SGK bildirimlerini otomatik yapan bir programdır.

Site şu adreste yayındadır: https://cronbi-com.github.io/segikaraca/

## Site neyle yapıldı

- Site [Astro](https://astro.build) 7.4 ile statik olarak derlenir.
- Arayüz kütüphanesi yoktur. Etkileşimler küçük TypeScript betikleridir.
- Ana yazı tipi Roboto’dur. Etiketlerdeki sabit genişlikli yazı özel yazı tipidir ve korunur.
- Site GitHub Pages’ta yayınlanır. Yayını `.github/workflows/pages.yml` yapar.

## Çalıştırma

Node 22.22 veya üstü gerekir.

```bash
npm ci
```

```bash
npm run dev
```

Geliştirme adresi `http://localhost:4321/segikaraca/` olur.

## Denetimler

Her denetimi tek komut çalıştırır:

```bash
npm run verify
```

Bu komut sırayla şunları yapar:

1. `astro check` tip denetimini yapar.
2. `scripts/ui-kapisi.mjs` arayüz kurallarını denetler.
3. `npm run birim` birim testlerini çalıştırır.
4. `npm run build` siteyi derler.
5. `npm run baglanti` kırık bağlantıları ve eski segika.com adreslerini denetler.
6. `playwright test` tarayıcı testlerini Chromium ve WebKit’te çalıştırır.

Firefox testi kullanıcı kararıyla çalıştırılmaz.

## Arayüz kuralları

Bu kuralları `scripts/ui-kapisi.mjs` denetler. Kural bozulursa denetim başarısız olur.

- Renk, boşluk, süre ve eğri yalnız `src/styles/tokens.css` dosyasında tanımlanır.
- Hareket eğrisi `cubic-bezier(.65, 0, .35, 1)` olur. `linear` ve `transition: all` kullanılmaz.
- Hareketin azaltılmasını isteyen kullanıcıda döngülü hareket durur.
- Odak için çevreleyen halka kullanılmaz. Klavye odağı alttaki çizgiyle görünür. Odak modunu yalnız Tab tuşu açar.
- Okunabilir yazı 14 CSS px altına inmez.
- Köşesi yuvarlak kutunun tek kenarına renkli vurgu çizgisi konmaz.
- Hareketli marka kenarı (`.kenar-canli`) kullanıcının açık isteğiyle eklendi. Bu kenar kutunun bütün çevresini döner.
- Site önce 320 px telefon ekranına göre kurulur.

## İçerik nereden geliyor

- Sitenin sabit bilgileri `src/data/` klasöründedir. Her bilginin kaynağı dosyada yazar.
- Eski segika.com rehber, teşvik ve yasal metinleri `src/icerik/aktarilan.json` dosyasındadır.
- Kaynakların ve kararların listesi `docs/kaynaklar-ve-dogrulama.md` dosyasındadır.

## Form

İletişim, iş ortaklığı (Arkadaşını getir dahil), kariyer, danışmanlık ve kampanya sayfalarındaki başvuru formları, derlemede `PUBLIC_SEGIKA_CRM_FORM_URL` verilirse aynı aracı servis üzerinden MOGEM CRM’e gönderilir. Başvuru yolunu ve amacını CRM’deki form ayrıntılarından görebilirsiniz. Adres boşsa veya gönderim doğrulanamazsa WhatsApp ve e-posta seçenekleri çıkar. Yeni başvuru sayfalarını `src/data/form-kaynaklari.ts` dosyasına ekleyin.

MOGEM'de `CRM Lead` üzerinde iki özel alan gerekir.

| Alan adı | Tür | Ayar |
| --- | --- | --- |
| `custom_segika_basvuru_id` | Data | Benzersiz. Aynı başvurunun ikinci kez kaydedilmesini önler. |
| `custom_segika_form_ayrintilari` | Long Text | Kaynak sayfa, başvuru amacı, firma, çalışan aralığı, konu, not ve geri arama onayı. |

Servis kullanıcısına `CRM Lead` oluşturma ve oluşturduğu kayıtları okuma izni verilir. Anahtarı ve sırrı repo dışında, yalnız kullanıcıya açık bir ortam dosyasında `SEGIKA_CRM_API_KEY` ve `SEGIKA_CRM_API_SECRET` olarak saklayın. Kaynağın varsayılan değeri MOGEM'deki `Segika Web Sitesi` kaydıdır. `SEGIKA_CRM_LEAD_SOURCE` ve `SEGIKA_CRM_LEAD_STATUS` verilirse MOGEM'deki kayıt adlarıyla eşleşmelidir. Durum ayarı boşsa CRM kendi başlangıç durumunu seçer.

MOGEM'in sahiplik süzgeciyle çalışan servis hesabını `SEGIKA_CRM_LEAD_OWNER` olarak ayarlayın. Bu ayar, servisin kendi oluşturduğu kaydı başvuru kodundan doğrulamasını sağlar.

Yerel test için servisi ve siteyi ayrı terminallerde çalıştırın.

```bash
node --env-file="$HOME/.config/segika/crm.env" scripts/crm-formu.mjs
PUBLIC_SEGIKA_CRM_FORM_URL=http://127.0.0.1:8784/api/segika/iletisim npm run build
```

Servis varsayılan olarak `127.0.0.1:8784` üzerinde `http://127.0.0.1:8754` kökenine izin verir ve `https://mogem.cronbi.com` adresine bağlanır. Başka bir yerel site kullanıyorsanız `SEGIKA_FORM_ORIGINS` değerini o sitenin kökenine ayarlayın. Formun gösterdiği başvuru kodunu CRM Adaylar kaydındaki Segika Başvuru ID alanıyla karşılaştırın.

Aracı servis aynı sunucudaki OpenLiteSpeed ters vekilinin arkasında çalışıyorsa `SEGIKA_FORM_LOCAL_PROXY=1` ile istemci başına istek sınırını etkinleştirin. `SEGIKA_FORM_ORIGINS` değerine sitenin gerçek kökenini girin. GitHub Pages derlemesine herkese açık HTTPS form adresini `SEGIKA_CRM_FORM_URL` depo değişkeniyle verin. Siteyi yayımlamadan önce aracı servisi güncelleyin. Mevcut `/api/segika/iletisim` adresi tüm kayıtlı form kaynaklarını kabul eder.

## segika.com alan adına geçiş

Site bugün `cronbi-com.github.io/segika` adresindedir. segika.com bu siteye bağlanınca iki iş yapılır.

1. GitHub iş akışında `SITE_URL=https://www.segika.com` ve `SITE_BASE=/` değerleri verilir.
2. DNS kaydı GitHub Pages’a yönlendirilir.

Sitedeki yollar eski segika.com yollarıyla aynıdır. Bu yüzden eski bağlantılar çalışmaya devam eder.

## Lisans

Kod MIT lisanslıdır. Yazılı içerik CC BY 4.0 lisanslıdır. Ayrıntılar `LICENSE` ve `LICENSE-ICERIK.md` dosyalarındadır.
