// The practice data file. Every practice detail on the site comes from here;
// swapping practices means editing this one file. In phase 2 these records move
// into EmDash (one record per service, brand, provider and office) and the
// shapes below are the fields those records need.
//
// Lakeview Hearing Center is a placeholder practice. Body copy is lorem ipsum
// sized to real practice pages.

import { posts as allPosts } from "./blog";
export type { Post } from "./blog";

export type Office = {
	slug: string;
	name: string;
	shortName: string;
	street: string;
	city: string;
	phone: string;
	/** Fax number (HSNC footer and location card). */
	fax?: string;
	/** Rows for the hours table, as [days, times]. */
	hours: [string, string][];
	/** One-line hours for cards. */
	hoursLine: string;
	mapsUrl: string;
	/** Long-form hours for the office page. */
	hoursLong: string;
	/** Office exterior photo (location page hero). */
	photo?: { src: string; alt: string };
	/** Google Place ID: the weekly review sync and the "Leave us a review" link use it. */
	placeId?: string;
	intro?: string;
	directions?: string;
	accessNotes?: string;
};

export type Provider = {
	slug: string;
	name: string;
	title: string;
	/** Short name for "Meet ..." labels. */
	meet: string;
	/** Has a profile page of their own. */
	hasPage: boolean;
	tone: string;
	/** Offices this person sees patients at (office slugs). */
	offices: string[];
	/** Short name for headings, e.g. "Dr. Ellis". */
	short: string;
	/** Two or three sentences for the team list layout (no profile page needed). */
	bio: string;
	/** Headshot URL; a placeholder shows when there is none. */
	headshot?: string;
	/** Profile bio (rich text). */
	bioRich?: import("../lib/portable-text").PTBlock[];
	/** YouTube or Vimeo link for the intro video. */
	videoUrl?: string;
};

export type Service = {
	slug: string;
	name: string;
	/** Lower-case label for menus. */
	navLabel: string;
	summary: string;
	/** Own page switch. Off = card shows without a "Learn more" link. */
	hasPage: boolean;
	/** Hide from the services hub and Home grid. */
	hideFromHub?: boolean;
	/** Show on the Home page grid (the hub shows every service). */
	onHome?: boolean;
	bookLabel: string;
	ctaHeading: string;
	/** Uploaded photo, if any. */
	heroImage?: { src: string; alt: string };
	intro?: string;
	/** Page content (rich text). */
	content?: import("../lib/portable-text").PTBlock[];
	sidebarText?: string;
	/** Services hub block: heading, when it differs from the name (a line break stays one). */
	hubHeading?: string;
	/** Services hub block: paragraphs (blank line = new paragraph; *italic*, **bold**, [link text](/path)). */
	hubText?: string;
	/** Services hub block: the accordion rows (t = title, d = description). */
	hubItems?: { t: string; d: string }[];
	/** Services hub block: the italic note under the rows (same formatting as hubText). */
	hubNote?: string;
	/** Services hub block: the second button. */
	hubButton?: "pricing" | "question";
};

export type Brand = {
	slug: string;
	name: string;
	logo: string;
	/** Max logo height inside the 160 x 60 slot. */
	logoHeight: string;
	hasPage: boolean;
	hideFromHub?: boolean;
	summary: string;
	/** Uploaded photo, if any. */
	heroImage?: { src: string; alt: string };
	intro?: string;
	modelsIntro?: string;
	accessoriesIntro?: string;
	olderIntro?: string;
	careText?: string;
};

export type Association = {
	key: string;
	name: string;
	/** Display height in the trust bar. */
	height: string;
};

export type Review = {
	name: string;
	date: string;
	text: string;
	/** Long enough to need "Read more". */
	long?: boolean;
	/** Stars, 1 to 5 (5 when not given). */
	rating?: number;
	/** Office short name (Reviews page filter). */
	loc?: string;
	/** A testimonial added in the admin (Testimonials), not a Google review. */
	testimonial?: boolean;
};

export const practice = {
	name: "RK Audiology",
	/** The logo wordmark (only used if no logo is uploaded). */
	wordmark: ["RK", "Audiology"] as [string, string],
	shortName: "RK Audiology",
	city: "Austin",
	tagline: "Independent audiology care in Austin, TX.",
	email: "",
	// RK brand (TheCube-2 client-rk-audiology/04-brand/brand-kit.md): orange actions, blue second accent.
	colors: { primary: "#000000", accent: "#F26B21", light: "#111111" },
	rating: { score: "4.9", count: 0 },
	years: "Since 2011",
	social: {
		facebook: "https://www.facebook.com/RKAudiology",
		instagram: "https://www.instagram.com/rkears/", // the live site links @rkears (checked 2026-12-21)
		youtube: "",
	},
	/** Shows the floating Review controls panel. Off: RK is a custom build. */
	reviewControls: false,
};

