// Builds seed/seed.json (the EmDash schema plus the Lakeview sample content)
// from the phase 1 sample data files. Run: npm run seed:build
//
// The seed is applied by the deployed site itself: its schema on the first
// request, its sample content when someone runs the admin setup wizard with
// sample content included. After that, edits happen in the admin, and
// changing this file changes nothing on a site that is already set up.
import { readFileSync, writeFileSync } from "node:fs";
import { markdownToPortableText } from "emdash/client";
import * as blog from "../src/data/blog";
import * as s from "../src/data/practice";
import { FOOTERS, HEADERS, TEAM_LAYOUTS } from "../src/lib/settings";
import { HS_PAGES } from "../src/data/rk";
import { CTA_FIELDS, CTA_MODE_OPTIONS, HERO_OPTIONS, MAIN, PAGE_TEXT, PAGES, SHARED_COLLECTION, SHARED_DEFAULTS, TEMPLATES_COLLECTION, type PageSetting } from "../src/data/page-settings";

/** Brand logos are downloaded into the media library during setup. */
const ASSET_HOST = process.env.ASSET_HOST ?? "http://localhost:4600";

/** Sample body text (Markdown in src/data/content) as EmDash rich text. */
// Windows checkouts give CRLF; the Markdown converter only sees "## " headings and "- " lists with LF.
const readText = (file: string) => readFileSync(new URL(`../src/data/content/${file}`, import.meta.url), "utf8").split(String.fromCharCode(13)).join("");
const md = (file: string, vars: Record<string, string> = {}) =>
	markdownToPortableText(Object.entries(vars).reduce((s, [k, v]) => s.split(`{${k}}`).join(v), readText(file)));
/** A team member's bio file has text (src/data/content/rk/team/<slug>.md). */
const bio = (slug: string) => {
	try {
		return readFileSync(new URL(`../src/data/content/rk/team/${slug}.md`, import.meta.url), "utf8").trim().length > 0;
	} catch {
		return false;
	}
};
const RT = JSON.parse(readFileSync(new URL("../src/data/content/record-text.json", import.meta.url), "utf8")) as Record<string, string>;
const richText = (slug: string, label: string) => ({ slug, label, type: "portableText", searchable: true });

const str = (slug: string, label: string, extra: object = {}) => ({ slug, label, type: "string", ...extra });
const txt = (slug: string, label: string, extra: object = {}) => ({ slug, label, type: "text", ...extra });
const bool = (slug: string, label: string, defaultValue = false) => ({ slug, label, type: "boolean", defaultValue });
const int = (slug: string, label: string, defaultValue = 0) => ({ slug, label, type: "integer", defaultValue });
const title = (label = "Title") => str("title", label, { required: true, searchable: true });
const sub = (slug: string, label: string, type = "string", extra: object = {}) => ({ slug, label, type, ...extra });
const repeater = (slug: string, label: string, subFields: object[]) => ({ slug, label, type: "repeater", validation: { subFields } });
const select = (slug: string, label: string, options: string[], defaultValue: string) => ({ slug, label, type: "select", defaultValue, validation: { options } });
const image = (slug: string, label: string) => ({ slug, label, type: "image" });
const faqField = repeater("faq", "FAQ", [sub("q", "Question"), sub("a", "Answer", "text")]);
/** Select option text from a Review controls label, without "(default)". */
const clean = (label: string) => label.replace(/\s*\(default\)/, "");
const TONES = ["warm", "sage", "sky", "stone", "dark", "dark2"];
const hex = { validation: { pattern: "^#[0-9A-Fa-f]{6}$" } };

// Template pages: one content type per fixed page (one record, slug "main"),
// grouped under "Pages" in the admin sidebar, plus "Page templates" (settings
// for record pages) and "Shared sections" (the shared booking band).
const label = (st: PageSetting, v: string | boolean) => (st.type === "bool" ? v : st.options.find(([k]) => k === v)![1]);
const settingField = (st: PageSetting, lbl = st.label) =>
	st.type === "bool" ? bool(st.field, lbl, st.default) : select(st.field, lbl, st.options.map(([, l]) => l), label(st, st.default) as string);
