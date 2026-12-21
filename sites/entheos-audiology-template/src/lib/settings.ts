// Review controls settings, read from the page's query string.
//
// A shared link reproduces exactly what the sender saw, so every setting lives
// in the URL. Only non-default values are written, so a default page has a clean
// address. Global settings ride along on every internal link; page settings
// belong to the page they were set on.
//
// Phase 2: the defaults come from the practice's own content (EmDash), and the
// query string overrides them for review. Later the header and footer styles
// move onto the EmDash settings page too.

import { PAGE_TEXT, pageFor } from "../data/page-settings";
import type { Photo, SiteData } from "../data/site";
import type { Palette } from "./color";
import { DEFAULT_PRESET, PRESETS, demoMode, presetKeyFor } from "./presets";

/** Test palettes. "practice" (the default) is the practice's own colours. */
export const PALETTES: Record<string, { label: string; colors: Palette }> = {
	teal: { label: "Teal / Amber", colors: { P: "#0F5E6B", A: "#E0A33B", L: "#F6F1EA" } },
	navy: { label: "Navy / Coral", colors: { P: "#1E3A5F", A: "#E8735A", L: "#EEF3F8" } },
	forest: { label: "Forest / Gold", colors: { P: "#2F5D3A", A: "#C9A227", L: "#F7F4EC" } },
};

export const HEADERS = {
	h1: "H1 · Classic two-bar",
	h2: "H2 · Floating pill",
	h3: "H3 · Single row (default)",
	v1: "V1 · Overhanging logo badge",
	v2: "V2 · Centered logo, split nav",
	v3: "V3 · Logo spans two tiers",
	v4: "V4 · Centered stack",
	v5: "V5 · Logo over menu, stacked actions",
	v6: "V6 · Logo over menu, side-by-side actions",
	v7: "V7 · Logo over menu, Book only",
} as const;

export const FOOTERS = {
	f1: "F1 · Classic grouped",
	f2: "F2 · Contact-led split",
	f3: "F3 · Brand-led minimal",
	f4: "F4 · Patient-first",
	f6: "F6 · Multi-location",
	f7: "F7 · Office cards (default)",
} as const;

export const HEROES = {
	photo: "Photo (placeholder)",
	example: "Example photo",
	primary: "No photo · Primary",
	light: "No photo · Light",
} as const;

/** Team card layouts (Home and About "Meet the team"). */
export const TEAM_LAYOUTS = {
	overlay: "Cards · arrow on photo (default)",
	side: "Cards · arrow beside name",
	list: "List · photo left, short bio",
} as const;

export type TeamLayout = keyof typeof TEAM_LAYOUTS;
export type HeaderKey = keyof typeof HEADERS;
export type FooterKey = keyof typeof FOOTERS;
export type HeroKey = keyof typeof HEROES;

/** Global settings and their defaults. These are carried on internal links. */
export const globalDefaults = ({ practice, offices }: SiteData) => ({
	palette: "practice",
	p: practice.colors.primary.slice(1),
	a: practice.colors.accent.slice(1),
	l: practice.colors.light.slice(1),
	header: practice.design.header,
	footer: practice.design.footer,
	flogo: practice.design.footerLogo,
	badges: practice.design.footerBadges ? "1" : "0",
	offices: "2",
	/** Inner pages' hero. Empty = each page uses its own default hero. */
	hero: "",
	/** Home page hero, separate so it doesn't change the inner pages (Liz, 2026-12-21). */
	homehero: "",
	ctaphoto: practice.design.ctaPhoto ? "1" : "0",
	team: practice.design.team,
	name: practice.name,
	phone: offices[0]?.phone ?? "",
	lshape: practice.design.logoShape,
	panel: "on",
	/** Demo install only: which preset site (A, B...) is showing. */
	site: DEFAULT_PRESET,
});

export type GlobalKey = keyof ReturnType<typeof globalDefaults>;

const pick = <T extends Record<string, unknown>>(table: T, v: string | null, d: keyof T) =>
	(v && v in table ? v : d) as keyof T;

/** Page switches site.ts turns off when the page they link to is off. */
const NEEDS_PAGE = new Set(["about", "revlink", "posts"]);