// Two offices, Westlake first (Angie's footer order). Wording: Angie's Draftium pages (2026-12-21 copy).
export const offices: Office[] = [
	{
		slug: "westlake",
		name: "RK Audiology Westlake",
		shortName: "Westlake",
		street: "4201 Bee Cave Rd, Ste A102",
		city: "Austin, Texas 78746",
		phone: "(512) 327-3004",
		fax: "(512) 877-4807",
		hours: [
			["Monday – Thursday", "9:00 a.m. – 5:00 p.m."],
			["Friday", "9:00 a.m. – 12:00 p.m."],
		],
		hoursLine: "Monday–Thursday, 9:00 a.m. – 5:00 p.m., and Friday, 9:00 a.m. – 12:00 p.m.",
		hoursLong: "Monday–Thursday, 9:00 a.m. – 5:00 p.m.<br>Friday, 9:00 a.m. – 12:00 p.m.",
		mapsUrl: "https://www.google.com/maps?cid=3567919361123453714",
		intro: "The Schoolyard",
	},
	{
		slug: "south-austin",
		name: "RK South Austin",
		shortName: "South Austin",
		street: "3625 Menchaca Rd, Ste 102",
		city: "Austin, Texas 78704",
		phone: "(512) 704-7447",
		fax: "(512) 866-0876",
		hours: [["Monday – Thursday", "9:00 a.m. – 5:00 p.m."]],
		hoursLine: "Monday–Thursday, 9:00 a.m. – 5:00 p.m.",
		hoursLong: "Monday–Thursday, 9:00 a.m. – 5:00 p.m.",
		mapsUrl: "https://www.google.com/maps?cid=7377235171126737566",
		intro: "Rivertree",
	},
];

/** Team, in Angie's About page order. Photos: staging-site portraits (unconfirmed) or none yet. */
export const providers: Provider[] = [
	{ slug: "janet-krueger", name: "Janet Krueger", title: "Founder & Co-Owner, Audiologist", meet: "Meet Janet", hasPage: false, tone: "warm", offices: ["westlake", "south-austin"], short: "Janet", bio: "", headshot: "/assets/rk/team-janet-krueger.webp" },
	{ slug: "paula-rivers", name: "Paula Rivers", title: "Founder & Co-Owner, Audiologist", meet: "Meet Paula", hasPage: false, tone: "warm", offices: ["westlake", "south-austin"], short: "Paula", bio: "", headshot: "/assets/rk/team-paula-rivers.webp" },
	{ slug: "tony-milesi", name: "Dr. Tony Milesi", title: "Lead Audiologist, RK South Austin", meet: "More about Dr. Tony", hasPage: false, tone: "warm", offices: ["south-austin"], short: "Dr. Tony", bio: "", headshot: "/assets/rk/team-tony-milesi.webp" },
	{ slug: "victoria-villarreal", name: "Dr. Victoria Villarreal", title: "Lead Audiologist, RK Westlake", meet: "More about Dr. Victoria", hasPage: false, tone: "warm", offices: ["westlake"], short: "Dr. Victoria", bio: "", headshot: "/assets/rk/team-victoria-villarreal.jpg" },
	{ slug: "venessa-rector", name: "Venessa Rector", title: "Clinical Director, All Locations", meet: "Meet Venessa", hasPage: false, tone: "warm", offices: ["westlake", "south-austin"], short: "Venessa", bio: "" },
	{ slug: "maddy-terrazas", name: "Dr. Maddy Terrazas", title: "Audiologist, All Locations", meet: "Meet Dr. Maddy", hasPage: false, tone: "warm", offices: ["westlake", "south-austin"], short: "Dr. Maddy", bio: "" },
	{ slug: "blanca-trevino", name: "Blanca Trevino", title: "Office Manager, RK Westlake", meet: "Meet Blanca", hasPage: false, tone: "warm", offices: ["westlake"], short: "Blanca", bio: "", headshot: "/assets/rk/team-blanca-trevino.webp" },
	{ slug: "cat-rios", name: "Cat Rios", title: "Administrative Assistant", meet: "Meet Cat", hasPage: false, tone: "warm", offices: ["westlake", "south-austin"], short: "Cat", bio: "" },
];

