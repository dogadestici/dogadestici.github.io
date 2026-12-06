import {
	isCacheableOfflineResponse,
	isOfflineAssetUrl,
	normalizeOfflinePageUrl,
} from './offline-policy.mjs';

const PAGE_CACHE = 'mathematica-physica-offline-pages-v1';
const ASSET_CACHE = 'mathematica-physica-offline-assets-v1';
const ASSET_CACHE_PREFIX = 'mathematica-physica-offline-assets-';
const ORIGIN = self.location.origin;
const BASE_PATH = new URL('.', self.location.href).pathname;

function offlineResponse(requestUrl) {
	const isEnglish = new URL(requestUrl).pathname.startsWith(`${BASE_PATH}en/`);
	const title = isEnglish ? 'This page is not saved offline' : 'Bu sayfa çevrimdışı kaydedilmemiş';
	const message = isEnglish
		? 'Reconnect and save this topic or lab page from its reading controls.'
		: 'İnternete bağlanıp konu veya laboratuvar sayfasındaki çevrimdışı kaydet düğmesini kullanın.';
	const home = isEnglish ? `${BASE_PATH}en/` : BASE_PATH;
	return new Response(`<!doctype html><html lang="${isEnglish ? 'en' : 'tr'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><main style="max-width:42rem;margin:12vh auto;padding:1rem;font:1.1rem/1.65 Georgia,serif"><h1>${title}</h1><p>${message}</p><a href="${home}">${isEnglish ? 'Home' : 'Ana sayfa'}</a></main></html>`, {
		status: 503,
		headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
	});
}

function cacheKey(url) {
	const parsed = new URL(url, ORIGIN);
	parsed.search = '';
	parsed.hash = '';
	return parsed.href;
}

function safeTitle(value) {
	return String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 250);
}

async function cacheAssets(inputs) {
	const assets = [...new Set(Array.isArray(inputs) ? inputs : [])]
		.filter((url) => isOfflineAssetUrl(url, ORIGIN, BASE_PATH))
		.slice(0, 100);
	const cache = await caches.open(ASSET_CACHE);
	let saved = 0;
	let failed = 0;
	for (const input of assets) {
		const key = cacheKey(input);
		try {
			const response = await fetch(new Request(key, { credentials: 'include', cache: 'no-store' }));
			const type = response.headers.get('content-type') ?? '';
			if (!response.ok || !isOfflineAssetUrl(response.url, ORIGIN, BASE_PATH) || type.toLowerCase().includes('text/html')) {
				failed += 1;
				continue;
			}
			await cache.put(key, response.clone());
			saved += 1;
		} catch {
			failed += 1;
		}
	}
	return { saved, failed };
}

async function savePage(message) {
	const pageUrl = normalizeOfflinePageUrl(message.url, ORIGIN, BASE_PATH);
	if (!pageUrl) throw new Error('This page type cannot be saved offline.');
	const response = await fetch(new Request(pageUrl, { credentials: 'include', cache: 'no-store' }));
	if (!isCacheableOfflineResponse(pageUrl, response.url, response.status, response.headers.get('content-type'), ORIGIN, BASE_PATH)) {
		throw new Error('The page could not be verified for offline storage. Sign in and try again.');
	}
	const savedAt = new Date().toISOString();
	const headers = new Headers(response.headers);
	headers.set('x-mp-offline-title', safeTitle(message.title) || new URL(pageUrl).pathname.split('/').filter(Boolean).at(-1) || 'Mathematica Physica');
	headers.set('x-mp-offline-saved-at', savedAt);
	const cache = await caches.open(PAGE_CACHE);
	await cache.put(pageUrl, new Response(response.clone().body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	}));
	const assetResult = await cacheAssets(message.assets);
	return { url: pageUrl, savedAt, ...assetResult };
}

async function listPages() {
	const cache = await caches.open(PAGE_CACHE);
	const requests = await cache.keys();
	const pages = [];
	for (const request of requests) {
		const url = normalizeOfflinePageUrl(request.url, ORIGIN, BASE_PATH);
		if (!url) continue;
		const response = await cache.match(request);
		pages.push({
			url,
			title: response?.headers.get('x-mp-offline-title') || new URL(url).pathname.split('/').filter(Boolean).at(-1) || url,
			savedAt: response?.headers.get('x-mp-offline-saved-at') || '',
		});
	}
	return pages.sort((a, b) => a.title.localeCompare(b.title));
}

