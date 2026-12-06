# Kararlar

## 2026-12-06

- Giriş animasyonu için M87* ve Sgr A* gibi belirli nesne referansları bırakıldı. Ana sayfada özgün, sanatsal kara delik sahnesi kullanılacak; SVG/CSS tabanlı temsil bilimsel simülasyon olarak sunulmayacak.
- Proje `mathematica-physica` adlı ayrı yerel çalışma dizinine kuruldu.
- Astro 7.4.14, Starlight 0.43.2, `@astrojs/check` 0.9.12 ve TypeScript 6.0.3 sürümleri seçildi. Astro kontrol aracının desteklediği TypeScript sürümü kullanıldı. Sürümler lockfile'a kaydedildi.
- Ortamda `npm` komutu bulunmadığı için mevcut paket yöneticisi pnpm 11.25.0 kullanıldı.
- Astro'nun Markdown işlemcisi olarak Unified seçildi. Astro 7'nin varsayılan işlemcisi Sätteri, `remark-math` ve `rehype-katex` eklenti hattını kullanmadığından Unified kuruldu.
- KaTeX 0.19.1 sürümü hem doğrudan bağımlılık hem de pnpm override olarak sabitlendi.
- Bu çalışma ortamındaki yerleşik Node.js native Rolldown bağlamasını macOS imza denetimi nedeniyle yükleyemedi. Derleme doğrulaması aynı Node.js sürümünün resmi macOS paketindeki çalıştırıcıyla yapıldı; proje yapılandırmasına ortama özel çalışma zamanı ayarı eklenmedi.
- Starlight'ta Türkçe kök dil ve İngilizce ek dil tanımlandı. Çeviri veri yapısı oluşturuldu, tüm arayüz çevirileri sonraki aşamaya bırakıldı.
- Özel erişim ve yayın için herhangi bir hesap, alan adı veya dış servis kurulmadı.

## Aşama 2 — 2026-12-06

- Giriş için ayrı bir sade tipografik ana sayfa ve `/library/` konu grubu dizini eklendi. Astronomik giriş ve animasyon bu aşamaya alınmadı.
- Kütüphane grupları `0, A–L` biçiminde gösteriliyor; kayıtlı sayılar ana şartnamedeki 100 konu toplamını veriyor. Konu başlıklarının kendisi Aşama 3'e bırakıldı.
- Arayüzde doğal beyaz varsayılan olmak üzere doğal beyaz, sıcak, soğuk, tam siyah ve mat karanlık temalar tanımlandı. Tema ve odak modu tercihi `localStorage` içinde saklanıyor.
- Ana sayfa ve kütüphane metinleri için iki dilde ayrı içerik rotaları oluşturuldu. Teknik deneme sayfaları doğrudan URL'de tutuluyor, gezinme menüsünde gösterilmiyor.
- Gövde yazısı için sistem fontu Georgia ve `Times New Roman` yedeği kullanıldı; harici font veya lisans bağımlılığı eklenmedi.
- Yerel tarayıcı önizlemesi bu araç oturumunda erişilebilir olmadığı için tema/odak etkileşiminin görsel incelemesi kullanıcı değerlendirmesine bırakıldı; derleme ve statik çıktı denetimleri yapıldı.

## Aşama 3 — 2026-12-06

- 100 ana konu ayrı Markdown dosyası ve Starlight rotası olarak üretildi. Her dosyada `PROJECT.md` kapsam metni ve aynı akademik bölüm iskeleti var; içerik `skeleton` olarak etiketli.
- Kütüphane dizini statik kopya yerine Astro docs koleksiyonunu sorguluyor; başlık, rota ve grup sayısı sayfalardan türetiliyor.
- Ön koşullar önerilen ilişki olarak eşleştirildi. Okuma sırası katı olmadığından sayfalar bu bağlantıları zorunlu sıra olarak sunmuyor. Laboratuvar bağlantıları, şartnamedeki “çıktı ve bağlantı” değerleriyle sınırlı tutuldu.
- Katalog sayfaları gerekli metadata alanlarını boş şablon olarak gösteriyor; kaynak veya doğrulanmamış fiziksel/matematiksel değer uydurulmadı.
- Müfredat kimlikleri, grup sayıları, ön koşul/ilgili konu hedefleri ve yerel içerik bağlantıları için `pnpm validate:curriculum` komutu eklendi.
- Aşama 3 bu içerik planının uygulanmasıdır; tam ders yazımı, kaynakça ve bilimsel doğrulama daha sonraki ayrı işlerdir.

## Aşama 4 — 2026-12-06

