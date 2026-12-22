// One service page (/services/<slug>): Angie Schultz's Draftium wording, kept in
// code (not admin page records). Every page uses the same section order; a
// section a page doesn't have is left out.
// Text: a blank line ("\n\n") starts a new paragraph, a single "\n" is a line
// break; *italic*, **bold** and [text](/link) work (inline() in src/lib/hs.ts).
// Hero → intro → points (tiles or numbers) → statement (photo slot + text) →
// testimonials → steps → same-day box → features → pricing → FAQ → close.

export type SvcBtn = { label: string; href: string; ghost?: boolean };

/** Link targets the seven pages share. `#todo-` = address not known yet. */
export const L = {
	book: "/schedule-appointment",
	consult: "/schedule-appointment#free-visit",
	newPatients: "/new-patients",
	ask: "/contact#ask",
	contact: "/contact",
	pricing: "/pricing",
	faq: "#faq",
	pricingHere: "#pricing",
	estimate: "#todo-estimate",
	quote: "#todo-quote",
} as const;

/** Angie's recurring buttons. */
export const B = {
	book: { label: "Schedule Appointment", href: L.book },
	consult: { label: "Schedule a Free Consult", href: L.consult },
	estimate: { label: "Get an Estimate", href: L.estimate, ghost: true },
	newPatients: { label: "New Patient Information", href: L.newPatients, ghost: true },
	ask: { label: "Ask a Question", href: L.ask, ghost: true },
	faq: { label: "Frequently Asked Questions", href: L.faq, ghost: true },
	fullPricing: { label: "See Full Pricing", href: L.pricing, ghost: true },
	quote: { label: "Request a Quote", href: L.quote },
	team: { label: "Talk With Our Team", href: L.ask, ghost: true },
} satisfies Record<string, SvcBtn>;

/** A card: optional small label, title, text, optional ticks list. */
export type SvcTile = { label?: string; title: string; text: string; ticks?: string[] };

/** A number with its caption (in-ear monitors). */
export type SvcStat = { value: string; label: string };

/** One step. `tag` is the visit label; steps with the same `group` share one outline and one tag. */
/** `optional`: on the first step, numbers the steps from 00 (an optional visit before step 01). */
export type SvcStep = { tag?: string; group?: string; title: string; text: string; note?: string; optional?: boolean };

/** A free-standing block (Lyric, Lenire, Earigator...). */
export type SvcBlock = {
	id?: string;
	heading: string;
	/** Larger line under the heading. */
	lead?: string;
	text?: string;
	ticks?: string[];
	prices?: { name: string; price: string }[];
	/** Text links with an arrow (e.g. new releases). */
	links?: SvcBtn[];
	/** Dashed placeholder boxes (logos still to come). */
	slots?: string[];
	buttons?: SvcBtn[];
	/** Small line after the buttons. */
	after?: string;
	quote?: { text: string; by: string };
};

/** `text`: a short line under the heading in the left column (Liz, 2026-12-22). */
export type SvcFaqGroup = { heading: string; text?: string; items: { q: string; a: string }[]; buttons?: SvcBtn[] };

export type ServicePage = {
	/** Meta description: one sentence of Angie's. */
	description: string;
	hero: {
		/** Angie's eyebrow: the page's H1. */
		label: string;
		heading: string;
		note?: string;
		photo: { src: string; alt: string };
		pos?: string;
		buttons?: SvcBtn[];
	};
	intro?: { heading?: string; text: string };
	points?: { heading: string; text?: string; tiles?: SvcTile[]; stats?: SvcStat[]; buttons?: SvcBtn[] };
	statement?: { slot?: string; lead?: string; heading: string; text: string; buttons?: SvcBtn[] };
	/** Angie's "Placeholder for testimony" row (RkQuotes). */
	quotes?: boolean;
	steps?: {
		label?: string;
		heading: string;
		text?: string;
		/** "tiles" = a grid of cards (no order); default numbered steps. */
		style?: "steps" | "tiles";
		items: SvcStep[];
		after?: string;
		buttons?: SvcBtn[];
	};
	sameDay?: { heading: string; text: string };
	features?: SvcBlock[];
	pricing?: { label?: string; heading: string; big?: string; text: string; buttons?: SvcBtn[] };
	faq?: SvcFaqGroup[];
	/** Angie's closing block; `long` is the line set smaller (it's a full sentence). */
	close: { lead: string; beat: string; long: "lead" | "beat"; buttons: SvcBtn[] };
};
