# Aşama 6 Uygulama Planı

> **Uygulama:** Aşamaları bu oturumda, mevcut proje içinde sırayla uygula. Her adımın doğrulamasını kaydet.

**Amaç:** Mathematica Physica'yı giriş korumalı internet sitesi olarak hazırla ve seçilmiş konu/laboratuvar sayfalarını kullanıcı isteğiyle aynı tarayıcıda çevrimdışı kullanılabilir yap.

**Mimari:** Astro `dist/` çıktısı Cloudflare Workers static assets üzerinden sunulur. Üretim Worker'ı Cloudflare Access kimliği ile proje sahibinin Cloudflare secret olarak ayarladığı tek e-postayı doğrular; eksik ayarda istek kapalı kalır. Modül service worker yalnız açıkça seçilmiş akademik sayfaları ve gerekli aynı kökenli `_astro` varlıklarını cache eder.

**Teknoloji:** Astro 7.4.14, Starlight 0.43.2, TypeScript 6.0.3, tarayıcı Service Worker/Cache Storage, Cloudflare Workers/Access, Node `node:test`.

**Tasarım:** `docs/superpowers/specs/2026-12-06-private-access-offline-design.md`

## Genel Kısıtlar

- `PROJECT.md` §12.2'ye göre kimlik doğrulama sunucu/edge katmanında olmalı; gizli URL veya istemci tarafı parola kontrolü güvenlik sayılmaz.
- Üretim varsayılanı yalnız yetkili e-postayı kabul etmeli; secret veya Access kimliği eksikse korumalı yanıt vermeli.
- `PROJECT.md` §12.3'e göre yalnız seçilmiş içerik cache edilmeli; giriş token'ı, hassas API cevabı ve kişisel not cache edilmemeli.
- Not/ilerleme IndexedDB'de kalmalı; otomatik eşitleme eklenmemeli.
- Kullanıcı istemeden ücretli paket, özel alan adı, hesap değişikliği veya yayın yapılmamalı.
- Offline sayfa cache'i kullanıcıya açıklanmalı ve silme eylemi sunulmalı.

## İnceleme Odağı

- Cloudflare Access geçici kapalıysa/kimliği yoksa bütün site 403 ile kapalı kalmalı.
- Cloudflare secret eksik, hatalı veya farklı e-postaysa Worker içeriği sunmamalı.
- Kaydedilmemiş sayfa ve dış/yanlış URL offline cache'e girmemeli.
- Access giriş/ret cevabı veya başka aynı-köken sayfa içerik sayfası diye cache edilmemeli.
- Çevrimdışı cache temizlenince seçilmiş sayfa artık açılmamalı; IndexedDB'deki not ve ilerleme değişmemeli.

---

### Görev 1: Edge kimlik politikası ve statik Worker

**Dosyalar:**
- Oluştur: `src/lib/access-policy.mjs`, `src/lib/access-policy.d.mts`, `src/worker.ts`
- Oluştur: `wrangler.jsonc`
- Test: `tests/stage6.test.mjs`
- Değiştir: `package.json`

**Arayüz:** `authorizeRequest(context, environment) -> { allowed, status?, reason? }`; Worker yalnız `allowed` olduğunda `ASSETS.fetch(request)` çağırır.

- [ ] `node:test` ile local bypass, üretimde eksik bağlam, hatalı Access, eksik secret, eşleşmeyen e-posta ve doğru e-posta örneklerini yaz.
- [ ] `node --test tests/stage6.test.mjs` çalıştır; yeni testlerin beklenen şekilde başarısız olduğunu gör.
- [ ] fail-closed policy helper, Worker entrypoint ve Wrangler config'i ekle. `run_worker_first: true`, `assets.directory: ./dist`, Access guard ve local-only environment kullan.
- [ ] Testleri tekrar çalıştır; production denemelerinde yalnız tam e-posta eşleşmesi erişime izin vermeli.

