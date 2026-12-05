# Fiyat, eski medya ve güvenlik teslimi

Tarih: 5 Aralık 2026. Başlangıç sürümü: `52979df`. Değişiklikler Ali dalının
çalışma alanında hazırlanmıştır. Bu belge canlı yayın veya alan adı geçişi
onayı değildir. Commit ve push kullanıcıya aittir.

## Fiyatlandırma: önce ve sonra

Önce kaydırıcının hem alt sınırı hem açılışı 100 çalışandı. Şimdi alt sınır 50,
açılış 100. Ana sayfa ile fiyatlandırma sayfası aynı bileşeni/veriyi kullanır.

| Paket | 50 çalışan, aylık | 100 çalışan, aylık |
| --- | ---: | ---: |
| SGK Otomasyon | 2.550 TL | 4.150 TL |
| SGK Teşvik | 3.000 TL | 4.800 TL |
| SGK Teşvik ve Otomasyon | 4.250 TL | 6.850 TL |

50 çalışan tutarları 5 Aralık 2026'da eski sitenin fiyat betiğiyle doğrulandı:
https://www.segika.com/program-ozellikleri/fiyatlandirma/
KDV ve ticari güncellik onayı bu aktarımın kapsamında değildir.

Başlangıç, durak dizisinin ilk elemanına bağlı tutulmadı. Böylece 50 eklenince
sayfa yanlışlıkla 50 ile açılmaz. Sabit karşılaştırma tablosu 100 çalışan
fiyatlarını gösterir. 500 üstü teklif davranışı korunur. Düğmeler, klavye,
ekran okuyucu metni, mobil görünüm ve yeniden açılış test edilir.

## Medya: eski adres doğrudan aynı dosyayı sunar

İlk 339 kayıtlık haritada 41 eski yol zaten çalışıyordu; 298 eski yol yeni
GitHub Pages yayınında 404 vermişti. Bu sonuç geçmiş canlı yayının ölçümüdür.
Yeni kodun yerel derlemesiyle karıştırılmamalıdır.

91 kaynak sayfanın HTML, srcset, doğrudan indirme/video bağlantısı ve inline
CSS taramasıyla 47 ek yol bulundu. Önceki haritayla birleşim 386 yoldur.
Bu, eski sunucunun tamamının veya tüm dış bağlantıların envanteri değildir.

- 268 kaynak dosya eski sunucudan asıl byte içeriğiyle alındı: 237 ilk
  kapsamdan, 31 ek taramadan. Toplam yeni kaynak boyutu 8.244.373 bayttır.
- 64 eski URL, projede zaten mevcut aynı içerikli dosyadan derleme sırasında
  hazırlanır. Video ve PDF dahil büyük kaynaklar repoda tekrar saklanmaz.
- Diğer eski yollar doğrudan `public/wp-content/uploads/` altında bulunur.
- Toplam 386 dosyanın tamamı eski sunucudan alınan içerikle SHA-256/bayt
  sayısı üzerinden doğrulandı. Mevcut dosyalarda içerik farkı görülmedi.
- Boyut varyantları yeniden sıkıştırılmadı veya küçük resim büyütülmedi.
  Eski WordPress çıktıları aynen korundu. WordPress kurulması gerekmez.

`src/icerik/eski-medya.json` uygulama kaydıdır. `scripts/eski-medya.mjs`
derlemede aynı eski yolu oluşturur; ağ isteği veya HTTP yönlendirmesi yapmaz.
`npm run baglanti` aynı dosyaların özetlerini yeniden kontrol eder. Kaynak
kökünden çıkış, sembolik bağlantıyla kök aşımı, çakışan hedef veya değişmiş
kaynak içeriği sessizce kabul edilmez.

GitHub Pages önizlemesinde yollar `/segikaraca/wp-content/uploads/...`, gerçek
alan adı kökünde `/wp-content/uploads/...` olur. Bu koruma `build/preview`
çıktısına aittir. `astro dev` yeni sayfaları normal gösterir; yalnız derlemede
üretilen uyumluluk dosyalarını görmek için `npm run preview` kullanılmalıdır.
Yeni kod main'e girip yayımlanana kadar mevcut canlı yayındaki eski 404'ler
bu yerel çalışmayla kendiliğinden değişmez.

