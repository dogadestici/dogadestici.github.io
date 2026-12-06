# Özel çevrimiçi yayın ve çevrimdışı okuma

Bu proje statik Astro çıktısını Cloudflare Workers üzerinden sunar. Özel alan adı gerekmez; Cloudflare hesabının ücretsiz `workers.dev` adresi kullanılabilir. Worker, Access ve `ACCESS_ALLOWED_EMAIL` secret'ı ayarlanmadan içerik sunmaz.

## Yerel Worker önizlemesi

```sh
pnpm preview:cloudflare
```

Tarayıcıda `http://127.0.0.1:8787` adresini açın. Bu komut yalnız `local` Wrangler ortamını kullanır ve yerel sunucuya bağlanır. `local` ortamını deploy etmeyin.

## Cloudflare'da özel siteyi açma

Ön koşul: Cloudflare hesabında Workers ve Zero Trust Free etkin olmalı. Ücretsiz Workers adresi ve statik dosya desteği, özel alan adı satın almadan kişisel bir site açmaya uygundur. Free Workers katmanında günlük script çağrısı sınırı vardır; `run_worker_first` nedeniyle tüm site istekleri bu sınıra sayılır.

1. Proje kökünde `pnpm deploy:cloudflare` çalıştırın. Bu ilk deploy Worker adresini oluşturur. `ACCESS_ALLOWED_EMAIL` henüz yoksa yanıt `503` olur; sayfalar açık sunulmaz.
2. Cloudflare Dashboard → **Workers & Pages** → `mathematica-physica` → **Access** bölümünde Worker'ı Access arkasına alın. **Production ve preview** uçlarının tümünü koruyun. Erişim politikasında yalnız sizin doğrulanmış e-posta adresinizi izinli yapın.
3. Terminalde `pnpm dlx wrangler@latest secret put ACCESS_ALLOWED_EMAIL` çalıştırıp aynı e-posta adresini gizli komut istemine girin. Adres depo dosyalarına yazılmaz.
4. Access etkin ve secret doğruysa site açılır. Access kapalıysa Worker kimlik alamadığı için `403`; secret yok veya e-posta yanlışsa içerik yine sunulmaz.
5. Gizli pencereyle ana sayfa, doğrudan konu rotası, `/downloads/`, Pagefind araması ve İngilizce rotayı deneyin. İzinli e-postayla girişten sonra aynı adreslerin açıldığını doğrulayın.

İşçi düzeyi Access, tek Worker'ın production, `workers.dev` ve preview URL'lerini kapsar. `wrangler.jsonc` ayrıca preview URL'lerini kapatır. Özel alan adı, DNS, ücretli plan ve herkese açık yayın bu kurulumda kullanılmaz.

## Çevrimdışı sayfa kaydetme

İzinli kullanıcı, konu veya laboratuvar sayfasındaki **Bu sayfayı çevrimdışı kaydet** düğmesiyle o sayfanın kopyasını seçerek saklar. `/workspace/` sayfasından saklananları görebilir, tek tek kaldırabilir veya tüm çevrimdışı kopyaları temizleyebilir.

- Yalnız konu/laboratuvar HTML sayfası ve aynı kökendeki statik görünüm dosyaları cache edilir.
- Kişisel not, ilerleme, JSON yedeği, indirme, Access yanıtı ve başka site cache edilmez.
- Kaydedilen içerik, Access oturumu sona erse bile aynı cihazda çevrimdışı okunabilir. Paylaşılan cihazda kullanımdan sonra çevrimdışı kopyaları temizleyin.
- Offline sayfalar kullanıcı seçimiyle saklanır; `navigator.onLine` durumuna göre otomatik toplu indirme yapılmaz.

## Komutlar

```sh
pnpm test:stage6
pnpm check
pnpm build
pnpm deploy:cloudflare
```

Canlı Access/bypass kontrolü Cloudflare hesabı ve deploy sonrasında yapılmalıdır; yerel test bu güvenlik kontrolünün yerine geçmez.
