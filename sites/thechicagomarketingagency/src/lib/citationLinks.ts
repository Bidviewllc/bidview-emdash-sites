export type CitationPart = { text: string; href?: string };

/** Split plain copy into text and https URLs so a page can render the URLs as links. */
export function citationParts(text: string): CitationPart[] {
	const parts: CitationPart[] = [];
	const pattern = /https:\/\/[^\s)]+/g;
	let last = 0;
	for (const match of text.matchAll(pattern)) {
		const raw = match[0].replace(/[.,;:]+$/, "");
		const start = match.index ?? 0;
		if (start > last) parts.push({ text: text.slice(last, start) });
		parts.push({ text: raw, href: raw });
		last = start + raw.length;
	}
	if (last < text.length) parts.push({ text: text.slice(last) });
	return parts.length > 0 ? parts : [{ text }];
}
