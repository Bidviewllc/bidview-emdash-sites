const SITE = "https://thechicagomarketingagency.com";

export interface Crumb {
	name: string;
	path: string;
}

export function crumbName(value: unknown, fallback: string): string {
	const name = typeof value === "string" ? value.trim() : "";
	return name || fallback;
}

/** Absolute trailing-slash URL. Root stays `/`. */
export function crumbUrl(path: string): string {
	if (path.startsWith("http://") || path.startsWith("https://")) {
		const url = new URL(path);
		if (url.pathname !== "/" && !url.pathname.endsWith("/") && !url.pathname.split("/").pop()?.includes(".")) {
			url.pathname = `${url.pathname}/`;
		}
		return url.toString();
	}
	const normalized = path.startsWith("/") ? path : `/${path}`;
	if (normalized === "/") return `${SITE}/`;
	const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
	return `${SITE}${withSlash}`;
}

/**
 * BreadcrumbList where every ListItem has a non-empty name and an item URL.
 * Items with a blank name are dropped so Google does not show "Unnamed item".
 */
export function breadcrumbList(items: Crumb[]) {
	const itemListElement = items
		.map((item) => ({
			name: crumbName(item.name, ""),
			item: crumbUrl(item.path),
		}))
		.filter((item) => item.name.length > 0)
		.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.item,
		}));
	if (itemListElement.length === 0) return null;
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement,
	};
}

export function breadcrumbJson(items: Crumb[]): string {
	const data = breadcrumbList(items);
	if (!data) return "";
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
