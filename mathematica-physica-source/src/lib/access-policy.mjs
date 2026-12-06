function denied(status, reason) {
	return { allowed: false, status, reason };
}

function isLoopbackUrl(requestUrl) {
	try {
		const hostname = new URL(requestUrl).hostname.toLowerCase();
		return hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '127.0.0.1' || hostname === '[::1]' || hostname === '::1';
	} catch {
		return false;
	}
}

export async function authorizeRequest(context, environment, requestUrl) {
	if (environment?.APP_ENV === 'local') {
		return isLoopbackUrl(requestUrl) ? { allowed: true } : denied(403, 'local-only');
	}

	const allowedEmail = typeof environment?.ACCESS_ALLOWED_EMAIL === 'string'
		? environment.ACCESS_ALLOWED_EMAIL.trim().toLowerCase()
		: '';
	if (!allowedEmail) return denied(503, 'not-configured');

	const getIdentity = context?.access?.getIdentity;
	if (typeof getIdentity !== 'function') return denied(403, 'access-required');

	let identity;
	try {
		identity = await getIdentity.call(context.access);
	} catch {
		return denied(403, 'access-required');
	}

	const email = typeof identity?.email === 'string' ? identity.email.trim().toLowerCase() : '';
	if (!email) return denied(403, 'access-required');
	if (email !== allowedEmail) return denied(403, 'unauthorized-user');
	return { allowed: true };
}

export async function handleProtectedRequest(request, environment, context, serveAsset) {
	const decision = await authorizeRequest(context, environment, request.url);
	if (!decision.allowed) {
		const body = decision.status === 503 ? 'Private site setup is incomplete.' : 'Access denied.';
		return new Response(body, {
			status: decision.status,
			headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
		});
	}
	return serveAsset(request);
}
