# Mathematica Physica — Ana Proje Belgesi

> **Sürüm:** 1.0 · **Tarih:** 6 Aralık 2026 · **Durum:** Akademik kapsam ve kullanıcı tercihleri onaylandı. Uygulama başlangıcı.
>
> **Belge türü:** Bağımsız proje şartnamesi, akademik müfredat, içerik üretim standardı, tasarım ve teknik uygulama yol haritası.
>
> Bu belgeyi ChatGPT Work, Claude, Claude Code, Codex veya başka bir yapay zekâya tek başına ver. Önceki sohbetlere erişim gerektirmemelidir. Belge proje sahibinin kararlarını, önerilen teknik varsayımları ve henüz yapılmamış işleri birbirinden ayırır. Belgenin bulunması, bir sitenin ya da akademik ders dosyalarının zaten üretildiği anlamına gelmez.

## Belge haritası

| Bölüm | İçerik |
|---|---|
| 0–2 | AI çalışma kuralları, akademik hedefler ve kullanıcı kararları |
| 3–6 | 100 konu, alt konular, yöntemler, kataloglar, 10 laboratuvar ve öğrenme rotaları |
| 7–9 | Akademik anlatım, tarih, kaynak kontrolü, notasyon ve dosya şablonu |
| 10–12 | Web sitesi, 5 okuma teması, kişisel işlevler, astronomik giriş ve güvenlik |
| 13–15 | İçerik üretimi, test ölçütleri ve uygulama yol haritası |
| 16–18 | İlk uygulama talimatı, tekrar kullanılabilir AI görevleri ve durum kaydı |

## 0. Bir yapay zekâ bu belgeyi nasıl kullanmalı?

Bu metin proje için güncel başlangıç referansıdır. Kullanıcı yeni bir karar verdiğinde, o kararı uygula ve belgedeki ilgili bölümü güncelle. Onaylanmış akademik müfredatı gerekçesiz daraltma veya yeniden adlandırma. Kullanıcıdan zaten cevaplanmış soruları tekrar sorma. Uygulama ortamına özgü eksikler varsa yalnızca gerekli olanı belirt ve güvenli, geri alınabilir işleri yap.

- Önce proje dizinini ve varsa mevcut Git deposunu incele. Mevcut dosyaları silme, üstüne yazma veya başka projeye karışma.
- Bu belgeyi `PROJECT.md` adıyla depo kökünde tut. İşler ilerledikçe `STATUS.md`, `DECISIONS.md` ve `CHANGELOG.md` ile güncel durumu koru. Yeni AI oturumlarına ana belgeyle birlikte son durum kaydını ver.
- İşleri §15'teki aşamalara göre yap. Her çalışmada tek bir aşamayı veya açıkça belirlenmiş alt görevi tamamla, çıktıyı denetle, yapılanları ve eksikleri raporla. Kullanıcı istemeden başka aşamaya atlama.
- İlk hedef çalışan özel kütüphane altyapısıdır. 100 konunun metnini aynı anda üretme. Önce iskelet, sonra alt başlıklar, sonra kaynaklandırılmış içerik.
- Kullanıcının hesaplarına, uzak depolara, alan adına, ücretli hizmetlere veya herkese açık yayınlara ilişkin yetki varsayma. Kimlik bilgilerini belgeye, sohbete, Git geçmişine veya istemci JavaScript'ine koyma.
- Yapılmayan testleri yapılmış, doğrulanmayan kaynakları doğrulanmış, taslak sayfaları bitmiş gösterme. Sadece mevcut oturumda gerçekten yapılan işleri raporla.
- Ders içeriklerinde kişisel göndermeler kullanma. Proje sahibine özel amaçlar bu ana belgede kalır. İçerik dosyaları ileride paylaşılabilir akademik metinlerdir.

## 1. Proje sahibi ve akademik amaç

Doğa Destici, Ankara Üniversitesi Matematik Bölümü lisans öğrencisidir. Matematiksel fizik, geometrik mekanik, integrallenebilir sistemler ve teorik kütleçekim üzerine bir araştırma kariyeri oluşturmak istemektedir. Mevcut araştırması *Critical Orbits and Equatorial Scattering of Massive Particles in Overspinning Kerr Spacetimes* başlıklı, aşırı dönen Kerr geometrisinde ekvatoryal zamansı geodeziklerin kritik yörüngeleri ve saçılması üzerinedir. Kütüphane bu makalenin devamı değildir ve onunla sınırlı kalmaz.

Hedef, literatürün dilini öğrenmek, matematiksel yöntemleri bağımsız kullanabilmek, fiziksel varsayımları anlayabilmek, yeni araştırma önerilerini bilinçli değerlendirmek ve özgün araştırma soruları oluşturabilmektir. Örneğin bir akademisyen Kerr–NUT geometrisi yerine Chern–Simons kütleçekimi önerebilir. Kullanıcı bu iki alanın ne olduğunu, hangi problemleri barındırdığını, ne tür ön bilgi gerektiğini ve hangi yönün kendi araştırma hedefiyle uyumlu olduğunu tartışabilmek istemektedir.

### 1.1. Araştırma çizgileri

- **David Kubizňák, Valeri Frolov, Pavel Krtouš:** Geometrik simetriler, Killing–Yano yapıları, principal tensor, Kerr–NUT–(A)dS geometrileri, geodezik integrallenebilirlik ve alan denklemlerinin ayrılabilirliği.
- **Bayram Tekin, Stanley Deser:** Teorik kütleçekim, yüksek eğrilikli teoriler, üç boyutlu kütleçekim, lineerleştirilmiş denklemler, korunmuş yükler, vakum ve serbestlik derecesi analizi.
- **Yaghoub Heydarzade:** Kesin uzayzaman çözümleri, dinamik solucan delikleri, anizotropik madde kaynakları, kozmolojik geometriler ve modifiye kütleçekim.
- **Pavel Winternitz, Willard Miller, Sarah Post ve daha geniş integrallenebilir sistemler literatürü:** Klasik ve kuantum süperintegrallenebilirlik, simetri cebirleri, ayrılabilirlik ve sınıflandırma.

Bu isimler araştırma yönünü tarif eder, bütün çalışma konuları bu kişilere atfedilmez. Kütüphanenin kapsamı onların makalelerinden geniştir. Özellikle süperintegrallenebilirlik bağımsız bir merkezî alan olarak işlenir. Gizli simetri, Liouville integrallenebilirliği ve süperintegrallenebilirlik aynı özellik değildir.

### 1.2. Öğrenme profili ve ön bilgi ilkesi

Kullanıcı analiz, kompleks analiz ve diferansiyel geometride matematiksel anlatımı anlayabilir, ancak tanım ve yöntem isimlerini veya hesap adımlarını unutabilir. Hausdorff koşulu, Riccati dönüşümü ve benzeri bilgiler gerektiği yerde kısa hatırlatmalarla verilmelidir. Bütün lisans matematiğini yeniden öğretmek amaç değildir.

Fiziksel altyapıda ise ciddi boşluklar bulunabilir. Killing simetrisinin niçin tanımlandığı, basıncın enerji-momentum tensörüne nasıl girdiği, anizotropi, gauge, spin, entropi ve benzeri kavramlar bilinmiyor varsayılabilir. Fiziksel niceliğin anlamı, matematiksel ifadesi, birimi, varsayımları ve bağlamı açıklanmalıdır.

Standart Newton mekaniği, elektromanyetizma, özel görelilik ve kuantum mekaniğinin tam üniversite müfredatını tekrar etme. Bu derinlik için David Tong ve diğer temel kitaplar tamamlayıcı kaynaklardır. Bununla birlikte proje için gereken analitik mekanik ve ileri geometri ayrıntılı işlenir. Her dosya kendi konusunu anlamak için gerekli hatırlatmaları içerir. İleri kavramlar ilk geçişte tanımlanır veya sınırlı bir ön bakış olduğu açıkça belirtilir. Bağımsız okunabilirlik, tüm ön koşul teorilerinin her dosyada yeniden ispatlanması demek değildir.

### 1.3. Akademik kapsamın sınırı

Merkezde matematiksel yapı, geometri, simetri, korunum, integrallenebilirlik ve kütleçekim bulunur. Gözlemsel astrofizik ve deney düzenekleri yalnızca ilgili teorik araştırmanın anlamını kuracak ölçüde yer alır. Kuantum alan teorisi ve kuantum kütleçekimi uzun vadeli genişleme alanlarıdır. Bu kaynak hiçbir zaman profesyonel hakem değerlendirmesinin veya bütün bir yüksek lisans eğitiminin otomatik eşdeğeri olarak sunulmaz.

## 2. Kesinleşen kullanıcı kararları

| Karar | Seçim |
|---|---|
| Proje adı | **Mathematica Physica** |
| Erişim | Özel internet erişimi. İlk dönemde kişisel kullanım, ileride açık yayın ihtimali |
| Dil | Türkçe ve İngilizce arayüz, akademik metin başlangıçta Türkçe, teknik terimlerin İngilizce karşılıkları |
| Görünüm | Sade akademik metin, serif gövde yazısı, okunaklı matematik, kart ve kutucuk ağırlıklı tasarım yok |
| Düzen | Odak modu. Konu menüsü ve sayfa içindekiler gerektiğinde açılıp kapanır |
| Temalar | Doğal beyaz, sıcak, soğuk, tam siyah, mat karanlık |
| Özellikler | Arama, okuma ilerlemesi, yer imleri, kişisel notlar, geçmiş, Markdown indirme, kavram bağlantıları, kaynak kütüphanesi, metin işaretleme, bilim tarihi kronolojisi, akademisyenler/ekoller, çevrimdışı okuma |
| Giriş hikâyesi | Ölçekler arası yolculuk (zoom). Evren, galaksiler, yıldızlar, bulutsular, kara delikler ve geometri |
| Kara delik görseli | M87* veya Sagittarius A* referansı olmadan, özgün ve etkileyici sanatsal kara delik sahnesi |
| Giriş estetiği | Gri-siyah uzay, parlak merceklenme halkası ve birikim diski; gözlemsel veri veya fiziksel simülasyon iddiası yok |
| Akademik müfredat | 100 ana konu, 10 araştırma laboratuvarı, genişletilebilir kataloglar ve ekler kabul edildi |
| Üretim yaklaşımı | Önce site altyapısı, sonra konu ve alt başlık iskeletleri, ardından içerikler tek tek |

Referanslar: https://logartis.info ve https://wodniack.dev (giriş atmosferi ve hareket), https://omerahat.com (kolay gezilebilir sade içerik). Bunlar esin kaynaklarıdır, tasarım veya kaynak kod birebir kopyalanmaz. Bu sitelerin güncel tasarımları henüz bu belge için yeniden incelenmedi.

### 2.1. Uygulama durumu ve açık kararlar

Yerel altyapıda Astro 7.4.14, Starlight 0.43.2, TypeScript 6.0.3, Markdown/MDX ve KaTeX 0.19.1 seçilip kuruldu. Starlight'ın Pagefind araması etkin. Paket yöneticisi olarak ortamda bulunan pnpm 11.25.0 kullanıldı. Bu, yerel uygulama tercihi olup yayın hizmeti seçimi değildir. Alan adı, kimlik doğrulama sağlayıcısı, barındırma bütçesi ve cihazlar arası not eşitlemesinin yöntemi henüz seçilmemiştir. Yerel not saklama ve dışa aktarma ilk sürüm için önerilir. Çoklu cihazda otomatik eşitleme ayrıca değerlendirilir. PDF indirme, günlük rastgele kavram, canlı arXiv akışı, bilgi grafiği ve hesaplayıcılar mevcut seçimde işaretlenmemiştir, bu nedenle zorunlu sürüm kapsamına dahil değildir. Yazdırılabilir görünüm ve sözlük bağlantıları destekleyici akademik altyapı olarak önerilir.

## 3. Akademik içerik mimarisi ve ölçek

100 ana konu: 0 grubu üç konu, A sekiz, B dokuz, C dokuz, D sekiz, E on, F dokuz, G sekiz, H on, I altı, J yedi, K yedi, L altı. Aşağıdaki kimlikler kalıcıdır. Başlık çevirisi veya URL değişse bile kimlik korunmalıdır. Alt bölüm eklendiğinde tüm konular yeniden numaralandırılmaz. Bir dosya uzunluğu konuya göre değişir. Karmaşık konular için 40–80 basılı sayfa eşdeğeri düşünülebilir, ancak bu katı bir kota değildir. 100 konunun 40 sayfa ortalaması yaklaşık 4.000 sayfa eder. İlk sürüm bu metinlerin tamamını içermez.

Her ana konu, aşağıdaki bilimsel kapsamı içeren ayrı bir Markdown/MDX içerik dosyası ve sitede ayrı bir rota olarak tasarlanır. Alt başlıklar üretimden önce ayrıntılı planlanır. Uzun dosyalar aynı kimlik altında birden çok sayfaya ayrılabilir. Her konuya ön koşullar, ilgili konu bağlantıları, temel ve ileri düzey ayrımı, kaynak listesi ve doğrulama durumu eklenir. Müfredatın aşağıdaki başlıkları ve alt konuları proje planıdır, tamamlanmış veya bilimsel olarak hakem denetiminden geçmiş ders metinleri değildir.

### 3.0. Bilim tarihi ve başlangıç (3 konu)

#### 0.01 — Matematiksel fiziğin doğuşu ve tarihi (History of Mathematical Physics)
Antik doğa felsefesi, İslam dünyasında matematik, optik ve astronomi, Kopernik, Tycho Brahe, Kepler ve Galileo, bilimsel devrim, Newton ve Leibniz'in kalkülüs tartışması, Euler–Lagrange–Laplace çizgisi, Hamilton ve Jacobi, Öklid dışı geometriler, Gauss, Bolyai, Lobachevsky ve Riemann, Klein'ın Erlangen programı, Lie ve Killing, Poincaré ve klasik mekaniğin sınırları, Maxwell, Lorentz ve özel görelilik, Einstein–Hilbert–Noether, kuantum devrimi, Schwarzschild'den Kerr'e, Yano ve Carter, modern geometrik fizik ve kütleçekim teorileri, Türkiye'de matematiksel fizik tarihi. Genel kronoloji, teknik dosyalara çapraz bağlantılar, tarihsel olayların kaynakları ve araştırma ekollerinin ortaya çıkışı. Bu dosyada tüm ileri teoremleri ispatlama, fakat matematiksel düşüncenin nasıl değiştiğini ve fiziksel problemlerin neden yeni yöntemler gerektirdiğini anlat.

#### 0.02 — Matematiksel fizik nedir? Araştırma haritası (Research Landscape)
Matematik, matematiksel fizik, teorik fizik, matematiksel görelilik, geometrik analiz, teorik kütleçekim, astrofizik, kozmoloji, geometrik mekanik, dinamik sistemler, klasik ve kuantum alan teorileri arasındaki ayrımlar ve kesişimler. Analitik, geometrik, sayısal, aksiyomatik ve fenomenolojik araştırma biçimleri. arXiv `gr-qc`, `hep-th`, `math-ph`, `math.DG`, `math.DS`, `astro-ph` sınıfları. Örnek araştırma makalesinin alanı ve yöntemi nasıl belirlenir? Bir matematik öğrencisinin farklı yönlere geçişi ve araştırma yönünün seçilmesi.

#### 0.03 — Notasyon, birimler ve matematiksel okuryazarlık (Notation and Conventions)
Einstein toplam konvansiyonu, serbest/kukla indisler, koordinat ve ortonormal çerçeveler, üst/alt indis, doğal ve geometrik birimler, Planck birimleri, boyut analizi, metrik imzası, Riemann işaret konvansiyonları, simetrizasyon ve antisimetrizasyon, Hodge ve Levi-Civita gösterimleri, asimptotik notasyon, mertebe açılımları, yerel/global ifadeler, koordinat bağımlılığı, fiziksel argüman ve matematiksel ispat ayrımı. Tüm kütüphane için ortak konvansiyonlar §9'da önerilir, bu dosya onların eğitim amaçlı açıklamasıdır.

### A. Analitik ve geometrik mekanik (8 konu)

#### A.01 — Newton'dan Lagrange'a: Mekaniğin dönüşümü
Newton yasalarının yapısı, determinizm ve başlangıç değer problemi, merkezî kuvvetler, enerji/momentum/açısal momentum, genelleştirilmiş koordinatlar, kısıtlar, holonomik ve holonomik olmayan kısıtlar, konfigürasyon uzayı, sanal yer değiştirmeler, d'Alembert ilkesi. Kuvvet denklemlerinden geometrik ve analitik mekaniğe geçiş. Tam bir temel mekanik müfredatının tekrarı yerine Lagrange'a giden matematiksel nedenler.

#### A.02 — Varyasyonlar hesabı ve durağan eylem ilkesi (Calculus of Variations)
Fonksiyonel, fonksiyonelin varyasyonu, varyasyonel türev, sabit uç noktalar, kısmi integrasyon, sınır terimleri, Euler–Lagrange denkleminin adım adım türetimi, ikinci varyasyon, durağan eylem/minimum eylem ayrımı, brachistochrone, Fermat ilkesi, Hamilton ilkesi, geodeziğin varyasyonel karakterizasyonu. Daha sonra alan teorisi ve Einstein–Hilbert eylemine taşınacak yöntemler.

