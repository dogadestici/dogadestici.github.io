import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

const isGitHubPagesBuild = process.env.MP_GITHUB_PAGES === '1';

export default defineConfig({
	...(isGitHubPagesBuild ? {
		site: 'https://dogadestici.github.io',
		base: '/mathematica-physica',
	} : {}),
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [[rehypeKatex, { strict: 'warn' }]],
		}),
	},
	integrations: [
		starlight({
			title: 'Mathematica Physica',
			description: 'Matematiksel fizik için akademik çalışma kütüphanesi.',
			components: {
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			defaultLocale: 'root',
			locales: {
				root: { label: 'Türkçe', lang: 'tr' },
				en: { label: 'English' },
			},
			customCss: ['./src/styles/math.css', './src/styles/site.css'],
		}),
		mdx(),
	],
});
