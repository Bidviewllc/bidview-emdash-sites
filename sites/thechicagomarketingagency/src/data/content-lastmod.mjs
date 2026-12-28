/**
 * Last content change for pages whose copy lives in the repo.
 *
 * Dates are the git author date (UTC) of the lines that hold that page's
 * copy, from `git blame -w`. They are not the sitemap build date.
 *
 * Neighborhood pages share on-page sentences (the related-reading block).
 * Those sentences last changed on 2026-12-01, except River North, which
 * now links to the River North marketing article, and Uptown, whose title
 * and H1 now target Uptown rather than citywide Chicago marketing.
 *
 * Industry dates are that industry's block in industries/[slug].astro,
 * or the later depth.ts override for construction, law firms, and
 * financial services.
 * Suburb dates are each town's block in data/places.ts.
 * Static pages are the latest line in that page's file.
 *
 * /services/seo/, /services/paid-advertising/, /services/web-design/,
 * /services/social-media/, and /services/content-marketing/ are 2026-12-21
 * because this change edits their on-page copy and related-guide links.
 * The other service dates are the current D1 updated_at, used as a floor.
 * The sitemap keeps the later of this date and the live CMS timestamp.
 * /industries/construction/ is 2026-12-14 because that change added a
 * link to the construction-leads article to its on-page copy.
 * /industries/hvac/ and /industries/home-services/ are 2026-12-21 because
 * this change adds a link to the HVAC leads article to their on-page copy.
 * /industries/hvac/ also rewrites the Local Services Ads FAQ on that date.
 * /services/seo/ is 2026-12-21 because that page already changed on that
 * date and this change adds the HVAC leads link.
 * /industries/financial-services/ is 2026-12-28 because this change
 * rewrites that page for financial-services marketing agency searches.
 * /industries/auto-dealers/ stays 2026-11-25 for its own copy; inbound
 * links to it are added from the nav and from paid advertising.
 * /services/paid-advertising/ and /services/content-marketing/ are
 * 2026-12-28 because this change adds related-page links on those
 * depth pages.
 * Blog posts take their date from D1.
 */
export const CODE_LASTMOD = {
	"/": "2026-12-21",
	"/about/": "2026-12-21",
	"/albany-park/": "2026-12-01",
	"/andersonville/": "2026-12-01",
	"/avondale/": "2026-12-01",
	"/blog/": "2026-12-01",
	"/bridgeport/": "2026-12-01",
	"/bronzeville/": "2026-12-01",
	"/bucktown/": "2026-12-01",
	"/chinatown/": "2026-12-01",
	"/contact/": "2026-12-01",
	"/edgewater/": "2026-12-01",
	"/free-seo-audit/": "2026-12-01",
	"/gold-coast/": "2026-12-01",
	"/humboldt-park/": "2026-12-01",
	"/hyde-park/": "2026-12-01",
	"/industries/": "2026-12-01",
	"/industries/auto-dealers/": "2026-11-25",
	"/industries/construction/": "2026-12-14",
	"/industries/dentists/": "2026-12-06",
	"/industries/ecommerce/": "2026-12-01",
	"/industries/financial-services/": "2026-12-28",
	"/industries/fitness/": "2026-11-25",
	"/industries/healthcare/": "2026-11-24",
	"/industries/home-services/": "2026-12-21",
	"/industries/hvac/": "2026-12-21",
	"/industries/law-firms/": "2026-12-21",
	"/industries/real-estate/": "2026-12-01",
	"/industries/restaurants/": "2026-12-06",
	"/irving-park/": "2026-12-01",
	"/lakeview/": "2026-12-01",
	"/lincoln-park/": "2026-12-01",
	"/lincoln-square/": "2026-12-01",
	"/little-italy/": "2026-12-01",
	"/logan-square/": "2026-12-01",
	"/neighborhoods/": "2026-12-01",
	"/old-town/": "2026-12-01",
	"/pilsen/": "2026-12-01",
	"/pricing/": "2026-12-21",
	"/privacy-policy/": "2026-11-24",
	"/ravenswood/": "2026-12-01",
	"/results/": "2026-12-21",
	"/river-north/": "2026-12-21",
	"/rogers-park/": "2026-12-01",
	"/services/": "2026-12-01",
	"/services/content-marketing/": "2026-12-28",
	"/services/conversion-optimization/": "2026-11-25",
	"/services/paid-advertising/": "2026-12-28",
	"/services/seo/": "2026-12-21",
	"/services/social-media/": "2026-12-21",
	"/services/video-production/": "2026-11-25",
	"/services/web-design/": "2026-12-21",
	"/south-loop/": "2026-12-01",
	"/streeterville/": "2026-12-01",
	"/suburbs/": "2026-12-01",
	"/suburbs/arlington-heights/": "2026-11-24",
	"/suburbs/evanston/": "2026-11-24",
	"/suburbs/glenview/": "2026-11-24",
	"/suburbs/highland-park/": "2026-11-24",
	"/suburbs/lake-forest/": "2026-11-24",
	"/suburbs/libertyville/": "2026-12-01",
	"/suburbs/mundelein/": "2026-11-24",
	"/suburbs/naperville/": "2026-11-24",
	"/suburbs/northbrook/": "2026-11-24",
	"/suburbs/oak-brook/": "2026-11-24",
	"/suburbs/schaumburg/": "2026-11-24",
	"/suburbs/skokie/": "2026-11-24",
	"/suburbs/vernon-hills/": "2026-11-24",
	"/suburbs/waukegan-gurnee/": "2026-11-24",
	"/terms/": "2026-11-24",
	"/the-loop/": "2026-12-01",
	"/ukrainian-village/": "2026-12-01",
	"/uptown/": "2026-12-21",
	"/west-loop/": "2026-12-01",
	"/west-town/": "2026-12-01",
	"/wicker-park/": "2026-12-01",
};