## Güvenlik: uygulanan değişiklikler

### Bağımlılıklar

Astro 7.4.0'dan 7.4.14'e yükseltildi. Projenin Node alt sınırı Astro'nun
gereksinimine uygun biçimde 22.23.4 yapıldı; CI Node 24 kullanır.

- GHSA-mh32-jxcr-mh9f: Güvenilmeyen dinamik etiket adında XSS. Düzeltme 7.4.5.
- GHSA-r3h5-4585-7x3w: `@astrojs/node` görsel servisinde belirli dosya okuma
  koşulları. Düzeltme 7.4.7. Statik GitHub Pages yayını bu sunucu adaptörünü
  kullanmaz; paket yine yamalı sürüme taşındı.

`npm run audit` düşük önem ve üstü bilinen bağımlılık bildirimlerinde başarısız
olur. Otomatik zorlayıcı sürüm yükseltmesi yapılmaz. Tarama gelecekte yeni bir
bildirim bulursa önce etkisi ve düzeltme uyumluluğu değerlendirilmelidir.

### Tarayıcı korumaları

Astro'nun CSP desteği açıldı. Çalıştırılabilir inline betikler hash ile izin
alır; betikler için `unsafe-inline` veya `unsafe-eval` kullanılmaz. Eklenti,
iframe ve base etiketi kaynakları kısıtlanır. Bağlantı isteği yalnız aynı
köken ve yapılandırılmış form kökenine izin verir. Form adresinde uzak HTTP,
kullanıcı/parola veya fragment reddedilir; yerel geliştirme HTTP'si desteklenir.

Astro'nun ürettiği CSP etiketi son işlemde charset'ten hemen sonraya alınır;
koruma ilk betikten önce uygulanır. Önceden gereken ilk çizim betiğinin
hash'i tek kaynak metninden hesaplanır. Referrer politikası da meta olarak
verilir. Fiyat rayı ve görünürlük stilleri inline CSS değişkenlerini
kullandığından yalnız stil politikası `unsafe-inline` içerir.

`npm run guvenlik` kaynak/yayın çıktısında belli anahtar imzalarını, yanlışlıkla
Git'e giren ortam dosyalarını, CSP eksiklerini, beklenmeyen inline betikleri,
olay işleyicilerini, çalıştırılabilir bağlantıları ve etkin SVG içeriğini denetler.
Bu kapı, tüm olası gizli bilgi veya güvenlik açığı biçimlerinin taraması değildir.

### Form aracı servisi

Servis yanıtlarına nosniff, referrer, çerçeveleme ve CSP başlıkları eklendi.
Mevcut kaynak/köken doğrulaması, 16 KB gövde sınırı, istek/eşzamanlılık
sınırları ve tekrar kayıt önleme yerel testlerle kontrol edildi. Bozuk JSON,
sınır aşan ad/not, geçersiz başvuru kimliği, yabancı ilgi alanı, yanlış içerik
türü ve birden fazla köken reddedilir. Hata yanıtları kullanıcı verisini veya
sunucu anahtarını içermez. Testler maket CRM/yerel sunucularla yapılır.

Canlı CRM hedefi, izinli üretim kökenleri, DNS ve gerçek kayıt kabulü bu tur
değiştirilmedi. Servis kodundaki başlıkların canlı sunucuda görünmesi için
servis ayrıca güncellenmelidir. MOGEM uygulamasının tamamı bu denetim değildir.

### CI ve yayın sınırı

GitHub Actions bileşenleri resmi depolardan doğrulanmış commit SHA'larına
sabitlendi. Bağımlılık ve yayın güvenliği adımları CI'a eklendi. SITE_URL ve
SITE_BASE depo değişkenleri build, bağlantı denetimi ve testlerde ortak
kullanılır; varsayılan yayın adresi değişmedi.

GitHub Pages, HTML için özel HTTP güvenlik başlıklarının tamamını bu depodan
uygulamaz. `frame-ancestors`, X-Frame-Options, nosniff ve Permissions-Policy
HTML yanıtları için sunucu/CDN katmanında ayrıca değerlendirilmeli. Özellikle
frame-ancestors ve X-Frame-Options meta etiketleriyle çalışmaz. Bunların
uygulanmış olduğu iddia edilmez. Üretim katmanında örnek başlangıç başlıkları:

