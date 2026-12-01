# Segika sitesi: proje talimatları

Bu dosya bu depoda çalışan herkes içindir. Ajanlar da bu dosyaya uyar.

## Yazı tipi kararı

- Kullanıcı 1 Aralık 2026 Salı günü ana yazı tipini Roboto yaptı. Bu karar yalnız bu site içindir.
- Ana yazı tipi tokenı `--yazi-govde` tokenıdır. Gövde, başlık, düğme, form, menü ve logo yazısı bu tokenı kullanır.
- Roboto siteden sunulur. Dosyalar `@fontsource-variable/roboto` paketinden gelir. Dış yazı tipi servisi kullanılmaz.
- Özel yazı tipi `--yazi-es` tokenıdır. Bu sabit genişlikli sistem yazısıdır. Etiketlerde, baş harf rozetlerinde ve uygulama adres çubuğunda kullanılır. Kullanıcı bu yazının korunmasını istedi.

## Diğer kurallar

- Arayüz kuralları `README.md` dosyasında yazar. `scripts/ui-kapisi.mjs` bu kuralları denetler.
- Bütün denetimleri `npm run verify` komutu çalıştırır.
- Kaynaklar ve doğrulama notları `docs/kaynaklar-ve-dogrulama.md` dosyasındadır.
- Mali müşavir ve İK ortaklarına komisyon ya da kazanç sözü yazılmaz. Ayrıntı `src/data/ortaklik.ts` dosyasındadır.
