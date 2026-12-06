# Mathematica Physica

Astro ve Starlight tabanlı yerel akademik kütüphane altyapısı. Proje kapsamı, akademik standartlar ve yol haritası için [PROJECT.md](./PROJECT.md) dosyasını okuyun.

## Gereksinimler

- Node.js 22.23.4 veya üzeri
- pnpm 11

## Başlatma

```sh
pnpm install
pnpm check
pnpm dev
```

Yerel geliştirme sunucusu `http://localhost:4321` adresinde açılır.
Not: Pagefind arama denemelerini geliştirme sunucusunda değil, aşağıdaki derlenmiş önizlemede yapın; Starlight geliştirme modunda aramayı kapatır.

## Derleme ve önizleme

```sh
pnpm check
pnpm build
pnpm preview
```

Derlenmiş önizlemede arama, kaynak, kronoloji ve indirme davranışını inceleyin. Konu sayfalarında Markdown indirme bağlantısı; araştırma dizinleri ana sayfadaki “Kaynaklar, tarihçe ve kavram bağlantıları” bağlantısında yer alır. Kişisel ilerleme, notlar ve yer imleri `/workspace/` (English: `/en/workspace/`) sayfasında bulunur; bunlar bu tarayıcıda saklanır. Başka cihaza geçmek için bu sayfadan JSON yedeği indirip içe aktarın.

## İnternet yayını ve çevrimdışı okuma

Kaynak repository'si private olarak GitHub'a gönderildi. Bu hesapta GitHub Pages, private depodan yayın için plan yükseltmesi istiyor; dolayısıyla site şu an yayında değil. `pnpm build:github-pages` `/mathematica-physica/` alt yoluna uygun, ham Markdown indirmelerini içermeyen derlenmiş çıktıyı hazırlar. GitHub'da ücretsiz yayın seçeneği olarak ayrı bir public çıktı deposu ancak onayla kurulabilir. Ayrıntılar için [GitHub Pages yönergesine](docs/github-pages.md) bakın.

## Proje kayıtları

- [Durum](./STATUS.md)
- [Kararlar](./DECISIONS.md)
- [Değişiklik günlüğü](./CHANGELOG.md)
