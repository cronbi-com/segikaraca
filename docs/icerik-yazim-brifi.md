# Blog ve wiki içerik yazım brifi

Bu brif, blog ve wiki maddelerini yazan herkes içindir. Site, Segika adlı SGK yazılımının sitesidir. Blog ve wiki Segika'yı satmaz. Okurun işine yarayan bilgiyi verir. Örnek: Paraşüt muhasebe yazılımıdır ama blogunda "şirket nasıl kurulur" anlatır.

## Okur

1. İşveren ve KOBİ sahibi. İlk çalışanını alan veya şirket kuran kişi.
2. İK ve bordro çalışanı. Her ay bildirim, izin, işe giriş ve çıkış işlerini yapar.
3. Mali müşavir. Birçok müşterinin SGK ve bordro işini yürütür.
4. Girişimci. Şirket kurmayı ve işveren olmayı düşünür.

Okurların bir kısmı okurken desteğe ihtiyaç duyar. Metin telefonda okunur.

## Yazım kuralları

1. Kısa cümle kurun. Bir cümlede bir düşünce olsun. Cümle en çok 15 kelime olsun. Betik 22 kelimeyi aşan cümleyi reddeder.
2. Günlük kelime kullanın. Zorunlu terimi ilk geçtiği yerde açıklayın.
3. Özne başta, yüklem sonda olsun. Devrik cümle kurmayın.
4. Hitap "siz"dir. "-mektedir" ve "-maktadır" kalıplarını kullanmayın.
5. Noktalı virgül ve uzun çizgi kullanmayın. Bu işaretler şunlardır: `;`, `—` ve `–`.
6. Koşulu işten önce yazın. Örnek: "Çalışan istifa ederse çıkış bildirgesini 10 gün içinde verin."
7. Sıralı işleri numaralı adım yapın. Bunun için bölümde `"sirali": true` ve `maddeler` kullanın.
8. Tarih yazarsanız "1 Aralık 2026" biçiminde yazın.

## Doğruluk kuralları

1. Bilgi uydurmayın. Emin olmadığınız bilgiyi yazmayın.
2. Para tutarı yazmayın. Asgari ücret, tavan, ceza tutarı ve harç her yıl değişir. Bunun yerine "Güncel tutarı SGK duyurularından öğrenin." gibi yazın ve resmî kaynağa bağlantı verin. Betik "TL" ve "lira" geçen sayıyı reddeder.
3. Kanun numarası ve madde numarası yazabilirsiniz. Örnek: 4857 sayılı İş Kanunu 53. madde. Yalnız emin olduğunuz maddeyi yazın.
4. Süreler ve kodlar için resmî kaynağı web'den açıp doğrulayın. Örnek kaynaklar: mevzuat.gov.tr, sgk.gov.tr, iskur.gov.tr, csgb.gov.tr, gib.gov.tr, ticaret.gov.tr, kvkk.gov.tr, isggm.csgb.gov.tr, kosgeb.gov.tr, turkiye.gov.tr.
5. Her maddenin `kaynaklar` alanında en az 1 resmî bağlantı olsun. Bağlantı `gov.tr` ile bitmeli. Ana sayfa yerine ilgili sayfayı verin. Mevzuat için `https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4857&MevzuatTur=1&MevzuatTertip=5` biçimi geçerlidir.
6. Hukuki görüş vermeyin. Karmaşık durumda "Bir mali müşavire ya da iş hukuku avukatına danışın." yazın.
7. Segika'yı en çok bir cümleyle ve yalnız konuyla ilgiliyse anın. Satış dili kullanmayın.

## Biçim

Her kategori bir JSON dosyasıdır. Dosyanın kökü bir dizidir.

Blog maddesi: `src/icerik/blog/<kategori>.json`

```json
{
  "slug": "isyeri-tescili-nasil-yapilir",
  "baslik": "İşyeri tescili nasıl yapılır?",
  "ozet": "İlk çalışanı almadan önce işyerini SGK'ya tescil ettirmeniz gerekir. Bu yazı adımları anlatır.",
  "kitle": ["isveren", "girisimci"],
  "etiketler": ["işyeri tescili", "SGK", "ilk çalışan"],
  "bolumler": [
    { "baslik": "İşyeri tescili nedir?", "paragraflar": ["...", "..."] },
    { "baslik": "Adım adım tescil", "sirali": true, "maddeler": ["...", "..."] }
  ],
  "sss": [{ "s": "Soru?", "c": "Cevap." }],
  "kaynaklar": [{ "ad": "SGK işveren rehberi", "url": "https://www.sgk.gov.tr/..." }]
}
```

Wiki maddesi: `src/icerik/wiki/<kategori>.json`

```json
{
  "slug": "isten-cikis-kodu-03",
  "terim": "İşten çıkış kodu 03: İstifa",
  "kod": "03",
  "kisa": "Çalışan iş sözleşmesini kendi isteğiyle bitirirse çıkış bildirgesinde 03 kodu kullanılır.",
  "bolumler": [
    { "baslik": "Ne zaman kullanılır?", "paragraflar": ["..."] },
    { "baslik": "Çalışanın hakları", "maddeler": ["..."] }
  ],
  "ilgili": ["isten-cikis-kodu-04"],
  "kaynaklar": [{ "ad": "...", "url": "https://..." }]
}
```

Alanlar:

- `slug`: küçük ASCII harf, rakam ve tire. Türkçe harf yok. Örnek: "ı" yerine "i".
- `baslik` ve `terim`: en çok 90 karakter.
- `ozet` (blog): en çok 170 karakter. Arama sonucunda görünür.
- `kisa` (wiki): bir ya da iki cümlelik tanım. En çok 220 karakter.
- `kod` (wiki): yalnız kod listelerinde kullanılır.
- `kitle` (blog): `isveren`, `ik`, `mali-musavir`, `girisimci` değerlerinden bir ya da birkaçı.
- `etiketler` (blog): en az 2 etiket. Etiketler küçük harfle yazılır.
- `bolumler`: en az 2 bölüm. Bölümde `paragraflar` ya da `maddeler` olur. İkisi birlikte de olabilir.
- `sss`: isteğe bağlıdır.
- `ilgili` (wiki): yalnız kendi dosyalarınızdaki sluglar.

Gövde en az 100 kelime olmalı. Blog için 180 ile 350 kelime hedefleyin. Wiki için 120 ile 250 kelime hedefleyin. Gövdeye `kisa`, paragraflar, maddeler ve SSS dahildir.

## Denetim

Her dosyayı yazdıktan sonra şu komutu çalıştırın ve bütün hataları düzeltin:

```bash
node scripts/icerik-denetimi.mjs src/icerik/blog/<kategori>.json
```