/**
 * Services, in Angie's homepage order. Each with its own page has a designed
 * page at /services/<slug> (src/data/rk/services/). "Hearing Devices" has no
 * page of its own in Angie's copy: it sits under Hearing Loss.
 */
const svc = (slug: string, name: string, summary: string, extra: Partial<Service> = {}): Service => ({
	slug,
	name,
	navLabel: name,
	summary,
	hasPage: true,
	onHome: true,
	bookLabel: "Schedule appointment",
	ctaHeading: "",
	...extra,
});
export const services: Service[] = [
	svc("hearing-loss", "Hearing Loss", "Hearing so good, you forget you're doing it."),
	svc("ear-cleanings", "Ear Cleanings", "Clean ears are a whole vibe."),
	svc("tinnitus", "Tinnitus", "Ringing ears? We start with why."),
	svc("hearing-devices", "Hearing Devices: Fittings & Service", "Fittings, repairs and care for every major brand.", { hasPage: false, navLabel: "Hearing Devices" }),
	svc("annual-hearing-exam", "Annual Hearing Exams", "Hey teeth, share the love."),
	svc("in-ear-monitors", "In-Ear Monitors for Musicians", "Sealed tight, all night.", { navLabel: "In-Ear Monitors" }),
	svc("hearing-protection", "Hearing Protection", "Sound, on your terms."),
	svc("communication-earpieces", "Communication Earpieces", "When there's no time for \"Say again?\"", { onHome: false }),
];

/**
 * The brands on the current site's Products page (/products/), in its order. Logo tiles
 * only for now: the page has a few paragraphs per brand (kept as the brand's intro) but no
 * models, accessories or care text, so "own page" is off.
 */
export const brands: Brand[] = [
	{ slug: "resound", name: "ReSound", logo: "/assets/brands/resound.png", logoHeight: "54px", hasPage: false, summary: "ReSound is a long-standing Danish hearing aid manufacturer and one of the five world's most prominent manufacturers.", intro: "ReSound is a long-standing Danish hearing aid manufacturer and one of the five world's most prominent manufacturers. Since they began in the 1940s, ReSound has risen to great heights with its sterling reputation for quality and creativity. Through a strong emphasis on cutting-edge research and development, Resound strives to be global leaders in audiology and hearing solutions. They are recognized for groundbreaking advances in hearing loss and were the first to deliver 2.4GHz technology for direct communication in hearing aids." },
	{ slug: "signia", name: "Signia", logo: "/assets/brands/signia.png", logoHeight: "60px", hasPage: false, summary: "Signia is one of the most prolific producers of hearing aids.", intro: "Signia is one of the most prolific producers of hearing aids. The business has origins dating back to 1878. After discovering that people with hearing difficulties had trouble understanding the person at the end of the call, Werner von Siemens developed an improved cell receiver. Since then, through enhanced hearing, the organization has helped millions around the world live happier lives. For over 130 years, making people hear again has become their hallmark.\n\nSiemens was purchased and soon switched its name to Signia, which quickly introduced the Binax and Primax versions. The Primax sent shockwaves throughout the industry as the first rechargeable lithium-ion hearing aid powered by wireless inductive charging technology. Recently, Signia has been making use of AI and motion sensors in its latest hearing products." },
	{ slug: "oticon", name: "Oticon", logo: "/assets/brands/oticon.png", logoHeight: "46px", hasPage: false, summary: "Oticon is one of the most popular hearing aid companies globally and is part of the William Demant Holdings company, a giant in the hearing industry.", intro: "Oticon is one of the most popular hearing aid companies globally and is part of the William Demant Holdings company, a giant in the hearing industry. Established in 1906, the Danish-born organization continues to be recognized as a pioneer in quality and innovation globally. One of their most popular hearing aids was the Opn, which was wildly successful worldwide.\n\nOticon, however, is not happy to rest on its previous success. The organization continues to invest in future technologies. Since the 1970s, Oticon has owned and administered a research facility mainly dedicated to hearing loss. Some of the most groundbreaking concepts in audiology research, including cognitive science and augmented hearing, are being explored by Oticon researchers. Each research objective aims to bring technology for hearing aids beyond simple amplification and into the field of smart hearing." },
	{ slug: "phonak", name: "Phonak", logo: "/assets/brands/phonak.png", logoHeight: "46px", hasPage: false, summary: "Phonak has a complete portfolio of hearing options for all ages.", intro: "Phonak has a complete portfolio of hearing options for all ages. With various models to fit your specifications and preferences, Phonak hearing aids continue to be at the forefront of innovation.\n\nPhonak has been working to provide state-of-the-art hearing technologies for people with hearing loss worldwide over the past 70 years. Phonak produces a wide variety of hearing aids to accommodate all needs and forms of hearing loss. Each Phonak product is intended to ensure maximum comfort and crisp sound.\n\nTechnology from Phonak will serve you well everywhere you go. They allow you to switch from one hearing environment to another seamlessly. Phonak earpieces often have an excellent capacity to relay speech signals between hearing aids, allowing both ears to be heard clearly." },
	{ slug: "starkey", name: "Starkey", logo: "/assets/brands/starkey.png", logoHeight: "56px", hasPage: false, summary: "Starkey is one of the few American manufacturers of hearing aids.", intro: "Starkey is one of the few American manufacturers of hearing aids. They are hyper-focused on connecting people and transforming lives and believe good hearing is as essential to the human experience as breathing. The organization has become a trusted name in the hearing aid industry with this tradition of excellence.\n\nOne of their latest inventions is an iPhone-compatible hearing aid that directly beams phone calls and smartphone sound through the hearing aid into the ear. They also offer technology for reducing tinnitus and noise. They are devoted to creativity, philanthropy, and the noble craftsmanship that defines products made in America." },
	{ slug: "widex", name: "Widex", logo: "/assets/brands/widex.png", logoHeight: "42px", hasPage: false, summary: "Widex is a family-owned hearing aid business.", intro: "Widex is a family-owned hearing aid business. Formed in Denmark, they are ranked among the top five hearing aid manufacturers worldwide. They have always concentrated on the advancement of technology that lets people live their lives the way they see fit. The Widex sound is famous for its clarity. Those who use Widex hearing aids appear to remain faithful to the company - a testament to the Widex brand's quality.\n\nThe business pioneered the use of machine learning in hearing aid technology with earlier launches. Widex fans are currently waiting eagerly for a hearing aid operated by a fuel cell that can carry a full day's charge with only 20 seconds of charging and never needs a battery." },
];

