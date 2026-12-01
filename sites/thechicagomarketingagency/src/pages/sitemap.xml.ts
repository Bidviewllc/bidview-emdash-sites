import { env } from "cloudflare:workers";
import { SITEMAP_CACHE_CONTROL, buildSitemap, type SitemapDb } from "../lib/sitemap";

export const GET = async () => {
	let db: SitemapDb | undefined;
	try {
		db = env.DB as SitemapDb;
	} catch {
		db = undefined;
	}
	const xml = await buildSitemap(db);
	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": SITEMAP_CACHE_CONTROL,
		},
	});
};
