/**
 * Form endpoints. GET/HEAD are not slash-redirected here, and other methods
 * are never redirected, so a POST body is not dropped. /contact/ and
 * /free-seo-audit/ stay the canonical URLs via the link tag and internal links.
 */
const FORM_POST_PATHS = new Set(["/contact", "/free-seo-audit", "/subscribe"]);

/**
 * Legacy blog URLs that already 301 to a final page. Leave them alone so the
 * existing redirect is a single hop instead of slash-then-redirect.
 */
const LEGACY_REDIRECTS = new Set([
	"/blog/dental-marketing-chicago-guide-2026",
	"/blog/chicago-law-firms-more-clients-from-google",
	"/blog/why-chicago-restaurants-need-strong-online-presence",
	"/blog/ecommerce-seo-chicago-compete-with-amazon",
	"/blog/hvac-marketing-chicago-getting-calls",
	"/blog/real-estate-marketing-chicago-standing-out",
	"/blog/google-ads-chicago",
	"/blog/website-conversion-optimization",
	"/blog/local-seo-chicago-businesses",
]);

/**
 * Trailing-slash target for a GET/HEAD page path, or null when this request
 * should not be redirected. Files, admin, API, and form POST endpoints are excluded.
 * Non-GET methods are excluded so a form POST keeps its body.
 */
export function trailingSlashTarget(pathname: string, method: string): string | null {
	if (method !== "GET" && method !== "HEAD") return null;
	if (!pathname || pathname === "/" || pathname.endsWith("/")) return null;
	if (pathname.startsWith("/_emdash") || pathname.startsWith("/api")) return null;
	if (FORM_POST_PATHS.has(pathname) || LEGACY_REDIRECTS.has(pathname)) return null;
	const leaf = pathname.slice(pathname.lastIndexOf("/") + 1);
	if (leaf.includes(".")) return null;
	return `${pathname}/`;
}
