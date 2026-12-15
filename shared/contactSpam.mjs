// Repeated unrelated catalog campaigns. A single link is still allowed.
const catalogHosts = new Set(["beldoorss.ru", "staldekor.ru"]);

// Require a sales pitch or a distinctive campaign pattern. Never classify by
// sender, language, selected appointment topic, or an isolated keyword.
/**
 * @param {string} message
 * @param {boolean} [agency] Prospects may be asking us to perform an audit.
 * @returns {string | null}
 */
export function quarantineReason(message, agency = false) {
	const text = message.normalize("NFKD").replace(/[\p{M}\p{Cf}]/gu, "")
		.toLowerCase().replace(/\s+/g, " ");

	if (/\bpublicar (?:una )?noticia\b/.test(text) && /\bperiodicos digitales\b/.test(text))
		return "press-placement";
	if (/\b(?:we (?:can |could )?(?:publish|place)|guaranteed (?:press|media) coverage)\b/.test(text)
		&& /\b(?:digital newspapers|news outlets|press releases?)\b/.test(text))
		return "press-placement";

	// A business describing its own services can still be a prospective client.
	const buyer = agency && /\b(?:looking for|(?:i am|we are|i['’]m|we['’]re) interested in|need help with|requesting|can you|could you|do you offer|can we schedule)\b/.test(text);
	const seller = /\b(?:we (?:offer|provide|can|could|help)|i (?:offer|can|help)|our (?:agency|team) (?:offers|can)|offer of paid|help businesses)\b/.test(text);
	if (!buyer && (!agency || seller || /[$€£]\s*\d/.test(text)) && /\b(?:website|seo|marketing) audit\b/.test(text)
		&& /(?:[$€£]\s*\d|\b(?:free|complimentary|schedule a call)\b)/.test(text))
		return "marketing-audit";
	const salesPitch = /\b(?:we (?:can |could )?help|we offer|our (?:team|agency|services)|schedule a (?:quick )?call|book a consultation|i can help|help businesses|offer of paid)\b/;
	const marketing = /\b(?:seo services|backlinks?|guest posts?|marketing services|website traffic|google rankings?|rank higher|online reputation|chatgpt visibility|website redesign|redesign and refresh)\b/;
	if (!buyer && (agency ? seller : salesPitch.test(text)) && marketing.test(text))
		return "search-marketing";
	if (/\bread the news\b/.test(text) && /\$[\d,]+ per month\b/.test(text) && /https?:\/\//.test(text))
		return "income-promotion";

	// Repeated catalog dumps contain many distinct URLs on a single host.
	// Parse locally only. Never fetch links supplied by a visitor.
	const links = new Map();
	for (const [raw] of text.matchAll(/https?:\/\/[^\s<>"']+/g)) {
		let url;
		try { url = new URL(raw); } catch { continue; }
		const host = url.hostname.replace(/^www\./, "");
		const paths = links.get(host) ?? new Set();
		paths.add(url.pathname);
		if (paths.size >= (catalogHosts.has(host) ? 3 : 6)) return "bulk-links";
		links.set(host, paths);
	}
	return null;
}