const heroSelect = (slug: string, lbl: string) => select(slug, lbl, HERO_OPTIONS.map(([, l]) => l), HERO_OPTIONS[0][1]);
const textField = (f: { field: string; label: string; kind: string }, lbl = f.label) => (f.kind === "line" ? str(f.field, lbl) : txt(f.field, lbl));
const hasCta = (slug: string) => (PAGE_TEXT[slug] ?? []).some((f) => CTA_FIELDS.includes(f.field));
/** Sample pages whose booking band differs from the shared one start as "Customize". */
const ctaMode = (slug: string) => {
	const own = Object.fromEntries((PAGE_TEXT[slug] ?? []).map((f) => [f.field, f.default]));
	const same = CTA_FIELDS.every((k) => own[k] === undefined || own[k] === SHARED_DEFAULTS[k as keyof typeof SHARED_DEFAULTS]);
	return CTA_MODE_OPTIONS[same ? 0 : 1];
};

const LEGAL = ["privacy-policy", "terms-of-use", "accessibility"];
/**
 * Lists and facts that belong to one page sit on that page's record, right after
 * the section text they go with (moved off Practice details, Liz 2026-10-16).
 */
const AFTER_TEXT: Record<string, object[]> = {
	home_about_text: [str("years", "About us – Years in practice (e.g. 35+ years)")],
};
// HSNC page lists and photos (src/data/rk/): each sits after its section's text.
for (const pg of Object.values(HS_PAGES)) {
	for (const l of pg.lists ?? []) (AFTER_TEXT[l.after] ??= []).push(repeater(l.field, l.label, l.sub.map((x) => sub(x.slug, x.label, x.type ?? "string"))));
}
/** HSNC page photos: image fields at the end of the page's text, seeded with the design photos. */
const hsPhotoFields = (slug: string) => (HS_PAGES[slug]?.photos ?? []).map((ph) => image(ph.field, ph.label));
const hsSamples = (slug: string) => {
	const pg = HS_PAGES[slug];
	if (!pg) return {};
	const media = (ph: { src: string; alt: string }) => ({ $media: { url: ASSET_HOST + ph.src, alt: ph.alt, filename: ph.src.split("/").pop() } });
	return {
		...(pg.hero ? { hero_image: media(pg.hero) } : {}),
		...Object.fromEntries((pg.lists ?? []).map((l) => [l.field, l.default])),
		...Object.fromEntries((pg.photos ?? []).map((ph) => [ph.field, media(ph.default)])),
	};
};
/** Sample values for those fields. */
const AFTER_TEXT_SAMPLES: Record<string, Record<string, unknown>> = {
	...(HS_PAGES.home ? {} : { home: { years: s.practice.years } }),
	// HSNC: About has its own lists (src/data/rk/about.ts); the template's milestones and values fields are gone.
};
const pageCollections = PAGES.filter((p) => p.collection).map((p, i) => {
	const text = PAGE_TEXT[p.slug] ?? [];
	const body = text.filter((f) => !CTA_FIELDS.includes(f.field) && f.field !== "description");
	return {
		slug: p.collection!,
		// "Services page" etc., so they read apart from the Services and Patient resources record lists.
		label: `${p.title} page`,
		labelSingular: `${p.title} page`,
		description: `The ${p.title} page. Publish = page on (and its links); unpublish = page off. Keep the one record.`,
		group: "Pages",
		sortOrder: i + 1,
		routable: false,
		supports: ["drafts", "revisions", "seo"],
		fields: [
			title("Page name"),
			...(p.hero ? [heroSelect("hero", "Hero"), image("hero_image", p.slug === "home" ? "Hero photo (16:9, calm area on the left)" : "Hero photo (3:2)")] : []),
			...body.flatMap((f) => [textField(f), ...(AFTER_TEXT[f.field] ?? [])]),
			...hsPhotoFields(p.slug),
			...(p.slug === "about" ? [image("community_photo", "Community – Photo (3:2)")] : []),
			...(LEGAL.includes(p.slug) ? [richText("body", "Page content (H2 headings make the table of contents)")] : []),
			...(hasCta(p.slug)
				? [
						select("cta_mode", "Booking band", [...CTA_MODE_OPTIONS], CTA_MODE_OPTIONS[0]),
						...text.filter((f) => CTA_FIELDS.includes(f.field)).map((f) => textField(f, `${f.label} (only when customized)`)),
					]
				: []),
			...text.filter((f) => f.field === "description").map((f) => textField(f)),
			...p.settings.map((st) => settingField(st)),
			...(p.slug === "book-appointment" ? [txt("scheduler_embed", "Scheduler embed code (used when Booking is “A · Scheduler embed”; paste the code from the scheduling tool)")] : []),
		],
	};
});
const templateDefs = PAGES.filter((p) => p.template);
const templatesCollection = {
	slug: TEMPLATES_COLLECTION,
	label: "Page templates",
	labelSingular: "Page templates",
	description: "Settings for every service, brand, team, location and blog post page. Keep the one record.",
	group: "Pages",
	sortOrder: 50,
	routable: false,
	supports: ["revisions"],
	fields: [
		title("Name"),
		...templateDefs.flatMap((p) => [
			...(p.hero ? [heroSelect(`${p.template}_hero`, `${p.title} – Hero`)] : []),
			...(p.template === "brand" ? [image("office_photo", `${p.title} – Office interior photo (3:2; care section)`)] : []),
			...p.settings.map((st) => settingField(st)),
		]),
	],
};
const sharedCollection = {
	slug: SHARED_COLLECTION,
	label: "Shared sections",
	labelSingular: "Shared sections",
	description: "Sections used on many pages. A page uses these unless it is set to customize. Keep the one record.",
	group: "Pages",
	sortOrder: 51,
	routable: false,
	supports: ["revisions"],
	fields: [
		title("Name"),
		// RK (Liz, 2026-12-21): the bar above the header, and the same-day message on Schedule, Contact and the footer.
		bool("notice_show", "Notification bar – Show it", true),
		str("notice_text", "Notification bar – Message (same-day appointments by default; swap in any announcement)"),
		str("notice_link_label", "Notification bar – Link text (leave empty for no link)"),
		str("notice_link", "Notification bar – Link (a page address like /schedule-appointment, or a full web address)"),
		str("sameday_heading", "Same-day message – Headline (Schedule, Contact and footer)"),
		txt("sameday_text", "Same-day message – Text (Schedule, Contact and footer)"),
		str("cta_heading", "Booking band – Headline"),
		txt("cta_text", "Booking band – Description"),
		image("cta_photo", "Booking band – Photo (older adult laughing with family, or on a walk)"),
		str("side_heading", "Sidebar call box – Headline (blog posts, resource and service pages)"),
		txt("side_text", "Sidebar call box – Text (*words* in asterisks are italic)"),
		image("team_photo", "Team photo – Home “About us” and About “Our story” (3:2)"),
	],
};

