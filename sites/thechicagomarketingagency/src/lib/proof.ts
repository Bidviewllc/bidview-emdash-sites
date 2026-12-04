/**
 * Neighborhood slugs and scrubbers for CMS fields that still hold seed claims.
 * Ratings, review counts, project counts, and testimonials are not stored here.
 */

/** Neighborhoods with a real landing page in src/pages/[neighborhood]/index.astro. */
export const NEIGHBORHOOD_SLUGS = [
	"lincoln-park",
	"wicker-park",
	"logan-square",
	"river-north",
	"the-loop",
	"west-loop",
	"bucktown",
	"lakeview",
	"old-town",
	"gold-coast",
	"streeterville",
	"hyde-park",
	"pilsen",
	"bridgeport",
	"andersonville",
	"uptown",
	"edgewater",
	"rogers-park",
	"ravenswood",
	"lincoln-square",
	"albany-park",
	"irving-park",
	"avondale",
	"humboldt-park",
	"ukrainian-village",
	"west-town",
	"south-loop",
	"bronzeville",
	"chinatown",
	"little-italy",
] as const;

const NEIGHBORHOOD_SET = new Set<string>(NEIGHBORHOOD_SLUGS);

export function hasNeighborhoodPage(slug: string): boolean {
	return NEIGHBORHOOD_SET.has(slug);
}

/**
 * Drop sentences that state an agency result, headcount, price, or rating
 * we cannot verify. Used for CMS fields that still hold the original seed.
 */
const UNVERIFIED_SENTENCE =
	/most (accounts|clients|practices|businesses) see|our clients (typically|see|average)|join \d|chicago businesses that trust|\b\d{2,}\+\s+chicago\b|retainers start at|\$\s?\d|ad spend|no outsourcing|in-house|we manage |manage social for|\b\d+(\.\d+)?x\b|\b\d+(\.\d+)?%|average google rating|page 5|cost per lead|roas improvement|those thresholds|below those|those numbers come from google/i;

/** Agency-result sentences. Narrower than scrubUnverified so educational posts keep market context. */
const AGENCY_RESULT_SENTENCE =
	/most accounts see|most clients see|most practices see|most chicago businesses see measurable|roas improvement|achieves (a )?\d|\d+\s*[–—-]\s*\d+%\s*(roas|conversion)|520%\s*more calls|5x more calls|7x more direction|35% more website clicks|those numbers come from google/i;

export function scrubAgencyResultClaims(text: string | undefined | null): string {
	if (!text) return "";
	const leading = text.match(/^\s*/)?.[0] ?? "";
	const trailing = text.match(/\s*$/)?.[0] ?? "";
	const parts = text.split(/(?<=[.!?])\s+/);
	const kept = parts.map((s) => s.trim()).filter((s) => s && !AGENCY_RESULT_SENTENCE.test(s));
	if (kept.length === 0) return "";
	if (kept.length === parts.length && AGENCY_RESULT_SENTENCE.test(text)) return "";
	const core = kept.join(" ");
	if (kept.length === parts.filter((s) => s.trim()).length) return `${leading}${core}${trailing}`;
	return core;
}

export function scrubContentTree<T>(value: T): T {
	if (Array.isArray(value)) return value.map((item) => scrubContentTree(item)) as T;
	if (value && typeof value === "object") {
		const next: Record<string, unknown> = {};
		for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
			if (key === "text" && typeof child === "string") next[key] = scrubAgencyResultClaims(child);
			else next[key] = scrubContentTree(child);
		}
		return next as T;
	}
	return value;
}

export function scrubUnverified(text: string | undefined | null): string {
	if (!text) return "";
	const kept = text
		.split(/(?<=[.!?])\s+/)
		.map((s) => s.trim())
		.filter((s) => s && !UNVERIFIED_SENTENCE.test(s));
	return kept.join(" ");
}

export function safeCtaHeading(heading: string | undefined, fallback: string): string {
	const value = (heading || "").trim();
	if (!value || UNVERIFIED_SENTENCE.test(value) || /#1|guarantee/i.test(value)) return fallback;
	return value;
}
