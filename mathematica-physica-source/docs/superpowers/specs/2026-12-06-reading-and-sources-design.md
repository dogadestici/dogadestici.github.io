# Aşama 4 Tasarımı: Okuma ve Kaynak İşlevleri

## Amaç

Aşama 3'te oluşturulan konu iskeletlerini kaynaklara, kişilere, tarihsel olaylara ve ilgili kavramlara bağlamak; kullanıcıya konu ve laboratuvar kayıtlarını çevrimdışı kullanmak üzere Markdown olarak indirme olanağı vermek. Bu çalışma, henüz yazılmamış akademik anlatıların tamamlandığı izlenimini vermeyecek.

## Hedefler

- Pagefind aramasını korumak ve seçilmiş Türkçe/İngilizce eş terimlerin doğru konuya ulaşmasını sağlamak.
- 100 konu ve 10 laboratuvar için başlık, durum ve gövdeyi koruyan, YAML ön bilgisi taşıyan `.md` indirme rotaları oluşturmak.
- Kaynakları kararlı kimliklerle tutan merkezi bir kaynak dizini ve kaynak detay bağlantıları eklemek.
- Kaynakla desteklenmiş küçük bir örnek tarih çizelgesi ve tarihsel araştırmacı dizini eklemek. Başlangıç kapsamı Maxwell, Noether ve Kerr kayıtlarıyla sınırlıdır; mevcut kapsamı tam bilim tarihi veya eksiksiz kişi kataloğu diye sunma.
- Kavram eş terimlerini, ilgili konu kimliklerini ve kaynakları tek bir yapıda göstermek; sayfalar arasında kararlı site içi bağlantılar kullanmak.
- Yeni bölümleri TR arayüzüne eklemek; EN rotalarında Türkçe akademik içeriğin yedek içerik olduğu açık kalmak.

## Bu aşamada olmayanlar

- 100 konunun akademik metnini, eksiksiz kaynakçalarını veya güncel literatür haritasını yazmak.
- Aşama 5 kişisel ilerleme, not, yer imi, geçmiş veya işaretleme özellikleri.
- Aşama 6 kimlik doğrulaması, özel yayın veya çevrimdışı uygulama önbelleği. Aşama 4 indirme işlevi yerel prototipe aittir; yayımlama güvenliği iddia etmez.
- Güncel akademisyenlerin kurum/ünvan bilgilerini yayımlamak veya danışmanlık ilişkisi çıkarsamak.
- Katalogların tamamını araştırılmış tanım ve verilerle doldurmak.

## Mevcut mimari

Starlight `Search.astro` başlıkta yer alıyor ve derleme Pagefind dizini üretiyor. Konu kimlikleri ile ön koşul/ilgili konu bilgileri Starlight doküman frontmatter'ında bulunuyor. Markdown örneği indirme bağlantısı yalnızca teknik test sayfasında var. Merkezi kaynak, kişi veya tarih verisi yok; sözlük bir iskelet.

## Yaklaşım ve kararlar

- İçerik verisi `src/data/` altında kararlı kimlikli TypeScript kayıtları olarak tutulur; kaynak, kişi, olay ve kavram rotaları bu kayıtlardan oluşturulur.
- Her kayıt yalnızca kullandığı başka kayıtların kimliklerine bağlanır. Doğrulanmamış ilişki veya tarih eklenmez; örnek kapsam olduğu açıkça yazılır.
- Kaynak kayıtları bibliyografik bilgiyi, DOI/kalıcı bağlantıyı, kaynak türünü ve doğrulama tarihini taşır. Tarihsel biyografi ve olaylar birincil makale veya belirtilen akademik tarih kaynağına bağlanır.
- Markdown çıktısı geçerli ön bilgi ve özgün Markdown/LaTeX gövdesi içerir. Mevcut konu ve laboratuvar kayıtları saf `.md` olduğu için bileşen dönüştürme gerektiren MDX içerikleri indirme kapsamına alınmaz; bu kayıtlar konu/laboratuvar değildir. Kaynak route links become external source links; other site-only links remain readable route text so downloaded files do not contain broken filesystem-root URLs.
- İndirme düğmeleri konu ve laboratuvar sayfalarında ortak, sade bir satır olarak görünür. Aynı kökenli HTML `download` özniteliği statik barındırmada indirmeyi sağlar; API yanıt başlıkları da Markdown türünü belirtir.
- Pagefind eş terimleri erişilebilir sayfa metninde görünür kalır ve mevcut indeks üzerinden arama yapılır; ayrı bir eş anlamlı arama servisi veya çevrimiçi API eklenmez.
- 1865 Maxwell, 1918 Noether ve 1963 Kerr örnekleri ilgili D.02, A.07, E.03 ve F.04 konularına bağlanır. Bu kaynak ve kişi bağlantıları konu sayfalarından da görünür; registry ile frontmatter ilişkileri iki yönde doğrulanır. Bir profilin konusu veya kariyeri bundan daha genişmiş gibi gösterilmez.
- İndirme rotası kullanıcıya görünen kısa slug kullanır; `0.01` ve `R.01` gibi noktalı kalıcı kimlikler slug'a doğrudan eklenmez. İndirilen başlıkta kalıcı kimlik korunur.

## Kabul koşulları

- Pagefind üretimi sürer; `Killing`, `Killing vector`, `anisotropy` ve `anizotropi` aramaları ilgili sayfalara ulaşır.
- Her 100 konu ve 10 laboratuvar sayfası için benzersiz bir `.md` indirme rotası ve görünen indirme bağlantısı vardır. Çıktı temiz başlık, iskelet durumu ve Markdown gövdesi içerir.
- Kaynak, kronoloji, kişi ve sözlük sayfaları derlenir; kaynak/olay/kişi/kavram kimlikleri ve iç bağlantılar doğrulanabilir. Kronoloji araştırmacı ve konuya göre filtrelenebilir.
- Maxwell, Noether ve Kerr tarihsel kayıtları kaynaklarını ve ilgili konu bağlantılarını gösterir; başka araştırmacılar veya olaylar için tamamlanmışlık iddiası olmaz.
- `pnpm check`, müfredat/Stage 4 doğrulaması ve üretim derlemesi geçer; oluşturulan çıktıda indirme ve yeni dizin rotaları bulunur.

## Açık sınırlar

- Önizleme sunucusu bu araç ortamında kullanıcının tarayıcı oturumuyla paylaşılmayabilir. Derleme çıktısı ve statik HTML denetimi yapılır; gerçek tarayıcı davranışı ayrıca değerlendirilebilir.
- Kaynak bağlantısının açılması, her kaynağın tam metninin açık erişimli veya güncel olduğu anlamına gelmez.
