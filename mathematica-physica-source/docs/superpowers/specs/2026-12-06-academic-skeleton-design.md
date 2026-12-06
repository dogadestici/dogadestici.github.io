# Aşama 3 Tasarımı: Akademik İskelet

## Amaç

Şartnamedeki 100 ana konuyu, 10 araştırma laboratuvarını ve destekleyici katalogları Mathematica Physica içinde ayrı, gezinilebilir içerik kayıtlarına dönüştürmek. Bu aşama akademik içeriği yazılmış veya kaynaklandırılmış gibi göstermeyecek; her kayıt açıkça `skeleton` (iskelet) durumunda kalacak.

## Kapsam

- Şartnamedeki kimlik ve Türkçe konu başlıklarını aynen koruyan 100 ayrı MDX rota.
- Her konuda grup kodu, kalıcı konu kimliği, önerilen ön koşullar, şartname metninden türetilen ilgili konu bağlantıları, planlanan akademik kapsam ve ortak bölüm başlıkları.
- 10 ayrı araştırma laboratuvarı kaydı ve ana konu bağlantıları.
- Matematiksel araçlar, integrallenebilir sistemler genişleme listesi, alternatif kütleçekim teorileri, uzayzaman çözümleri ve kavram sözlüğü için iskelet katalog sayfaları.
- Kütüphane sayfasında grup kayıtlarından beslenen konu bağlantıları; akademik iskelet durumlarının görünür olması.
- İçerik kimliği, sayfa sayısı, grup toplamları ve bağlantı hedeflerini denetleyen yerel doğrulama komutu.

## Kapsam dışı

- 100 konunun tam ders metinleri, tarihsel iddialar, kaynakça ve güncel literatür araştırması.
- Laboratuvarlarda gerçek hesapların veya yeni bilimsel sonuçların sunulması.
- İngilizce akademik içerik çevirisi. İngilizce arayüz, Starlight'ın açık Türkçe içerik yedeğini kullanacak.
- Önceki aşamaların özel erişim, kişisel çalışma araçları, yayın veya animasyon işleri.

## Yaklaşım

Her ana konu, şartnamenin istediği gibi ayrı MDX dosyasında ve ayrı rotada tutulur. Kimlik ve bağlantı metadata'sı Starlight docs şemasına eklenir; kütüphane dizini bu metadata'yı içerik koleksiyonundan okur. Böylece başlık ve rota listesi ayrı bir elle güncellenen kopya olmaz.

Tek bir dosyada 100 içeriği saklayıp sayfaları kodla üretme seçeneği ayrı sayfa ve MDX şartıyla uyuşmadığı için kullanılmaz. Kaynak belge başlıkları, açıklama metinleri ve mevcut aşama 2 grup verisi korunur; sayfa gövdeleri yalnızca iskelet şablonu ve açıkça etiketlenmiş planlanan kapsam taşır.

## İçerik durum modeli

- `contentType`: `topic`, `lab`, `catalog` veya `path`.
- `status`: `skeleton`; içerik yazımı ve akademik kontrol gelene kadar başka duruma yükseltilmez.
- `topicId`, `labId`, grup kodu ve bağlantı dizileri kararlı dizin anahtarlarıdır.
- Ön koşullar yalnızca “önerilen hazırlık” olarak sunulur; şartnamedeki öğrenme yolları katı sıra değildir. Açık rotadan çıkarılmayan eşleştirmeler `prerequisiteReview: pending` olur ve boş dizi “ön koşul yok” şeklinde sunulmaz.
- Teori ve uzayzaman katalog kayıtları ad, ilişki ve durumun yanı sıra şartnamede sayılan bilgi alanlarını tamamlanacak alan listesi olarak içerir. Kaynak araştırması yapılmadan fiziksel/matematiksel değer yazılmaz.

## Kabul koşulları

- 100 benzersiz ana kimlik ve 10 benzersiz laboratuvar kimliği.
- Her grup sayısı şartnamedeki `0:3, A:8, B:9, C:9, D:8, E:10, F:9, G:8, H:10, I:6, J:7, K:7, L:6` dağılımına uyar.
- Ön koşul ve ilgili konu kimlikleri var olan ana konulara veya laboratuvarlara çözümlenir; sayfa rotaları benzersiz olur.
- Her konu, laboratuvar ve katalog iskelet durumu ve tamamlanmamış içerik uyarısı gösterir.
- Türkçe ve İngilizce kütüphane rotaları tüm kayıtları doğru iç bağlantılarla listeler.
- Astro tip denetimi, müfredat doğrulaması ve site derlemesi başarılı olur.

## Uygulayıcı kararları

- Önerilen öğrenme sırası katı bir ön koşul grafiği değildir. Ön koşullar yalnızca temel matematiksel/fiziksel bağımlılıklar için öneri olarak atanır; boş listeler ayrıca “eşleştirme bekliyor” diye işaretlenir.
- Kaynak belgedeki her konu tanımı planlanan kapsamın dayanağı olarak korunur; cümlelerden bağımsız akademik iddia veya kaynak üretilmez.
- İki dilde arayüz sürer, akademik içerik Türkçe kalır ve standart Starlight yedek içerik bildirimi kullanılır.

## Tasarım kontrolü kararları

- Builder check katalog alanlarının yalnızca ad/bağlantı olarak mı kalacağı, yoksa şablon alanlarıyla mı gösterileceğini sordu. Her kayıtta şartnamedeki alanları tamamlanacak şablon olarak göstermek seçildi; araştırılmış değerler bu aşamada yazılmıyor.
- Builder check ön koşulların tamamının atanıp atanmayacağını sordu. Aşama 6'nın önerilen rotaları temel alınacak, ayrıca konu açıklamalarındaki açık bağımlılıklar kullanılacak. Doğrudan dayanak yoksa zorunlu ilişki uydurulmayacak ve kayıt inceleme bekliyor diye işaretlenecek.