- Kaynak, kişi, kronoloji ve kavram verileri `src/data/research.json` içinde kararlı kimliklerle tutuluyor. Bu yapı tek kaynak; dizin sayfaları ve konu bağlantıları buradan besleniyor.
- Bilim tarihi/kişi sayfaları Maxwell, Noether ve Kerr ile sınırlı, açıkça kısmi örneklerdir. Her tarihsel yayın kaydı birincil kaynağa, biyografiler ayrı ikincil kayda bağlanır. Tam akademik içerik izlenimi verilmez.
- Kavram dizini 19 terim/kayıt içeriyor. İlgili konu sayfalarında geri bağlantılar ve arama eşleri görünür; tanım ve kaynaklandırma bekleyen terimler böyle etiketlenir.
- Markdown indirmesi mevcut `.md` konu/laboratuvar kayıtlarının gövdesi ve yalın YAML metadata'sını verir. UI indirme bağlantısı dışa aktarılan metinden çıkarılır. Kaynak bağlantıları doğrudan kaynak URL'sine çevrilir; diğer site içi hedefler dosya sisteminde kırık bağlantı olmaması için okunabilir rota metni olarak verilir. Kalıcı ID noktasız URL slug'ına çevrilir ve indirme özniteliği statik barındırmada da indirmeyi sağlar.
- Örnek tarih/araştırmacı verileri Maxwell, Noether ve Kerr ile sınırlıdır. Noether'in 1918 metni Göttingen Devlet ve Üniversite Kütüphanesinin dijital taramasına bağlanır; kütüphanenin kullanım şartları kaynak kaydında korunur.
- Kronoloji kişi ve konu seçicileriyle filtrelenir; JavaScript devre dışıyken tüm kayıtlar görünür.
- Aşama 4 indirme ve Pagefind çıktıları yerel prototip kapsamındadır. Özel sunucu kimlik doğrulaması veya çevrimdışı veri koruması Aşama 6'ya bırakılır.

## Aşama 5 — 2026-12-06

- Kişisel ilerleme, yer imi, geçmiş, not ve işaretleme kayıtları site kökenine ait IndexedDB'de saklanır; sunucuya veya Git'e yazılmaz.
- Veritabanı `mathematica-physica-reading`, şema sürümü `1`; kayıtlar tek `records` deposunda tür ve sabit konu/laboratuvar kimliğiyle anahtarlanır.
- JSON yedeği uygulama kimliği ve şema sürümü taşır. İçe aktarma geçersiz dosyayı bütünüyle reddeder ve aynı anahtarda daha yeni yerel kaydı koruyacak biçimde birleştirir.
- Okuma durumu kullanıcı tarafından seçilir; sayfa ziyareti tamamlandı durumuna geçirmez. Son okuma rotası, bölüm anchor'ı ve kaydırma konumu geçmişte tutulur.
- İçerik değişikliğinde işaretleme yalnızca alıntı/bağlam eşsiz ve başlık ID'si bulunur durumdaysa gösterilir; diğer kayıtlar uyarıyla kalır.
- Otomatik eşitleme, hesap ve Stage 6 çevrimdışı önbelleği bu aşamada eklenmez. Kullanıcı yerel depoyu JSON yedeğiyle taşır.
- Metin işaretlemesi yalnızca kayıtlı başlığın kendi içeriğinde, bağlamı tekil eşleşirse yeniden bağlanır. Aynı metin düğümündeki birden çok eşleşme geç konumdan erken konuma işlenerek DOM düğüm bölünmesinin sonraki işaretlemeleri atlaması önlenir.
- JSON'dan gelen rotalar dış kökene yönlenmeyi önlemek için aynı-köken doğrulamasından geçer. İngilizce ve Türkçe çalışma alanı kayıt bağlantıları geçerli dil rotasına uyarlanır.

## Aşama 6 — 2026-12-06

- Kullanıcının “internetli olsun” yönlendirmesi Aşama 6'nın özel internet erişimi + seçilmiş offline sayfa kapsamı olarak alındı.
- Ücretsiz Cloudflare Workers statik varlık dağıtımı, `workers.dev` adresi ve Worker düzeyinde Cloudflare Access seçildi; özel alan adı satın alınmıyor. Cloudflare Pages kullanılmıyor; Worker düzeyindeki Access tüm Worker adreslerine uygulanır.
- Production Worker, Access kimliği ile `ACCESS_ALLOWED_EMAIL` secret'ındaki tek e-posta eşleşmeden hiçbir içeriği sunmaz. Secret veya Access yoksa 503/403 döndürür. Yerel geliştirme bypass'ı yalnız `--env local` ve loopback sunucuda çalışır.
- Üretim dağıtımı, hesap bağlama, Access policy, e-posta sırrı ve canlı bypass kontrolü kullanıcı hesabı gerektirdiğinden bu değişiklikte yapılmadı.
- Offline cache yalnızca kullanıcı düğmeyle kaydettiği konu/laboratuvar sayfaları ve aynı kökenli görünüm dosyalarını tutar; çalışma alanı, notlar, yedekler, indirmeler ve Access yanıtları tutulmaz. Offline kopya Access oturumu kapandıktan sonra da aynı cihazda açılabilir; kullanıcıya bu uyarı gösterilir.
- Sonraki yönlendirme: kullanıcı Cloudflare yerine kendi GitHub hesabını kullanmak istedi. Kaynak repository'si private, site public olacak. Kullanıcı açıkça private repository olarak paylaşılmasını istedi; public output-only repository GitHub'a gönderilmeyecek. GitHub Desktop'ta `dogadestici` hesabı doğrulandı. Private repo Pages plan tarafından destekleniyorsa Actions ile yayınla; desteklenmiyorsa repo görünürlüğünü değiştirmeden önce alternatif iste. Cloudflare yerel hazırlığı devre dışı/beklemede.
