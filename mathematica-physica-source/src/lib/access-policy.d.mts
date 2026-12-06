interface AccessIdentity {
	email?: string;
}

interface AccessContext {
	access?: {
		getIdentity?: () => Promise<AccessIdentity | null | undefined>;
	};
}

interface AccessEnvironment {
	APP_ENV?: string;
	ACCESS_ALLOWED_EMAIL?: string;
}

interface AccessDecision {
	allowed: boolean;
	status?: number;
	reason?: 'local-only' | 'not-configured' | 'access-required' | 'unauthorized-user';
}

export function authorizeRequest(context: AccessContext, environment: AccessEnvironment, requestUrl?: string): Promise<AccessDecision>;
export function handleProtectedRequest(
	request: Request,
	environment: AccessEnvironment,
	context: AccessContext,
	serveAsset: (request: Request) => Promise<Response>,
): Promise<Response>;
