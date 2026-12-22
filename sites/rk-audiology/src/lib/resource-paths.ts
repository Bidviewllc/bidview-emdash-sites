// Patient resources that keep their live-site address instead of /patient-resources/<slug>
// (Liz, 2026-11-05: the live site's /hearing-aids/ was the Hearing Aid Overview, and the
// eight old service pages stay as their own pages beside the one Services page;
// 2026-11-10: the eight top-level info pages, e.g. /custom-hearing-aids, too).
// Drawn by src/pages/hearing-aids/index.astro, hearing-aids/[brand].astro (earmolds) and
// the catch-all [...slug].astro; /patient-resources/<slug> redirects to these addresses
// (redirectFor in src/data/rk/redirects.ts).

/** Resource slug → its own address. */
export const RESOURCE_PATHS: Record<string, string> = {};


/** A link to /patient-resources/<slug> for one of these, pointed at its own address (text typed before the move). */
export const keptHref = (href: string) =>
	href.replace(/^\/patient-resources\/([a-z0-9-]+)\/?(?=$|[#?])/, (all, slug: string) => RESOURCE_PATHS[slug] ?? all);

/** The resource slug drawn at an address, if it is one of these. */
export const resourceAt = (path: string) => Object.entries(RESOURCE_PATHS).find(([, p]) => p === (path.replace(/\/$/, "") || "/"))?.[0];