const collections = [
	{
		slug: "practice",
		label: "Practice details",
		// First in the admin sidebar: the practice-wide details (Liz, 2026-10-16).
		sortOrder: 0,
		labelSingular: "Practice details",
		description: "One record (slug: main) with the practice-wide details that Settings doesn't cover.",
		routable: false,
		supports: ["revisions"],
		fields: [
			title("Practice name"),
			str("wordmark_1", "Logo wordmark, line 1 (bold)"),
			str("wordmark_2", "Logo wordmark, line 2 (small caps)"),
			str("short_name", "Short name"),
			str("city", "Main city"),
			str("email", "Email"),
			str("rating_score", "Google rating (e.g. 4.9)"),
			int("rating_count", "Number of Google reviews"),
			str("color_primary", "Primary colour (hex, e.g. #0F5E6B)", hex),
			str("color_accent", "Accent colour (hex)", hex),
			str("color_light", "Light background colour (hex)", hex),
			repeater("memberships", "Memberships (trust bar logos)", [
				sub("logo", "Logo", "select", { options: s.associations.map((a) => a.key) }),
				sub("name", "Name read by screen readers"),
			]),
			str("npi", "Search engines: NPI number (optional)"),
			txt("same_as", "Search engines: other profile links, one per line (Healthgrades, Yelp, LinkedIn…)"),
			bool("review_controls", "Show the Review controls panel (off for a live site)", true),
			select("reviews_min_rating", "Reviews: lowest star rating to show", ["All ratings", "3 stars and up", "4 stars and up", "5 stars only"], "4 stars and up"),
			// Site design: the starting point for every visitor. Review controls can
			// still try other choices through the address bar.
			select("header_style", "Design: header style", Object.values(HEADERS).map(clean), clean(HEADERS.h3)),
			select("footer_style", "Design: footer style", Object.values(FOOTERS).map(clean), clean(FOOTERS.f7)),
			select("footer_logo", "Design: footer logo", ["Landscape", "Vertical"], "Landscape"),
			bool("footer_badges", "Design: membership badge row in the footer (F7)", true),
			select("logo_shape", "Design: header logo shape", ["Wide", "Stacked"], "Wide"),
			select("team_cards", "Design: team cards", Object.values(TEAM_LAYOUTS).map(clean), clean(TEAM_LAYOUTS.overlay)),
			bool("cta_photo", "Design: photo panel in booking bands", true),
		],
	},
	...pageCollections,
	templatesCollection,
	sharedCollection,
	{
		slug: "offices",
		label: "Offices",
		labelSingular: "Office",
		urlPattern: "/locations/{slug}",
		supports: ["drafts", "revisions", "seo"],
		fields: [
			title("Office name"),
			str("short_name", "Town (short name)"),
			str("street", "Street address"),
			str("city_line", "City, state, ZIP"),
			str("phone", "Phone"),
			str("fax", "Fax"),
			repeater("hours", "Hours table", [sub("days", "Days"), sub("times", "Times")]),
			str("hours_line", "Hours on one line (cards)"),
			txt("hours_long", "Hours, long form (office page; one line per row)"),
			{ slug: "maps_url", label: "Google Maps link", type: "url" },
			image("photo", "Office exterior photo (3:2; location page hero)"),
			str("google_place_id", "Google Place ID (weekly review sync and the “Leave us a review” link)"),
			txt("intro", "Hero – Description"),
			txt("directions", "Directions and parking"),
			txt("access_notes", "Accessibility"),
			int("sort_order", "Sort order"),
		],
	},
	{
		slug: "services",
		label: "Services",
		labelSingular: "Service",
		urlPattern: "/services/{slug}",
		supports: ["drafts", "revisions", "search", "seo"],
		fields: [
			title("Service name"),
			str("nav_label", "Menu label (lower case)"),
			txt("summary", "Card summary"),
			bool("has_page", "Give this service its own page"),
			bool("hide_from_hub", "Hide from hub (no card on Services or Home)"),
			bool("on_home", "Show on the Home page grid", true),
			str("book_label", "Booking button label"),
			str("cta_heading", "Booking band heading"),
			// Services hub block (the service's section on /services; its slug is the anchor).
			txt("hub_heading", "Services page – Heading, if different from the name (a line break stays one)"),
			txt("hub_text", "Services page – Text (blank line = new paragraph; *italic*, **bold**, [link text](/page))"),
			repeater("hub_items", "Services page – Fold-out rows", [sub("t", "Title"), sub("d", "Description", "text")]),
			txt("hub_note", "Services page – Note under the rows (shows in italics; same formatting as Text)"),
			select("hub_button", "Services page – Second button", ["Pricing information", "Ask a question"], "Pricing information"),
			image("hero_image", "Hero photo (3:2, landscape)"),
			txt("intro", "Hero – Description"),
			richText("content", "Page content (H2 headings make the “Jump to” list)"),
			txt("sidebar_text", "Booking card – Description"),
			faqField,
			int("sort_order", "Sort order"),
		],
	},
	{
		slug: "brands",
		label: "Hearing aid brands",
		labelSingular: "Hearing aid brand",
		urlPattern: "/hearing-aids/{slug}",
		supports: ["drafts", "revisions", "search", "seo"],
		fields: [
			title("Brand name"),
			image("logo", "Logo"),
			image("hero_image", "Hero photo (3:2; product lifestyle from the manufacturer)"),
			txt("intro", "Hero – Description (blank line between paragraphs)"),
			txt("models_intro", "Current models – Description"),
			txt("accessories_intro", "Accessories – Description"),
			txt("older_intro", "Older models – Description"),
			txt("care_text", "Care at the practice – Description"),
			str("logo_height", "Logo height in the 160 x 60 tile (e.g. 46px)"),
			txt("summary", "Card summary"),
			bool("has_page", "Give this brand its own page"),
			bool("hide_from_hub", "Hide from hub"),
			repeater("models", "Current models", [sub("line", "Product line"), sub("name", "Model name"), sub("description", "Description", "text"), sub("features", "Key features (one per line)", "text")]),
			txt("accessories", "Accessories (one per line)"),
			txt("older_models", "Older models we support (one per line)"),
			faqField,
			int("sort_order", "Sort order"),
		],
	},
	{
		slug: "providers",
		label: "Team",
		labelSingular: "Team member",
		urlPattern: "/about/{slug}",
		supports: ["drafts", "revisions", "seo"],
		fields: [
			title("Name with credentials"),
			str("job_title", "Job title"),
			str("short_name", "Short name (e.g. Dr. Ellis)"),
			str("meet_label", "Card link label (e.g. Meet Dr. Ellis)"),
			image("headshot", "Headshot (4:5)"),
			select("tone", "Placeholder colour (until a headshot is added)", TONES, "warm"),
			bool("has_page", "Give this person a profile page"),
			txt("short_bio", "Short bio (team list layout)"),
			richText("bio", "Profile – Bio"),
			{ slug: "video_url", label: "Profile – Intro video link (YouTube or Vimeo)", type: "url" },
			txt("offices", "Offices they see patients at (office slugs, one per line)"),
			int("sort_order", "Sort order"),
		],
	},
	{
		// Testimonials the practice adds by hand (no date). The Home reviews band
		// shows the ones ticked for it, before the Google reviews; the Reviews page
		// spreads all of them through the Google reviews in a new order each visit.
		slug: "testimonials",
		label: "Testimonials",
		labelSingular: "Testimonial",
		description: "Patient testimonials added by hand. Published ones show on the Reviews page, mixed in with the Google reviews; tick “Show on the home page” to add one to the Home reviews band.",
		supports: ["drafts"],
		fields: [
			title("Patient name (as it should show, e.g. Mary S.)"),
			txt("text", "Testimonial", { required: true }),
			select("rating", "Star rating", ["5 stars", "4 stars", "3 stars", "2 stars", "1 star"], "5 stars"),
			bool("show_on_home", "Show on the home page"),
		],
	},
	{
		slug: "posts",
		label: "Blog posts",
		labelSingular: "Blog post",
		urlPattern: "/blog/{slug}",
		supports: ["drafts", "revisions", "search", "seo", "scheduling"],
		fields: [
			title(),
			txt("excerpt", "Summary"),
			{ slug: "post_date", label: "Date shown on the post", type: "datetime" },
			str("author", "Author (team member slug)"),
			bool("featured", "Feature at the top of the blog"),
			image("featured_image", "Featured image (16:9)"),
			select("tone", "Placeholder colour (until an image is added)", TONES, "warm"),
			{ slug: "content", label: "Article", type: "portableText", searchable: true },
		],
	},
	{
		slug: "resources",
		label: "Patient resources",
		labelSingular: "Patient resource",
		urlPattern: "/patient-resources/{slug}",
		supports: ["drafts", "revisions", "search", "seo"],
		fields: [
			title("Headline"),
			txt("summary", "Short description"),
			bool("has_page", "Give this its own page"),
			bool("hide_from_hub", "Hide from hub"),
			bool("has_forms", "Show the form buttons (Download PDF / Fill out online)"),
			{ slug: "forms_pdf", label: "Form PDF (Download PDF button)", type: "file" },
			{ slug: "forms_url", label: "Online form link (Fill out online button)", type: "url" },
			{ slug: "content", label: "Page content", type: "portableText" },
			image("hero_image", "Hero photo (3:2; own page only)"),
			int("sort_order", "Sort order"),
		],
	},
];

