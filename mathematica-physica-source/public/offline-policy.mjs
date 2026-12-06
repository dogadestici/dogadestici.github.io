function parseUrl(input, origin) {
	try {
		const base = new URL(origin);
		const url = new URL(input, base);
		return url.origin === base.origin ? url : undefined;
	} catch {
		return undefined;
	}
}

function normalizeBasePath(basePath) {
	const value = typeof basePath === 'string' && basePath.startsWith('/') ? basePath : '/';
	return value.endsWith('/') ? value : `${value}/`;
}

function pathInsideBase(pathname, basePath) {
	const base = normalizeBasePath(basePath);
	if (base === '/') return pathname;
	if (!pathname.startsWith(base)) return undefined;
	return pathname.slice(base.length - 1) || '/';
}

function articleSegments(url, basePath) {
	const localPath = pathInsideBase(url.pathname, basePath);
	if (!localPath) return false;
	const segments = localPath.split('/').filter(Boolean);
	if (segments[0] === 'en') segments.shift();
	if (segments.length !== 3 || !['library', 'labs'].includes(segments[0])) return false;
	try {
		return segments.every((segment) => {
			const decoded = decodeURIComponent(segment);
			return decoded.length > 0 && decoded !== '.' && decoded !== '..' && !decoded.includes('/') && !decoded.includes('\\');
		});
	} catch {
		return false;
	}
}

export function isOfflinePageUrl(input, origin, basePath = '/') {
	const url = parseUrl(input, origin);
	return Boolean(url && articleSegments(url, basePath));
}

export function normalizeOfflinePageUrl(input, origin, basePath = '/') {
	const url = parseUrl(input, origin);
	if (!url || !articleSegments(url, basePath)) return null;
	url.search = '';
	url.hash = '';
	return url.href;
}

export function isOfflineAssetUrl(input, origin, basePath = '/') {
	const url = parseUrl(input, origin);
	if (!url) return false;
	const path = pathInsideBase(url.pathname, basePath);
	if (!path) return false;
	return path.startsWith('/_astro/')
		|| path.startsWith('/icons/')
		|| ['/favicon.svg', '/favicon.ico', '/offline-policy.mjs', '/sw.js', '/site.webmanifest'].includes(path);
}

export function isCacheableOfflineResponse(requestUrl, responseUrl, status, contentType, origin, basePath = '/') {
	const requestKey = normalizeOfflinePageUrl(requestUrl, origin, basePath);
	const responseKey = normalizeOfflinePageUrl(responseUrl, origin, basePath);
	return Boolean(
		requestKey
		&& responseKey === requestKey
		&& status === 200
		&& typeof contentType === 'string'
		&& contentType.toLowerCase().split(';', 1)[0].trim() === 'text/html',
	);
}
