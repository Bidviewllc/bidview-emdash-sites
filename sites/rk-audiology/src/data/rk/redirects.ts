// 301 redirects from the old WordPress site (hearingsolutionsofnc.com) to the new pages.
// Generated during the content migration (2026-10-19) from the WordPress page and post lists
// and the migration map (TheCube-2 .../client-hearing-solutions-nc/09-deliverables/website/content-migration.md).
// Edit freely: keys are old paths without the trailing slash (both forms match); targets may carry a #section.
// The pages in src/lib/resource-paths.ts keep their live address; their /patient-resources/<slug>
// copies redirect there (added in redirectFor, not listed here).
// Every published post came over and keeps its slug at /blog/<slug> (older posts added 2026-11-05).

import { RESOURCE_PATHS } from "../../lib/resource-paths";

/** Old path (no trailing slash, lower case) → new path. */
export const REDIRECTS: Record<string, string> = {
	// RK: the old rkaudiology.com addresses go here once the page list is settled.
};

/**
 * Old paths that only redirect WITH the trailing slash, because the bare path is a page on
 * the new site (the site ignores trailing slashes, so these win over the new page's slash form).
 */
export const SLASH_ONLY: Record<string, string> = {
	// Empty: nothing on the new site needs this any more.
};

/** The new location for an old URL path, or undefined. The query string is passed on by the caller. */
export function redirectFor(pathname: string): string | undefined {
	let p = pathname.toLowerCase();
	try {
		p = decodeURI(p);
	} catch {
		/* keep it encoded */
	}
	if (SLASH_ONLY[p]) return SLASH_ONLY[p];
	const bare = p.replace(/\/+$/, "");
	const kept = bare.startsWith("/patient-resources/") ? RESOURCE_PATHS[bare.slice("/patient-resources/".length)] : undefined;
	// A kept address is a page, never a redirect (an old entry left in REDIRECTS would loop).
	if (!kept && Object.values(RESOURCE_PATHS).includes(bare)) return undefined;
	return kept ?? REDIRECTS[bare];
}

/** A 301 to the new location, keeping the query string (before any #section). */
export function redirectResponse(to: string, search: string): Response {
	const [path, hash] = to.split("#");
	const location = path + (search || "") + (hash ? `#${hash}` : "");
	return new Response(null, { status: 301, headers: { Location: location } });
}