/** Logos come in colour, white and black: /assets/associations/{tone}/{key}.png */
export const associations: Association[] = [
	{ key: "ada", name: "Academy of Doctors of Audiology", height: "34px" },
	{ key: "aaa", name: "American Academy of Audiology", height: "42px" },
	{ key: "aba", name: "American Board of Audiology", height: "46px" },
	{ key: "asha", name: "American Speech-Language-Hearing Association (ASHA)", height: "40px" },
	{ key: "hearingup", name: "HearingUp Network", height: "34px" },
];

export const reviews: Review[] = [
	{ name: "Linda M.", date: "September 2026", text: "Gravida praesent blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien vel. Tellus lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod. Tempor incididunt ut labore et dolore magna aliqua ut enim ad. Minim veniam quis nostrud exercitation ullamco laboris nisi." },
	{ name: "Robert K.", date: "August 2026", long: true, text: "Ut aliquip ex ea commodo consequat duis aute irure. Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus nulla gravida orci a odio nullam. Varius turpis et commodo pharetra est eros bibendum elit nec luctus." },
	{ name: "Margaret S.", date: "July 2026", text: "Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur sint occaecat." },
	{ name: "David P.", date: "June 2026", text: "Curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra. Est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod." },
	{ name: "Carol W.", date: "June 2026", text: "Gravida orci a odio nullam varius turpis et commodo pharetra est eros. Bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida praesent blandit." },
	{ name: "James T.", date: "May 2026", text: "Lacinia sapien vel tellus lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam." },
];

/** Shorter reviews for the Service detail sidebar. */
export const sidebarReviews: Review[] = [
	{ name: "Diane P.", date: "September 2026", text: "Esse cillum dolore eu fugiat nulla pariatur excepteur sint. Occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id. Est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra. Est." },
	{ name: "James W.", date: "August 2026", text: "Eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh. Euismod gravida praesent blandit odio eu enim pellentesque sed dapibus est sed. Lacinia sapien vel tellus lorem ipsum dolor sit amet consectetur adipiscing. Elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad. Minim veniam quis." },
	{ name: "Carol S.", date: "July 2026", text: "Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute. Irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat." },
];

/** Blog posts live in blog.ts; Home and the sidebars use the newest three. */
export const posts = allPosts.slice(0, 3);

