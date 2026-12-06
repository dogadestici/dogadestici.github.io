import { handleProtectedRequest } from './lib/access-policy.mjs';

interface StaticAssets {
	fetch(request: Request): Promise<Response>;
}

interface WorkerEnvironment {
	APP_ENV?: string;
	ACCESS_ALLOWED_EMAIL?: string;
	ASSETS: StaticAssets;
}

interface WorkerContext {
	access?: {
		getIdentity(): Promise<{ email?: string } | null | undefined>;
	};
}

export default {
	fetch(request: Request, environment: WorkerEnvironment, context: WorkerContext): Promise<Response> {
		return handleProtectedRequest(request, environment, context, async (assetRequest) => {
			const response = await environment.ASSETS.fetch(assetRequest);
			const headers = new Headers(response.headers);
		headers.set('cache-control', 'private, no-store');
			headers.set('vary', 'cookie');
			return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
		});
	},
};