const isHex = (v: string | null) => !!v && /^[0-9a-fA-F]{6}$/.test(v);

/** Called as getSettings(Astro): needs the request URL and the site data. */
export function getSettings({ url, locals }: { url: URL; locals: App.Locals }) {
	const site = locals.site;
	const { practice } = site;
	const baseOffices = site.offices;
	const demo = demoMode();
	const presetKey = presetKeyFor(url);
	const preset = presetKey ? PRESETS[presetKey] : undefined;
	// On the demo install the preset's choices are the starting values.
	const GLOBAL_DEFAULTS = { ...globalDefaults(site), ...(preset?.global ?? {}) } as ReturnType<typeof globalDefaults>;
	const GLOBAL_KEYS = Object.keys(GLOBAL_DEFAULTS) as GlobalKey[];
	const q = url.searchParams;
	const raw = (k: GlobalKey) => q.get(k) ?? GLOBAL_DEFAULTS[k];

	const own: Palette = { P: practice.colors.primary, A: practice.colors.accent, L: practice.colors.light };
	const v = q.get("palette");
	const paletteKey = v === "custom" ? "custom" : v && v in PALETTES ? v : "practice";
	const colors: Palette =
		paletteKey === "practice"
			? own
			: paletteKey === "custom"
			? {
					P: "#" + (isHex(q.get("p")) ? q.get("p") : GLOBAL_DEFAULTS.p),
					A: "#" + (isHex(q.get("a")) ? q.get("a") : GLOBAL_DEFAULTS.a),
					L: "#" + (isHex(q.get("l")) ? q.get("l") : GLOBAL_DEFAULTS.l),
				}
			: PALETTES[paletteKey].colors;

	const name = (q.get("name") ?? "").trim().slice(0, 60) || practice.name;
	const phone = (q.get("phone") ?? "").trim().slice(0, 24) || baseOffices[0].phone;
	const wordmark: [string, string] =
		name === practice.name
			? practice.wordmark
			: name.includes(" ")
				? [name.slice(0, name.indexOf(" ")), name.slice(name.indexOf(" ") + 1)]
				: [name, ""];

	const officeCount = raw("offices") === "1" ? 1 : baseOffices.length;
	const offices = baseOffices.slice(0, officeCount).map((o, i) => (i === 0 ? { ...o, phone } : o));

	/** Global values that differ from the default, for carrying on links. */
	const carried = new URLSearchParams();
	for (const k of GLOBAL_KEYS) {
		const v = q.get(k);
		if (v === null || v === GLOBAL_DEFAULTS[k]) continue;
		if ((k === "p" || k === "a" || k === "l") && paletteKey !== "custom") continue;
		carried.set(k, v);
	}

	/** This address's Pages record: its settings are the page switches' starting values. */
	const pageDef = pageFor(url.pathname);
	const pageRec = pageDef ? site.pages[pageDef.slug] : undefined;
	/**
	 * Page text from this page's Pages record, else the template's wording,
	 * with {city}, {name}, {short}, {phone}, {email} and {address} filled in.
	 */
	const fill = (v: string) =>
		v
			.replace(/\{city\}/g, practice.city)
			.replace(/\{name\}/g, name)
			.replace(/\{short\}/g, practice.shortName)
			.replace(/\{phone\}/g, phone)
			.replace(/\{email\}/g, practice.email)
			.replace(/\{address\}/g, baseOffices[0] ? `${baseOffices[0].street}, ${baseOffices[0].city}` : "");
	const text = (field: string): string => {
		const own = pageRec?.text[field];
		const d = pageDef ? PAGE_TEXT[pageDef.slug]?.find((f) => f.field === field)?.default : undefined;
		return fill((own ?? d ?? "").trim());
	};
	/** Page text split into paragraphs (blank line between them). */
	const paras = (field: string) => text(field).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

	/** Starting value of a page switch (the demo preset, else the Pages record, else undefined). */
	const pageValue = (k: string): string | boolean | undefined => {
		// Links that need another page ("Read our story", "Read more reviews", posts)
		// stay hidden when that page is off, whatever the preset says.
		if (NEEDS_PAGE.has(k) && pageRec?.values[k] === false) return false;
		const pv = preset?.page[k];
		if (pv !== undefined) return pv === "1" ? true : pv === "0" ? false : pv;
		return pageRec?.values[k];
	};

	/** An internal link that keeps the global review settings. */
	const href = (target: string) => {
		// No booking page yet: booking buttons go to Contact.
		const path = target.split("#")[0] === "/book-appointment" && !site.pages["book-appointment"]?.on ? "/contact" : target;
		const qs = carried.toString();
		if (!qs || /^(https?:|tel:|mailto:|#)/.test(path)) return path;
		const [p, hash] = path.split("#");
		return p + (p.includes("?") ? "&" : "?") + qs + (hash ? "#" + hash : "");
	};

	/** Page-level switches: bool(key, default) and choice(key, options, default). */
	const bool = (k: string, d: boolean) => {
		const v = q.get(k);
		const pv = pageValue(k);
		return v === null ? (typeof pv === "boolean" ? pv : d) : v === "1";
	};
	const choice = <T extends string>(k: string, options: readonly T[], d: T): T => {
		const v = q.get(k) as T | null;
		const pv = pageValue(k) as T | undefined;
		return v && options.includes(v) ? v : pv && options.includes(pv) ? pv : d;
	};

	/** Home has its own hero setting, so picking one there leaves the inner pages alone. */
	const heroKey: "hero" | "homehero" = pageDef?.slug === "home" ? "homehero" : "hero";
	const header = pick(HEADERS, raw("header"), "h3") as HeaderKey;
	// Demo install: the header is chosen by logo shape, so the logo shape follows it.
	const logoShape = demo ? (header === "v3" ? "stacked" : "wide") : raw("lshape") === "stacked" ? "stacked" : "wide";

	return {
		demo,
		presetKey,
		/** Page settings the demo preset fixes (hidden from Review controls there). */
		presetPage: preset?.page ?? {},
		/** Starting values of the global settings (the preset's on the demo install). */
		defaults: GLOBAL_DEFAULTS,
		heroKey,
		paletteKey,
		colors,
		header,
		footer: pick(FOOTERS, raw("footer"), "f7") as FooterKey,
		footerLogo: (demo ? logoShape === "stacked" : raw("flogo") === "vertical") ? ("vertical" as const) : ("landscape" as const),
		footerBadges: raw("badges") !== "0",
		officeCount,
		offices,
		/**
		 * This page's hero: the Review controls choice, else the Pages record's,
		 * else the page's own default. "Photo" with no photo uploaded shows a
		 * labelled placeholder while Review controls are on, and the no-photo
		 * Light version on a live site. `image` defaults to the Pages record's photo.
		 */
		heroFor: (pageDefault: HeroKey, image: Photo | undefined = pageRec?.heroImage): HeroKey => {
			const v = q.get(heroKey) || GLOBAL_DEFAULTS[heroKey] || null;
			const own = pageRec?.hero;
			const key = v && v in HEROES ? (v as HeroKey) : own && own in HEROES ? (own as HeroKey) : pageDefault;
			return key === "photo" && !image && !practice.reviewControls ? "light" : key;
		},
		/** Photo uploaded on this page's Pages record. */
		pageHeroImage: pageRec?.heroImage,
		pageValue,
		/** Fill {city}, {name}, {short}, {phone} in any text. */
		fill,
		text,
		paras,
		/** This address's page definition slug (home, about, privacy-policy...). */
		pageSlug: pageDef?.slug,
		/** Hero chosen on this page's Pages record, if any. */
		pageHero: pageRec?.hero,
		ctaPhoto: raw("ctaphoto") !== "0",
		team: pick(TEAM_LAYOUTS, raw("team"), "overlay") as TeamLayout,
		name,
		wordmark,
		phone,
		logoShape: logoShape as "stacked" | "wide",
		showPanel: practice.reviewControls && raw("panel") !== "off",
		href,
		bool,
		choice,
		query: q,
	};
}

export type Settings = ReturnType<typeof getSettings>;
