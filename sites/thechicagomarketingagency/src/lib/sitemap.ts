import { CODE_LASTMOD } from "../data/content-lastmod.mjs";
import { SUBURBS } from "../data/places";
import { NEIGHBORHOOD_SLUGS } from "./proof";

const SITE = "https://thechicagomarketingagency.com";

const SERVICES = [
	"seo",
	"web-design",
	"video-production",
	"paid-advertising",
	"content-marketing",
	"social-media",
	"conversion-optimization",
];

const INDUSTRIES = [
	"dentists",
	"restaurants",
	"law-firms",
	"ecommerce",
	"hvac",
	"real-estate",
	"healthcare",
	"construction",
	"fitness",
	"auto-dealers",
	"financial-services",
	"home-services",
];

const PAGE_PATHS: Record<string, string> = {
	pricing: "/pricing/",
	about: "/about/",
	contact: "/contact/",
	home: "/",
	homepage: "/",
	results: "/results/",
	blog: "/blog/",
	services: "/services/",
	industries: "/industries/",
	neighborhoods: "/neighborhoods/",
	suburbs: "/suburbs/",
};

const STATIC_PAGES: { url: string; priority: string; changefreq: string }[] = [
	{ url: "/", priority: "1.0", changefreq: "weekly" },
	{ url: "/about/", priority: "0.8", changefreq: "monthly" },
	{ url: "/services/", priority: "0.9", changefreq: "monthly" },
	{ url: "/industries/", priority: "0.8", changefreq: "monthly" },
	{ url: "/results/", priority: "0.8", changefreq: "monthly" },
	{ url: "/pricing/", priority: "0.6", changefreq: "monthly" },
	{ url: "/neighborhoods/", priority: "0.8", changefreq: "monthly" },
	{ url: "/suburbs/", priority: "0.8", changefreq: "monthly" },
	{ url: "/blog/", priority: "0.8", changefreq: "weekly" },
	{ url: "/free-seo-audit/", priority: "0.9", changefreq: "monthly" },
	{ url: "/contact/", priority: "0.7", changefreq: "yearly" },
	{ url: "/privacy-policy/", priority: "0.3", changefreq: "yearly" },
	{ url: "/terms/", priority: "0.3", changefreq: "yearly" },
];

const NEIGHBORHOOD_SET = new Set<string>(NEIGHBORHOOD_SLUGS);

export interface SitemapDb {
	prepare(sql: string): {
		all(): Promise<{ results?: Array<Record<string, unknown>> }>;
	};
}

export const SITEMAP_CACHE_CONTROL = "public, s-maxage=86400, stale-while-revalidate=604800";

