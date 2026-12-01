# Segika ton rehberi

Bu rehber sitedeki başlık, düğme ve kısa metinler içindir. Rehber 1 Aralık 2026 Salı günü yazıldı.

## Ses

- Segika doğrudan konuşur. Okura “siz” der.
- Her başlık işverenin kaybını ya da kazancını söyler. Örneğin kaçan teşviki, gecikmiş bildirimi ve kaybolan zamanı yazar.
- Cümleler kısadır. Her cümlede bir düşünce vardır.
- Edilgen ve kaçamak dil kullanılmaz. “Değerlendirilebilir” yerine “değerlendirin” yazılır.

## Vurgu kuralları

1. Bir cümlede yalnız bir kelime vurgulanır.
2. Vurgu kelimesi renk bulutuyla (`.gecis-yazi`) gösterilir. Bazı yerlerde altına çizgi çizilir (`.cizgi-vurgu`).
3. Vurgu, işin özünü taşıyan kelimeye verilir. Örneğin “kaçmasın”, “açık”, “ucuzdur”.
4. Sayfa başına en çok iki yazı hareketi kullanılır.

## Yasaklar

- Kanıtsız üstünlük iddiası yazılmaz. Örneğin “en iyi”, “tek”, “Türkiye’nin 1 numarası”. Ticari Reklam Yönetmeliği bu iddialar için kanıt ister.
- Rakip adı verilmez. Rakip kötülenmez.
- Kazanç garantisi verilmez. Mali müşavir ve İK ortaklarına kazanç sözü verilmez.
- Kaynaksız sayı ve tarih yazılmaz. Sayılar `src/data/` dosyalarındaki kaynaklardan gelir.
- Ölçülmemiş süre ve geri arama sözü yazılmaz. Örneğin “hemen ararız” yazılmaz.

## Önce ve sonra

| Yer | Önce | Sonra |
|---|---|---|
| Ana sayfa başlığı | SGK işleri kendiliğinden yürür. | Teşviki, sağlık raporunu, kimlik bildirimini ve İŞKUR çizelgesini bir daha kaçırmayın. |
| Ana sayfa girişi | Segika teşvik hesabını dakikalar içinde yapar. | Kaçan teşvik, fazladan ödenen primdir. Segika teşviki her çalışan için dakikalar içinde hesaplar. |
| Ürün bölümü | Hangi işi kolaylaştırmak istiyorsunuz? | Hangi iş size her ay saat kaybettiriyor? |
| Sektörler | Mali müşavirlikten çok şubeli üreticiye. | Sektörünüz ne olursa olsun, teşvik masada. |
| Fiyat | Çalışan sayınızı seçin, fiyatı görün. | Fiyat açık. Çalışan sayınızı seçin. |
| Danışmanlık | Yazılımın yanında uzman desteği. | Ceza gelmeden uzmanla konuşun. |
| Çağrı bandı | SGK işlerinizi bu ay Segika’ya bırakın. | Bu ayın teşvikini kaçırmayın. |
| Teşvik ürünü | Teşvik hesabı dakikalar içinde hazır. | Hiçbir çalışanın teşviki kaçmasın. |
| İK araçları | Deneme süresi ve tazminat hesabı hazır. | Deneme süresi dolmadan haber alın. |
| Teşvik karşılama sayfası | Teşvik fırsatlarını kazanca çevirin. | Hiçbir çalışanın teşviki kaçmasın. |
| Otomasyon karşılama sayfası | Sağlık raporu, kimlik ve İŞKUR kendiliğinden gider. | SMS kodu beklemeyin. |
| İş ortaklığı | Müşterinizin SGK işini birlikte kolaylaştıralım. | Müşteriniz teşvik soruyor. Cevap sizde olsun. |

## Kaynağı olmadığı için kullanılmayan bilgi

- “6111 teşvikinde işe alım dönemi 31 Aralık 2026’da bitiyor.” Bu bilgi 19ekim deposunda bulunamadı. segika.com’daki 6111 sayfası ise 31.12.2020 tarihini anar. Bu yüzden sitede kullanılmadı.

## Yazı hareketleri

| Hareket | Yer | Kural |
|---|---|---|
| Dönen kelime | Ana sayfa başlığı | Ekran okuyucu tam cümleyi bir kez okur. Değişen kelimeler `aria-hidden` taşır. |
| Sayı sayacı | Ölçek bandındaki sayılar | Gerçek sayı HTML’de yazar. Sayan kopya `aria-hidden` taşır. |
| Kelime kelime belirme | Ana sayfa ürün bölümü başlığı | Görününce bir kez çalışır. |
| Çizilen vurgu çizgisi | Karşılama sayfaları ve iş ortaklığı başlığı | Görününce bir kez çizilir. |
| Renk bulutu | Bütün vurgu kelimeleri | Renkler 14 saniyede yavaşça kayar. Segika yeşili zemindir ve en çok görünür. Bulutlar yalnız turkuaz, mavi ve laciverttir. Mor, kırmızı, pembe, magenta, turuncu ve sarı yoktur. “Hareketi durdur” düğmesi durdurur. |

Hareket azaltıldıysa bütün hareketler durur ve son hâl görünür. JavaScript çalışmazsa tam cümle görünür.
