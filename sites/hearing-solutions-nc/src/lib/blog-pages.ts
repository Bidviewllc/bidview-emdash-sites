// Blog pagination (Liz, 2026-11-05): 10 posts per page at /blog, /blog/page/2...
// and /blog/category/<cat>, /blog/category/<cat>/page/2... Real links, so search
// engines can reach every post; each page is its own canonical address. No featured
// post block (Liz, 2026-11-30): the post ticked "featured" is listed with the rest.
import type { Post } from "../data/types";

export const PER_PAGE = 10;

/**
 * The posts listed in an archive, newest first: "All" is every post, a category is
 * every post filed under it. The post ticked "featured" comes in `featured`, apart
 * from `posts`, so it is put back in its place by date.
 */
export const listed = (posts: Post[], featured: Post | undefined, catSlug?: string) => {
	const all = [...(featured ? [featured] : []), ...posts].sort((a, b) => (b.iso ?? "").localeCompare(a.iso ?? ""));
	return catSlug ? all.filter((p) => (p.catSlugs?.length ? p.catSlugs.includes(catSlug) : p.catSlug === catSlug)) : all;
};

export const pageCount = (count: number) => Math.max(1, Math.ceil(count / PER_PAGE));

/** Page number from the address ("2" → 2); null when it isn't a page that exists (or is page 1, which lives at the plain address). */
export function pageParam(raw: string | undefined, count: number): number | null {
	if (!raw || !/^[1-9]\d*$/.test(raw)) return null;
	const n = Number(raw);
	return n >= 2 && n <= pageCount(count) ? n : null;
}

/** Page numbers for the pager: first, last, and the two around the current one, with gaps ("…"). */
export function pagerItems(current: number, total: number): (number | "gap")[] {
	const keep = new Set([1, total, current - 1, current, current + 1].filter((n) => n >= 1 && n <= total));
	const out: (number | "gap")[] = [];
	let last = 0;
	for (const n of [...keep].sort((a, b) => a - b)) {
		if (n - last === 2) out.push(n - 1);
		else if (n - last > 2) out.push("gap");
		out.push(n);
		last = n;
	}
	return out;
}
