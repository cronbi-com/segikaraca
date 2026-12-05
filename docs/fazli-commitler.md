# Fazlı commit komutları

Bu komutları kullanıcı çalıştırır. Ajan commit, push veya stage işlemi yapmadı.
Kök klasörde, Ali dalında çalıştırın. Kişisel kök HTML/MD dosyaları listelerde
yoktur; geçici çıktılar eklenmez. `git add .` kullanmayın.

Önce durum:

```sh
git branch --show-current
git status --short
```

## Faz 1: Fiyatlandırma

```sh
git add -- \
  src/data/fiyat.ts \
  src/components/FiyatHesabi.astro \
  tests/fiyat.birim.test.mjs \
  tests/site.spec.ts \
  tests/erisim.spec.ts
git diff --cached --stat
git commit -m "Fiyatlandırmayı 100 kişiyle aç ve 50 kişi seçimini ekle"
```

## Faz 2: Medya koruması ve güvenlik

```sh
git add -- \
  .github/workflows/pages.yml \
  astro.config.mjs \
  tsconfig.json \
  package.json \
  package-lock.json \
  src/components/SiteIkonlari.astro \
  src/layouts/Taban.astro \
  src/lib/guvenlik.mjs \
  scripts/crm-formu.mjs \
  scripts/eski-medya.mjs \
  scripts/guvenlik-denetimi.mjs \
  src/icerik/eski-medya.json \
  public/wp-content/uploads \
  tests/crm-formu.birim.test.mjs \
  tests/eski-medya.birim.test.mjs \
  tests/eski-medya.spec.ts \
  tests/guvenlik.birim.test.mjs \
  tests/guvenlik.spec.ts \
  docs/ali-url-ve-medya-haritasi.json
git diff --cached --stat
git commit -m "Eski medya yollarını koru ve yayın güvenliğini güçlendir"
```

## Faz 3: Belgeleme

```sh
git add -- \
  README.md \
  docs/kaynaklar-ve-dogrulama.md \
  docs/guvenlik-ve-teslim.md \
  docs/fazli-commitler.md
git diff --cached --stat
git commit -m "Fiyat, medya ve güvenlik doğrulamalarını belgele"
```

Medya ve güvenlik aynı derleme hattını değiştirdiği için ikinci fazda birlikte
alınır. Böylece ara commit eksik bir derleme betiğine başvurmaz.

## Commitlerden sonra

```sh
git status
git fetch origin
git rev-list --left-right --count origin/main...Ali
```

İlk sayı 0 ise main'de Ali'de bulunmayan commit yoktur. İlk sayı pozitifse
push/PR öncesi main değişiklikleri birleştirilir; conflict varsa çözüldükten
sonra `npm run verify` tekrar çalıştırılır. Çalışma alanı temiz ve güncelse:

```sh
git push origin Ali
```

Ardından GitHub'da base `main`, compare `Ali` olacak şekilde PR açılır.
Kontroller yeşil olduğunda inceleme ve birleştirme yapılır. Sonrasında yayın
üzerinde fiyat, eski medya adresleri ve form görünümü kontrol edilir. Bu
komutlar gerçek CRM kurulumunu veya alan adı geçişini yapmaz.