/** YYYY-MM-DD from a CMS timestamp. Returns undefined for empty or unparseable values. */
export function toLastmod(value: unknown): string | undefined {
	if (value == null || value === "") return undefined;
	if (value instanceof Date) {
		return Number.isNaN(value.getTime()) ? undefined : value.toISOString().slice(0, 10);
	}
	const raw = String(value).trim();
	if (!raw) return undefined;
	const iso = raw.match(/^(\d{4}-\d{2}-\d{2})/);
	if (iso) return iso[1];
	if (/^\d{10,13}$/.test(raw)) {
		const n = Number(raw);
		const ms = raw.length === 10 ? n * 1000 : n;
		const fromUnix = new Date(ms);
		return Number.isNaN(fromUnix.getTime()) ? undefined : fromUnix.toISOString().slice(0, 10);
	}
	const parsed = new Date(raw);
	return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

function later(a: string | undefined, b: string | undefined): string | undefined {
	if (!a) return b;
	if (!b) return a;
	return a > b ? a : b;
}

function rowLastmod(row: Record<string, unknown>): string | undefined {
	return toLastmod(row.updated_at) || toLastmod(row.published_at);
}

function escapeXml(value: string): string {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function urlEntry(loc: string, priority: string, changefreq: string, lastmod?: string): string {
	const last = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
	return `  <url>
    <loc>${escapeXml(SITE + loc)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${last}
  </url>`;
}

async function readRows(db: SitemapDb, table: string): Promise<Array<Record<string, unknown>>> {
	const queries = [
		`SELECT slug, updated_at, published_at FROM ${table} WHERE status = 'published'`,
		`SELECT slug, published_at FROM ${table} WHERE status = 'published'`,
		`SELECT slug, updated_at FROM ${table} WHERE status = 'published'`,
	];
	for (const sql of queries) {
		try {
			const result = await db.prepare(sql).all();
			return result.results ?? [];
		} catch {
			// Column or table may not exist on this database. Try the next shape.
		}
	}
	return [];
}

function remember(dates: Map<string, string>, path: string | null, lastmod: string | undefined) {
	if (!path || !lastmod) return;
	dates.set(path, later(dates.get(path), lastmod) || lastmod);
}

function maxPrefix(dates: Map<string, string>, prefix: string): string | undefined {
	let max: string | undefined;
	for (const [path, day] of dates) {
		if (path.startsWith(prefix) && path !== prefix) max = later(max, day);
	}
	return max;
}

/**
 * Sitemap XML. Every URL gets a lastmod.
 *
 * CMS rows (posts, services, and any matching page or neighborhood row) use
 * updated_at, then published_at. Repo pages use CODE_LASTMOD, which is the
 * git date of that page's copy, not the day the sitemap was built. When both
 * exist, the later date is kept. The blog index uses the newest post, because
 * the index is the post list. Other index pages use their own copy date.
 */
export async function buildSitemap(db?: SitemapDb): Promise<string> {
	const dates = new Map<string, string>();
	const postSlugs = new Set<string>();
	for (const [path, day] of Object.entries(CODE_LASTMOD)) {
		remember(dates, path, day);
	}
	if (db) {
		for (const row of await readRows(db, "ec_posts")) {
			const slug = String(row.slug || "").trim();
			if (!slug) continue;
			postSlugs.add(slug);
			remember(dates, `/blog/${slug}/`, rowLastmod(row));
		}
		for (const row of await readRows(db, "ec_services")) {
			const slug = String(row.slug || "").trim();
			if (!SERVICES.includes(slug)) continue;
			remember(dates, `/services/${slug}/`, rowLastmod(row));
		}
		for (const row of await readRows(db, "ec_service_areas")) {
			const slug = String(row.slug || "").trim();
			if (!NEIGHBORHOOD_SET.has(slug)) continue;
			remember(dates, `/${slug}/`, rowLastmod(row));
		}
		for (const row of await readRows(db, "ec_pages")) {
			const slug = String(row.slug || "").trim();
			remember(dates, PAGE_PATHS[slug] ?? null, rowLastmod(row));
		}
		let resultsDate: string | undefined;
		for (const row of await readRows(db, "ec_case_studies")) {
			resultsDate = later(resultsDate, rowLastmod(row));
		}
		remember(dates, "/results/", resultsDate);
	}

	remember(dates, "/blog/", maxPrefix(dates, "/blog/"));

	const entries: string[] = [];
	for (const page of STATIC_PAGES) {
		entries.push(urlEntry(page.url, page.priority, page.changefreq, dates.get(page.url)));
	}
	for (const slug of SERVICES) {
		const priority = slug === "seo" ? "0.9" : "0.8";
		entries.push(urlEntry(`/services/${slug}/`, priority, "monthly", dates.get(`/services/${slug}/`)));
	}
	for (const slug of INDUSTRIES) {
		const priority = slug === "construction" ? "0.8" : "0.7";
		entries.push(urlEntry(`/industries/${slug}/`, priority, "monthly", dates.get(`/industries/${slug}/`)));
	}
	for (const slug of [...postSlugs].sort()) {
		const path = `/blog/${slug}/`;
		entries.push(urlEntry(path, "0.7", "weekly", dates.get(path)));
	}
	for (const slug of NEIGHBORHOOD_SLUGS) {
		entries.push(urlEntry(`/${slug}/`, "0.7", "monthly", dates.get(`/${slug}/`)));
	}
	for (const suburb of SUBURBS) {
		entries.push(urlEntry(`/suburbs/${suburb.slug}/`, "0.8", "monthly", dates.get(`/suburbs/${suburb.slug}/`)));
	}

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`;
}