export const faq = [
	{ q: "How long does a hearing evaluation take?", a: "Cupidatat non proident sunt in culpa qui officia deserunt mollit. Anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam. Varius turpis et commodo pharetra est eros bibendum elit nec luctus magna. Felis sollicitudin mauris integer in mauris eu nibh euismod gravida praesent. Blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien vel tellus." },
	{ q: "Does a hearing test hurt?", a: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed. Do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad. Minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure. Dolor in reprehenderit in voluptate velit." },
	{ q: "Should I bring someone with me?", a: "Esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt. In culpa qui officia deserunt mollit anim id est laborum curabitur pretium. Tincidunt lacus nulla gravida orci a odio nullam varius turpis et. Commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris. Eu nibh euismod." },
	{ q: "Will my insurance cover a hearing evaluation?", a: "Gravida praesent blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien. Vel tellus lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore. Et dolore magna aliqua ut enim ad minim veniam quis. Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure. Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla. Pariatur excepteur sint occaecat cupidatat non proident sunt in." },
];

export const telHref = (phone: string) => "tel:+1" + phone.replace(/\D/g, "");

/** Pages that exist in this build. Anything else gets the "coming in a later step" page. */
export const routes = {
	home: "/",
	services: "/services",
	service: (slug: string) => `/services/${slug}`,
	hearingAids: "/hearing-aids",
	brand: (slug: string) => `/hearing-aids/${slug}`,
	about: "/about",
	provider: (slug: string) => `/about/${slug}`,
	location: (slug: string) => `/locations/${slug}`,
	contact: "/contact",
	book: "/schedule-appointment",
	reviews: "/reviews",
	blog: "/blog",
	post: (slug: string) => `/blog/${slug}`,
	category: (slug: string) => `/blog/category/${slug}`,
	resource: (slug: string) => `/patient-resources/${slug}`,
	resources: "/patient-resources",
	privacy: "/privacy-policy",
	terms: "/terms-of-use",
	accessibility: "/accessibility",
	sitemap: "/sitemap",
	thankYou: "/thank-you",
};

/** "What to expect at your first visit" (Services hub). */
export const firstVisitSteps = [
	{ t: "We listen first", d: "Commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla. Pariatur excepteur sint occaecat cupidatat non proident sunt in culpa. Qui officia deserunt." },
	{ t: "We test thoroughly", d: "Mollit anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci. A odio nullam varius turpis et commodo pharetra est eros bibendum. Elit nec luctus magna felis sollicitudin mauris." },
	{ t: "We explain your results", d: "Integer in mauris eu nibh euismod gravida praesent blandit. Odio eu enim pellentesque sed dapibus est sed lacinia sapien vel tellus lorem. Ipsum dolor sit amet consectetur adipiscing elit sed." },
	{ t: "We plan next steps together", d: "Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex. Ea commodo consequat duis aute irure." },
];

/** Hearing aid styles (Hearing aids hub). The drawings live in StyleIllustration.astro. */
export const hearingAidStyles = [
	{ k: "ric", t: "Receiver-in-canal (RIC)", alt: "Illustration: a small case behind the ear with a thin wire to a speaker in the ear canal", d: "Cupidatat non proident sunt in culpa qui officia deserunt mollit anim. Id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis. Et commodo pharetra est." },
	{ k: "bte", t: "Behind-the-ear (BTE)", alt: "Illustration: a larger case behind the ear with a tube to an earmold", d: "Eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu. Nibh euismod gravida praesent blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien vel tellus." },
	{ k: "ite", t: "In-the-ear (ITE)", alt: "Illustration: a custom shell filling the outer bowl of the ear", d: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do. Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam. Quis nostrud exercitation ullamco laboris nisi." },
	{ k: "cic", t: "Completely-in-canal (CIC)", alt: "Illustration: a tiny device sitting deep in the ear canal", d: "Ut aliquip ex ea commodo consequat duis aute irure dolor in. Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat. Non proident sunt in." },
] as const;

/** Brand page content, one record per brand. Brands without their own list get placeholder lines. */
export type Model = { n: string; d: string; f?: string[] };
export type BrandDetail = { lines: { t: string; models: Model[] }[]; accessories: string[]; older: string[] };
export const brandDetails: Record<string, BrandDetail> = {
	phonak: {
		lines: [
			{
				t: "Audéo EON Line",
				models: [
					{ n: "Audéo EON R", d: "Ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit. Esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat. Non proident sunt in culpa qui officia deserunt mollit anim id est laborum curabitur pretium. Tincidunt lacus nulla gravida orci a odio nullam varius.", f: ["Mauris integer in mauris eu nibh euismod gravida.", "Praesent blandit odio eu enim pellentesque sed dapibus est.", "Sed lacinia sapien vel tellus lorem ipsum."] },
					{ n: "Audéo EON Sphere", d: "Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut. Labore et dolore magna aliqua ut enim ad minim veniam quis. Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.", f: ["Lacus nulla gravida orci a odio nullam varius.", "Turpis et commodo pharetra est eros bibendum elit nec luctus."] },
					{ n: "CROS EON R", d: "Magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida praesent. Blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien. Vel tellus lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt." },
				],
			},
			{
				t: "Infinio Line",
				models: [
					{ n: "Audéo Infinio", d: "Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit. In voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim." },
					{ n: "Virto R Infinio", d: "Pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis. Et commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in. Mauris eu nibh euismod gravida praesent blandit odio eu." },
					{ n: "CROS Infinio", d: "Enim ad minim veniam quis nostrud exercitation ullamco laboris nisi. Ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate. Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat." },
				],
			},
			{
				t: "Lumity Line",
				models: [
					{ n: "Audéo Lumity", d: "Orci a odio nullam varius turpis et commodo pharetra. Est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris. Eu nibh euismod gravida praesent blandit odio eu enim pellentesque sed dapibus est sed lacinia sapien vel." },
					{ n: "Naída Lumity", d: "Consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut. Aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit." },
					{ n: "Sky Lumity", d: "Anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio. Nullam varius turpis et commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer." },
					{ n: "Phonak Slim", d: "Enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo. Consequat duis aute irure dolor in reprehenderit in voluptate. Velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non." },
				],
			},
		],
		accessories: ["Roger On", "TV Connector", "PartnerMic", "Charger Case Go", "Phonak Remote Mic"],
		older: ["Audéo Paradise", "Naída Paradise", "Audéo Marvel", "Bolero Marvel", "Virto Marvel"],
	},
};
export const genericBrandDetails = (name: string): BrandDetail => ({
	lines: [
		{
			t: "Premium line",
			models: [
				{ n: `${name} premium rechargeable`, d: "Ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit. Esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat. Non proident sunt in culpa qui officia deserunt mollit anim id est laborum.", f: ["Mauris integer in mauris eu nibh euismod gravida.", "Praesent blandit odio eu enim pellentesque sed dapibus est."] },
				{ n: `${name} premium custom`, d: "Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut. Labore et dolore magna aliqua ut enim ad minim veniam quis. Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
			],
		},
		{ t: "Essential line", models: [{ n: `${name} essential`, d: "Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit. In voluptate velit esse cillum dolore eu fugiat nulla pariatur." }] },
	],
	accessories: ["TV streamer", "Partner microphone", "Charging case", "Remote control"],
	older: [`Earlier ${name} rechargeable models`, `Earlier ${name} custom models`],
});
export const brandFaq = (name: string) => [
	{ q: `Are ${name} hearing aids rechargeable?`, a: "Nulla pariatur excepteur sint occaecat cupidatat non proident sunt in. Culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nulla. Gravida orci a odio nullam varius turpis et commodo pharetra est eros." },
	{ q: `Do ${name} hearing aids work with my phone?`, a: "Enim pellentesque sed dapibus est sed lacinia sapien vel. Tellus lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor. Incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris." },
	{ q: `Which ${name} model is right for me?`, a: "Cupidatat non proident sunt in culpa qui officia deserunt mollit anim. Id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis. Et commodo pharetra est eros bibendum elit nec luctus." },
	{ q: `Can you repair my older ${name} hearing aids?`, a: "Eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam. Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
];

/** About page. */
export const milestones = [
	{ y: "1990", t: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore." },
	{ y: "2004", t: "Magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea." },
	{ y: "2012", t: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat." },
	{ y: "2021", t: "Cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum." },
];
export const values = [
	{ icon: "chat", t: "Time to listen", d: "Nibh euismod gravida praesent blandit odio eu enim pellentesque. Sed dapibus est sed lacinia sapien vel tellus lorem ipsum dolor." },
	{ icon: "checkCircle", t: "Clear answers", d: "Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut. Enim ad minim." },
	{ icon: "refresh", t: "Care that continues", d: "Veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis. Aute irure dolor in reprehenderit in." },
	{ icon: "pin2", t: "Rooted in Riverside", d: "Voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint. Occaecat cupidatat non proident sunt in culpa qui officia." },
] as const;