```text
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Bu HTTP CSP başlığı, HTML'deki betik/stil politikasını kaldırmamalı; onunla
birlikte uygulanmalıdır. HTTPS/HSTS üretim sertifikası ve sunucu ayarlarıyla
birlikte doğrulanır. Gerçek sitenin iframe içinde kullanılması gerekiyorsa
çerçeveleme kararı ayrıca değerlendirilir.

## Doğrulama sonuçları

- `npm run verify`: 31 birim testi ve 663 tarayıcı testi geçti. 257 tarayıcı
  testi cihaz/tarayıcı/kapsam koşulları nedeniyle atlandı; atlananlar başarılı
  test sayısına dahil edilmedi. Toplam tarayıcı senaryosu 920.
- Son kaynak kontrolü: 0 hata, 0 uyarı, 0 ipucu; arayüz ve içerik kapıları geçti.
- Derleme: 649 HTML; 636 canonical sayfa. Eski sayfa adresleri denetimi:
  101 adres, 0 eksik.
- GitHub Pages alt yolu ve üretim kökü provalarında 386 medya adresi:
  HTTP 200, doğru MIME, aynı SHA-256 ve bayt sayısı. Dokuz video ve PDF için
  kısmi indirme (Range/206) de doğrulandı.
- Üretim kökü provasında 636 sayfanın tamamı HTTP 200; başlık/açıklamalar
  benzersiz, canonical ve robots/sitemap alan adı doğru.
- 376 görsel dosyası okunabilir; dosya adında boyut taşıyan 269 varyantın
  gerçek piksel boyutları adıyla eşleşti. Dokuz video ve bir PDF'nin dosya
  imzaları doğrulandı.
- Ana sayfa ve fiyat sayfası iki yayın tabanında, 320/768/1440 px genişlikte
  ayrıca incelendi. Açılış 100, alt sınır 50 ve fiyatlar doğru; yatay taşma yok.
- Yayın güvenliği denetimi: 0 bulgu. `npm audit --audit-level=low`: 0 açık.
- Gitleaks 8.30.1: 43 commit içeren Git geçmişi ve güncel çalışma kaynakları
  tarandı; iki taramada da 0 gizli bilgi bulgusu. Bu tek seferlik ek doğrulama;
  Gitleaks çalıştırılabilir dosyası repoya eklenmedi.
- CSP'nin izinsiz betiği ve bağlantıyı engellediği tarayıcıda test edildi.
  Form testleri gerçek CRM'e kayıt göndermeden çalıştırıldı.

İlk tam koşuda eski alt sınırı hâlâ 100 kabul eden erişilebilirlik testi yeni
50 sınırına uyarlandı; tekrar edilen son tam koşu başarılıdır. Araçların
bulgu üretmemesi, tüm olası güvenlik açıklarının yokluğu anlamına gelmez.

Geçici indirmeler, tarama araçları, ekran görüntüleri ve test/derleme çıktıları
son temizlikte kaldırıldı. Kullanıcının kişisel HTML/MD raporları yerelde
korunur ve yerel Git hariç tutma kurallarında kalır. Fazlı commit komutları:
[docs/fazli-commitler.md](fazli-commitler.md).

## Sonraki yayın işleri

Kullanıcının isteğiyle CRM canlı bağlantısı ve alan adı geçişi son aşamada.
Gerçek API yönlendirmesi, izinli üretim kökeni, gerçek CRM kayıt kabulü,
özel alan adı/HTTPS, uygulama/e-posta kayıtları ve Search Console izleme
canlı ortam hazır olduğunda tamamlanır. Mevzuat içerikleri için uzman onayı
ayrı tutulur. Bu belge “her ortamda tüm açıklar yoktur” garantisi değildir.

## Kaynaklar

- https://github.com/advisories/GHSA-mh32-jxcr-mh9f
- https://github.com/advisories/GHSA-r3h5-4585-7x3w
- https://docs.astro.build/en/reference/configuration-reference/#securitycsp
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- https://github.com/gitleaks/gitleaks
