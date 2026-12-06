import test from 'node:test';
import assert from 'node:assert/strict';

const accessPolicy = await import('../src/lib/access-policy.mjs').catch(() => undefined);
const offlinePolicy = await import('../public/offline-policy.mjs').catch(() => undefined);

function access() {
	assert.ok(accessPolicy, 'access policy module should exist');
	return accessPolicy;
}

function offline() {
	assert.ok(offlinePolicy, 'offline policy module should exist');
	return offlinePolicy;
}

test('local Wrangler mode can serve the local preview without a Cloudflare identity', async () => {
	const { authorizeRequest } = access();
	assert.deepEqual(await authorizeRequest({}, { APP_ENV: 'local' }, 'http://127.0.0.1:8787/library/a/topic/'), { allowed: true });
});

test('local Wrangler bypass rejects non-loopback hostnames', async () => {
	const { authorizeRequest } = access();
	assert.deepEqual(await authorizeRequest({}, { APP_ENV: 'local' }, 'https://site.example/library/a/topic/'), {
		allowed: false,
		status: 403,
		reason: 'local-only',
	});
});

test('production denies requests until an allowed email secret is configured', async () => {
	const { authorizeRequest } = access();
	assert.deepEqual(await authorizeRequest({}, { APP_ENV: 'production' }), {
		allowed: false,
		status: 503,
		reason: 'not-configured',
	});
});

test('production rejects a missing Access identity', async () => {
	const { authorizeRequest } = access();
	assert.deepEqual(await authorizeRequest({}, { APP_ENV: 'production', ACCESS_ALLOWED_EMAIL: 'owner@example.com' }), {
		allowed: false,
		status: 403,
		reason: 'access-required',
	});
});

test('production rejects missing, failed, and mismatched Access identities', async (t) => {
	const { authorizeRequest } = access();
	const env = { APP_ENV: 'production', ACCESS_ALLOWED_EMAIL: 'owner@example.com' };
	await t.test('email missing', async () => {
		assert.equal((await authorizeRequest({ access: { getIdentity: async () => ({}) } }, env)).reason, 'access-required');
	});
	await t.test('identity lookup throws', async () => {
		assert.equal((await authorizeRequest({ access: { getIdentity: async () => { throw new Error('unavailable'); } } }, env)).reason, 'access-required');
	});
	await t.test('different email', async () => {
		assert.deepEqual(await authorizeRequest({ access: { getIdentity: async () => ({ email: 'other@example.com' }) } }, env), {
			allowed: false,
			status: 403,
			reason: 'unauthorized-user',
		});
	});
});

test('production accepts only an exact email match, ignoring letter case', async () => {
	const { authorizeRequest } = access();
	const env = { APP_ENV: 'production', ACCESS_ALLOWED_EMAIL: 'Owner@Example.com ' };
	assert.deepEqual(await authorizeRequest({ access: { getIdentity: async () => ({ email: 'owner@example.COM' }) } }, env), { allowed: true });
});

test('Worker returns a denial without calling the asset server', async () => {
	const { handleProtectedRequest } = access();
	const request = new Request('https://site.example/library/a/topic/');
	let served = false;
	const response = await handleProtectedRequest(request, { APP_ENV: 'production' }, {}, async () => {
		served = true;
		return new Response('private');
	});
	assert.equal(response.status, 503);
	assert.equal(served, false);
});

test('Worker serves assets after the owner has passed Access and email checks', async () => {
	const { handleProtectedRequest } = access();
	const request = new Request('https://site.example/library/a/topic/');
	const response = await handleProtectedRequest(request, {
		APP_ENV: 'production', ACCESS_ALLOWED_EMAIL: 'owner@example.com',
	}, { access: { getIdentity: async () => ({ email: 'owner@example.com' }) } }, async () => new Response('private', { status: 200 }));
	assert.equal(response.status, 200);
	assert.equal(await response.text(), 'private');
});

test('only topic and lab detail routes are eligible for offline saving', () => {
	const { isOfflinePageUrl } = offline();
	assert.equal(isOfflinePageUrl('/library/a/a-07-noether/', 'https://site.example'), true);
	assert.equal(isOfflinePageUrl('/en/library/a/a-07-noether/', 'https://site.example'), true);
	assert.equal(isOfflinePageUrl('/labs/r/r-01-symmetries/', 'https://site.example'), true);
	assert.equal(isOfflinePageUrl('/en/labs/r/r-01-symmetries/', 'https://site.example'), true);
	assert.equal(isOfflinePageUrl('/library/', 'https://site.example'), false);
	assert.equal(isOfflinePageUrl('/library/a/', 'https://site.example'), false);
	assert.equal(isOfflinePageUrl('/workspace/', 'https://site.example'), false);
	assert.equal(isOfflinePageUrl('/downloads/topic/a-07.md', 'https://site.example'), false);
	assert.equal(isOfflinePageUrl('/sources/', 'https://site.example'), false);
});

test('offline page URLs are restricted to the current origin and normalized without query or fragment', () => {
	const { normalizeOfflinePageUrl } = offline();
	assert.equal(normalizeOfflinePageUrl('https://site.example/library/a/topic/?resume=1#part', 'https://site.example'), 'https://site.example/library/a/topic/');
	assert.equal(normalizeOfflinePageUrl('//attacker.example/library/a/topic/', 'https://site.example'), null);
	assert.equal(normalizeOfflinePageUrl('https://attacker.example/library/a/topic/', 'https://site.example'), null);
	assert.equal(normalizeOfflinePageUrl('/workspace/', 'https://site.example'), null);
});

test('only same-origin static assets may enter the offline cache', () => {
	const { isOfflineAssetUrl } = offline();
	assert.equal(isOfflineAssetUrl('/_astro/site.abc123.css', 'https://site.example'), true);
	assert.equal(isOfflineAssetUrl('/favicon.svg', 'https://site.example'), true);
	assert.equal(isOfflineAssetUrl('/offline-policy.mjs', 'https://site.example'), true);
	assert.equal(isOfflineAssetUrl('/workspace/', 'https://site.example'), false);
	assert.equal(isOfflineAssetUrl('/downloads/topic/a-07.md', 'https://site.example'), false);
	assert.equal(isOfflineAssetUrl('https://attacker.example/_astro/site.css', 'https://site.example'), false);
});

test('cached page response must be successful HTML for the same approved article route', () => {
	const { isCacheableOfflineResponse } = offline();
	const origin = 'https://site.example';
	const page = `${origin}/library/a/topic/`;
	assert.equal(isCacheableOfflineResponse(page, page, 200, 'text/html; charset=utf-8', origin), true);
	assert.equal(isCacheableOfflineResponse(page, `${origin}/cdn-cgi/access/login`, 200, 'text/html', origin), false);
	assert.equal(isCacheableOfflineResponse(page, 'https://login.cloudflareaccess.com/', 200, 'text/html', origin), false);
	assert.equal(isCacheableOfflineResponse(page, page, 403, 'text/html', origin), false);
	assert.equal(isCacheableOfflineResponse(page, page, 200, 'application/json', origin), false);
});
