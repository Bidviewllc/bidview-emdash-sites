import handler from "@astrojs/cloudflare/entrypoints/server";
import { ROBOTS_HEADERS, robotsTxt } from "./lib/robots";
import { SITEMAP_CACHE_CONTROL, buildSitemap, type SitemapDb } from "./lib/sitemap";
import { trailingSlashTarget } from "./lib/trailingSlash";
export { PluginBridge } from "@emdash-cms/cloudflare/sandbox";

// Bump this version string on each deploy to bust the Workers Cache
const CACHE_VERSION = "v24";
const SKIP_CACHE_PATHS = ["/_emdash", "/contact", "/free-seo-audit", "/subscribe", "/api"];

function withWorkersDevNoindex(request: Request, response: Response): Response {
	const host = new URL(request.url).hostname;
	if (!host.endsWith(".workers.dev")) return response;
	const headers = new Headers(response.headers);
	headers.set("X-Robots-Tag", "noindex, nofollow");
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}

function versionedKey(url: URL): Request {
	const key = `${url.origin}${url.pathname}?__cv=${CACHE_VERSION}`;
	return new Request(key, { method: "GET" });
}

async function sitemapResponse(env: { DB?: SitemapDb }, ctx: ExecutionContext, url: URL): Promise<Response> {
	const cache = caches.default;
	const cacheKey = versionedKey(new URL("/sitemap.xml", url.origin));
	const cached = await cache.match(cacheKey);
	if (cached) return cached;

	const xml = await buildSitemap(env.DB);
	const headers = {
		"Content-Type": "application/xml; charset=utf-8",
		"Cache-Control": SITEMAP_CACHE_CONTROL,
	};
	const response = new Response(xml, { headers });
	ctx.waitUntil(cache.put(cacheKey, response.clone()));
	return response;
}

const worker = {
	...handler,

	async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		const slash = trailingSlashTarget(url.pathname, request.method);
		if (slash) {
			const dest = new URL(request.url);
			dest.pathname = slash;
			return Response.redirect(dest.toString(), 301);
		}

		// robots.txt never touches the database or the Astro/EmDash handler.
		if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/robots.txt") {
			const headers = new Headers(ROBOTS_HEADERS);
			return withWorkersDevNoindex(request, new Response(robotsTxt(url.hostname), { headers }));
		}

		// sitemap.xml is built from a direct D1 read and cached at the edge.
		// The cache key includes CACHE_VERSION so a bump drops the previous XML.
		if (request.method === "GET" && url.pathname === "/sitemap.xml") {
			return withWorkersDevNoindex(request, await sitemapResponse(env, ctx, url));
		}

		// Only cache GET requests for public pages
		const skipCache =
			request.method !== "GET" ||
			SKIP_CACHE_PATHS.some((p) => url.pathname.startsWith(p));

		const response = skipCache
			? await (handler as any).fetch(request, env, ctx)
			: await (async () => {
				const cache = caches.default;
				// Versioned cache key so stale responses are auto-busted on deploy
				const cacheKey = new Request(request.url + (request.url.includes("?") ? "&" : "?") + "__cv=" + CACHE_VERSION, request);
				const cached = await cache.match(cacheKey);
				if (cached) return cached;

				const fresh = await (handler as any).fetch(request, env, ctx);

				// Cache successful HTML responses at the edge
				if (fresh.status === 200 && fresh.headers.get("content-type")?.includes("text/html")) {
					const toCache = new Response(fresh.clone().body, fresh);
					toCache.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
					ctx.waitUntil(cache.put(cacheKey, toCache));
				}

				return fresh;
			})();

		return withWorkersDevNoindex(request, response);
	},

	async scheduled(event: ScheduledEvent, env: any, ctx: ExecutionContext) {
		// Keep worker warm every 5 minutes
		ctx.waitUntil(fetch("https://thechicagomarketingagency.cameron-239.workers.dev/"));
	},
};

export default worker;