#### A.03 — Lagrange formalizmi
Lagrangian, kinetik ve potansiyel enerji, genelleştirilmiş momentum, Euler–Lagrange örnekleri, çevrimsel koordinatlar, Routh indirgemesi, Lagrangian'ın tek olmaması, toplam türev eklenmesi, düzenli ve tekil Lagrangian, eğri uzayda parçacık hareketi, hız bağımlı potansiyeller ve kısıtlı sistemlerin motivasyonu.

#### A.04 — Hamilton formalizmi
Legendre dönüşümü, tersinirlik, Hamiltonian, Hamilton hareket denklemlerinin türetimi, konfigürasyon uzayı ve faz uzayı, enerji ile Hamiltonian ayrımı, Hamiltonyen vektör alanları, faz akışı, Liouville hacim teoremi, zamana bağlı Hamiltonyenler, kısıtlı Hamiltonyen sistemlere giriş.

#### A.05 — Poisson parantezleri ve kanonik dönüşümler
Poisson parantezi, bilineerlik, antisimetri, Jacobi özdeşliği, Leibniz kuralı, Poisson cebiri, gözlenebilirlerin evrimi, ilk integraller, kanonik koordinatlar, kanonik dönüşümler, üreteç fonksiyonları, Poisson yapısının korunması, sonsuz küçük kanonik dönüşümler, kuantum komütatörleriyle ilişki ve bunun sınırları.

#### A.06 — Simplektik geometri (Symplectic Geometry)
Simplektik manifold, kapalı ve dejenere olmayan iki-form, kotanjant demeti, kanonik bir-form ve simplektik iki-form, Hamiltonyen vektör alanı, Darboux teoremi, Lagrangian altmanifoldlar, Poisson manifoldları, presimplektik yapılar. Hamilton denklemlerinin koordinattan bağımsız yapısı, faz akışı ve geometrik mekanik.

#### A.07 — Noether teoremi ve simetri
Sürekli ve kesikli simetriler, eylemin değişmezliği, sonsuz küçük dönüşümler, Noether'in birinci teoremi, enerji, momentum ve açısal momentumun korunması, sınır terimine kadar değişmezlik, Noether akımları, ikinci teorem, yerel gauge simetrileri ve Noether özdeşlikleri, genel görelilikteki rol. Emmy Noether'in Göttingen'deki akademik koşulları ve Einstein, Hilbert, Klein bağlamı kaynaklı biçimde.

#### A.08 — Geometrik indirgeme ve momentum map
Grup etkileri, simplektik ve Hamiltonyen grup etkileri, momentum map (momentum haritası), eşdeğişimlilik, korunmuş nicelikler ve grup hareketleri, Marsden–Weinstein indirgemesi, düzenli değerler ve serbest/uygun grup etkisi koşulları, Poisson indirgemesi, serbestlik derecesinin azaltılması, merkezî kuvvet örneği ve görelilikte simetri indirgemesi.

### B. İntegrallenebilirlik ve süperintegrallenebilirlik (9 konu)

#### B.01 — Hamilton–Jacobi teorisi
Hamilton–Jacobi denkleminin türetimi, temel ve karakteristik fonksiyonlar, kanonik dönüşümler ve tam integral, değişkenlerine ayırma ve ayrılma sabitleri, geometrik yorum, serbest parçacık, harmonik osilatör ve Kepler örnekleri, eğri uzay ve relativistik geodezikler. Ayrılabilirlik ile çözülebilirlik ayrımına giriş.

#### B.02 — İntegrallenebilirlik nedir?
Denklem çözmek ile integrallenebilirlik arasındaki fark, first integral, fonksiyonel bağımsızlık ve diferansiyellerin rankı, involüsyon, Poisson-komütatif aileler, serbestlik dereceleri, Liouville integrallenebilirliği, tam integrallenebilirlik, yerel/global, düzgün/analitik/meromorfik integraller, Hamiltonyen olmayan integrallenebilirlik kavramları, kuadratür. Hamiltonian dahil n bağımsız ve involüsyondaki integralin 2n boyutlu düzenli Hamiltonyen faz uzayındaki rolü.

#### B.03 — Liouville–Arnold teoremi
Düzenli seviye kümeleri, değişmez manifoldlar, kompakt ve bağlantılı bileşenler, değişmez toruslar, Liouville–Arnold teoreminin koşulları ve ispatı, aksiyon-açı değişkenleri, frekans vektörleri, periyodik ve yarı periyodik hareket, rezonanslar, topolojik engeller ve Hamiltonyen monodromi. Global aksiyon-açı koordinatlarının her sistemde var olmadığına dikkat et.

#### B.04 — Süperintegrallenebilirlik
Liouville integrallenebilirliğinden ek ilk integrallere geçiş, minimal ve maksimal süperintegrallenebilirlik, bağımsızlık ile involüsyon ayrımı, düzenli ve durağan olmayan bölgede 2n−1 üst sınırının gerekçesi, kapalı/bağlı yörüngelerle ilişki ve gerekli varsayımlar, simetri cebirleri, ikinci ve yüksek mertebeli integraller, klasik ve kuantum süperintegrallenebilirlik, eğri uzaylar, sınıflandırma problemleri. Ek integrallerin tamamının karşılıklı involüsyonda olması gerekmez. İleri kaynak Miller–Post–Winternitz.

#### B.05 — Kepler problemi, Runge–Lenz vektörü ve gizli simetriler
Merkezî kuvvet, Kepler yörüngeleri, açısal momentum, Laplace–Runge–Lenz vektörünün türetimi ve korunumu, yörüngenin geometrik belirlenmesi, bağlı/bağsız hareket, Bertrand teoremi, izotropik harmonik osilatör, dinamik SO(3), SO(4), SO(3,1) simetrileri ve enerjiye bağlı yapı, hidrojen atomundaki dejenerasyon, Killing tensörleriyle bağlantı.

#### B.06 — Süperintegrallenebilir sistemlerin sınıflandırılması
Fris ve Winternitz çizgisi, Smorodinsky–Winternitz sistemleri, Higgs osilatörü, küresel ve hiperbolik Kepler, TTW sistemi, ikinci/yüksek mertebeli integraller, kuadratik ve polinom simetri cebirleri, potansiyel sınıflandırmaları, Bertrand–Darboux denklemi, Stäckel dönüşümü, coupling constant metamorphosis, kuantum süperintegrallenebilirlik ve dejenerasyon.

#### B.07 — Stäckel sistemleri ve ayrılabilirlik teorisi
Ayrılabilir koordinatlar, ortogonal ayrılabilirlik, Stäckel matrisi ve metrikleri, Killing tensörlerinin özvektör dağılımları, Killing–Stäckel cebiri, Levi-Civita koşulları, Benenti sistemleri, Nijenhuis/Haantjes geometrisinin ilgili kısımları, Hamilton–Jacobi ve Schrödinger ayrılabilirliği, Robertson koşulu. Ayrılabilirlik, integrallenebilirlik ve geometrik simetri arasındaki kesin bağlantılar ve varsayımlar.

#### B.08 — İntegrallenemezlik, kaos ve KAM teorisi
Üç cisim problemi, Poincaré, sabit noktalar, kararlılık, faz portreleri, Poincaré kesitleri, Lyapunov üsleri, separatrix, homoklinik/heteroklinik yörüngeler, Hamiltonyen kaos, KAM teoreminin varsayımları, rezonanslar, torusların bozulması, Melnikov yöntemi, kaotik geodezik hareket, pertürbe sistemler. Sayısal kaos göstergesinin tek başına matematiksel integrallenemezlik ispatı olmadığını açıkla.

#### B.09 — Modern integrallenebilirlik yöntemleri
Lax çiftleri, izospektral evrim, izlerden korunum yasaları, Toda kafesi, solitonlar, sonsuz boyutlu sistemler, monodromi yöntemleri, diferansiyel Galois teorisi, varyasyon ve normal varyasyon denklemleri, Ziglin ve Morales–Ramis teorisi, meromorfik integrallenebilirlik için gerekli koşullar, integrallenemezlik ispatları. Bi-Hamiltonyen sistemlere ve ters saçılmaya geçiş. Her teoremin analitiklik ve çözüm eğrisi gibi varsayımlarını belirt.

### C. Diferansiyel geometri ve topoloji (9 konu)

#### C.01 — Manifoldlar ve diferansiyellenebilir yapılar
Topolojik manifold, Hausdorff ve ikinci sayılabilirlik, haritalar ve atlaslar, geçiş fonksiyonları, düzgün yapılar, teğet/koteğet uzayları ve demetleri, düzgün dönüşüm, difeomorfizma, altmanifold, immersiyon ve embedding, konfigürasyon uzaylarının geometrisi. Lisans düzeyi tanımları gerektiği kadar hatırlat.

#### C.02 — Vektör alanları, akışlar ve Lie türevi
Vektör alanı, integral eğrileri, yerel/global akışlar, bir parametreli dönüşümler, pushforward/pullback, Lie parantezi, komütasyon, Frobenius teoremi ve integrallenebilir dağılımlar, Lie türevinin akış üzerinden tanımı, skaler, vektör, form ve tensörler üzerinde Lie türevi. İzometri ve Killing simetrisine geçiş.

#### C.03 — Tensörler ve metrik geometrisi
Tensör çarpımı, tensör tipleri ve demetleri, kontraksiyon, simetrik/antisimetrik tensörler, dejenere olmayan bilineer formlar, metrik imzası, Riemann ve pseudo-Riemann geometrisi, uzunluk/açı/hacim, indis kaldırma ve indirme, koordinat ve ortonormal baz, izometri, konformal dönüşümler, homojenlik ve geometrik izotropi.

#### C.04 — Bağlantılar, paralel taşıma ve geodezikler
Kovaryant türeve duyulan ihtiyaç, afin bağlantı, Christoffel sembolleri, dönüşüm yasası, paralel taşıma, torsiyon, metrik uyumluluk, Levi-Civita bağlantısının varlığı/tekliği, Koszul formülü, geodezik denklemi, afin parametrizasyon, üstel dönüşüm, normal koordinatlar, geodezik sapmaya giriş.

#### C.05 — Eğrilik tensörleri
İçsel ve dışsal eğrilik, Gauss eğriliği, paralel taşıma ve Riemann tensörü, kovaryant türev komütatörü, tensör simetrileri, Ricci, skaler eğrilik, Einstein ve Weyl tensörleri, kesitsel eğrilik, cebirsel/diferansiyel Bianchi özdeşlikleri, sabit eğrilikli uzaylar, Kretschmann ve diğer eğrilik değişmezleri.

#### C.06 — Diferansiyel formlar ve Cartan formalizmi
p-formlar, wedge çarpımı, dış türev, iç çarpım, pullback, Cartan formülü, Hodge duali, codifferential, Laplace–de Rham operatörü, çerçeveler, tetrad/vielbein, spin bağlantısı, Cartan yapı denklemleri, eğrilik iki-formları. KY tensörleri, topolojik terimler ve geometrik alan teorisi için temel.

#### C.07 — Lie grupları ve Lie cebirleri
Lie grubu, grup etkileri, Lie cebiri, üstel dönüşüm, adjoint/coadjoint etkiler, yapı sabitleri, temel temsil teorisi, SO(n), SU(n), SL(n), Lorentz ve Poincaré grupları, Casimir operatörleri, izometri grupları, homojen ve koset uzaylar, fiziksel simetrilerin sınıflandırılması.

#### C.08 — Demetler, topoloji ve karakteristik sınıflar
Lif, vektör ve principal demetler, yerel trivializasyon, geçiş fonksiyonları, bağlantılar, holonomi, gauge alanlarının geometrisi, homotopi, temel grup, de Rham kohomolojisi, Euler karakteristiği, Chern ve Pontryagin sınıfları, Chern–Weil teorisi, topolojik değişmezler ve Chern–Simons formlarına hazırlık.

#### C.09 — Lorentz geometrisi ve nedensellik
Lorentz manifoldları, zamansı/uzaysı/ışığımsı vektör ve eğriler, ışık konileri, öz zaman, zaman yönlendirilebilirliği, nedensellik hiyerarşisi, kronolojik ve nedensel gelecek/geçmiş, Cauchy yüzeyleri, global hiperboliklik, konformal kompaktlaştırma, Penrose diyagramı, nedensel sınırlar, kapalı zamansı eğriler ve global yapı.

### D. Genel görelilik ve klasik alan teorisi (8 konu)

#### D.01 — Özel görelilikten genel göreliliğe
Newton mekaniğinin sınırları, ışık hızı, Lorentz dönüşümü, Minkowski uzayzamanı, dört-vektörler, öz zaman, relativistik enerji ve momentum, eylemsiz/ivmeli gözlemciler, Rindler koordinatları, eşdeğerlik ilkesi, kütleçekimsel zaman genişlemesi, kütleçekimin geometrikleştirilmesi. Tam bir özel görelilik kitabı yerine gerekli fiziksel temel.

#### D.02 — Klasik alan teorisi
Parçacık ve alan, sonsuz serbestlik dereceleri, skaler/vektör/tensör alanlar, Lagrangian yoğunluğu, alan Euler–Lagrange denklemleri, Klein–Gordon ve Maxwell alanı, gauge değişmezliği, Noether akımları, kanonik ve Hilbert enerji-momentum tensörleri, Belinfante yaklaşımına giriş, minimal/minimal olmayan bağlaşım, alanın geometriyle etkileşimi.

#### D.03 — Einstein–Hilbert eylemi ve alan denklemleri
Genel kovaryans, eylem, metrik/ters metrik/determinant varyasyonları, Ricci skalerinin varyasyonu, Palatini özdeşliği, sınır terimleri, Gibbons–Hawking–York terimi ve sınır koşulları, kozmolojik sabit, Einstein denklemlerinin tam türetimi, Bianchi ve madde korunum ilişkisi, Newton limiti, vakum ve madde çözümleri. Standart eylemin ve madde tensörü tanımının işaret konvansiyonlarını belirt.

#### D.04 — Genel görelilikte hareket ve gözlemciler
Serbest düşme, geodezikler, test parçacığı varsayımı, geodezik Hamiltonian, dört-hız ve dört-ivme, gözlemcinin enerji ölçümü, tetrad ve fiziksel bileşenler, kütleçekimsel kırmızıya kayma, Doppler, etkin potansiyeller, geodezik sapma ve gelgit kuvvetleri. Kütleli ve kütlesiz hareketin ayrı koşulları.

#### D.05 — Einstein denklemlerinin matematiksel yapısı
Doğrusal olmama, gauge/koordinat serbestliği, kısıt ve evrim denklemleri, harmonik koordinatlar, başlangıç değer problemi, ADM 3+1 ayrıştırması, lapse/shift, içsel/dışsal eğrilik, Gauss–Codazzi, Hamiltonyen ve momentum kısıtları, PDE sınıfları, varlık/teklik ve iyi konulmuşluk. Genel teoremlerin gerekli fonksiyon uzayları ve yerel/global koşulları.

#### D.06 — Kütleçekimin farklı geometrik formülasyonları
Metrik ve Palatini formalizmi, tetrad, birinci mertebe eylemler, Einstein–Cartan, torsiyon, spin kaynakları, bağımsız bağlantı, metrik-afin yaklaşım. Farklı varyasyonların neden aynı veya farklı dinamikler verdiği ve eşdeğerlik koşulları. H.09 ile bağlantı.

#### D.07 — Raychaudhuri denklemi ve geodezik kongrüanslar
Kongrüans, genişleme, shear, vorticity, izdüşüm tensörü, timelike ve null ayrıştırma, Raychaudhuri denkleminin türetimi, Riccati benzeri yapı, odaklanma, enerji koşulları, ufuklar, tuzaklanmış yüzeyler, tekillik teoremlerinin temeli, solucan deliği boğazları.

#### D.08 — Tekillikler ve kozmik sansür
Koordinat ve eğrilik tekilliği, geodezik tamamlanmışlık, Hawking–Penrose teoremlerinin koşulları, tuzaklanmış yüzey, enerji koşulları, çıplak tekillik, zayıf/güçlü kozmik sansür, Cauchy ufku, düzenlilik sınıflarına göre strong cosmic censorship, ekstremal/overspinning/overcharged geometriler. Hipotez ile teoremi ayır, eğrilik skalerinin ıraksamasını tekilliğin tek tanımı olarak verme.

### E. Kara delikler ve kesin uzayzaman çözümleri (10 konu)

#### E.01 — Schwarzschild uzayzamanı
Tarihsel köken, küresel simetri ve ansatz, vakum Einstein denklemlerinden türetim, Birkhoff teoremi, koordinatlar, olay ufku, eğrilik tekilliği, Eddington–Finkelstein ve Kruskal–Szekeres uzantısı, Penrose diyagramı, timelike/null geodezikler, foton küresi, ISCO, dairesel yörüngeler.

#### E.02 — Reissner–Nordström ve Einstein–Maxwell çözümleri
Einstein–Maxwell denklemleri, elektromanyetik enerji-momentum, elektrik yükü ve geometri, iç/dış ufuklar, ekstremal ve overcharged çözüm, Cauchy ufku, mass inflation, yüklü test parçacıkları, Schwarzschild limiti.

#### E.03 — Kerr uzayzamanının geometrisi
Roy Kerr ve tarihsel gelişim, durağanlık/statiklik/eksenel simetri, Boyer–Lindquist koordinatları, Kerr metriği, kütle ve açısal momentum, spin parametresi, ufuklar, ergobölge, frame dragging, ZAMO gözlemcileri, halka tekilliği, principal null directions, Schwarzschild limiti, Petrov özellikleri.