/** Resource tag description that keeps a tag off the "Group by tag" headings. */
export const LABEL_ONLY = "Label only (not a group heading)";

const dateIso = (d: string) => new Date(d + " 12:00 UTC").toISOString();
const lines = (a: readonly string[]) => a.join("\n");
const pub = (id: string, slug: string, data: object, taxonomies?: object) => ({ id, slug, status: "published", data, ...(taxonomies ? { taxonomies } : {}) });

const content = {
	practice: [
		pub("practice-main", "main", {
			title: s.practice.name,
			wordmark_1: s.practice.wordmark[0],
			wordmark_2: s.practice.wordmark[1],
			short_name: s.practice.shortName,
			city: s.practice.city,
			email: s.practice.email,
			rating_score: s.practice.rating.score,
			rating_count: s.practice.rating.count,
			color_primary: s.practice.colors.primary,
			color_accent: s.practice.colors.accent,
			color_light: s.practice.colors.light,
			memberships: s.associations.map((a) => ({ logo: a.key, name: a.name })),
			review_controls: s.practice.reviewControls,
			reviews_min_rating: "4 stars and up",
			header_style: clean(HEADERS.h3),
			footer_style: clean(FOOTERS.f7),
			footer_logo: "Landscape",
			footer_badges: true,
			logo_shape: "Wide",
			team_cards: clean(TEAM_LAYOUTS.overlay),
			cta_photo: true,
		}),
	],
	...Object.fromEntries(
		PAGES.filter((p) => p.collection).map((p) => [
			p.collection!,
			[
				pub(`page-${p.slug}`, MAIN, {
					title: p.title,
					...(p.hero ? { hero: HERO_OPTIONS[0][1] } : {}),
					...Object.fromEntries((PAGE_TEXT[p.slug] ?? []).map((f) => [f.field, f.default])),
					...(hasCta(p.slug) ? { cta_mode: ctaMode(p.slug) } : {}),
					...(LEGAL.includes(p.slug) ? { body: md(`legal-${p.slug}.md`) } : {}),
					...(AFTER_TEXT_SAMPLES[p.slug] ?? {}),
					...hsSamples(p.slug),
					...Object.fromEntries(p.settings.map((st) => [st.field, label(st, st.default)])),
				}),
			],
		]),
	),
	[TEMPLATES_COLLECTION]: [
		pub("page-templates", MAIN, {
			title: "Page templates",
			...Object.fromEntries(templateDefs.flatMap((p) => [...(p.hero ? [[`${p.template}_hero`, HERO_OPTIONS[0][1]]] : []), ...p.settings.map((st) => [st.field, label(st, st.default)])])),
		}),
	],
	[SHARED_COLLECTION]: [pub("shared-sections", MAIN, { title: "Shared sections", ...SHARED_DEFAULTS })],
	offices: s.offices.map((o, i) =>
		pub(`office-${o.slug}`, o.slug, {
			title: o.name,
			short_name: o.shortName,
			street: o.street,
			city_line: o.city,
			phone: o.phone,
			fax: o.fax ?? "",
			hours: o.hours.map(([days, times]) => ({ days, times })),
			hours_line: o.hoursLine,
			hours_long: o.hoursLong.split("<br>").join("\n"),
			maps_url: o.mapsUrl,
			intro: o.intro ?? "",
			directions: "",
			access_notes: "",
			sort_order: i + 1,
		}),
	),
	services: s.services.map((x, i) =>
		pub(`service-${x.slug}`, x.slug, {
			title: x.name,
			nav_label: x.navLabel,
			summary: x.summary,
			has_page: x.hasPage,
			hide_from_hub: !!x.hideFromHub,
			on_home: x.onHome !== false,
			book_label: x.bookLabel,
			cta_heading: x.ctaHeading,
			...(x.hubHeading ? { hub_heading: x.hubHeading } : {}),
			hub_text: x.hubText ?? "",
			hub_items: x.hubItems ?? [],
			hub_note: x.hubNote ?? "",
			hub_button: x.hubButton === "question" ? "Ask a question" : "Pricing information",
			intro: RT.service_intro,
			content: md("service-body.md", { service: x.name.toLowerCase(), name: s.practice.name }),
			sidebar_text: RT.service_sidebar,
			faq: s.faq,
			sort_order: i + 1,
		}),
	),
	// HSNC: the Products page brands (practice.ts). No models, accessories or FAQ yet: those
	// sections stay hidden until they're filled in the admin.
	brands: s.brands.map((b, i) => {
		return pub(`brand-${b.slug}`, b.slug, {
			title: b.name,
			logo: { $media: { url: ASSET_HOST + b.logo, alt: `${b.name} logo`, filename: `${b.slug}.png` } },
			logo_height: b.logoHeight,
			summary: b.summary,
			has_page: b.hasPage,
			hide_from_hub: false,
			models: [],
			accessories: "",
			older_models: "",
			intro: b.intro ?? "",
			models_intro: RT.brand_models_intro,
			accessories_intro: RT.brand_accessories_intro,
			older_intro: RT.brand_older_intro,
			care_text: RT.brand_care,
			faq: [],
			sort_order: i + 1,
		});
	}),
	providers: s.providers.map((p, i) =>
		pub(`provider-${p.slug}`, p.slug, {
			title: p.name,
			job_title: p.title,
			short_name: p.short,
			meet_label: p.meet,
			tone: p.tone,
			has_page: p.hasPage,
			short_bio: p.bio,
			// HSNC: profile bio from the current site's About page (empty file = no bio yet).
			...(bio(p.slug) ? { bio: md(`rk/team/${p.slug}.md`) } : {}),
			...(p.headshot ? { headshot: { $media: { url: ASSET_HOST + p.headshot, alt: p.name, filename: p.headshot.split("/").pop() } } } : {}),
			offices: lines(p.offices),
			sort_order: i + 1,
		}),
	),
	posts: [blog.featured, ...blog.posts].filter(Boolean).map((p) =>
		pub(
			`post-${p.slug}`,
			p.slug,
			{
				title: p.title,
				excerpt: p.summary,
				post_date: dateIso(p.date),
				author: s.providers.find((x) => x.name === p.author)?.slug ?? "janet-krueger",
				featured: p.slug === blog.featured.slug,
				content: md(`hsnc/posts/${p.slug}.md`),
				...(p.image ? { featured_image: { $media: { url: p.image, alt: p.imageAlt ?? p.title, filename: p.image.split("/").pop() } } } : {}),
				tone: p.tone,
			},
			{ category: (p.cats ?? [p.cat]).map(blog.slugify) },
		),
	),
	resources: blog.resources.map((r, i) =>
		pub(
			`resource-${r.slug}`,
			r.slug,
			{
				title: r.t,
				summary: r.d,
				has_page: r.page,
				hide_from_hub: !!r.hideFromHub,
				has_forms: r.forms,
				...(r.formsUrl ? { forms_url: r.formsUrl } : {}),
				// HSNC: page text from the current site (src/data/content/rk/resources/).
				...(r.body ? { content: md(`hsnc/resources/${r.slug}.md`) } : {}),
				sort_order: i + 1,
			},
			{ resource_tag: r.tags.map(blog.slugify) },
		),
	),
};

