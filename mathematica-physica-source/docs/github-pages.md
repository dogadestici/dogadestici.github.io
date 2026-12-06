# GitHub Pages yayını

Kullanıcının tercihi: kaynak repository private, web sitesi public. `dogadestici.github.io`, `portfolio` ve `study-guardian` depoları değiştirilmez.

## Gizlilik sınırı

- GitHub'daki `mathematica-physica` repository'si private olur ve kaynak dosyalarını içerir.
- Bu GitHub hesabındaki Pages ayarı, private repository için “Upgrade or make this repository public to enable Pages” uyarısı gösteriyor. Private kaynak depodan doğrudan Pages yayını şu an etkinleştirilemiyor.
- Kaynak repository public'e çevrilmeyecek. GitHub'da kalmak için kullanıcı ayrıca yalnız derlenmiş site çıktısını içeren ikinci bir public repo açılmasını onaylayabilir. Bu repo HTML/CSS/JS ve public site içeriğini barındırır; `PROJECT.md`, çalışma notları ve ham `.md` indirmeleri içermez. Alternatifler, uygun hesap planına yükseltme veya başka bir statik site sağlayıcısıdır.
- `PROJECT.md`, proje durumu, kişisel notlar, tarayıcıdaki çalışma verileri ve ham `.md` indirmeleri Pages çıktısında bulunmaz. Sayfaların HTML/CSS/JS çıktısı ve içerikleri public olur.

## Build ve otomatik yayın

```sh
pnpm build:github-pages
```

Bu komut `/mathematica-physica/` alt yoluna göre build alır, site içi mutlak bağlantıları düzeltir, ham `.md` indirme dosyalarını siler ve `.nojekyll` oluşturur. GitHub Actions workflow'u `main` değişince bu build'i Pages'e yollar.

Plan Pages özelliğini private kaynak repository için açarsa **Settings → Pages → Build and deployment → Source** ayarını **GitHub Actions** yapın. Site ancak Pages etkinleştirildikten sonra `https://dogadestici.github.io/mathematica-physica/` adresinde yayınlanır.