#### E.04 — Kerr geodezikleri ve parçacık dinamiği
Geodezik Lagrangian ve Hamiltonian, enerji ve açısal momentum, Carter sabiti, radyal/açısal ayrılma, Carter denklemleri, Mino zamanı, ekvatoryal hareket, küresel ve dairesel yörüngeler, kritik yörüngeler, bağlı/bağsız hareket, turning point, etkin radyal potansiyel, yakalama/saçılma, foton bölgesi, frekans analizi, eliptik integraller.

#### E.05 — Kerr–Newman ve genelleştirilmiş dönen geometriler
Dönen yüklü kara delik, elektromanyetik dört-potansiyel, Kerr–Newman metriği, ufuklar, kütleçekimsel/elektromanyetik etkileşim, yüklü parçacık Hamilton–Jacobi denklemi, ilk integraller, ayrılabilirlik, Kerr ve Reissner–Nordström limitleri, Kerr–Sen gibi farklı alan teorilerinden gelen dönen çözümlere giriş.

#### E.06 — Ekstremal ve overspinning uzayzamanlar
Ekstremallik, ufukların birleşmesi, yüzey kütleçekimi, ekstremal limit ve geometrik etkileri, overspinning Kerr, çıplak tekillik, geodezik davranış ve yörünge sınıfları, kozmik sansür, test parçacığı yaklaşımının sınırları, backreaction, self-force. Overspinning çözümü sıradan astrofiziksel kara delik olarak tanımlama.

#### E.07 — (Anti-)de Sitter, NUT ve yüksek boyutlu geometriler
Kozmolojik sabit, sabit eğrilik, Minkowski/dS/AdS, AdS sınırı, Schwarzschild–(A)dS, Kerr–(A)dS, Taub–NUT, NUT parametresi ve gravitomanyetik analoji, Misner string, global nedensellik sorunları, Tangherlini ve Myers–Perry, yüksek boyutlu kara delikler, Kerr–NUT–(A)dS genel yapısı. Principal tensor temelli ayrıntılar F.07'de.

#### E.08 — Yakın-ufuk geometrileri ve NHEK
Near-horizon limit ve ölçekleme, ekstremal geometriler, NHEK, SL(2,R) × U(1) simetrisi, simetri zenginleşmesi, Killing vektörleri, Casimir değişmezleri, gizli simetrilerin limitteki yapısı, yakın-ufuk dinamiği, süperintegrallenebilirlik soruları, Kerr/CFT'ye giriş. Ek simetrilerin otomatik olarak maksimum sayıda bağımsız integral vermediğini vurgula.

#### E.09 — Kesin çözümlerin sınıflandırılması ve üretim yöntemleri
Metrik ansatz, Weyl tensörünün Petrov sınıflandırması, Segre sınıflandırması, principal null directions, Kerr–Schild, Ernst denklemi, çözüm üreten dönüşümler, Plebański–Demiański ailesi, Newman–Janis algoritması ve sınırları, Weyl çözümleri, kara delik teklik/no-hair teoremleri ve varsayımları, koordinat eşdeğerliği. Israel birleşim koşulları, ince kabuklar ve düzenli geometrilerle bağlantı.

#### E.10 — Kara delik mekaniği ve termodinamiği
Killing ufku, yüzey kütleçekimi, alan, dört yasa, Bekenstein entropisi, Hawking sıcaklığı, Smarr bağıntısı, Penrose süreci, süperradyans, Öklidyen yaklaşım, Wald entropisi, AdS ve genişletilmiş termodinamik, faz geçişleri. Klasik mekanik yasaları ile kuantum sıcaklık/entropi yorumunu ayır.

### F. Geometrik simetriler ve ayrılabilirlik (9 konu)

#### F.01 — Killing vektörleri
Simetrinin geometrik motivasyonu, izometriler, izometri grupları, bir parametreli akış, Lie türevi, metriğin korunumu, Killing denkleminin adım adım türetilmesi, Killing cebiri, maksimal simetrik uzaylar, eğrilik kaynaklı integrallenebilirlik koşulları, geodezik ilk integraller ve Noether, düzlem/küre/hiperbolik uzay/Minkowski/Schwarzschild/Kerr örnekleri, bir metrikten Killing vektörü bulmak. Ana hat: Lie_xi g = 0 → nabla_(mu) xi_(nu) + nabla_(nu) xi_(mu) = 0 → afin geodezikte xi_mu u^mu sabit. Burada tanıma atlama, akış fikrinden başlayarak anlat.

#### F.02 — Konformal simetriler ve homotetik vektörler
İzometri/konformal dönüşüm ayrımı, conformal Killing vektörleri ve denklem, homotetik vektör alanları, özbenzerlik, konformal gruplar, null geodeziklerde korunum, metrik ölçekleme ve eğrilik, kozmolojik homotetik simetriler, dinamik uzayzamanlar, konformal simetri ve alan denklemleri.

#### F.03 — Killing tensörleri ve gizli simetriler
Açık/gizli simetri, simetrik rank-2 ve yüksek rank Killing tensörleri, denklem, momentumda polinom ilk integraller, geodezik Hamiltonian ve Poisson parantezi, Schouten–Nijenhuis parantezi, indirgenebilir/indirgenemez tensörler, metrik ve Killing vektörü çarpımları, özdeğer/özvektör yapıları, Killing denklemlerinin sistematik çözümü, eğrilik koşulları ve integrallenebilirlik. Afin geodezikte K_mu_nu u^mu u^nu korunumu ispatı.

#### F.04 — Carter sabiti ve Kerr'deki gizli simetri
Brandon Carter'ın çalışmaları, Kerr Hamilton–Jacobi ayrımı, dördüncü bağımsız integral, Carter sabiti konvansiyonları, Killing tensöründen ilk integral, radyal ve açısal hareket, 4 boyutlu kotanjant faz uzayının doğru serbestlik derecesi sayımı (8 boyut, kısıtlar ayrıca ele alınır), Liouville integrallenebilirliği, genel ve ekvatoryal hareket farkı, pertürbe metriklerde Carter benzeri integraller.

#### F.05 — Killing–Yano tensörleri
Kentaro Yano'nun çalışmaları, antisimetrik tensörler ve formlar, KY denklemi, genel rank/p-form, kovaryant türev, eğrilik koşulları, KY formundan Killing tensörü üretimi, geodezik hareket ve paralel taşımada rol, spinli parçacıklar, Dirac simetrileri, Schwarzschild ve Kerr örnekleri.

#### F.06 — Conformal Killing–Yano tensörleri ve principal tensor
CKY denklemi, kapalı ve co-closed formlar, Hodge dualitesi, principal tensor, nondegeneracy, özdeğerler ve Darboux bazları, canonical koordinatlar, wedge kuvvetleri, Killing tower, birincil Killing vektörü, on-shell/off-shell metrikler, geometrik yapıların hangi varsayımlar altında elde edildiği.

#### F.07 — Kerr–NUT–(A)dS geometrileri ve geometrik integrallenebilirlik
Tek/çift boyutlu canonical metric, principal tensor'dan geometri, Einstein denklemlerinin uygulanması, Killing tower, fonksiyonel bağımsızlık, involüsyon, tam geodezik integrallenebilirlik, geometrik teklik sonuçları, off-shell çözümler, yüksek boyut ve simetri koşulları. Gizli simetri, tam integrallenebilirlik, süperintegrallenebilirlik ve ayrılabilirlik aynı kavramlar değildir.

#### F.08 — Alan denklemlerinin ayrılabilirliği ve simetri operatörleri
Diferansiyel operatörler, komütatör, simetri operatörleri, Laplace–Beltrami ve d'Alembert, Klein–Gordon, Hamilton–Jacobi ile dalga denklemleri ilişkisi, Schrödinger ayrılabilirliği, Maxwell ve Dirac ayrılabilirliğine giriş, KY operatörleri, kuantum anomalileri, Teukolsky denklemi, klasik ilk integrallerin kuantum operatörlerine dönüşümü ve sıralama sorunları.

#### F.09 — Bir uzayzamanın gizli simetrileri nasıl araştırılır?
Metrik analizi, koordinat bağımlılığı, Killing vektörü ve tensörü ansatzları, aşırı belirlenmiş PDE sistemleri, KY/CKY çözümleri, eğrilikten gelen gerekli koşullar, ayrılabilir koordinatlar, indirgenebilirlik, bağımsızlık testleri, Poisson parantezleri, integrallenebilirlik/süperintegrallenebilirlik, pertürbe geometride yaklaşık integraller, sembolik hesaplama, karşı örnekler, limit ve literatür kontrolleri. Bağımsız araştırma için uygulamalı yöntem dosyası.

### G. Madde modelleri, kozmoloji ve solucan delikleri (8 konu)

#### G.01 — Enerji-momentum tensörü ve relativistik madde
Enerji ve kütle yoğunluğu, momentum yoğunluğu, enerji akısı, basınç, gerilme ve kayma gerilmesi, süreklilik, Newtonyen ve relativistik akışkanlar, dört-hız, tensörün fiziksel bileşenleri, gözlemciye bağlı ayrıştırma, kovaryant korunum, madde ve eğrilik. Ortonormal çerçevede T_ab = diag(rho,p_r,p_t,p_t) örneğinde indis yerleşimleri ve işaretlerin açıklanması. Fiziksel kavramları sıfırdan kur.

#### G.02 — Temel madde modelleri ve durum denklemleri
Dust, perfect fluid, imperfect fluid, radyasyon, null dust, skaler ve elektromanyetik alan, kozmolojik sabit ve vakum enerjisi, equation of state, barotropik ve polytropic modeller, tensör sınıflandırması, ses hızı, fiziksel kararlılık, TOV denklemlerinin temeli.

#### G.03 — İzotropi, anizotropi ve homojenlik
Geometrik izotropi, homojenlik, küresel simetri ve aralarındaki ayrımlar, madde anizotropisi, radyal ve teğetsel basınç, anizotropik akışkanlar, anizotropi parametresi, gerilmelerin fiziksel kökeni, manyetik alanlar, viskozite, anizotropik TOV, yıldız modelleri, uzayzaman ve madde simetrisi. Küresel simetrinin p_r != p_t olmasına engel olmadığını açıkla. Isı akısız anizotropik akışkan için dört-hız ve birim radyal vektör üzerinden T_mu_nu türetimi, izotropik limit, enerji korunumundan TOV türetimi. Heydarzade çizgisine hazırlık.

#### G.04 — Enerji koşulları ve egzotik madde
Enerji koşullarının motivasyonu, NEC/WEC/SEC/DEC ve averaged koşullar, timelike/null gözlemciler, mükemmel/anizotropik akışkan koşulları, Raychaudhuri ve odaklanma, egzotik madde, kuantum ihlalleri, etkin enerji-momentum tensörü, modifiye teorilerde fiziksel kaynak ile geometriden aktarılan etkin kaynak ayrımı.

#### G.05 — Kozmolojinin matematiksel temelleri
Kozmolojik ilke, homojen/izotropik geometri, FLRW, ölçek faktörü, Friedmann denklemleri, Hubble parametresi, kırmızıya kayma, kozmik zaman, radyasyon/madde egemenliği, karanlık enerji, kozmolojik sabit problemi, kozmolojik ufuklar, enflasyonun yapısı, tekillikler, bounce ve alternatif kozmolojiler.

#### G.06 — Anizotropik kozmoloji ve Bianchi uzayzamanları
Homojen ama anizotropik evrenler, üç boyutlu Lie cebirleri ve Bianchi sınıflandırması, Bianchi I, Kasner, Bianchi V ve IX, yöne bağlı ölçek faktörü, shear scalar, ortalama Hubble, anizotropi ölçüleri, Mixmaster, tekillik yakınında kaotik dinamik, madde modelleri.

#### G.07 — Solucan delikleri
Einstein–Rosen köprüsü, Wheeler, geçilebilir/geçilemez geometriler, Morris–Thorne metriği, redshift ve shape function, boğaz, proper radial distance, embedding, flare-out ve ufuk koşulları, Einstein denklemlerinden rho/p_r/p_t hesabı, enerji koşulları, gelgit kuvveti, geodezikler, ışık sapması ve gölgeler, fiziksel sınırlamalar. Ellis–Bronnikov, junction koşulları, thin-shell örneklerine giriş.

#### G.08 — Dinamik, dönen ve modifiye kütleçekimde solucan delikleri
Zamana bağlı ve kozmolojik solucan delikleri, dinamik boğaz tanımları, dönen geometriler ve Teo, enerji akısı ve anizotropik kaynaklar, f(R) ve f(R,T) çözümleri, etkin enerji koşulları, geodezik dinamik, Hamilton–Jacobi ayrılabilirliği, Killing tensörleri, Klein–Gordon ve skaler alan pertürbasyonları, metrik–madde pertürbasyonları, kararlılık. Heydarzade–Ranjbar makalesini bir okuma örneği olarak kullan. Olası yeni araştırma sorularını özgünlük iddiası olmadan literatürle karşılaştır.

### H. Alternatif ve yüksek eğrilikli kütleçekim (10 konu)

#### H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu
Genel göreliliğin başarıları ve klasik kapsamı, tekillikler, kuantum kütleçekimi, karanlık madde/enerji ve kozmolojik sabit problemleri, yüksek enerji, EFT, genel kovaryans, Lovelock teoremi ve kesin varsayımları, yeni alan/eğrilik terimi/bağlantı/boyut/simetri eklemek, alternatif teorilerin fiziksel geçerlilik ölçütleri. Motivasyon ile gözlemsel doğrulamayı karıştırma.

#### H.02 — Yüksek eğrilikli kütleçekim ve kuadratik teoriler
Eğrilik değişmezleri, R^2, Ricci^2, Riemann^2, Weyl^2, genel kuadratik eylem, varyasyonel alan denklemleri, yüksek mertebeli PDE, lineerleştirilmiş spektrum, ek serbestlik dereceleri, massive spin-2, ghost ve tachyon ayrımı, Ostrogradsky ve istisnalar, Einstein çözümleri, kritik kütleçekim. Boyut ve arka plan varsayımlarını yaz.

#### H.03 — Lovelock ve Gauss–Bonnet kütleçekimi
Lovelock teoremi, genelleştirilmiş Kronecker delta, Lovelock/Euler yoğunlukları, Gauss–Bonnet, 4D topolojik karakter, yüksek boyutlarda dinamik katkı, Einstein–Gauss–Bonnet denklemleri, Boulware–Deser çözümü, vakum dalları, boyuta bağlı farklar, 4D Gauss–Bonnet önerilerinin tartışmaları, kararlılık ve serbestlik derecesi.

#### H.04 — f(R) kütleçekimi
Fonksiyonel genelleştirme, metrik ve Palatini f(R), alan ve iz denklemlerinin türetimi, scalaron, skaler serbestlik derecesi, skaler-tensör eşdeğerliği ve koşulları, Jordan/Einstein çerçeveleri, Starobinsky, sabit eğrilikli çözümler, kara delik/kozmoloji, fiziksel geçerlilik ve kararlılık.

#### H.05 — f(R,T) ve madde-eğrilik bağlaşımı
Enerji-momentum tensörünün izi, R ve T varyasyonu, madde Lagrangian'ı seçimi/belirsizlikleri, Theta_mu_nu kökeni, tam alan denklemleri, değişen madde korunum yasası, ek kuvvet, geodezik olmayan hareketin hangi varsayımlarda oluştuğu, etkin tensör, anizotropik akışkanlar, kozmoloji ve solucan delikleri, fiziksel/matematiksel eleştiriler. f(T) teleparallel gösterimiyle karıştırma.

#### H.06 — Skaler-tensör teorileri ve Horndeski kütleçekimi
Brans–Dicke, değişken etkin kütleçekim sabiti, nonminimal bağlaşım, Jordan/Einstein, conformal/disformal dönüşümler, Horndeski, Galileon, beyond Horndeski ve DHOST, skaler alanlı kara delikler, scalar hair, no-hair varsayımları, spontaneous scalarization, screening mekanizmaları.

#### H.07 — Chern–Simons kütleçekimi
Chern ve Simons, karakteristik sınıflar, gauge bağlantı ve eğrilik formları, Pontryagin yoğunluğu, Chern–Simons formlarının exterior calculus ile türetilmesi, 2+1 Einstein kütleçekimi ve yerel serbestlik derecesi, BTZ, 3D Einstein teorisinin Chern–Simons gauge formülasyonu, gravitational CS terimi, Cotton tensörü, Topologically Massive Gravity (TMG), parite ihlali, chiral gravity, 4D modifiye CS (dinamik/dinamik olmayan), dönen çözümler, korunmuş yükler, pertürbasyonlar, fiziksel geçerlilik. Bunları aynı teori olarak sunma. Gerekiyorsa H.07a–c şeklinde böl.

#### H.08 — Massive gravity ve üç boyutlu kütleçekim
Kütlesiz/kütleli spin-2, Fierz–Pauli, graviton, serbestlik derecesi sayımı, vDVZ, Vainshtein, Boulware–Deser ghost, dRGT, bimetric, New Massive Gravity, Minimal Massive Gravity, General Massive Gravity, 3D teorilerin yapısı, BTZ, kütle spektrumu, kritik noktalar, chiral gravity ve sınır teorileri.

#### H.09 — Torsiyon, teleparallel ve metrik-afin kütleçekim
Eğrilik, torsiyon, nonmetricity, Einstein–Cartan ve spin, Weitzenböck bağlantısı, TEGR, torsion scalar, f(T), symmetric teleparallel, nonmetricity scalar, f(Q), geometrik kütleçekim üçlüsü, metrik/torsiyon/nonmetricity karşılaştırması ve eşdeğerlik sınırları. Torsiyon skalerini enerji-momentum iziyle karıştırma.

