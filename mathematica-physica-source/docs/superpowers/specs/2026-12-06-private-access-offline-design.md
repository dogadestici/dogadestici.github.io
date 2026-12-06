# Aşama 6 Tasarımı: Özel Erişim ve Çevrimdışı Okuma

## Amaç

Mathematica Physica'yı internetten açılır hale getirmek, ancak yalnızca proje sahibinin oturum açmasına izin vermek. Kullanıcı seçtiği konu ve laboratuvar sayfalarını aynı tarayıcıda çevrimdışı okuyabilsin. Aşama 5'teki not, ilerleme ve yer imi verileri tarayıcıdaki IndexedDB'de kalmaya devam eder.

Kullanıcı Aşama 6'yı istedi ve internetten erişimi seçti. Kullanıcı ayrıca sade ve maliyetsiz ilerleme istedi; bu nedenle özel alan adı veya ücretli paket varsayılmıyor. Proje şartnamesindeki özel erişim korunuyor.

## Yaklaşımlar

1. **Cloudflare Workers statik varlıkları + Worker düzeyinde Access (seçilen).** Astro'nun statik `dist/` çıktısı Workers üzerinden sunulur. `workers.dev` adresi özel alan adı gerektirmez. Worker kodu, Access kimliği veya tekil e-posta sırrı yoksa isteği reddederek Access yanlışlıkla kapatıldığında bile içeriğin açılmasını önler. Cloudflare dokümanı Worker düzeyi Access'in Worker'ın üretim, `workers.dev` ve önizleme adreslerini kapsadığını belirtiyor. Eksi: Cloudflare hesabı ve bir kez erişim ayarı gerekir; her varlık isteği Worker kodundan geçer.
2. **Cloudflare Pages + Access.** Statik site için kolaydır; ancak özel alan adı ve Pages `pages.dev`/önizleme uçlarını ayrıca kapatma ve doğrulama işi doğurur. Proje şartnamesinin belirttiği erişim atlatma riskini artırdığı için seçilmedi.
3. **Ev bilgisayarında çalışan sunucu + tünel.** Harici bir URL verebilir; ev bilgisayarının ve bağlantısının sürekli açık kalması ve tünel bakımı gerekir. Kullanıcının sade kullanım beklentisine göre gereksiz.

## Kapsam

- Statik Astro çıktısını Cloudflare Worker statik varlıklarıyla sunmak.
- Üretimde `ctx.access.getIdentity()` ve gizli `ACCESS_ALLOWED_EMAIL` değerini birlikte zorunlu tutmak. Eksik Access kimliği 403, eksik e-posta sırrı 503 üretir. Yerel geliştirme istisnası yalnız `--env local` ile etkinleşir; bu ortamın dışarıya yayın rotası olmaz.
- Worker'ı tüm isteklere önce çalıştırmak; böylece HTML, Pagefind, indirme ve varlık yolları aynı erişim denetiminden geçer.
- Konu/laboratuvar sayfasında kullanıcı tarafından seçilen çevrimdışı kaydetme ve kaldırma eylemi.
- Çalışma alanında saklanan çevrimdışı sayfaları listeleme ve çevrimdışı kopyaları temizleme.
- Yalnız aynı kökendeki `/library/<grup>/<konu>/` ve `/labs/<grup>/<lab>/` rotalarını ve gerekli statik varlıkları saklama. `/workspace/`, `/downloads/`, Access giriş yanıtları, dış siteler ve kişisel IndexedDB kayıtları çevrimdışı cache'e girmez.
- Cache sürümü değişince eski uygulama varlıklarını kaldırma; çevrimdışı sayfalar için kullanıcı kontrollü silme.
- Cloudflare hesabı/e-posta, dış yayın ve özel alan adı bu kod değişikliğine dahil değildir. Hesap bağlantısı tamamlanana kadar uygulama deploy edilmez.

## Güvenlik sınırları

- Kimlik doğrulama istemci JavaScript'iyle yapılmaz. Access doğrulaması Cloudflare'da, fail-closed ek kontrol Worker'da uygulanır.
- E-posta veya başka kimlik bilgisi repoya yazılmaz. `ACCESS_ALLOWED_EMAIL` Cloudflare secret olarak ayarlanır.
- Service worker giriş token'ı, özel not, çalışma alanı, JSON yedeği veya Access yanıtı saklamaz.
- Açıkça çevrimdışı kaydedilen akademik sayfalar cihazda kalır ve giriş süresi dolsa bile bağlantı yokken okunabilir. Bu, çevrimdışı erişimin bilinçli sınırıdır; kullanıcıya arayüzde açıklanır ve temizleme düğmesi sunulur.
- Yerel deneme modu yalnız loopback Wrangler geliştirme sunucusunda kullanılır. Üretim varsayılanı Access kimliği yoksa kapalıdır.
- Otomatik eşitleme ve genel yayın yoktur.

## Doğrulama

- Birim testleri yerel geliştirmenin tek başına geçebildiğini; üretimde Access bağlamı, kimlik ve tam e-posta eşleşmesi olmadan kapalı kaldığını doğrular.
- Offline URL politikası aynı köken ve allowlist rotalarını zorunlu kılar; Workspace, indirme, Access ve dış URL'leri reddeder.
- Derleme sonrası Wrangler yerel modu ve tarayıcıdaki kaydet/listele/sil akışı denenir.
- Canlı dağıtım sonrası ayrıca doğrulanması gerekenler: anonim ziyaretin reddedilmesi, izin verilen e-postayla giriş, doğrudan indirme/Pagefind/önizleme erişimi, seçilen sayfanın çevrimdışı açılması ve temizleme. Bu canlı kontroller hesap erişimi olmadan tamamlanamaz.

## Kapsam dışı

Özel alan adı satın alma, ücretli plan açma, kullanıcı hesap sistemi veya parola veritabanı yazma, notları sunucuya taşıma, otomatik cihaz eşitleme, genel yayın ve iPad/Safari için ayrı depolama garantisi.
