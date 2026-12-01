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

Formun gönderileceği sunucu adresi `src/data/site.ts` içindeki `formAdresi` değeridir. Adres boşsa form veriyi göndermez. Bunun yerine hazır WhatsApp ve e-posta mesajı sunar. Sunucu hazır olunca adres bu değere yazılır. Form veriyi JSON olarak POST eder.

## segika.com alan adına geçiş

Site bugün `cronbi-com.github.io/segika` adresindedir. segika.com bu siteye bağlanınca iki iş yapılır.

1. GitHub iş akışında `SITE_URL=https://www.segika.com` ve `SITE_BASE=/` değerleri verilir.
2. DNS kaydı GitHub Pages’a yönlendirilir.

Sitedeki yollar eski segika.com yollarıyla aynıdır. Bu yüzden eski bağlantılar çalışmaya devam eder.

## Lisans

Kod MIT lisanslıdır. Yazılı içerik CC BY 4.0 lisanslıdır. Ayrıntılar `LICENSE` ve `LICENSE-ICERIK.md` dosyalarındadır.
