// One location page's words (/locations/<office>). These pages are not Pages
// records in the admin: their words live here, in code. Address, phone, fax,
// hours and the map link come from the office record (src/data/practice.ts).
// Text is light markup (src/lib/hs.ts inline()): *italic*, **bold**,
// [words](/link), a line break stays one. {phone_westlake} and {phone_south}
// are filled in with the office phone numbers.

export type LocationPage = {
	/** Hero label: the page's H1 (Angie's eyebrow). */
	h1: string;
	/** Hero headline. */
	headline: string;
	/** Line under the headline. Also the page's meta description. */
	sub: string;
	/** The Lyric or Lenire band under the hero. */
	band: { text: string; button: string; href: string };
	/** Opening: a headline, then paragraphs, then a larger last line. */
	opening: { heading: string; paras: string[]; last: string };
	/** Services list: headline, small line, and the rows in Angie's order with her labels. */
	services: { heading: string; note: string; items: { slug: string; label: string }[] };
	/** The lead audiologist (a Providers slug, for the photo). */
	lead: { provider: string; heading: string; paras: string[]; moreLabel: string };
	/** Same-day block with the office's address, hours and call button. */
	today: { heading: string; text: string };
	/** FAQ: "In case you're wondering..." */
	faq: { heading: string; items: { q: string; a: string }[] };
	/** "Have another question? Just ask." */
	ask: { heading: string; text: string };
	/** Closing band words (Angie's own wording for these pages). */
	close?: { lead: string; beat: string };
	/** Hero photo object-position, e.g. "50% 30%". */
	heroPos?: string;
	hero: { src: string; alt: string };
	/** Page title (browser tab). */
	title: string;
};
