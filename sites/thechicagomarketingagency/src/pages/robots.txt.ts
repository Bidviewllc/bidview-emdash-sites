import { ROBOTS_HEADERS, robotsTxt } from "../lib/robots";

export const GET = ({ request }: { request: Request }) => {
	const host = new URL(request.url).hostname;
	const headers = new Headers(ROBOTS_HEADERS);
	if (host.endsWith(".workers.dev")) headers.set("X-Robots-Tag", "noindex, nofollow");
	return new Response(robotsTxt(host), { headers });
};
