/**
 * Host, HTTPS, retired-URL, legacy-URL, and trailing-slash redirects.
 * One hop: HTTP, www, the missing slash, a retired neighborhood/service URL,
 * and a legacy blog URL are applied together so the browser is not sent
 * through a chain.
 *
 * GET and HEAD only. Other methods are left alone so a POST body is not dropped.
 */

const APEX_HOST = "thechicagomarketingagency.com";

/**
 * Legacy blog URLs that 301 to a final page. Slash and HTTPS are applied
 * in the same hop so `/blog/google-ads-chicago` never stops on HTTP or on
 * a slashed intermediate URL.
 */
const LEGACY_REDIRECTS = {
	"/blog/dental-marketing-chicago-guide-2026": "/industries/dentists/",
	"/blog/chicago-law-firms-more-clients-from-google": "/industries/law-firms/",
	"/blog/why-chicago-restaurants-need-strong-online-presence": "/industries/restaurants/",
	"/blog/ecommerce-seo-chicago-compete-with-amazon": "/industries/ecommerce/",
	"/blog/hvac-marketing-chicago-getting-calls": "/industries/hvac/",
	"/blog/real-estate-marketing-chicago-standing-out": "/industries/real-estate/",
	"/blog/google-ads-chicago": "/services/paid-advertising/",
	"/blog/website-conversion-optimization": "/services/conversion-optimization/",
	"/blog/local-seo-chicago-businesses": "/services/seo/",
};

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
	if (legacyTarget(pathname) || retiredComboTarget(pathname)) return null;
	const leaf = pathname.slice(pathname.lastIndexOf("/") + 1);
	if (leaf.includes(".")) return null;
	return `${pathname}/`;
}

/** Final path for a legacy blog URL, with or without a trailing slash. */
export function legacyTarget(pathname) {
	if (!pathname) return null;
	const bare = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
	return LEGACY_REDIRECTS[bare] || null;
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
 * Apex HTTP is sent to HTTPS. www.thechicagomarketingagency.com is sent to the
 * HTTPS apex. Path and query are kept, except a retired combo URL or a legacy
 * blog URL goes straight to its final page.
 */
export function requestRedirect(url, method) {
	if (method !== "GET" && method !== "HEAD") return null;
	const retired = retiredComboTarget(url.pathname);
	const legacy = retired ? null : legacyTarget(url.pathname);
	const slash = retired || legacy ? null : trailingSlashTarget(url.pathname, method);
	const www = url.hostname === `www.${APEX_HOST}`;
	const apexHttp = url.hostname === APEX_HOST && url.protocol === "http:";
	if (!www && !apexHttp && !retired && !legacy && !slash) return null;
	const dest = new URL(url.href);
	if (www || apexHttp) {
		dest.protocol = "https:";
		dest.hostname = APEX_HOST;
	}
	if (retired) dest.pathname = retired;
	else if (legacy) dest.pathname = legacy;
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
