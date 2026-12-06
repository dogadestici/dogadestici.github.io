# Aşama 5 Tasarımı: Kişisel Çalışma Araçları

## Amaç

Konu ve araştırma laboratuvarı sayfalarında okuma ilerlemesini elle yönetmek, sayfa/bölüm yer imleri ve notları tutmak, seçili metinleri bağlamıyla işaretlemek, son okuma yerini bulmak ve tüm kişisel çalışma verisini JSON olarak yedekleyip geri yüklemek.

## Hedefler ve kapsam dışı işler

- Her konu (`topicId`) ve laboratuvar (`labId`) için okunmadı/okunuyor/tamamlandı durumu. Ziyaret kendi başına tamamlanma sayılmaz.
- Sayfa ve başlık düzeyinde silinebilir yer imleri; sayfa ve başlık düzeyinde düzenlenebilir/silinebilir notlar.
- Son ziyaret edilen sayfalar ve başlık/okuma konumu; son konuma dönme ve geçmişi temizleme.
- Seçili metni, kararlı kayıt kimliğini, varsa başlık kimliğini, alıntı çevresindeki bağlamı ve isteğe bağlı notu saklayan metin işaretlemeleri. Sayfa içeriği değiştiğinde yalnızca alıntı ve çevresi eşsiz biçimde eşleşirse otomatik bağla; aksi halde eski/eşleşmeyen uyarısı göster.
- İçe/dışa aktarma, kayıt şeması sürümü, yinelenen kayıtları güncelleme zamanına göre birleştirme ve bu cihazdaki kişisel çalışma verisini silme.
- Tüm kişisel kayıtlar aynı site kökenindeki IndexedDB’de kalır. Sunucuya, Git’e veya üçüncü tarafa gönderim ve cihazlar arası eşitleme yoktur.

Kapsam dışı: hesap/oturum, cihazlar arası eşitleme, Stage 6 çevrimdışı içerik önbelleği, içerik dosyalarına not yazma.

## Mevcut durum ve temas noktaları

Astro + Starlight statik HTML üretir ve genel JavaScript'i `src/components/Header.astro` üzerinden yükleyebilir. Konu/laboratuvar türü ile kalıcı kimlikler içerik ön bilgisinde bulunur. `CurriculumOverview.astro` kütüphane listesini üretir. Aşama 4 Markdown dışa aktarma rotası içerik gövdesinden üretilir; yeni arayüz yer tutucuları bu çıktıya dahil edilmemelidir. Tema/odak tercihleri mevcut küçük yerel ayarlarını sürdürür; bu aşama yalnızca kişisel okuma kayıtlarını yönetir.

## Yaklaşım seçenekleri ve seçilen yol

1. **localStorage:** Basit ve hızlıdır; ancak eşzamanlı, tüm veriyi tek bir JSON metninde tutar ve yedek/not koleksiyonu büyüdükçe kırılganlaşır.
2. **Sürümlü IndexedDB (seçim):** Proje şartnamesinin önerisidir; asenkron, daha geniş kayıt kümelerini taşır ve şema yükseltmesine uygundur. Tek bir `records` deposu ile ilerleme, yer imi, geçmiş, not ve işaretlemeleri ayırıcı `kind` ve sabit kayıt anahtarlarıyla tutar.
3. **Sunucu veritabanı/eşitleme:** Çoklu cihazı sağlayabilir; fakat onaylanmamış hesap, API, gizlilik ve çakışma kararları gerektirir. Aşama 5 için kapsam dışıdır.

Seçim, proje belgesindeki IndexedDB ve yerel veri ilkesiyle uyumludur. Hiçbir ek bağımlılık gerekmez.

## Veri ve davranış kararı

- DB: `mathematica-physica-reading`, sürüm 1; object store `records`, `key` anahtarı ve `kind` indeksi.
- JSON dışa aktarma biçimi: `{ app: "mathematica-physica", schemaVersion: 1, exportedAt, records }`.
- Kalıcı kimlikler dil rotasından bağımsızdır: konular için ör. `A.07`, laboratuvarlar için `R.01`. Kayıt anahtarları tür ve `recordId` ile kurulur; başlıklar sayfada görünen Starlight anchor ID'sini kullanır.
- İçe aktarma imzasız/yanlış uygulama veya desteklenmeyen şema sürümünü reddeder. Geçerli içe aktarma var olan veriyi silmez; aynı anahtarda yerel `updatedAt`/`visitedAt` zamanı eşit veya daha yeniyse yerel kayıt kazanır.
- İşaretleme yeniden bağlama yalnızca kayıtlı başlığın kendi bölümünde tek bir alıntı ve saklanan çevre bağlamı bulunduğunda yapılır. Bölüm değişmiş, metin eşleşmiyor veya eşleşme belirsizse görünür uyarı bırakılır; başka bir bölümdeki benzer cümleye vurgu uygulanmaz.
- İçe aktarılan rotalar aynı kökene ait mutlak-yol rotaları olmalıdır; protokol-bağıntılı (`//host/...`) ve ters eğik çizgili adresler reddedilir.
- Not ve işaretleme metni DOM'a `textContent` ile yazılır; kullanıcı metni HTML olarak çalıştırılmaz.
- Silme düğmesi yalnızca IndexedDB kişisel çalışma kayıtlarını temizler ve etkiyi onay sorusunda açıklar.

## Arayüz

- Konu/laboratuvar sayfasında ilerleme seçimi, sayfa yer imi, bölüm yer imi/not denetimleri, seçili metni işaretleme ve kaydedilen not/işaretlemelerin yönetimi.
- `/workspace/` ve `/en/workspace/` altında son ziyaretler, ilerleme, yer imleri, notlar ve eşleşmeyen işaretlemeler; JSON yedekle/geri yükle ve geçmiş/veri temizleme.
- Kütüphane sayfasının üstünde son okuma konumuna devam bağlantısı.
- Metin ve düğmeler mevcut serif/tema, klavye focus ve TR/EN desenini izler. Kişisel verinin yalnızca bu tarayıcıda tutulduğu arayüzde belirtilir.

## Kabul koşulları

- 100 konu ve 10 laboratuvar sayfasında aynı araçlar, kalıcı ID ve bölüm anchor'ları çalışır; dil değişimi veriyi kaybettirmez.
- Sayfa ziyareti `reading`/`completed` yapmaz; tamamlanma elle seçilir.
- Not, yer imi, ilerleme ve işaretleme sayfa yenilemesinde ve rotalar arası geçişte korunur; silme işlemleri görünür kaydı kaldırır.
- Son okuma rotası/başlığı workspace ve kütüphane devam alanından açılır; geçmiş ayrı temizlenir.
- JSON geçerli veriyle aktarılır; aynı kayıtlar güncelleme zamanına göre birleştirilir; bozuk ve desteklenmeyen belge reddedilir.
- Eşsiz bağlam eşleşmesi olmayan eski alıntıya otomatik vurgu uygulanmaz; kullanıcı uyarıyı görür.
- Üretilen Markdown indirmelerine okuma arayüzü bileşeni sızmaz; içerik sayfaları ve indirilebilir çıktı derlenir.

## Sınırlar

IndexedDB tarayıcı/köken başına ayrıdır; gizli gezinme veya tarayıcı verisini temizleme kayıtları kaldırabilir. Bu aşama Safari/iPad dayanıklılığını veya cihaz eşitlemesini kanıtlamaz. Veri yedeğini kullanıcının indirmesi gerekir; uygulama dış sunucuya kopya göndermez.
