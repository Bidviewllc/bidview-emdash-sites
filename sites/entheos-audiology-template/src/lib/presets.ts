// Demo sites (Liz, 2026-12-21). The Entheos template website shows prospects
// whole sites ("I like A best") instead of a section-by-section picker. Each
// preset is a fixed set of Design 1 options; Bidview then swaps a section only
// where the practice is missing something (no photos → a no-photo hero).
//
// The same code runs two installs:
// - entheos-template-cms: the base, for building and Bidview's own testing.
//   Review controls show every option; presets are not used.
// - the Entheos template website (wrangler var SITE_MODE = "demo"): Review
//   controls show the preset switch and only the choices listed here.
//
// Which service and brand pages exist (Site A: only Hearing Evaluations and
// Phonak) is content, set on the demo install's own records ("own page").

import { env } from "cloudflare:workers";

/** True on the Entheos template website (the demo install). */
export const demoMode = () => (env as unknown as { SITE_MODE?: string }).SITE_MODE === "demo";

/**
 * A smaller site (Site A – Starter, Liz 2026-12-21): pages switched off in code,
 * so one install can show every version. Off pages work like unpublished ones:
 * not found, left out of menus, and links that depend on them hidden.
 */
export interface SiteLimits {
	/** Template pages switched off (PAGES slugs). */
	pagesOff: string[];
	/** No service, brand, team profile, location or patient resource pages. */
	recordPagesOff: boolean;
	/** Header and footer menus without dropdowns. */
	flatNav: boolean;
	/** Menu links to About, Our team and Hearing aids go to those sections on Home; Home is added to the header menu. */
	aboutOnHome: boolean;
}

export interface Preset {
	label: string;
	limits?: SiteLimits;
	/** Global settings (carried on links), overriding the practice's design fields. */
	global: Record<string, string>;
	/** Page settings, overriding each page's own record. On the demo install these
	 * are fixed by the site design and don't show in Review controls (Liz, 2026-12-21). */
	page: Record<string, string>;
}

/** Site A's look, shared by its Starter and Full versions. */
const SITE_A = {
	global: {
		header: "h1",
		footer: "f3",
		team: "side",
		offices: "1",
		homehero: "photo", // the Home record's own photo (ReSound, Liz, 2026-12-21)
		hero: "primary", // inner pages: no photo, Primary (Liz, 2026-12-21)
	},
	page: {
		about: "0", // "Read our story" link: off
		svclinks: "mixed",
		sample: "0",
		brandlinks: "mixed",
		revlink: "1",
		posts: "1",
		trustmove: "still", // logos stand still (Liz, 2026-12-21)
		trustrating: "plain",
	},
};

export const PRESETS: Record<string, Preset> = {
	"a-starter": {
		label: "Site A – Starter",
		...SITE_A,
		// Home, Services and Contact (plus legal pages). Book buttons go to Contact.
		limits: {
			pagesOff: ["about", "hearing-aids", "reviews", "blog", "patient-resources", "book-appointment"],
			recordPagesOff: true,
			flatNav: true,
			aboutOnHome: true,
		},
	},
	a: {
		label: "Site A – Full",
		...SITE_A,
	},
};

/** The preset this address asks for, on the demo install (undefined elsewhere). */
export const presetKeyFor = (url: URL): string | undefined => {
	if (!demoMode()) return undefined;
	const k = url.searchParams.get("site") ?? "";
	return k in PRESETS ? k : DEFAULT_PRESET;
};

export const DEFAULT_PRESET = "a-starter"; // opens on Starter (Liz, 2026-12-21)

/** Demo header choices, named by logo shape. The logo shape follows the header. */
export const DEMO_HEADERS = {
	h1: "Horizontal logo · two bars",
	v3: "Square or vertical logo · logo spans two tiers",
} as const;

/** Demo footer choices, named by how many pages the site starts with. */
export const DEMO_FOOTERS = {
	f3: "Starter (few pages)",
	f1: "Full (more pages)",
} as const;