#### H.10 — Bir kütleçekim teorisi nasıl değerlendirilir?
Eylem, alan içeriği, simetri, diferansiyel denklem mertebesi, gauge ve kısıtlar, serbestlik dereceleri, vakum ve maksimal simetrik arka plan, lineerleştirilmiş spektrum, ghost/tachyon, nedensellik, iyi konulmuşluk, Newton/GR limitleri, enerji koşulları, korunmuş yükler, gözlemsel kısıtlar, EFT geçerlilik aralığı. Araştırma yönlerinin bilinçli karşılaştırılması için yöntem dosyası.

### I. Korunum yasaları ve kütleçekim yükleri (6 konu)

#### I.01 — Kütleçekimde enerjinin tanımlanması problemi
Eşdeğerlik ilkesi, yerel kütleçekim enerjisi sorunu, genel kovaryans, madde T_mu_nu ve kütleçekim alanı, Einstein/Landau–Lifshitz pseudotensörleri, koordinat bağımlılığı, global/quasi-local nicelikler, Noether akımı ve potansiyeli, superpotential, asimptotik simetri.

#### I.02 — Komar yükleri
Killing akımları ve özdeşlikleri, Komar akımının türetimi, Hodge duali, Stokes, kütle ve açısal momentum, normalizasyon, Schwarzschild/Kerr, kozmolojik sabit ve sınır terimleri, durağan olmayan durumların sınırlamaları.

#### I.03 — ADM, Bondi ve quasi-local kütle
Asimptotik düzlük, uzaysal ve null sonsuzluk, ADM enerji/momentum, Hamiltonyen sınır terimleri, Bondi kütlesi ve kütle kaybı, dalgalar, Misner–Sharp ve Brown–York, farklı kütle tanımlarının koşulları ve karşılaştırılması.

#### I.04 — Abbott–Deser ve Abbott–Deser–Tekin yükleri
Arka plan, metrik pertürbasyonu, lineerleştirilmiş Einstein tensörü, arka plan Killing vektörü, korunmuş akım, Abbott–Deser, (A)dS, yüksek eğrilikli teoriler, ADT, gauge değişmezliği, yüzey integralleri, kütle/açısal momentum, generic gravity theories, eğrilik akıları, Deser–Tekin çalışmaları ve örnek hesap.

#### I.05 — Kovaryant faz uzayı ve Iyer–Wald formalizmi
Alan ve çözüm uzayı, Lagrangian formu, eylemin varyasyonu, simplektik potansiyel ve akım, presimplektik form, difeomorfizmadan Noether akımı/yükü, Hamiltonyen üreteçler, yüzey yükü, yük integrallenebilirliği, sınır koşulları, gauge, Wald entropisi, birinci yasanın geometrik türetimi. Yük integrallenebilirliği ile Liouville integrallenebilirliği farklıdır.

#### I.06 — Asimptotik simetriler ve sınır cebirleri
Sınır koşulları, asimptotik Killing vektörleri, fiziksel/saf gauge dönüşümleri, BMS, supertranslations ve superrotations, Brown–Henneaux, Virasoro, merkezi genişleme, yüzey yükü cebiri, AdS sınırı, soft theorems, gravitational memory, holografi ve Kerr/CFT altyapısı.

### J. Pertürbasyonlar, kararlılık ve dalgalar (7 konu)

#### J.01 — Pertürbasyon teorisinin matematiksel temelleri
Küçük parametre, düzenli/tekil pertürbasyon, Taylor, mertebe sayımı, lineerleştirme, varyasyon denklemleri, özdeğer ve mod analizi, asimptotik açılımlar, WKB, multiple scales, matched asymptotic expansions, hata ve geçerlilik sınırları.

#### J.02 — Genel görelilikte lineer pertürbasyonlar
Arka plan ve metrik pertürbasyonu, ters metrik/Christoffel/Riemann/Ricci/Einstein varyasyonları, gauge dönüşümü ve sabitleme, gauge-invariant değişkenler, lineerleştirilmiş Einstein, Minkowski'de dalgalar, transverse-traceless gauge, polarizasyon, lineer eğrilik ve enerji-momentum.

#### J.03 — Newman–Penrose formalizmi ve spinörler
Null tetrad, NP bazları, spin katsayıları, Weyl ve Ricci skalerleri, NP denklemleri, Bianchi gösterimi, Petrov sınıflandırması ve principal null directions, iki bileşenli spinörler, spinor metrik, Weyl spinörleri, Geroch–Held–Penrose. Teukolsky için gereken altyapı.

#### J.04 — Schwarzschild ve Kerr pertürbasyonları
Küresel/tensörel harmonikler, odd/even parity, Regge–Wheeler, Zerilli, master variables, etkin potansiyeller, isospectrality, spin-weighted spheroidal harmonics, Teukolsky master equation, spin ağırlıkları, Teukolsky–Starobinsky özdeşlikleri, metric reconstruction. Gerekli Frobenius ve Heun yöntemlerini bağlam içinde anlat.

#### J.05 — Quasinormal modlar ve kara delik spektroskopisi
Normal/QNM ayrımı, açık sistem ve sönüm, kompleks frekanslar, ufuk/sonsuzluk sınır koşulları, quasinormal spektrum, ringdown, Green fonksiyonları, WKB, Leaver continued fractions, pseudospectral yöntem, eikonal limit ve foton yörüngesi ilişkisinin sınırları, alternatif kütleçekim ve solucan deliklerinde QNM, spektroskopi.

#### J.06 — Kararlılık, süperradyans ve madde pertürbasyonları
Lineer, mode, spektral, dinamik ve nonlineer kararlılık ayrımları, enerji yöntemleri, süperradyans, dönen kara delikte enerji çıkarımı, black hole bomb, ergoregion instability, Aretakis instability, Cauchy ufku, skaler/elektromanyetik alan, metrik–madde pertürbasyonları, solucan deliği radyal kararlılığı, modifiye teorilerde ek modlar.

#### J.07 — Kütleçekim dalgalarının matematiksel ve fiziksel yapısı
Dalga denklemleri, Green fonksiyonları, retarded çözümler, quadrupole, polarizasyon, frekans, inspiral/merger/ringdown, post-Newtonian, effective one-body, sayısal görelilik, self-force, memory, EMRI, Kerr integrallenebilirliğinin yörünge modellerindeki rolü. LIGO/Virgo/KAGRA/LISA bağlamı, gözlemsel iddiaları güncel kaynakla doğrula.

### K. Kuantum teorileri ve modern matematiksel fizik (7 konu)

#### K.01 — Kuantum mekaniğinin matematiksel temelleri
Klasik/kuantum durum uzayı, Hilbert uzayı, gözlenebilir ve operatörler, özdeğerler, self-adjoint/unbounded operatörler ve tanım kümeleri, spektral teorem, komütatör, belirsizlik, Schrödinger denklemi, Heisenberg/Schrödinger resimleri, üniter temsiller, kuantum integrallenebilirliği ve süperintegrallenebilirliği, dejenerasyon ve gizli simetri.

#### K.02 — Relativistik alan denklemleri
Relativistik enerji-momentum, Klein–Gordon, Dirac, Clifford cebiri, gamma matrisleri, spinör temsilleri, Weyl/Majorana, Maxwell, Proca, Fierz–Pauli, spin-0, spin-1/2, spin-1 ve spin-2 alanları, eğri uzayzamanda alanlar, spin bağlantısı ve kovaryant Dirac operatörü.

#### K.03 — Kuantum alan teorisinin yapısı
Alan kuantizasyonu, kanonik yöntem, yaratma/yok etme operatörleri, Fock uzayı, vakum ve parçacık, propagator, yol integrali, Feynman diyagramı, etkileşimler, renormalizasyon ve RG, gauge teorileri, Yang–Mills, gauge fixing, BRST. Bütün QFT eğitimini ikame etmez, kütleçekimle ilişkili yöntemleri kurar.

#### K.04 — Eğri uzayzamanda kuantum alan teorisi
Kuantizasyon, gözlemciye bağlı vakum, pozitif/negatif frekans, Bogoliubov dönüşümü, Unruh ve Hawking, parçacık üretimi, Hadamard durumları, renormalize T_mu_nu, trace anomaly, semiclassical Einstein equations, backreaction, kuantum enerji koşulları, buharlaşma ve bilgi problemi.

#### K.05 — Kuantum kütleçekimi ve etkin alan teorileri
Genel görelilik ve kuantumun birleştirilmesi, pertürbatif kuantizasyon, graviton, Newton sabitinin boyutu, pertürbatif renormalizability sorunu, EFT, yüksek eğrilik terimleri, canonical gravity ve Wheeler–DeWitt, loop quantum gravity/spin networks, asymptotic safety, causal dynamical triangulations, string theory. Programların varsayımları, başarıları, sınırları ve açık soruları. Çözülmüş bir problem gibi sunma.

#### K.06 — Holografi, AdS/CFT ve Kerr/CFT
Holografik ilke, AdS, konformal alan teorisi, ölçek ve konformal simetri, bulk/boundary, holografik sözlük, holografik renormalizasyon, kara delik termodinamiği, entanglement entropy, Ryu–Takayanagi, Kerr/CFT, merkezi yük, Cardy, holografide integrallenebilirlik, araştırma durumu.

#### K.07 — İleri geometrik yapılar ve matematiksel fiziğin diğer yönleri
Kähler/kompleks/hyperkähler geometri, twistor teorisi, özel holonomi, geometrik kuantizasyon, supersymmetry, supergravity, BPS, Killing spinors, higher-spin, topolojik alan teorisi, kalibre geometriler, gauge/gravity, geometrik analiz. Bu dosya genişleme haritası olarak tasarlanır, gerekirse bağımsız bölümlere ayrılır.

### L. Araştırma yöntemleri ve akademik kültür (6 konu)

#### L.01 — Matematiksel fizik makalesi nasıl okunur?
Araştırma/derleme, abstract ve giriş, problem ve katkı, varsayımlar, ansatz, notasyon, teorem/fiziksel gözlem ayrımı, atlanan hesaplar, geçerlilik alanı, referans zinciri, negatif sonuç, limit ve özel durum, makale notları ve eleştirel okuma.

#### L.02 — Literatür taraması ve araştırma problemi belirleme
arXiv, INSPIRE HEP, Google Scholar, MathSciNet, zbMATH, anahtar kelime, ileri/geri atıf taraması, review'dan özgün makaleye, benzer adların ayrılması, araştırma boşluğu ve kaynak destekli açık soru, özgünlük taraması, çalışılabilir problem, araştırma riskleri, hoca önerisini bilinçli değerlendirme. Kerr–NUT/Chern–Simons karşılaştırması örneği.

#### L.03 — Bir uzayzaman geometrisi üzerinde araştırma yapma
Koordinatlar/parametreler, imza, determinant/ters metrik, tanım bölgesi, Christoffel, eğrilik/değişmezler, alan denklemi ve kaynak doğrulama, ufuk/tekillik, enerji koşulları, açık/gizli simetriler, geodezik/Hamiltonian, integrallenebilirlik/süperintegrallenebilirlik, alan ayrılabilirliği, pertürbasyon, analitik/sayısal kontrol. Her projede tüm adımların gerekli olmadığını belirt.

#### L.04 — Sembolik ve sayısal matematiksel fizik
Mathematica/xAct, SymPy, SageMath/SageManifolds, tensör hesabı, sembolik ODE/PDE, sayısal integrasyon, simplektik integratörler, korunum testleri, hassasiyet, kökler ve kritik noktalar, parametre taraması, bifurcation, Poincaré kesitleri, bilimsel görselleştirme, analitik limit, doğrulama ve tekrarlanabilir araştırma. Yazılım ve sürüm bilgilerini kayıt altına al.

#### L.05 — Bilimsel yazım, ispat ve yayın
Problem/motivasyon, özgün katkı, tanım/lemma/önerme/teorem, ispat düzeni, ekler, figür, LaTeX, BibTeX, arXiv/preprint, hakem değerlendirmesi, dergi, revizyon mektubu, bilim etiği, AI kullanımı ve gerektiğinde açıklanması, hata düzeltme, açık bilim ve veri/kod erişimi.

#### L.06 — Bilimsel ekoller, akademisyenler ve araştırma kültürü
Bilimsel ekol ve akademik soy ağacı, danışman-öğrenci ve iş birliği ayrımı, Cambridge/Oxford/Göttingen, Prag relativite ve geometrik fizik araştırmaları, Deser–Tekin, Frolov–Kubizňák–Krtouš, Winternitz ve integrallenebilir sistemler, matematiksel görelilik, egzotik geometri araştırmaları, Türkiye'deki teorik fizik, konferans/seminer, iş birliği, yüksek lisans/doktora yönü. Gerçek ilişkileri kaynaklarla doğrula, ortak makale yazarlığından otomatik olarak danışmanlık çıkarma.

## 4. Yardımcı yöntemler, genişleme alanları ve kataloglar

Bu bölümler 100 ana konuya eklenir. Katalog kaydı veya ilgili dosyada alt başlık olarak yer alabilirler. Hepsinin ilk sürümde ayrı makale olması zorunlu değildir. Ana müfredatın genişletilmesi kullanıcıyla kayda geçirilir.

### 4.1. Matematiksel araçlar

| Araç | Bağlantı |
|---|---|
| Riccati dönüşümü ve ODE sistemleri | D.07, E.04, J.01 |
| Sturm–Liouville ve spektral teori | F.08, J.04, J.05, K.01 |
| Frobenius, Legendre, Bessel, hipergeometrik, Heun fonksiyonları | J.04–05, F.08 |
| Eliptik integraller ve fonksiyonlar | E.04, B.05 |
| Green fonksiyonları, Fourier/Laplace, rezidü | D.02, J.05, J.07 |
| Asimptotik analiz, WKB, matching | E.08, J.01, J.05 |
| Dağılımlar, delta fonksiyonu, birleşim koşulları | E.09, G.07 |
| Sobolev uzayları ve fonksiyonel analiz | D.05, K.01, J.06 |
| Eliptik/parabolik/hiperbolik PDE, karakteristikler | D.05, J.02, F.08 |
| Schouten–Nijenhuis, Nijenhuis torsiyonu, Haantjes | F.03, B.07 |
| Jet demetleri, diferansiyel idealler, exterior differential systems | F.09, D.02, H.10 |
| Dirac kısıtları ve parantezleri | A.04, A.06, H.08 |
| Clifford cebiri, spin geometrisi, Casimir | C.07, J.03, K.02 |
| Virasoro, Kac–Moody, kohomoloji ve topolojik değişmezler | I.06, C.08, K.06 |
| Konformal/projektif geometri, geodezik eşdeğer metrikler, geometrik deformasyon | F.02, B.07, F.09 |

Fiziksel terimler (enerji, basınç, yoğunluk, gerilme, sıcaklık, entropi, polarizasyon, spin, helicity, gauge, vakum, serbestlik derecesi, madde/antimadde, ghost/tachyon, renormalizasyon, topolojik yük, parite, nedensellik, üniterlik, backreaction, bağlaşım ve asimptotik davranış) ilk kullanıldığında fiziksel ve matematiksel anlamlarıyla tanımlanır.

### 4.2. Genişleme: integrallenebilir sistemler

Calogero–Moser, Sutherland, Ruijsenaars–Schneider, Toda, Euler/Lagrange/Kovalevskaya topaçları, Neumann sistemi, bi-Hamiltonyen sistemler, rekürsiyon operatörleri, klasik r-matrix, Yang–Baxter, ters saçılma, KdV, nonlineer Schrödinger, sine–Gordon, soliton, Painlevé analizi, integrallenebilir deformasyonlar, Eisenhart–Duval lift, Benenti, geodezik eşdeğerlik. B.09 ve B.07'ye bağlantı. Bu alanların bağımsız matematiksel araştırma literatürü de gösterilir.

### 4.3. Alternatif kütleçekim teorileri kataloğu

| Teori | Odak |
|---|---|
| Rastall | Madde korunumunun yeniden formülasyonu, GR ile eşdeğerlik tartışmaları |
| Conformal gravity | Weyl simetrisi ve Bach tensörü |
| Critical gravity | Kritik parametreler ve lineerleştirilmiş spektrum |
| Einsteinian cubic gravity | Kübik eğrilik yoğunlukları |
| Quasi-topological gravity | Özel yüksek eğrilikli eylemler |
| Born–Infeld gravity | Determinant temelli geometrik eylem |
| Hořava–Lifshitz | Anizotropik ölçekleme |
| Einstein–Aether | Tercihli zamansı vektör alanı |
| Unimodular | Determinant kısıtı ve kozmolojik sabit |
| Brane-world | Ek boyutlar ve etkin kütleçekim |
| Kaluza–Klein | Boyutsal indirgeme ve gauge |
| Nonlocal gravity | Yerel olmayan operatörler |
| Energy-momentum squared gravity | Madde tensörünün karesine bağlı terimler |
| Mimetic gravity | Kısıtlı metrik ve skaler alan yapıları |

Katalogda ana H dosyalarındaki teoriler de indekslenir. Her kayıt: ad/alternatif ad, boyut, eylem, dinamik alanlar, alan denklemlerinin yapısı ve mertebesi, simetriler, vakumlar, serbestlik dereceleri, GR limiti, fiziksel geçerlilik ve tartışmalar, klasik kaynak, güncel kaynak, ilgili ana dosya. Gözlemsel olarak sınanmamış teoriler için kesin fiziksel doğruluk iddiası yok.

