const PRODUCTION = `User-agent: *
Allow: /
Disallow: /_emdash/
Disallow: /api/

# Allow Google's AI crawler — needed for AI Overviews (Gemini citations)
# Overrides Cloudflare-managed Disallow per Google's equal-length Allow-wins rule
User-agent: Google-Extended
Allow: /

Sitemap: https://thechicagomarketingagency.com/sitemap.xml
`;

/** robots.txt body. No database access. workers.dev stays fully disallowed. */
export function robotsTxt(hostname: string): string {
	if (hostname.endsWith(".workers.dev")) return "User-agent: *\nDisallow: /\n";
	return PRODUCTION;
}

export const ROBOTS_HEADERS = {
	"Content-Type": "text/plain; charset=utf-8",
	"Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};