// Every tag in use. Tags missing from the group order (e.g. Forms) are card
// labels only: their description tells the site not to make a group of them.
const resourceTags = [...new Set([...blog.resourceGroups, ...blog.resources.flatMap((r) => r.tags)])].map((t) => ({
	slug: blog.slugify(t),
	label: t,
	...(blog.resourceGroups.includes(t) ? {} : { description: LABEL_ONLY }),
}));

// Menus. Every template page is preloaded; the site hides an item whose page
// isn't live (own page off, unpublished, or deleted), so it appears once the
// page is switched on. Footer columns are separate menus because each footer
// style uses different columns; their headings stay in the design.
const custom = (label: string, url: string, children?: object[]) => ({ type: "custom", label, url, ...(children ? { children } : {}) });
const entry = (label: string, collection: string, ref: string) => ({ type: "page", collection, ref, label });
const svc = (slug: string) => entry(s.services.find((x) => x.slug === slug)!.navLabel, "services", `service-${slug}`);
// RK menus (Angie's Draftium nav and footer, 2026-12-21 copy). Links to pages
// Angie hasn't written yet (Hearing Aids, Repair, Care, Troubleshooting, Lyric,
// Lenire, Definitions, Awards) point at their planned address and answer
// "page not found" until those pages exist.
const res = (label: string, slug: string) => custom(label, `/patient-resources/${slug}`);
export const menus = [
	{
		name: "header",
		label: "Header navigation",
		items: [
			custom("About", "/about"),
			custom("Locations", "/contact", [custom("RK Westlake", "/locations/westlake"), custom("RK South Austin", "/locations/south-austin")]),
			custom("Services", "/services"),
			custom("New Patients", "/new-patients"),
			custom("Pricing", "/pricing"),
		],
	},
	{ name: "footer_practice", label: "Footer: Our practice (not used by the RK footer)", items: [custom("About us", "/about"), custom("Contact", "/contact")] },
	{ name: "footer_services", label: "Footer: Our services (not used by the RK footer)", items: [custom("All services", "/services")] },
	{ name: "footer_patients", label: "Footer: not used by the RK footer", items: [custom("New Patients", "/new-patients")] },
	{ name: "footer_current", label: "Footer: Current patients (not used by the RK footer)", items: [custom("Contact", "/contact")] },
	{ name: "footer_quick", label: "Footer: Quick links (not used by the RK footer)", items: [custom("About us", "/about")] },
	{
		name: "footer_explore",
		label: "Footer: Main links (two columns)",
		items: [
			custom("About", "/about"),
			custom("Services", "/services"),
			custom("Locations", "/contact"),
			custom("New Patients", "/new-patients"),
			custom("Contact Us", "/contact"),
			custom("Hearing Aids", "/hearing-aids"),
			custom("Hearing Aid Repair", "/hearing-aid-repair"),
			custom("Hearing Aid Care", "/hearing-aid-care"),
			custom("Hearing Aid Troubleshooting Guide", "/hearing-aid-troubleshooting-guide"),
			custom("Lyric Hearing Aid", "/lyric-hearing-aid"),
			custom("Lenire Tinnitus Treatment", "/lenire-tinnitus-treatment"),
			custom("Audiology Definitions", "/audiology-definitions"),
			custom("Pricing", "/pricing"),
			custom("Reviews", "/reviews"),
			custom("Awards & Recognitions", "/awards-and-recognitions"),
		],
	},
	{
		name: "footer_legal",
		label: "Footer: Legal (bar under the footer)",
		items: [custom("A.I. Chatbot Terms of Use", "/terms-of-use"), custom("Privacy Policy", "/privacy-policy"), custom("Sitemap", "/sitemap")],
	},
];

const seed = {
	$schema: "https://emdashcms.com/seed.schema.json",
	version: "1",
	meta: { name: "RK Audiology", description: "RK Audiology site, built from the HSNC copy of the Entheos audiology template", author: "Bidview Marketing" },
	settings: { title: s.practice.name, tagline: s.practice.tagline, social: s.practice.social },
	collections,
	taxonomies: [
		{ name: "category", label: "Blog categories", labelSingular: "Blog category", hierarchical: false, collections: ["posts"], terms: blog.categories.map((c) => ({ slug: c.slug, label: c.name })) },
		{ name: "resource_tag", label: "Resource tags", labelSingular: "Resource tag", hierarchical: false, collections: ["resources"], terms: resourceTags },
	],
	menus,
	content,
};

writeFileSync(new URL("../seed/seed.json", import.meta.url), JSON.stringify(seed, null, "\t") + "\n");
console.error("seed/seed.json:", Object.entries(content).map(([k, v]) => `${k} ${v.length}`).join(", "));