### 4.4. Uzayzaman çözümleri kataloğu

Minkowski, Schwarzschild, Reissner–Nordström, Kerr, Kerr–Newman, Taub–NUT, Kerr–NUT–(A)dS, Plebański–Demiański, C-metric, Vaidya, Kiselev, McVittie, Gödel, Kasner, Bianchi geometrileri, BTZ, Myers–Perry, Tangherlini, Morris–Thorne, Ellis–Bronnikov, Teo, Bardeen, Hayward, Melvin, Bertotti–Robinson, Nariai, pp-wave, Robinson–Trautman, Einstein–Rosen, dS/AdS, Kerr–Sen. Kiselev gibi adların fiziksel yorumunda kaynaklar ve varsayımlar kontrol edilir.

Her geometri kaydında metrik, koordinat bölgesi, imza, boyut ve birimler, parametrelerin anlamı, hangi teorinin ve madde kaynaklarının çözümü olduğu, simetriler, ufuk/tekillik, nedensellik, eğrilik, ilk integraller, ayrılabilirlik, limitler, olası araştırma soruları, literatür ve ilgili ana konular bulunur. Kesin çözüm, fiziksel olarak gerçekleşebilir çözüm demek değildir. Israel birleşim koşulları, ince kabuklar, nonlineer elektrodinamik ve düzenli kara delik yöntemleri uygun dosyalara dağıtılır.

### 4.5. Sözlük ve kavramlar arası bağlantılar

Sözlükte Türkçe ve İngilizce terim, kısa kesin tanım, gerekiyorsa tek temel formül, karıştırılan kavram, ilişkili dosya ve kaynak. Örneğin anisotropy, principal tensor, integrability, involution, separability, extremality, off-shell, on-shell, backreaction, ghost, gauge, redshift, throat, QNM, holonomy. Bu bir ayrı zorunlu uygulama modülü değil, akademik içerik navigasyonunun parçasıdır. Kavram bağlantıları tıklanabilir ve kırık bağlantısız olmalıdır.

## 5. Araştırma laboratuvarları (10)

Worksheet değil. Bir araştırma yöntemini öğrenmek için tamamen çözülmüş, varsayımları açıklanmış, yeniden üretilebilir küçük incelemeler. Sonuç biliniyorsa özgün keşif olarak gösterilmez. Gerekli matematik, adım adım türetim, sembolik/sayısal çapraz kontrol, fiziksel yorum, hata kontrolü, kaynak, genişletme fikri bulunur.

| Kimlik | Laboratuvar | Çıktı ve bağlantı |
|---|---|---|
| R.01 | Kürenin simetrileri | S^2 metriği, Killing denklemleri, vektörler ve Lie cebiri (F.01) |
| R.02 | Kepler'in süperintegrallenebilirliği | Enerji, LRL, açısal momentum, bağımsızlık, Poisson cebiri (B.04–05) |
| R.03 | Schwarzschild geometrisinin analizi | Eğrilik, vakum denklemleri, simetri, ufuk, geodezikler (E.01) |
| R.04 | Kerr ve Carter sabiti | Hamilton–Jacobi ayrımı, bağımsızlık ve involüsyon (E.04, F.04) |
| R.05 | Solucan deliğinin madde içeriği | Morris–Thorne metriğinden rho, p_r, p_t, NEC vb. (G.07) |
| R.06 | f(R) denklemlerinin türetimi | Eylem, alan denklemleri, iz ve sabit eğrilikli çözüm (H.04) |
| R.07 | Metrikte gizli simetri arama | Ansatz, Killing tensörü denklemleri, indirgenebilirlik (F.09) |
| R.08 | Geodezik integrallenebilirliğin bozulması | Pertürbasyon, ilk integral, Poincaré kesiti (B.08) |
| R.09 | Kütleçekim yüklerinin hesabı | Komar ve ADT, uygun arka plan ve varsayımlar (I.02, I.04) |
| R.10 | Solucan deliği pertürbasyonları | Skaler alan, master denklem, etkin potansiyel ve sınır koşulu (G.08, J.05) |

## 6. Okuma sırası ve araştırma yolları

Kütüphane dizini ile önerilen öğrenme sırası aynı olmak zorunda değildir. Her konu bağımsız erişilebilir. Kullanıcı temel mekanik okumalarını bitirmeden Killing simetrisi hakkında bilgi almak isteyebilir. Kısa ön koşul açıklamasıyla buna izin ver. Aşağıdaki okuma rotaları öneridir, katı müfredat değildir.

1. 0.01–03: tarih, alanın haritası, notasyon.
2. A.02–07: varyasyon, Lagrange, Hamilton, Poisson ve Noether.
3. C.01–05, C.07: manifold, akış, metrik, bağlantı, eğrilik, Lie.
4. F.01: izometri ve Killing vektörleri. Gerekirse erken okunabilir.
5. A.06–08 ve B.01–06: simplektik yapı, indirgeme, HJ, integrallenebilirlik/süperintegrallenebilirlik.
6. C.09, D.01–04: Lorentz geometrisi, GR ve alan teorisi.
7. G.01–04 ve D.07–08: madde, anizotropi, enerji koşulları, odaklanma.
8. E.01–10: kesin geometriler ve kara delikler. F.03–04 ile paralel.
9. C.06, F.02–09, B.07–09: diferansiyel formlar, gizli simetriler ve ileri yöntemler.
10. G.05–08, H.01–10: kozmoloji, solucan delikleri, alternatif kütleçekim.
11. J.01–07, I.01–06: pertürbasyon ve kütleçekim yükleri. Gereken yerlerde paralel ilerle.
12. K.01–07 ve L.01–06: ileri kuantum/geometri ve araştırma pratiği. L dosyaları erken de kullanılabilir.

**Geometrik simetriler rotası:** C.01–07 → A.05–08 → F.01–06 → B.01–07 → F.07–09. Liouville koşullarını ve ek integralleri ayrı test et.

**Teorik kütleçekim rotası:** A.02 → C.04–06 → D.02–06 → H.01–03 → J.01–02 → I.01–05 → H.07–10.

**Madde ve egzotik geometriler rotası:** D.01–04 → G.01–04 → D.07 → G.05–08 → H.04–06 → J.06.

**Bağımsız integrallenebilir sistemler rotası:** A.03–08 → B.01–09 → §4.2. Bu alan yalnızca kara delik örnekleriyle sınırlı tutulmaz.

## 7. Akademik dosyanın yazım standardı

Her dosyanın hedefi bir kavramı tanımaktan matematiksel olarak kullanabilmeye, oradan araştırma yönünü değerlendirebilmeye geçmektir. Dört bilgi düzeyi metin içinde doğal biçimde ilerler: (I) kavram ve fiziksel sezgi, (II) kesin tanım ve matematiksel yapı, (III) hesap ve ispat, (IV) araştırma bağlamı. Bir konu için gerekli olan bilgi sıfırdan verilir, ancak her dosyada aynı genel teorinin uzun tekrarı yapılmaz.

### 7.1. Sabit dosya düzeni

**0. Okuma rehberi.** Öğrenme amacı, konuya neden ihtiyaç duyulduğu, ön koşullar, dosyada hatırlatılacak matematik ve fizik, ana terimlerin İngilizce karşılıkları. Bölümlerin hangisinin temel, hangisinin ileri okuma olduğuna dair kısa yönlendirme. Başlangıçta iki cümlelik AI destekli hazırlama ve doğrulama notu.

**1. Hikâye (Historical Narrative).** Dönemin problemini sahneye koy. Bilim insanlarının ne bildiği ve neyi çözemediği, kullanılan yöntemler, akademik ilişkiler, yazışmalar, öncelik tartışmaları, reddedilen teoriler ve yanlışların nasıl düzeltildiği. Bilim tarihi yalnızca yayın tarihleri listesi değildir. O dönemin akademik, siyasi ve toplumsal koşulları ilgiliyse açıklanır. Gerçek olayların kendi mizahı ve ilginçliği kullanılır. Akademik kişisel hikâyeleri uydurma. Anlatı canlı ama konuya bağlı olmalıdır.

**2. Kalem ve kâğıt (Pen and Paper).** Geometrik ve fiziksel motivasyon, tanım, notasyon, varsayımlar, lemmalar, teoremler, gerekli ispatlar, adım adım denklem türetimi, fiziksel yorum, çözülmüş örnekler, limitler, karşı örnekler, geçerlilik koşulları. Özellikle makalelerde "kolayca görülür" diye atlanan kritik adımlar burada açılır. Bir ifadeden sonrakine hangi eşitlik, özdeşlik, koordinat seçimi, varyasyon veya sınır koşulu ile geçildiği gösterilir. Fiziksel niceliklerin anlamları ve birimleri açıklanır. Uygun yerlerde tablo veya geometrik şekil kullanılır. Alıştırmalar çok az ve isteğe bağlıdır, kaynak worksheet olmaz.

**3. Konunun alandaki yeri (Place in the Field).** Hangi matematiksel ve fiziksel problemleri çözdüğü, komşu konularla bağları, yöntemlerin güçlü/zayıf yanları, araştırma yönü olarak ne kazandırdığı, farklı teorilerle karşılaştırması. Bir hoca araştırma önerdiğinde bilinçli tartışabilmek için gerekli çerçeve.

**4. Güncel literatür haritası (Current Literature).** Tarih damgası, klasik ve yakın dönem çalışmalar, teorinin varyantları, temel denklemler, yöntemler, araştırma grupları, yerleşik sonuçlar, açık sorular ve tartışmalar. Her önemli iddia gerçek bir kaynakla desteklenir. Arama günü belirtilir, yalnızca model hafızasına dayanılmaz. arXiv, INSPIRE, zbMATH, MathSciNet, yayıncı sayfaları ve güncel derlemeler araştırılır. Kaynağın açık soru dediği şey ile yazarın kendi araştırma fikri ayrı işaretlenir. Preprint/hakemli makale ayrımı yapılır.

