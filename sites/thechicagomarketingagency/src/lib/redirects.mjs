/**
 * Host, retired-URL, and trailing-slash redirects.
 * One hop: www, the missing slash, and a retired neighborhood/service URL
 * are applied together so the browser is not sent through a chain.
 *
 * GET and HEAD only. Other methods are left alone so a POST body is not dropped.
 */

const APEX_HOST = "thechicagomarketingagency.com";

const FORM_POST_PATHS = new Set(["/contact", "/free-seo-audit", "/subscribe"]);

/** Legacy blog URLs that already 301 to a final page. Do not add a slash first. */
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

const SERVICES = [
	"seo",
	"web-design",
	"video-production",
	"paid-advertising",
	"content-marketing",
	"social-media",
	"conversion-optimization",
];

/**
 * Places that used to resolve as /{place}/{service}/ and now 404.
 * Live neighborhood hubs are not in this list. Those URLs already 301
 * to the neighborhood page, which is the closer match.
 */
const RETIRED_PLACES = [
	"archer-heights",
	"austin",
	"beverly",
	"brighton-park",
	"chicago-lawn",
	"clearing",
	"dunning",
	"edison-park",
	"forest-glen",
	"garfield-park",
	"garfield-ridge",
	"jefferson-park",
	"kenwood",
	"midway",
	"mount-greenwood",
	"near-north-side",
	"near-south-side",
	"near-west-side",
	"north-center",
	"norwood-park",
	"oak-park",
	"portage-park",
	"woodlawn",
];

const SERVICE_SET = new Set(SERVICES);
const RETIRED_SET = new Set(RETIRED_PLACES);

export function trailingSlashTarget(pathname, method) {
	if (method !== "GET" && method !== "HEAD") return null;
	if (!pathname || pathname === "/" || pathname.endsWith("/")) return null;
	if (pathname.startsWith("/_emdash") || pathname.startsWith("/api")) return null;
	if (FORM_POST_PATHS.has(pathname) || LEGACY_REDIRECTS.has(pathname)) return null;
	const leaf = pathname.slice(pathname.lastIndexOf("/") + 1);
	if (leaf.includes(".")) return null;
	return `${pathname}/`;
}

/** Final path for a retired /{place}/{service} URL, with or without a trailing slash. */
export function retiredComboTarget(pathname) {
	const match = pathname.match(/^\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/);
	if (!match) return null;
	const place = match[1];
	const service = match[2];
	if (!RETIRED_SET.has(place) || !SERVICE_SET.has(service)) return null;
	return `/services/${service}/`;
}

/**
 * Absolute URL to 301 to, or null when this request should be handled as-is.
 * www.thechicagomarketingagency.com is sent to the apex. Path and query are kept,
 * except a retired combo URL goes straight to its service page.
 */
export function requestRedirect(url, method) {
	if (method !== "GET" && method !== "HEAD") return null;
	const retired = retiredComboTarget(url.pathname);
	const slash = retired ? null : trailingSlashTarget(url.pathname, method);
	const www = url.hostname === `www.${APEX_HOST}`;
	if (!www && !retired && !slash) return null;
	const dest = new URL(url.href);
	if (www) {
		dest.protocol = "https:";
		dest.hostname = APEX_HOST;
	}
	if (retired) dest.pathname = retired;
	else if (slash) dest.pathname = slash;
	if (dest.href === url.href) return null;
	return dest.href;
}

/** Canonical source path (with slash) and target for every retired combo. */
export function retiredRedirectList() {
	const rows = [];
	for (const place of RETIRED_PLACES) {
		for (const service of SERVICES) {
			rows.push({
				source: `/${place}/${service}/`,
				target: `/services/${service}/`,
			});
		}
	}
	return rows;
}