### Görev 2: Offline route policy ve service worker

**Dosyalar:**
- Oluştur: `public/offline-policy.mjs`, `public/sw.js`
- Test: `tests/stage6.test.mjs`

**Arayüz:** `normalizeOfflinePageUrl`, `isOfflinePageUrl`, `isOfflineAssetUrl`, `isCacheableOfflineResponse`.

- [ ] Kural testlerini yaz: yalnız aynı kökenli, üç segmentli konu/lab sayfaları ve belirlenmiş statik varlıklar kabul edilmeli; Workspace, Markdown download, Access yolu ve dış origin reddedilmeli.
- [ ] Testleri kırmızı çalıştır.
- [ ] Cache policy helper ve Service Worker mesaj akışını ekle: save, remove, list, clear; yalnız başarıyla alınmış HTML'i ve izinli statik varlıkları cache et.
- [ ] Cache açılışında eski uygulama varlıklarını temizle; kaydedilmiş sayfa cache'ini koru. Çevrimdışı nav başarısızlığında saved page veya yalın offline fallback dön.
- [ ] Testleri yeşil çalıştır.

### Görev 3: İki dilli kullanıcı denetimleri

**Dosyalar:**
- Değiştir: `src/components/Header.astro`, `src/scripts/reading-tools.ts`, `src/data/i18n.ts`, `src/styles/site.css`
- Test: `tests/stage6.test.mjs`

- [ ] i18n ve DOM testleri için Türkçe/İngilizce etiketleri, yalnız makale sayfasında çevrimdışı kaydet/kaldır düğmesi ve çalışma alanında saved page list/clear denetimlerini tanımla.
- [ ] Header'dan root scope'lu module service worker'ı kaydet.
- [ ] Sayfa araçlarında başlık ve sayfanın yüklenmiş aynı-kökenli statik varlık URL'leriyle save/remove mesajı gönder; buton durumunu gerçek cache listesiyle eşitle.
- [ ] Workspace'te offline pages listesi, route linkleri, tekil silme ve bütün cache'i silme işlemi oluştur. Onay diyaloğu göster ve kişisel IndexedDB işlemlerine dokunma.
- [ ] Service worker yok, kayıt başarısız veya kota dolu durumlarını anlaşılır biçimde göster.

### Görev 4: Deploy rehberi ve durum kaydı

**Dosyalar:**
- Oluştur: `docs/cloudflare-access.md`
- Değiştir: `README.md`, `STATUS.md`, `CHANGELOG.md`, `DECISIONS.md`

- [ ] Hesap girişini, Workers Free/`workers.dev`, Worker düzeyinde Access ile prod+preview korumasını, email allowlist'i ve `wrangler secret put ACCESS_ALLOWED_EMAIL` adımlarını belgeleyin.
- [ ] Deploy adımını production env ile sınırla; local env'in loopback testten dışarı çıkamadığını açıkla.
- [ ] Domain satın alımı, paid plan veya canlı deploy yapılmadığını; online giriş için hesap bağlantısı gerektiğini STATUS'ta açıkça kaydet.

### Görev 5: Doğrulama

- [ ] `node --test tests/stage6.test.mjs` — policy testleri geçer.
- [ ] `pnpm check` — TypeScript/Astro 0 hata.
- [ ] `pnpm build` — dağıtım için statik `dist/` üretir.
- [ ] `pnpm validate:curriculum`, `pnpm validate:stage4`, `pnpm validate:stage5` — önceki aşamalar bozulmaz.
- [ ] `pnpm dlx wrangler@latest dev --env local` ile siteyi yerel Worker üzerinden aç; A.07 sayfasını çevrimdışı kaydet, Workspace'te listele/sil ve cache temizleme sonrası tekrar kontrol et.
- [ ] Canlı Access/anonim/bypass doğrulamasını ancak Cloudflare hesabı yapılandırıldıktan sonra yap; henüz deploy edilmiş gibi bildirme.