**5. Araştırmacının not defteri (Researcher's Notebook).** Bu konuya nasıl girilir, verilen metrik/eylem/denklemle ne yapılır, hangi varsayımlar kontrol edilir, hangi matematiksel yöntemler seçilir, hangi hatalardan kaçınılır, sonuç nasıl yeniden üretilir. Gerekirse küçük araştırma incelemesine bağlantı. Potansiyel araştırma fikirleri yeni sonuç veya kesin açık problem olarak sunulmaz.

**6. Kaynakça, ileri okuma ve doğrulama kaydı.** Her kaynak için tam künye, DOI/arXiv veya yayınevi bağlantısı, hangi düzeye ve hangi amaca uygun olduğu. Tarihsel kaynaklar ve bilimsel kaynaklar ayrı belirtilebilir. Kaynak doğrulama, matematik kontrolü, görsel telif kontrolü ve açık kalan sorunlar. Okurun kaynaklara gitmesi için net bağlantılar.

0.01 tarihsel giriş, 0.02 harita ve 0.03 notasyon dosyaları bu sırayı işlevlerine göre uyarlayabilir. Katalog kayıtları daha kısa, araştırma laboratuvarları daha uygulamalı olabilir. Genel sayfa standardının farklı bölümlere mekanik biçimde dayatılması gerekmez.

### 7.2. Anlatım üslubu

Türkçe, doğrudan, açık, akademik, uzun ve bağlantılı paragraflar. Teknik terimin İngilizcesi ilk geçtiği yerde parantez içinde. Gereksiz motivasyon cümleleri, yapay zekâya özgü süslü ifadeler, emoji, noktalı virgül ve sürekli maddelerden oluşan kısa özetler yok. Ali Nesin'in analiz kitaplarında sevilen açıklık, gerekçelendirme ve okuyucuyla düşünme yaklaşımı bir üslup esinidir, metni veya kişisel tarzı birebir taklit etme. Tarihsel bölümlerde daha sıcak ve akıcı bir anlatı olabilir. Celal Şengör ve İlber Ortaylı'nın tarih sohbetlerindeki canlılık isteniyor, ancak herhangi bir kişinin ağzından yazma veya uydurma anekdot ekleme.

Matematiksel notasyon tutarlı, tanım ve teorem ifadeleri net, değişkenlerin anlamı açık. Her yeni sembol tanımlanır. İspat ile sezgi ayrı tutulur. Çok sayıda kutu, dekoratif renk, ağır tipografi ve yapay eğitim şablonu kullanılmaz. Tanım, teorem, ispat gibi mantıksal yapıların işaretlenmesi görsel kart gerektirmez. Uzun matematik satırları küçük ekranda kırılabilmeli veya güvenli biçimde kaydırılabilmelidir.

### 7.3. Bilim tarihinin kapsamı

Tarih ana konunun içine yerleştirilir. Öncelik tartışmaları, bilimsel rekabet, akademik anlaşmazlık, mektuplar, Nobel tartışmaları, savaş ve siyaset, üniversite kurumları, kadın bilim insanlarının karşılaştığı engeller, Osmanlı/Türkiye bilim tarihi, ekollerin ortaya çıkışı, bilim insanlarının çalışma alışkanlıkları. Kaynak bulunursa doğrulanmış ilginç kişisel hikâyeler kullanılabilir. Özel hayata dair dayanaksız veya zarar verici söylentiler sırf ilginç olduğu için eklenmez. Tarihsel olarak kayda geçmiş tartışmalı anlatıların kaynağı ve belirsizliği açıkça belirtilir.

Araştırılacak örnekler: Newton–Leibniz öncelik tartışması, Lagrange'ın analitik mekanik anlayışı, Gauss–Bolyai–Lobachevsky ilişkisi, Hamilton'un kuaterniyonları, Poincaré'nin üç cisim probleminde ödüllü çalışmasının düzeltmesi, Lie–Klein, Killing–Cartan, Noether'in Göttingen deneyimi, Einstein–Hilbert, Eddington'ın 1919 gözlemleri, Chandrasekhar–Eddington, Kerr çözümünün ortaya çıkışı, Bekenstein–Hawking, Einstein–Bohr, Feynman–Schwinger–Tomonaga–Dyson, Takiyüddin ve İstanbul Rasathanesi, Türkiye'deki üniversite reformu ve teorik fizik ekolleri. Bunlar tarihsel araştırma başlıklarıdır. Bu ana belgede bütün ayrıntılar doğrulanmış değildir.

Kısa kaynaklandırılmış alıntılar için başlangıç kitapları: Richard Feynman, *Surely You're Joking, Mr. Feynman!* ve *The Character of Physical Law*; Abraham Pais, *Subtle Is the Lord*; Roger Penrose, *The Road to Reality*; Kip Thorne, *Black Holes and Time Warps*; Graham Farmelo, *The Strangest Man*; Robert Kanigel, *The Man Who Knew Infinity*; Thomas Kuhn, *The Structure of Scientific Revolutions*. Alıntının metnini, baskısını ve sayfasını doğrula. Çeviri ise belirt. Telifli kitaplardan uzun pasaj kopyalama. Anlatıları kendi sözcüklerinle ve kaynakla aktar.

### 7.4. Örnek içerik derinliği: F.01 Killing vektörleri

Bu dosyayı doğrudan Killing denklemiyle başlatma. Geometrik dönüşümün neyi koruduğunu basit örnekle göster. Vektör alanı ve akışı hatırlat. Bir izometri ailesinin metriği pullback altında değiştirmemesinden, akış parametresine göre türev alarak Lie türevi koşulunu elde et. Levi-Civita bağlantısının metrik uyumluluğu ve torsiyonsuzluğu ile koordinat eşitliğini aç.

$$
\mathcal L_\xi g=0
\quad\Longleftrightarrow\quad
\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0.
$$

Afin parametreli geodezik boyunca türevi al. Killing denkleminin simetrik hız çarpımıyla neden sıfıra gittiğini ve geodezik denkleminin hangi terimi yok ettiğini göster. Korunmuş niceliğin fiziksel anlamını açıkla. Örneğin Minkowski ve kürede açık çözüm yap, sonra Schwarzschild ve Kerr simetrilerine geç. Gizli simetrilerin niçin ayrı bir yapıya ihtiyaç duyduğunu anlat. Bu bir dosya taslağıdır, ayrıntılı ispat henüz yazılmamıştır.

### 7.5. Örnek içerik derinliği: G.03 Anizotropi

Basınç ve enerji yoğunluğunu fiziksel açıdan sıfırdan anlat. İzotropi, homojenlik, küresel simetri ve madde anizotropisini ayır. Isı akısız radyal anizotropik akışkan için (-+++) imzasında dört-hız u ve radyal birim uzaysı vektör s tanımlanır, u·u=-1, s·s=1, u·s=0. Örnek tensör:

$$
T_{\mu\nu}=(\rho+p_t)u_\mu u_\nu+p_tg_{\mu\nu}+(p_r-p_t)s_\mu s_\nu.
$$

Statik, küresel simetrik GR'de, geometrik birimlerde ve uygun kütle fonksiyonu m(r) tanımıyla, korunum ve alan denklemlerinden anizotropik TOV denklemine nasıl ulaşıldığını türet:

$$
\frac{dp_r}{dr}=-\frac{(\rho+p_r)(m+4\pi r^3p_r)}{r(r-2m)}+\frac{2(p_t-p_r)}{r}.
$$

İzotropik limit ve enerji koşulları, ardından solucan delikleri ve modifiye kütleçekimde farklı kaynak modelleri. Örneği başka teorilere koşulsuz genelleme.

## 8. Akademik kaynak ve doğrulama sistemi

### 8.1. Kaynak çalışma akışı

1. Konu planını ve hangi iddiaların kaynak gerektirdiğini belirle. Orijinal makale, güvenilir ders kitabı ve güncel derleme bul.
2. Her kaynağın başlığını, yazarını, yılını, DOI veya arXiv numarasını asıl kayıttan doğrula. Yalnızca başlık benzerliğine dayanma.
3. Bir iddiaya atıf verirken kaynağın o iddiayı gerçekten desteklediği bölümü/sayfayı kontrol et. Sadece abstract yeterli değilse tam metni incele. Erişim yoksa bu durumu belirt.
4. Tarihsel iddiaları güvenilir biyografi, mektup, akademik arşiv veya bilim tarihi çalışmalarıyla destekle. Rivayet ve gerçek ayrımı yap.
5. Matematiksel türetimleri bağımsız bir yöntemle yeniden hesapla. İndis, işaret, katsayı, boyut, sınır koşulu, özel durum ve varsayım kontrolü yap. Uygun olduğunda CAS ile örnek doğrulama gerçekleştir, fakat sayısal örneği genel ispat yerine koyma.
6. Güncel literatür bölümünü araştırmanın yapıldığı tarihle etiketle. Kaynak taraması tarihi, arama terimleri, dahil edilen önemli çalışmalar ve erişim sınırlılıkları kayıtlı olsun.
7. Görsellerin veri kaynağı, telif/izin ve kredi bilgilerini doğrula. Üretilen şemaların fiziksel doğruluğunu kontrol et.

Web araması veya ikinci AI çıktısı tek başına hakem denetimi değildir. Kontrol kaydı hangi iddiaların, denklemlerin ve kaynakların gerçekten incelendiğini göstermelidir. Sayfa içindeki doğrulanmamış iddialar açıkça işaretlenir. Hata bulunduğunda versiyon ve değişiklik kaydı güncellenir.

### 8.2. Durumlar ve bağımsız kontrol alanları

Tek bir genel durum: `skeleton` (iskelet), `outline` (ayrıntılı plan), `draft` (içerik yazıldı), `reviewed` (iç kontrol tamamlandı), `ready` (kişisel kullanıma hazır). `ready` hakemli/yayımlanmış anlamına gelmez. Kaynak, matematik, tarih, görsel ve bağlantı kontrolleri ayrı alanlarda `pending`, `partial`, `checked`, `not-applicable` olarak tutulur. Kaynak kontrolü yapılmış bir dosyanın matematik kontrolü bitmiş sayılmaz. `checked` yalnızca gerçekten yapılan kontrolün kapsamını belirtir.

Her sayfanın başında sade bir satır: "Yapay zekâ desteğiyle hazırlanmıştır. Durum: taslak / kaynaklar kısmen kontrol edildi / matematik kontrolü tamamlandı" gibi. Küçük bir metin göstergesi yeterlidir, rozet/kart yağmuru yok. Her doğrulama için tarih, yöntem, kontrol edilen bölüm/denklem kimliği, bulgu ve açık meseleler kayıtlıdır.

### 8.3. Başlangıç akademik kütüphanesi

Aşağıdaki kaynaklar müfredatın başlangıç referanslarıdır. Bu belgede her baskı ve sayfa numarası araştırılmamıştır. Kesin atıflar içerik üretimi sırasında denetlenecektir.

| Alan | Kaynak |
|---|---|
| Analitik mekanik | V. I. Arnold, *Mathematical Methods of Classical Mechanics*; Goldstein vd., *Classical Mechanics*; Marsden & Ratiu, *Introduction to Mechanics and Symmetry* |
| İntegrallenebilirlik | Miller Jr., Post & Winternitz, *Classical and Quantum Superintegrability with Applications*; Marco Cariglia, *Hidden Symmetries of Dynamics in Classical and Quantum Physics* |
| Diferansiyel geometri | John M. Lee, *Introduction to Smooth Manifolds*, *Introduction to Riemannian Manifolds*; Barrett O'Neill, *Semi-Riemannian Geometry*; Kobayashi & Nomizu, *Foundations of Differential Geometry* |
| Geometri ve topoloji | Mikio Nakahara, *Geometry, Topology and Physics*; Theodore Frankel, *The Geometry of Physics* |
| Genel görelilik | Robert Wald, *General Relativity*; Sean Carroll, *Spacetime and Geometry*; Misner, Thorne & Wheeler, *Gravitation*; Eric Poisson, *A Relativist's Toolkit* |
| Kesin çözümler | Stephani vd., *Exact Solutions of Einstein's Field Equations*; Chandrasekhar, *The Mathematical Theory of Black Holes*; Hawking & Ellis, *The Large Scale Structure of Space-Time* |
| Gizli simetriler | Frolov, Krtouš & Kubizňák, *Black Holes, Hidden Symmetries, and Complete Integrability* |
| Teorik kütleçekim | Deser & Tekin, *Energy in Generic Higher Curvature Gravity Theories*; Tekin, *A Tribute to S. Deser: Conserved Quantities in Generic Gravity Theories* |
| Modifiye kütleçekim | Clifton vd., *Modified Gravity and Cosmology*; Sotiriou & Faraoni, *f(R) Theories of Gravity* |
| Solucan delikleri | Morris & Thorne'un klasik çalışması, Heydarzade & Ranjbar, *Dynamical Wormhole Solutions in f(R,T) Gravity* |
| Kovaryant yükler | Iyer & Wald'un Noether yükü ve kara delik mekaniği üzerine 1994 çalışması |
| Pertürbasyonlar | Berti, Cardoso & Starinets'in quasinormal mod derlemesi ve ilgili orijinal Regge–Wheeler/Zerilli/Teukolsky makaleleri |

Bu belge hazırlanırken kaydı/başlığı çevrimiçi kontrol edilen bazı başlangıç bağlantıları (06.12.2026):

- David Tong, Classical Dynamics: https://www.damtp.cam.ac.uk/user/dt281/dynamics.htm
- David Tong, General Relativity: https://www.damtp.cam.ac.uk/user/tong/gr/
- Miller Jr., Post, Winternitz: https://arxiv.org/abs/1309.2694
- Cariglia: https://arxiv.org/abs/1411.1262
- Frolov, Krtouš, Kubizňák: https://arxiv.org/abs/1705.05482 ve https://doi.org/10.1007/s41114-017-0009-9
- Bayram Tekin: https://arxiv.org/abs/2307.12758
- Yaghoub Heydarzade, Maryam Ranjbar: https://arxiv.org/abs/2504.17910

Bu kontrol kaynakların varlığını ve konu uygunluğunu destekler, bütün matematiksel sonuçlarını bağımsız doğruladığımız anlamına gelmez. Diğer referansların kesin künyeleri ilgili dosya oluşturulurken araştırılır.

Literatür tarama platformları: https://arxiv.org, https://inspirehep.net, https://zbmath.org, https://mathscinet.ams.org, https://scholar.google.com, https://ncatlab.org, https://link.springer.com/journal/41114. nLab gibi yardımcı kaynaklar orijinal makale ve hakemli araştırma yerine kullanılmamalıdır.

## 9. Matematiksel notasyon ve veri şablonu

Aşağıdaki ortak konvansiyonlar ilk akademik dosya öncesinde kesinleştirilmesi önerilen varsayımlardır. Bir kaynak farklı konvansiyon kullanıyorsa dönüşüm gösterilir. Notasyon tercihlerinin değişmesi gerekirse 0.03 ve bu belge sürüm kaydıyla güncellenir.

- Varsayılan Lorentz imzası (-,+,+,+), boyut D aksi belirtilmedikçe 4. Yunan indisleri uzayzaman, Latin uzaysal veya çerçeve indisleri (bağlama göre açıkça tanımla), şapkalı indisler ortonormal çerçeve.
- Einstein toplam kuralı, serbest ve kukla indislerin ayrımı. Simetrizasyon ve antisimetrizasyon normalize edilmiş ağırlıkla. Levi-Civita sembolü ve tensörü ayrılır, yönelim belirtilir.
- Riemann konvansiyonu önerisi: `[∇_μ,∇_ν]V^ρ = R^ρ{}_{σμν}V^σ` (torsiyonsuz koordinat bazında), `R_{σν}=R^ρ{}_{σρν}`. Bağlantı ve eğrilik formlarında aynı işaretle devam et.
- `G_{μν}=R_{μν}−(1/2)Rg_{μν}`. GR: `G_{μν}+Λg_{μν}=8πG T_{μν}` c=1. Geometrik birimlere geçildiğinde G=c=1 olduğu açıkça yazılır. Kuantum konularında hbar=1 ayrıca belirtilir.
- Simplektik konvansiyon önerisi: `ω=Σ dq^i∧dp_i`, `ι_{X_H}ω=dH`, ` {f,g}=Σ(∂_q f ∂_p g−∂_p f ∂_q g)`. Bu seçimle `X_H(f)={f,H}`. Farklı kaynak işaretleri çevrilir.
- Geodezik Hamiltonian `H=(1/2)g^{μν}p_μp_ν`. Kütle kabuğu kısıtı ve afin parametre seçimi ayrıca belirtilir. Boyutsuz ve boyutlu parametreler ayrılır (ör. a ve a/M). `T` enerji-momentum izi, torsiyon skaleri veya sıcaklık olarak kullanıldığında karışmaması için yerel tanım yapılır.
- Denklemlerde LaTeX. Satır içi `$...$`, blok `$$...$$`. Kalıcı denklem kimliği konu kodu ve yerel sıra ile, ör. F.01-2.3. Denklem numarası `\tag{2.3}` veya desteklenen bir otomatik numaralama yöntemi. Aynı sayfada tekrar eden numara bulunmaz. KaTeX desteğini test et. Çok uzun ifadeleri `aligned` veya `split` gibi desteklenen ortamlara böl. Karmaşık diyagramlar için kaynaklı SVG, erişilebilir alt metin ve varsa üretim betiği.

### 9.1. İçerik dosyası örneği (taşınabilir Markdown)

Asıl içerik mümkün olduğunca standart Markdown + LaTeX ile yazılır. MDX ancak gerçek bir etkileşim gerektiğinde kullanılır. Böylece başka AI ve okuyucular dosyayı siteye bağımlı olmadan kullanabilir. Önceki Claude planındaki `Tanim`, `Teorem`, `Ispat`, `Ornek`, `Not` bileşenleri semantik işaretler olarak tutulabilir, ancak varsayılan görsel dil kutusuzdur. Markdown dışa aktarımı bu bileşenleri normal metne çevirmelidir.

```markdown
---
id: F.01
title: "Killing vektörleri"
title_en: "Killing Vectors"
description: "Geometrik simetriler ve geodezik korunum yasaları."
group: F
order: 1
lang: tr
status: skeleton
checks:
  sources: pending
  mathematics: pending
  history: pending
  figures: pending
  links: pending
prerequisites: [C.02, C.03, C.04]
related: [A.07, F.02, F.03, E.03]
keywords: [Killing, izometri, isometry, Lie derivative]
updated: null
literature_as_of: null
---

> Yapay zekâ desteğiyle hazırlanacak akademik içerik. Durum: iskelet.

## 0. Okuma rehberi
## 1. Hikâye
## 2. Kalem ve kâğıt
### 2.1. İzometri ve geometrik simetri
## 3. Konunun alandaki yeri
## 4. Güncel literatür haritası
## 5. Araştırmacının not defteri
## 6. Kaynakça ve doğrulama kaydı
```

Bu frontmatter örneği henüz Astro/Starlight şemasına uygulanmadı. Gerçek uygulamada Zod/content collection şemasına eklenmeli, tarih alanlarının null kabul etmesi ve dizi kimliklerinin geçerliliği kontrol edilmeli. İngilizce arayüz, başlık çevirisi ve metin çevirisi ayrı veri alanlarıdır. Türkçe metni İngilizce diye işaretleme.

## 10. Web sitesi — onaylanmış işlev ve görsel hedefler

### 10.1. Genel yapı

Mathematica Physica bir dijital kütüphane, portfolyo ya da kartlardan oluşan gösterişli bir dashboard değil. Giriş deneyimi ayrı, içerik deneyimi ayrı. Animasyonun atlanması ve doğrudan kütüphaneye giriş her zaman mümkün. İlk yükleme, yeniden ziyaret ve derin bağlantı durumlarında kullanıcı zorunlu olarak animasyon izlemek zorunda kalmaz.

- Giriş (`/`): astronomik sahne veya henüz hazır değilse tipografik sade giriş, "Kütüphaneye gir / Enter library" ve "Atla / Skip".
- Kütüphane (`/library`): sade metin tabanlı konu grupları ve kaldığın yer. 0–L grupları açılır. Kart ızgarası, kutular, gereksiz görsel süs yok.
- Konu sayfası (`/library/<grup>/<slug>`): başlık, durum satırı, numaralı başlıklar, açık matematik ve kaynaklar. Sol konu menüsü ve sağ sayfa içindekiler gerektiğinde açılır. Önceki/sonraki konu, kavram bağlantıları, kaynakça, Markdown indirme. Araçlar bir düğme veya küçük bir araç satırı olarak sunulabilir.
- Arama, okuma geçmişi/ilerlemesi, yer imleri, kişisel notlar, işaretlemeler, kaynaklar, bilim tarihi, akademisyenler/ekoller, çevrimdışı okuma ve ayarlar için ulaşılabilir sade sayfalar.
- Teoriler/uzayzamanlar/araştırma laboratuvarları akademik dizinin destekleyici bölümleridir. Sözlük, içerik bağlantıları üzerinden ileride genişletilebilir. Onaylanmayan canlı arXiv akışı ve hesaplayıcı gibi özellikleri zorunlu ana sürüme ekleme.

Ana dil seçici TR/EN arayüz metinlerini, menüleri, erişilebilirlik etiketlerini ve çevrilebilir başlıkları değiştirir. Akademik gövde Türkçe kalır. Tam İngilizce sürüm yoksa "Bu içerik henüz İngilizceye çevrilmedi" notu gösterilir. Aynı sayfanın ilerleme/not kimliği dil değişikliğinde korunur. Dil değiştirme nedeniyle ayrı kopya oluşturulup veri kaybı yaşanmamalıdır.

### 10.2. Okuma tasarımı

**Varsayılan görünüm:** nötr, göz yormayan, beyaza yakın arka plan, okunaklı koyu metin. Kullanıcı sıcak kahve/bordo paletini varsayılan arka plan olarak beğenmedi. Sırf daha önce önerildiği için tüm renkleri kullanma. Gövde serif, menü ve küçük arayüz öğeleri sade sistem sans-serif olabilir. Serif için Türkçe karakter ve matematikle uyumlu açık lisanslı veya sistem fontu adayları (ör. Source Serif 4 veya Georgia) karşılaştırılır. Font lisansı kontrol edilir. Matematik fontu KaTeX ile tutarlı ve net olmalıdır.

Önerilen başlangıç temaları (hex değerleri öneridir, kullanıcı onaylı kesin renkler değil):

| Tema | Zemin | Metin | Niyet |
|---|---|---|---|
| white | #FAFAF8 | #222222 | Doğal, kırık beyaza yakın nötr |
| warm | #F6EEE3 | #332A23 | Sıcak, düşük parlaklıkta uzun okuma |
| cool | #EDF2F7 | #263442 | Hafif soğuk ton |
| black | #000000 | #EDEDED | Gerçek siyah |
| matte | #202124 | #D4D4D4 | Mat karanlık okuma |

Renkleri CSS custom properties ile yönet. Vurgu rengi sınırlı ve her temada kontrastlı. Linkler renk dışında alt çizgi/focus göstergesiyle ayırt edilir. Metin, denklem ve kod renkleri temayla uyumlu. Normal yazı için WCAG AA kontrastı hedefi ve klavye focus görünürlüğü. Tema ilk çizimden önce uygulanarak parlak ekran parlaması önlenir.

Geniş ekranlarda makul satır uzunluğuna sahip içerik (başlangıç hedefi yaklaşık 850–1100 px, tipografi ve cihaz testine göre). Gereksiz devasa yan boşluk yok. Odak modunda her iki menü kapanır, uzun denklemler için yeterli genişlik sağlanır. Metin okunabilirliği için yaklaşık 65–90 karakterlik satırlar ve 1.5–1.8 satır aralığı denenir. Bölüm başlıkları ile paragraflar arası boşluk belirgindir. Küçük ekranlarda yatay sayfa taşması olmamalıdır. Denklem gerekiyorsa kendi alanında yatay kaydırılabilir. Menü dokunmatik cihazda kolay açılır, kapanır. Kullanıcı isterse metin boyutunu artırabilmelidir. Odak modu bütün sayfaları aynı biçimde okunabilir kılar. Normal tema ve okuma tercihi hatırlanır.

Tanım/teorem/ispat etiketleri metin başlığı veya ince tipografik vurgu olabilir. Çerçeve, renkli arka plan, kart, gölge kullanımı ancak teknik olarak gerçekten gerekli ise ve kullanıcı tasarım onayından sonra. Önemli denklemler bol dikey boşlukla gösterilir. Fizik yeterince karmaşık, arayüz sakin olmalı.

### 10.3. Kişisel işlevler ve kabul ölçütleri

| Özellik | Davranış | Kabul ölçütü |
|---|---|---|
| Arama | Başlık, Türkçe/İngilizce eş terim ve içerik araması | En az Killing, Killing vektörü, anisotropy/anizotropi aramaları uygun sonuç getirir. Arama indeksi özel erişimle korunur |
| İlerleme | Okunmadı/okunuyor/tamamlandı, mümkünse bölüm düzeyinde | Elle tamamlandı işaretlenebilir, salt sayfa ziyareti tamamlama sayılmaz |
| Yer imleri | Konu veya belirli başlığa kaydet | Yenileme sonrası korunur, silinebilir |
| Geçmiş | Son ziyaret edilen sayfalar, kaldığın başlık | Son okuma konumu geri yüklenir, geçmiş temizlenebilir |
| Kişisel not | Konu ve bölüm kimliğine bağlı metin | Kaydet/düzenle/sil/dışa aktar çalışır, notlar ders dosyasına veya Git'e yazılmaz |
| Metin işaretleme | Seçilen metin için işaretleme ve isteğe bağlı not | Konu kimliği, başlık kimliği, seçili metin ve bağlam kaydedilir. Metin değişirse yanlış parçayı işaretlemek yerine yeniden bağlama veya eski işaret uyarısı |
| Markdown indirme | Konunun temiz Markdown/LaTeX çıktısı | Uzantıyı değiştirmekle yetinme. MDX bileşenleri dönüştürülür. Şekiller ve kaynaklar anlamlı bağlantılarla gelir. İndirme de özel erişimle korunur |
| Kavram bağlantıları | İlgili konular, ön koşullar ve kaynak bağlantıları | Kalıcı ID kullanılır, kırık bağlantı testleri yapılır |
| Kaynak kütüphanesi | Kitap/makale türü, yazar, DOI/arXiv, konu ve doğrulama | Kayıtlar tekil kimlikle tutulur, tekrarlar birleştirilir, gerçek linkler çalışır |
| Kronoloji | Tarihsel olay, tarih/belirsizlik ve ilgili konu | Kaynaklandırılmış, sade kronolojik liste, filtrelenebilir. Tarih belli değilse yaklaşık olarak göster |
| Akademisyenler ve ekoller | Araştırma alanı, yayın ve doğrulanmış akademik bağlantılar | Güncel kurum/ünvan tarih damgalı, danışmanlık ilişkisi kanıtlı, yanlış bağlantı yok |
| Offline | Yetkili cihazda seçili içerikleri kaydet ve bağlantısız oku | İlk online giriş gerekir. Kullanıcı indirmeyi başlatır. Cache listesi ve temizleme çalışır. Ağ yokken mevcut metin, matematik ve şekiller okunur |

Yazdırma için temel CSS önerilir, ancak otomatik PDF üretimi bu seçimde zorunlu değildir. Kişisel veriler için export/import, cihaz değişimi ve yedekleme temel gereksinimdir. Arayüz kişisel notları üçüncü taraf servise otomatik göndermez.

## 11. Giriş animasyonu — özgün kara delik sahnesi

### 11.1. Konsept ve hikâye

Kullanıcı "zoom / ölçekler arası yolculuk" seçti. Kara deliğe tek yönlü yaklaşmakla sınırlı değil. Uzak evrenden galaksi kümelerine, yıldızlara, bulutsulara, galaktik merkeze ve kara delik çevresine hareket eden bir kamera. Gerekirse sahne yeniden açılarak yıldızlara ve daha geniş evrene döner. Sonunda geometri, simetri, korunum ve integrallenebilirliğe sade bir geçiş ve kütüphane bağlantısı. Girişin kesin storyboard'u ve hareket süresi henüz seçilmedi. İlk prototipte aşağıdaki sıra önerilir:

1. Koyu uzay, seyrek yıldızlar ve özgün sanatsal bir kara delik sahnesi.
2. Parlak, renk geçişli birikim diski; merkezde koyu olay ufku; çevresinde ışık halkası/merceklenme ve az sayıda parçacık.
3. Sahne dekoratif bir giriş görselidir. M87*, Sgr A* veya başka bir gerçek nesneye ait veri olarak sunulmaz; fiziksel ışın izleme simülasyonu olduğu iddia edilmez.
4. Başlık, kısa açıklama ve "Kütüphaneye gir / Enter library" ile doğrudan konu gruplarına atlayan bağlantı aynı ekranda görünür. Animasyon gezinmeyi geciktirmez.

Gri ve siyah sis, parlaklık ve derinlik girişin ana duygusudur. Renkli bulutsular kontrast sağlayabilir, girişin tamamını parlak turuncuya boyama. Göz yoran hızlı flaşlar, ses, sürekli hareket veya zorunlu animasyon yok. Giriş kütüphanenin normal arayüzündeki metin ve sayfa tasarımını belirlemez.

### 11.2. Temsil sınırı

İlk görsel HTML içi SVG/CSS ile üretilmiş özgün bir sanatsal temsildir; harici astronomik varlık, gözlemsel veri veya fiziksel ışın izleme kullanmaz. Bu nedenle belirli bir kara deliğin ölçülerini, görünür ışık görüntüsünü ya da bilimsel simülasyonu temsil ettiği söylenmez. İleride gerçek veri veya model tabanlı ışın izleme eklenirse kaynak, varsayım ve fiziksel doğrulama ayrı kaydedilir.
- Görsel kredi/izin: https://www.eso.org/public/copyright/ ve https://esawebb.org/copyright/ ve https://www.nasa.gov/nasa-brand-center/images-and-media/

Ham veriler veya görseller bu belge hazırlanırken indirilmedi. Her varlık için `asset-id`, kaynak URL, gözlem/işleme tarihi, kredi, lisans/izin, yapılan değişiklikler, nesne adı ve görsel sınıfı kayıt altına alınır. NASA/ESA/ESO medyasının tamamının aynı lisansa sahip olduğunu varsayma. Logoları veya üçüncü taraf hakları olan verileri izinsiz kullanma.

### 11.3. Uygulama ve performans

Three.js/WebGL veya uygun shader yaklaşımı. Scroll/trackpad ile animasyon ilerlemesi, yumuşak geçiş. Safari, tablet, klavye ve mobil dokunma desteği. Kaydırmayı zorla ele geçirme. `prefers-reduced-motion` seçeneğinde sabit görsel veya doğrudan kütüphane. GPU/JS yükü yüksekse düşük kaliteli veya statik alternatif. Giriş kodu ve varlıkları içerik sayfalarının normal yüklenmesini geciktirmemeli. Ağ kesintisinde okuma bölümü çalışmalı. İlk prototip kullanıcıya gösterilir, gerçek veri ve görsel performans kontrolünden sonra ana siteye entegre edilir.

## 12. Teknik mimari, açık web sitesi ve özel kaynak

### 12.1. Önerilen teknoloji

Astro + Starlight, TypeScript, Markdown/MDX, KaTeX, Pagefind. Bu öneri kütüphane ağırlıklı, az istemci JavaScript'i gerektiren yapıyla uyumludur. Starlight'ın kendi bileşenleri fazla kartlı veya dar gelirse layout/component override ve CSS ile sadeleştir. Gerekirse Astro içinde özel layout ile aynı içeriği kullan, ancak ikinci bir paralel site kurma. Karar uygulamada çalışan prototiple doğrulanır.

- Astro ve Starlight için uyumlu kararlı sürümler, Node LTS, tek paket yöneticisi (öneri npm), kilit dosyası ve sürüm kaydı. Sürüm numarası bu belgeye uydurularak yazılmaz.
- Markdown matematiği: uyumlu `remark-math` + `rehype-katex`, KaTeX CSS. Güncel Astro sürümünde uygun Markdown işlemcisi ve Starlight işleme hattı doğrulanır. `.md` ve `.mdx` için test sayfası.
- Pagefind içerik araması, bilingual anahtar kelimeler ve başlıkların indekslenmesi. Matematik gösterimini arama motorunun doğrudan anlamasını varsayma, metinsel formül etiketleri ve anahtar kelimeler kullan.
- Merkezi konu manifesti, kaynak verisi ve şekil manifesti. Menü, ilerleme ve bağlantılar tek kaynaktan üretilir. Her konu iki dil için ayrı ayrı elle kopyalanmaz.
- Git ile versiyon kontrolü. Kişisel not, kimlik ve gizli anahtarlar Git'e eklenmez. Kullanıcı kaynak dosyalarının takipçilerce görülmemesini, sitenin ise internete açık olmasını istiyor; kaynak depo özel tutulur.
- Önce yerelde build/preview. Sonra herkese açık site yayını. Üretim çıktısına `PROJECT.md`, özel proje notları ve kullanıcıya ait yerel çalışma verisi girmez. `noindex` yardımcı bir keşfedilebilirlik ayarı olabilir, güvenlik mekanizması değildir.

### 12.2. Açık web sitesi ve özel kaynak dosyaları

Kullanıcı sitenin herkese açık olmasını, kaynak dosyalarının ise takipçilerce görülmemesini istedi. GitHub Pages sitesi, kaynak deposu private olsa bile herkese açık olur; bu burada istenen davranıştır. GitHub Free kişisel hesaplarında Pages kaynağının public depo olması gerekir. Pages'ı private kaynak depodan çalıştırmak için GitHub Pro, Team veya Enterprise gibi özel depolardan Pages desteği sunan bir plan gerekir.

Hesap özel kaynak depodan Pages yayınını desteklemiyorsa alternatif, özel kaynak deposunda build alıp yalnızca `dist/` çıktısını ayrı bir public Pages deposuna göndermektir. Bu public dağıtım deposunda yalnızca sitede zaten herkese açık olan üretilmiş HTML/CSS/JS ve statik içerik bulunur; Markdown kaynakları, `PROJECT.md`, özel notlar, JSON yedekleri ve yerel çalışma alanı verileri bulunmaz. Kullanıcı bu ayrımı kabul etmeden public dağıtım deposu oluşturma. Başka bir host seçilirse kaynak gizliliği ve public site ayrımı yine korunur.

HTTPS kullanılır; gizli anahtarlar kaynak deposuna veya istemci JavaScript'ine yazılmaz. Kişisel not ve ilerleme verileri tarayıcının yerel deposunda kalır; iki cihazda siteye erişmek otomatik eşitleme anlamına gelmez. Ücretli plan, custom domain veya DNS değişikliği kullanıcı ayrıca istemedikçe yapılmaz.

### 12.3. Kişisel veriler ve çevrimdışı okuma

İlk sürüm için öneri: IndexedDB içinde sürümlü veri şeması, tarayıcıya özgü tema/tercihler için küçük yerel ayarlar, tüm kişisel veri için JSON export/import, cihaz içi silme seçeneği. Cihazlar arasında otomatik eşitleme henüz onaylanmadı. İnternet üzerinden iki cihazda siteye erişebilmek, notların otomatik eşitlenmesi anlamına gelmez. Eşitleme istenirse kimlik doğrulamalı bir API ve kullanıcıya özel veri tabanı, şema/migration, yedekleme ve çakışma politikası ayrıca kurulur. Aynı notun iki cihazda değişmesi durumunda sessizce veri kaybı yaşanmasın.

Çevrimdışı mod ile özel erişim arasında güvenlik dengesi vardır. İlk giriş ve yetkilendirme online gerekir. Kullanıcı güvendiği cihazda seçili içeriklerin offline kaydını açıkça etkinleştirir. Service worker üzerinden yalnızca izinli içerik ve uygulama varlıkları cache edilir. Gizli anahtar, giriş token'ı veya hassas API cevabı saklanmaz. Çıkışta/"bu cihazdaki verileri temizle" işleminde ilgili cache ve yerel veriler, kullanıcıya neyin silineceği açıklanarak temizlenebilir. Offline veri erişimi cihazın fiziksel güvenliğine bağlıdır. Sunucu tarafındaki yetki iptali offline cihazdaki eski kopyayı anında silemez. Bu sınır kullanıcıya açıkça gösterilir. Cache sürümü, kota ve güncelleme testi yapılır. `navigator.onLine` tek başına güvenilir ağ testi sayılmaz. Safari/iPad depolama davranışı ayrıca test edilir.

### 12.4. Önerilen depo düzeni

```text
mathematica-physica/
  PROJECT.md
  STATUS.md
  DECISIONS.md
  CHANGELOG.md
  README.md
  package.json
  package-lock.json
  astro.config.mjs
  src/
    content.config.ts
    content/docs/
      00/
      a/ ... l/
      research-labs/
      catalogs/
    data/
      curriculum.json
      references.json
      glossary.json
      timeline.json
      people.json
      assets.json
      i18n/
    components/
    layouts/
    pages/
    styles/
    lib/
      reading-store/
      search/
      exports/
  public/
    figures/
    astronomy/
    icons/
  scripts/
    generate-skeletons.mjs
    validate-content.mjs
    export-markdown.mjs
  tests/
  .github/workflows/
```

Gerçek Starlight sürümünün gerekli yollarına göre düzen uyarlanabilir. `public/` altındaki dosyalar da özel yayında korunmalıdır. Ham içerik indirmenin gerektirdiği rotalar için aynı erişim politikası kullanılır. İndirilen Markdown göreli şekil bağlantılarıyla birlikte kullanılabilir olmalı. Gerekiyorsa görseller için ayrıca bir zip/paket seçeneği sonraki sürümde eklenebilir.

### 12.5. Doğrulanan teknik belge bağlantıları

06.12.2026 tarihinde kontrol edilen resmi veya birincil dokümantasyon girişleri. Uygulama öncesi güncel sürüme göre tekrar kontrol et.

- Astro Markdown: https://docs.astro.build/en/guides/markdown-content/
- Starlight yapılandırması: https://starlight.astro.build/reference/configuration/
- Starlight i18n: https://starlight.astro.build/tr/guides/i18n/
- Starlight arama: https://starlight.astro.build/guides/site-search/
- Starlight overrides: https://starlight.astro.build/reference/overrides/
- GitHub Pages özel yayın: https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites
- Cloudflare Access / Workers: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- Cloudflare Access self-hosted app: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/
- Cloudflare Pages preview sınırlaması: https://developers.cloudflare.com/pages/configuration/preview-deployments/
- MDN offline: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation
- MDN caching: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching
- MDN clear-site-data: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Clear-Site-Data

Bu bağlantılar teknik seçimin uygulanabilirliğini değerlendirmek için kullanıldı. Gerçek proje kurulumu, kimlik doğrulama ve cihaz testleri henüz yapılmadı.

## 13. İçerik üretim ve sürüm yönetimi

Kütüphane iskeleti tamamlanmadan binlerce sayfa üretme. İçerik yönetimi, sayfa düzeni ve kaynak sistemi oturunca akademik içerikler tek tek eklenecektir. 100 konunun tamamı başlangıçta başlık ve alt başlık düzeyinde görünür. Henüz yazılmamış içeriklerde yalnızca dürüst bir durum notu ve plan vardır. Bilimsel metin örneği görünümü altında sahte veya otomatik üretilmiş dolgu kullanma.

### 13.1. Her konu için iş akışı

1. Konu kodu, başlığı ve var olan iskeleti aç. Manifestteki ön koşulları kontrol et.
2. Ayrıntılı bölüm planı oluştur. Kullanıcının ilk üç gerçek dosyada planı değerlendirmesi sağlanır. Sonrakilerde mevcut onaylı standardı ve özel talepleri uygula. Claude ile kararlaştırılan bölüm bölüm çalışma düzenini koru. Bir dosyadan diğerine kendiliğinden geçme.
3. Klasik ve güncel kaynakları araştır, doğrulama listesi oluştur. Kaynaklara erişilemeyen kısımlar işaretlenir.
4. Önce hikâye ve kavramsal temeli, sonra matematiksel türetimleri ve çözülmüş örnekleri yaz. Konu uzun ise kullanıcıyla uygun alt parçalara böl. Bir bölümü bağımsız tamamlayıp kaydet, görünmeyen arka plan çalışması vaat etme.
5. Konunun alandaki yeri, güncel literatür ve araştırma notlarını ekle. İlgili dosyalar ve kataloglara bağlantı ver.
6. Matematik, kaynak, tarih, telif, erişilebilirlik ve bağlantı kontrollerini kaydet. Düzeltmeleri yap. Yapılandırılmamış taslakları `ready` yapma.
7. Site derlemesini, gerçek KaTeX görüntüsünü, Markdown indirme, arama ve cihaz görünümünü denetle. Kullanıcı içeriği okuyup değerlendirebilir. Sürüm ve durum kaydını güncelle.

### 13.2. İlk üç içerik ve örnek sayfa

Önce 0.03 notasyon kuralları uygulanır. 0.01 tarihsel çerçeve ilk kapsamlı içerik olarak önerilir, 0.02 alan haritası buna eşlik eder. Ancak site geliştirilirken gerçek içerik üretmeden F.01 benzeri kısa test sayfası ile denklemler, şekil ve bağlantılar denenebilir. Test metni dersin tamamlanmış parçası gibi etiketlenmez. İlk üç tam akademik dosyanın kesin yazım sırası, iskelet tamamlandıktan sonra kullanıcıyla seçilir.

0.01 için önceki ayrıntılı taslak: matematiksel fizik nedir, antik doğa felsefesi ve bilimsel devrim, Galileo/Kepler/Newton, Euler/Lagrange/Laplace, Hamilton/Jacobi, Öklid dışı geometri ve Riemann, Lie/Klein/Killing, Poincaré, Maxwell/Lorentz/özel görelilik, Einstein/Hilbert, Noether, Schwarzschild'den Kerr'e, Carter/Yano, alternatif kütleçekim ve modern geometrik fizik, kuantum ve kütleçekim sorunu, modern ekoller ve Türkiye, günümüz araştırma haritası. 0.01'in uzunluğu konu ihtiyacına göre belirlenir, ayrıntılı türetimler ilgili dosyalara bağlanır.

## 14. Test ve kabul standardı

Bir özelliği yalnızca kodunu yazmış olmak tamamlandığı anlamına gelmez. Her aşamadan sonra mevcut ortamda mümkün olan testler çalıştırılır ve sonuçlar STATUS.md'de kaydedilir. Tarayıcı veya cihaz erişimi yoksa test edilmedi diye açıkça belirtilir.

| Test alanı | Asgari kabul |
|---|---|
| Derleme | Temiz kurulum, `npm run build`, uygun tip kontrolü ve içerik doğrulama başarılı |
| Müfredat | 100 benzersiz ana kimlik, 10 laboratuvar kaydı, boş/kırık rota veya çakışan slug yok |
| İçerik bağlantıları | Ön koşul/ilişkili ID'ler gerçek kayda karşılık gelir, döngüler uyarılır, geçersiz iç bağlantı yok |
| Matematik | Satır içi, çok satırlı, numaralı denklem, tensör indisleri, Türkçe metin, uzun denklem ve hata görünümü test edilir |
| Tasarım | 5 tema, serif gövde, odak modu, masaüstü/tablet/telefon, klavye, yeniden boyutlandırma, yüksek kontrast ve yatay taşma kontrolü |
| Dil | TR/EN menü ve erişilebilirlik metni, doğru çeviri uyarısı, ortak konu kimliği ve kişisel veri sürekliliği |
| Arama | Türkçe ve İngilizce terimler, iskeletlerin doğru etiketlenmesi, private arama indeksi |
| Kişisel özellikler | Not, yer imi, işaretleme, ilerleme, geçmiş, export/import, sürüm geçişinde veri korunması |
| İndirme | Markdown geçerli, LaTeX ve şekil/kaynak bağlantıları korunuyor, dosya doğrudan yetkisiz indirilemiyor |
| Offline | Online ilk giriş, açık indirme, bağlantısız okuma, cache yenileme, silme, iPad/Safari kontrolü |
| Güvenlik | Girişsiz içerik, kaynak, indeks, asset ve origin/preview erişimi reddediliyor, izinli erişim çalışıyor |
| Animasyon | Atla/gir, reduced motion, düşük performans fallback, renk ve ölçek kararı, kaynak ve kredi, yükleme ve GPU davranışı |
| Akademik kalite | Tarih/kaynak/matematik kontrolleri ayrı kaydedilmiş, belirsizlikler açık, taslak ile hazır içerik ayrılıyor |

Test raporunda çalıştırılan komut, tarih, sonuç, kullanılan ortam ve varsa hata yazılır. Uygulama kapsamında Safari veya gerçek tablet test edilmediyse bu cihazlar için garanti verme. İçerik doğrulama betiği referansın varlığını veya bir denklemin doğruluğunu tek başına kanıtlamaz.

## 15. Uygulama yol haritası (sıralı)

İlk amaç çalışan site ve içerik ekleme altyapısı. İkinci amaç 100 konunun ve alt başlıkların iskeleti. Üçüncü amaç adım adım akademik metin üretimi. Animasyon, site içeriğinden bağımsız olarak geliştirilebilir. Bir günlük çalışma için bütün akademik içeriğin bitmesi hedef değildir. Çalışan bir yerel prototip ve iskelet makul ilk hedeflerdir, özel yayın ve tüm gelişmiş özelliklerin aynı oturumda tamamlanması hesap/ortam, test ve tasarım kararlarına bağlıdır.

| Aşama | İş | Somut çıktı | Bitirme koşulu |
|---|---|---|---|
| 0 | Proje kararlarını birleştir | Bu ana belge | 100 konu, tercihler ve açık kararlar kayıtlı |
| 1 | Yerel temel altyapı | Astro/Starlight veya doğrulanmış eşdeğer, repo dizini, README, durum dosyaları | Temiz kurulum, build ve preview, geçerli matematik test sayfası |
| 2 | Ana sayfa, kütüphane ve odak arayüzü | Sade navigasyon, 5 tema, TR/EN, serif, ekran uyumu | Menü/odak/tema/dil testleri, kullanıcı görsel değerlendirmesi |
| 3 | Akademik iskelet | 100 konu kaydı, 10 lab, kataloglar, ön koşullar ve alt başlıklar | Tüm rotalar çalışır, içerikler iskelet olarak etiketli, tekrar/kırık ID yok |
| 4 | Okuma ve kaynak işlevleri | Arama, Markdown indirme, links, kaynaklar, timeline, people | Arama, indirme, referans ve gezinme testleri |
| 5 | Kişisel çalışma araçları | Progress, bookmarks, history, notes, highlights, export/import | Kalıcılık, veri silme, güvenli yeniden bağlama testleri |
| 6 | Özel erişim ve offline | Girişli özel online yayın, cihaz kontrollü offline | Yetkisiz erişim ve bypass testleri, offline/temizleme testi |
| 7 | Astronomik giriş | Özgün sanatsal kara delik prototipi; SVG/CSS, dış varlık yok | Kullanıcı estetik değerlendirmesi, reduced-motion ve performans denetimi |
| 8 | Akademik yazım standardı ve pilot | 0.03 notasyon, ilk ayrıntılı dosya planı, örnek içerik | Kullanıcı plan onayı, gerçek kaynak ve matematik kontrolü |
| 9 | Akademik üretim | Tek tek 100 konu, araştırma laboratuvarları ve katalog kayıtları | Her dosya için bağımsız kontrol, derleme, sürüm kaydı |
| 10 | Sürdürülebilir geliştirme | Literatür güncellemeleri, hata düzeltme, yeni araştırma alanları | Tarihli güncellemeler ve geri alınabilir değişiklikler |

Aşama 2–7 arasında küçük bağımlılıklar nedeniyle sıra ayarlanabilir, fakat akademik üretimden önce okuma deneyimi ve içerik şeması kararlı olmalıdır. Aşama 6'dan önce siteyi herkese açık deploy etme. Aşama 7'nin estetik prototipi erken de hazırlanabilir, fakat animasyon kütüphanenin temel işlerini bloke etmesin.

## 16. İlk uygulama görevi — başka AI/Work için doğrudan talimat

Aşağıdaki görevi yalnızca proje sahibi uygulamaya başlama talimatı verdiğinde yap. Bu belgeyle birlikte kullan. İşin sonunda aşama 1'in gerçek çıktılarını ver, diğer aşamalara kendiliğinden geçme.

> Mathematica Physica'nın ana proje belgesini baştan sona oku. Şimdi sadece Aşama 1'i uygula. Mevcut çalışma alanını incele. Başka bir proje veya dosya üzerine yazma. Uygun ortam ve araçlar varsa `mathematica-physica` adında yerel bir çalışma dizini kur. Ana belgeyi `PROJECT.md` olarak yerleştir. `README.md`, `STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` dosyalarını oluştur. Güncel resmi Astro ve Starlight dokümanlarına göre uyumlu kararlı sürümleri seç, gerçek sürümleri lockfile ile kaydet. Astro + Starlight + TypeScript tabanlı yerel bir proje kur. Standart Markdown/MDX ve LaTeX matematik gösterim hattını ekle. Bir test sayfasında satır içi ve blok denklemler, çok satırlı ifadeler, tensör indisleri, Türkçe karakterler, bir kaynak bağlantısı ve Markdown indirme için yer tutmayan, çalışan basit örnek göster. Bunların test içeriği olduğunu belirt. İki dilde arayüz için veri yapısını kur, şimdilik tam çeviri ve tasarım yapma. Kullanıcının seçtiği özel erişim ve kutusuz serif tasarım kararlarını koru, henüz uzak yayın veya giriş animasyonu başlatma. Temiz derlemeyi ve mümkünse yerel preview'ı gerçekten çalıştır. Kullanıcıya açma/çalıştırma komutlarını ver. Gerçek komut, sonuç, kullanılan sürümler ve karşılaşılan sorunları STATUS.md'ye kaydet. Dosyaları kontrol ettikten sonra uygulama çıktısını teslim et. Ortam paket yükleme veya ağ erişimini engelliyorsa bunu açıkça belirt, test edilmemiş kodu test edilmiş gibi gösterme. GitHub'a push etme, dışarıya yayınlama, ücretli hizmet açma veya kimlik bilgisi isteme. Bir sonraki aşama için gerekli gerçek karar ve engelleri listele.

Aşama 1'de 100 gerçek ders metnini oluşturma. Merkezi müfredat şemasını hazırlamak uygundur, tam konu/alt başlık sayfaları Aşama 3'te yapılır. Kullanıcının önceliği, önce çalışır bir akademik site altyapısı kurmaktır.

## 17. Gelecek AI oturumları için tekrar kullanılabilir görevler

### 17.1. Bir akademik dosyanın planı

> PROJECT.md ve STATUS.md belgelerini oku. [KONU KODU] için müfredat kapsamına sadık kalarak ayrıntılı bölüm planı çıkar. Önce hangi fiziksel ve matematiksel kavramları hatırlatacağını, sonra tarihsel anlatı, teorem ve türetimleri, çözülmüş örnekleri, araştırma bağlamını, literatür tarama yöntemini ve doğrulama adımlarını belirt. Şimdilik tam metni üretme. Konu başlığını veya numarasını değiştirme. Bilinmeyen bir kaynağı uydurma.

### 17.2. Bir akademik dosyanın yazımı

> [KONU KODU] için onaylanmış planı ve PROJECT.md'deki akademik standardı uygula. Gerekli kaynakları gerçekten araştır. Tarihsel anlatıyı canlı ve kaynaklı, matematiksel kısmı adım adım, fiziksel kısmı sezgisel ve kesin yaz. Varsayımları ve notasyonları açık tut. Güncel literatürü tarih damgalı oluştur. Sayfayı geçerli Markdown/MDX olarak teslim et, referansları ve kontrol kaydını güncelle. Diğer konulara geçme. Kaynak ve matematik doğrulaması ayrı raporlanacak.

### 17.3. Bağımsız çapraz kontrol

> [KONU KODU] dosyasını içeriği değiştirmeden önce değerlendir. Kaynak künyelerini birincil kayıtlarda doğrula, önemli tarihsel iddiaları bağımsız kaynaklarla karşılaştır, seçili denklemleri sıfırdan türet, varsayımları, indisleri, boyutları, katsayıları, sınır koşullarını ve özel limitleri denetle. Güncel literatür iddialarını arXiv/INSPIRE ve ilgili kaynaklardan kontrol et. Bulgu, bölüm/denklem kimliği, önem derecesi, kanıt ve düzeltme önerisiyle raporla. Kontrol edemediğin kısmı belirt. Başarılı olmayan bir kontrolü geçti olarak işaretleme.

### 17.4. Arayüz ve geliştirme görevi

> PROJECT.md'deki kesin kararlar ve STATUS.md'deki son duruma göre yalnızca [AŞAMA/GÖREV] üzerinde çalış. Kullanıcı serif, odak modu, nötr beyaz ve beş tema, kart içermeyen sade tasarım, TR/EN arayüz ve özel erişim istiyor. Önceden çalışmakta olan özellikleri bozma. Başlamadan mevcut yapı ve sürümü incele, bitince derle ve mümkün olan testleri yap. Değişen dosyaları, kararları, test sonuçlarını ve eksikleri kaydet. Yetkisiz harici işlem yapma.

### 17.5. Yeni araştırma alanı ekleme

> Yeni konu önerisini önce mevcut 100 başlıkla karşılaştır. Tekrarları ve ön koşulları bul. Bir alt bölüm, katalog kaydı veya yeni ana dosya olarak sınıflandır. Kalıcı kimlikleri bozma. Özgünlük veya açık problem iddiası varsa önce kaynak araştır. Kullanıcı onaylamadan müfredatı yeniden yapılandırma.

## 18. Başlangıç durum kaydı ve karar defteri

### 18.1. Bugünkü gerçek durum

- [x] Claude ile oluşturulan önceki taslak ve kullanıcı tarafından onaylanan genişletilmiş 100 konuluk akademik müfredat bir araya getirildi.
- [x] Proje adı, özel çevrimiçi erişim, iki dilli arayüz, beş tema, serif yazı, odak modu ve istenen çalışma özellikleri kayda geçirildi.
- [x] Akademik anlatım, tarihsel kaynak ve matematiksel doğrulama kuralları tanımlandı.
- [x] Gerçek gözlemsel kaynaklardan yararlanacak gri-siyah sinematik astronomik girişin sınırları ve ilk konsepti belirlendi.
- [x] Teknik yaklaşım, güvenlik gereksinimleri, test ölçütleri ve ilk uygulanabilir görev tanımlandı.
- [x] Yerel site dizini ve Git deposu oluşturuldu.
- [x] Uygulama paketleri kuruldu; tip denetimi, derleme, yerel önizleme ve örnek çıktı denetlendi.
- [x] Okuma tasarımı ve 100 konu/alt başlık iskeleti oluşturuldu. 6 Aralık 2026'da 100 ayrı konu sayfası, 10 laboratuvar, beş katalog ve okuma rotaları eklendi. Bu kayıtlar `skeleton` durumundadır; tam akademik metin ve kaynak doğrulaması yapılmadı.
- [x] Aşama 4 okuma/kaynak işlevleri yerel prototipe eklendi: 110 Markdown indirme rotası, Pagefind arama eşleri, filtrelenebilir kronoloji, kaynak/kronoloji/araştırmacı/kavram dizinleri ve konu sayfalarında karşılıklı bağlantılar. Tarihsel örnek kümesi kısmi; tam kaynakça ve akademik anlatı değildir.
- [x] Kişisel çalışma özellikleri uygulandı: tarayıcıdaki yerel ilerleme, yer imleri, geçmiş, not, işaretleme ve JSON yedeği.
- [ ] Özel yayın ve offline işlevi kuruldu, güvenlik denetlendi.
- [ ] Astronomik varlıklar indirildi ve animasyon oluşturuldu.
- [ ] Gerçek akademik dosyalar yazıldı ve doğrulandı.

Özel yayın kodu ve seçilmiş sayfaların offline altyapısı yerelde hazırlanıyor; gerçek hesap bağlantısı, canlı yayın ve erişim/bypass denetimi tamamlanmadan bu işlev bitmiş sayılmaz. Animasyon ve tam kaynaklandırılmış akademik dosyalar henüz oluşturulmadı. Açık kutular gerçek çıktı ve test sonucu geldikçe güncellenir.

### 18.2. Kararlar ve açık konular

| Kimlik | Karar / konu | Durum |
|---|---|---|
| D-01 | Mathematica Physica | Kullanıcı onayı |
| D-02 | Private-online, başlangıçta kişisel | Kullanıcı onayı |
| D-03 | TR/EN arayüz, Türkçe akademik gövde ve İngilizce terimler | Kullanıcı onayı |
| D-04 | 5 tema, serif, focus, sade ve kutusuz arayüz | Kullanıcı onayı |
| D-05 | 12 seçili çalışma özelliği | Kullanıcı onayı |
| D-06 | M87*/Sgr A* referansı olmadan özgün, gri-siyah ve ışıltılı sanatsal kara delik sahnesi | 6 Aralık 2026'da kullanıcı tarafından güncellendi |
| D-07 | 100 ana konu, 10 araştırma laboratuvarı | Kullanıcı onayı |
| D-08 | Markdown ana belge ve portatif kaynaklar, gerektiğinde MDX | Bu belgenin format kararı |
| D-09 | Astro/Starlight/KaTeX/Pagefind/TypeScript | Yerel temel altyapı seçildi ve derleme ile doğrulandı; sürümler `DECISIONS.md` içinde |
| D-10 | Tam renk değerleri, font seçimi ve satır genişliği | Öneri, prototipte değerlendirilecek |
| D-11 | Hosting, alan adı, kimlik doğrulama, maliyet | Kullanıcı kaynak repository'sini private paylaşmak, web sitesini public açmak istiyor. `dogadestici` hesabı GitHub Desktop'ta açık; private repository'den Pages desteği doğrulanmalı. Desteklenmiyorsa repository public'e çevrilmez ve başka yöntem için kullanıcıya sorulur. |
| D-12 | Cihazlar arası otomatik not eşitleme ve özel veri deposu | Açık, yerel + export/import ilk öneri |
| D-13 | Animasyon storyboard'u, kullanılan veri kümeleri ve fiziksel model derinliği | Açık, bağımsız prototipte belirlenecek |
| D-14 | İlk üç tam akademik dosya sırası | Önerilen başlangıç 0.03, 0.01, 0.02. İçerik aşamasında onaylanacak |
| D-15 | Ortak geometrik/işaret konvansiyonları | §9 başlangıç önerisi, 0.03'te kesinleştirilecek |

### 18.3. Belge bakım kuralı

Bu dosya kişisel proje bağlamı içerir. İleride site herkese açılırsa bu ana proje belgesinin, kişisel notların veya çalışma durumunun kendiliğinden halka açılması gerekmez. Akademik metinler ve kamusal yayın dosyaları ayrılır.

Yeni oturum başlangıcında PROJECT.md, güncel STATUS.md, varsa DECISIONS.md ve ilgili konu dosyası yeterli bağlamı sağlamalıdır. Bir karar değiştiğinde tarihi, gerekçeyi ve eski kararın hangi dosyaları etkilediğini kayıt altına al. İçeriği ve altyapıyı birbirinden bağımsız güncellenebilir tut.

---

**Projenin temel ilkesi:** Matematiksel kesinlik, geometrik sezgi, fiziksel anlam, bilim tarihi ve gerçek araştırma literatürü birlikte ilerler. Site bu eğitime hizmet eder, eğitimin önüne geçmez.
