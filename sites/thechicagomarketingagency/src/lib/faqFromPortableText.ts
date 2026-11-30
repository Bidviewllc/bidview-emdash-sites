export type FaqItem = { question: string; answer: string };

type Span = { text?: string };
type Block = {
	_type?: string;
	style?: string;
	children?: Span[];
};

function blockText(block: Block): string {
	return (block.children ?? [])
		.map((c) => c.text ?? "")
		.join("")
		.replace(/\s+/g, " ")
		.trim();
}

/**
 * Build FAQ pairs from Portable Text. After an h2 titled
 * "Frequently asked questions" (or "FAQ" / "FAQs"), each h3 is a
 * question and following paragraphs or list items are its answer,
 * until the next h2 or h3.
 */
export function faqsFromPortableText(body: unknown): FaqItem[] {
	if (!Array.isArray(body)) return [];

	const faqHeading = /^(frequently asked questions|faqs?)$/i;
	let inFaqs = false;
	const out: FaqItem[] = [];
	let current: { question: string; answers: string[] } | null = null;

	const flush = () => {
		if (!current) return;
		const answer = current.answers.join(" ").replace(/\s+/g, " ").trim();
		if (current.question && answer) {
			out.push({ question: current.question, answer });
		}
		current = null;
	};

	for (const raw of body) {
		if (!raw || typeof raw !== "object") continue;
		const block = raw as Block;
		if (block._type && block._type !== "block") continue;

		const style = block.style ?? "normal";
		const text = blockText(block);

		if (style === "h2") {
			if (faqHeading.test(text)) {
				flush();
				inFaqs = true;
				continue;
			}
			if (inFaqs) {
				flush();
				inFaqs = false;
			}
			continue;
		}

		if (!inFaqs || !text) continue;

		if (style === "h3") {
			flush();
			current = { question: text, answers: [] };
			continue;
		}

		if (current) current.answers.push(text);
	}

	flush();
	return out;
}
