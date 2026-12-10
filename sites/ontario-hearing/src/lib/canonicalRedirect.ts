export const CANONICAL_HOST = "ontariohearing.com";
const PROD_HOSTS = new Set(["ontariohearing.com", "www.ontariohearing.com"]);

/**
 * Enforce canonical https://ontariohearing.com for production apex/www requests.
 * Preview/dev hosts (*.workers.dev, localhost, 127.0.0.1) are left untouched.
 */
export function getCanonicalRedirect(request: Request): Response | null {
	const url = new URL(request.url);
	const host = url.hostname.toLowerCase();
	if (!PROD_HOSTS.has(host)) return null;

	const needsHttps = url.protocol === "http:";
	const needsApex = host === "www.ontariohearing.com";
	if (!needsHttps && !needsApex) return null;

	const target = new URL(request.url);
	target.protocol = "https:";
	target.hostname = CANONICAL_HOST;
	const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
	return new Response(null, {
		status,
		headers: {
			Location: target.toString(),
			"Cache-Control": "public, max-age=3600",
		},
	});
}