async function cleanOldAssetCachesIfNoOfflinePages() {
	const pages = await caches.open(PAGE_CACHE);
	if ((await pages.keys()).length) return;
	const staleCaches = (await caches.keys()).filter((key) => key.startsWith(ASSET_CACHE_PREFIX) && key !== ASSET_CACHE);
	await Promise.all(staleCaches.map((key) => caches.delete(key)));
}

async function findCachedAsset(key) {
	const names = (await caches.keys()).filter((name) => name.startsWith(ASSET_CACHE_PREFIX)).reverse();
	for (const name of names) {
		const response = await (await caches.open(name)).match(key);
		if (response) return response;
	}
	return undefined;
}

async function handleMessage(message) {
	if (!message || typeof message.type !== 'string') throw new Error('Invalid offline request.');
	if (message.type === 'SAVE_PAGE') return { page: await savePage(message) };
	if (message.type === 'LIST_PAGES') return { pages: await listPages() };
	if (message.type === 'REMOVE_PAGE') {
		const url = normalizeOfflinePageUrl(message.url, ORIGIN, BASE_PATH);
		if (!url) throw new Error('This page cannot be removed from offline storage.');
		const cache = await caches.open(PAGE_CACHE);
		await cache.delete(url);
		await cleanOldAssetCachesIfNoOfflinePages();
		return { url };
	}
	if (message.type === 'CLEAR_PAGES') {
		const keys = (await caches.keys()).filter((key) => key === PAGE_CACHE || key.startsWith(ASSET_CACHE_PREFIX));
		await Promise.all(keys.map((key) => caches.delete(key)));
		return { cleared: true };
	}
	throw new Error('Unsupported offline request.');
}

self.addEventListener('install', (event) => {
	event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		await cleanOldAssetCachesIfNoOfflinePages();
		await self.clients.claim();
	})());
});

self.addEventListener('message', (event) => {
	event.waitUntil((async () => {
		try {
			event.ports[0]?.postMessage({ ok: true, ...(await handleMessage(event.data)) });
		} catch (error) {
			event.ports[0]?.postMessage({ ok: false, error: error instanceof Error ? error.message : 'Offline operation failed.' });
		}
	})());
});

self.addEventListener('fetch', (event) => {
	const request = event.request;
	if (request.method !== 'GET' || new URL(request.url).origin !== ORIGIN) return;

	if (request.mode === 'navigate') {
		event.respondWith((async () => {
			const pageUrl = normalizeOfflinePageUrl(request.url, ORIGIN, BASE_PATH);
			const cache = await caches.open(PAGE_CACHE);
			const saved = pageUrl ? await cache.match(pageUrl) : undefined;
			try {
				const response = await fetch(request);
				if (saved && pageUrl && isCacheableOfflineResponse(pageUrl, response.url, response.status, response.headers.get('content-type'), ORIGIN, BASE_PATH)) {
					const headers = new Headers(response.headers);
					headers.set('x-mp-offline-title', saved.headers.get('x-mp-offline-title') || 'Mathematica Physica');
					headers.set('x-mp-offline-saved-at', new Date().toISOString());
					await cache.put(pageUrl, new Response(response.clone().body, { status: response.status, statusText: response.statusText, headers }));
				}
				return response;
			} catch {
				return saved ?? offlineResponse(request.url);
			}
		})());
		return;
	}

	if (isOfflineAssetUrl(request.url, ORIGIN, BASE_PATH)) {
		event.respondWith((async () => {
			const key = cacheKey(request.url);
			const cache = await caches.open(ASSET_CACHE);
			const saved = await findCachedAsset(key);
			if (saved) return saved;
			const response = await fetch(request);
			if (response.ok && isOfflineAssetUrl(response.url, ORIGIN, BASE_PATH) && !response.headers.get('content-type')?.toLowerCase().includes('text/html')) {
				await cache.put(key, response.clone());
			}
			return response;
		})());
	}
});
