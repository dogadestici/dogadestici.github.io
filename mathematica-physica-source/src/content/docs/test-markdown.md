---
title: Markdown ve matematik denemesi
description: Markdown içindeki LaTeX matematiğinin derleme denemesi.
sidebar:
  hidden: true
---

**TEST İÇERİĞİ.** Bu sayfa, satır içi ve blok LaTeX ifadelerinin Markdown derlemesinde işlenmesini kontrol eder. Henüz ders içeriği değildir.

Satır içi örnek: enerji-momentum korunumu ifadesi $\nabla_{\mu} T^{\mu\nu} = 0$ biçiminde gösterilir.

Geodezik denkleminin varyasyonel biçimi:

$$
\frac{d}{d\lambda}\left(g_{\mu\nu}\dot{x}^{\nu}\right)
- \frac{1}{2}\,\partial_{\mu}g_{\alpha\beta}
\dot{x}^{\alpha}\dot{x}^{\beta} = 0.
$$

Çok satırlı gösterim:

$$
\begin{aligned}
\dot{x}^{\mu} &= \frac{dx^{\mu}}{d\lambda}, \\
\nabla_{\dot{\gamma}}\dot{\gamma} &= 0.
\end{aligned}
$$

Türkçe karakterler: ı, İ, ş, Ş, ğ, Ğ, ü, Ü, ö, Ö, ç, Ç.

İşlem hattı Astro ve Starlight'ın [Markdown belgeleri](https://starlight.astro.build/guides/authoring-content/) izlenerek kuruldu.
