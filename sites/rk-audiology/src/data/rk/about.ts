// About page (/about): text, the values list and the hero photo, with Angie
// Schultz's Draftium wording as the starting values (copied 2026-12-21).
// Office addresses and phones come from the practice data (Locations); only the
// office headings and hours lines are page fields here.
// *Words* in asterisks are italic; [words](/link) is a link; a line break stays one.
import { line, para, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-reading-earrings.jpg", alt: "A woman wearing earrings, reading a book." },
	text: [
		line("about_label", "Hero – Label", "About Our Practice"),
		line("about_display", "Hero – Headline (the page's H1)", "This isn't how audiology usually works."),
		line("about_founders_caption", "Opening – Founders photo caption", "Paula Rivers and Janet Krueger,\nFounders and Audiologists"),
		para(
			"about_opening_text",
			"Opening – Text",
			"The R in RK represents one of our founding audiologists, Paula Rivers, and the K represents the other, Janet Krueger. They opened RK Audiology in 2011 on one belief: good hearing care is as much about the person as it is about their ears.\n\nThere are eight of us now, across two offices, who believe the same: that serving you well starts with knowing you well. So we take time to understand what you do all day, who you're trying to hear, and what sounds fill your life with meaning and joy.\n\nJanet and Paula are still here; this just isn't their practice alone anymore. It's ours, a team wholeheartedly devoted to your hearing, and everything that rides on it.",
		),
		line("about_got_here_label", "Our story – Label", "How We Got Here"),
		para(
			"about_got_here_text",
			"Our story – Text",
			"We started RK from scratch in 2011—a local, independent practice in South Austin. Our first clients were a team of sign language interpreters who needed custom in-ear monitors for Austin City Limits.\n\nWe grew from those grassroots beginnings, meeting musicians and sound engineers early in their careers who already knew what their ears were worth. They'd watched their idols develop hearing loss and tinnitus after years of performing without adequate protection, and wanted something different for themselves.\n\nFrom there we expanded, and today we offer the full range of hearing healthcare in a comfortable, professional setting. We're still independently owned, which means what we recommend has only ever depended on what we learn about you.\n\nWe stay current on the latest research and development in hearing technology, and RK has been a beta test site for several emerging products. We also partner with the University of Texas at Austin as an off-site clinic for students pursuing their clinical doctorate in audiology (AuD).\n\nWe adore being part of the greater Austin community, supporting local theatres, radio stations, orchestras, and music venues. Today you'll find us in both South Austin and Westlake, ready to help with whatever brought you here.",
		),
		line("about_offices_heading", "Offices – Headline", "Come see us in Westlake or South Austin."),
		line("about_westlake_name", "Offices – RK Westlake heading", "RK Audiology Westlake"),
		line("about_westlake_hours", "Offices – RK Westlake hours", "Hours: Monday–Thursday, 9:00 a.m. – 5:00 p.m., and Friday, 9:00 a.m. - 12:00 p.m."),
		line("about_south_name", "Offices – RK South Austin heading", "RK South Austin"),
		line("about_south_hours", "Offices – RK South Austin hours", "Hours: Monday–Thursday, 9:00 a.m. – 5:00 p.m."),
		line("about_values_lead", "Values – Headline", "At both locations, you'll find a team that embodies our values."),
		line("about_swan_heading", "Swan Songs – Headline", "One way we give back."),
		para(
			"about_swan_text",
			"Swan Songs – Text (the link at the end goes to Swan Songs)",
			"There's an Austin nonprofit called Swan Songs, and we've supported it since the year we opened. When someone is nearing the end of their life, their family names the music that means the most to them, and Swan Songs sends a musician to play it—free to the family.\n\nThe musicians get paid, too, and we spend time with these same musicians, protecting the hearing they make a living with. Comfort at the end of a life, and a living for the people who provide it—it's no surprise this is the first place our support goes. [Learn more about Swan Songs.](#todo-swan-songs)",
		),
		line("about_people_heading", "People – Headline", "We'd like you to meet... everybody."),
		para("about_people_text", "People – Text", "Some of us do the testing, some do the fitting, and some of us order the parts and answer the phones.\nAll of us have the authority to take care of you the best we know how, and each of us intends to."),
		line("about_invite_heading", "Invitation – Headline", "Our invitation stands."),
		para("about_invite_text", "Invitation – Text", "There's a chair here for you whenever you want it. We'll take our time with your ears and with you, and find the answer that fits both. Eager to meet you!"),
	],
	lists: [
		{
			after: "about_values_lead",
			field: "about_values",
			label: "Values – Tiles",
			sub: [{ slug: "t", label: "Value" }, { slug: "d", label: "Text", type: "text" }],
			default: [
				{ t: "Humane", d: "Every patient has a whole life outside our walls, and what happens in here changes it. We never lose sight of that." },
				{ t: "Humble", d: "We care more about getting it right than about being the one who got it right. Your outcome is the only score." },
				{ t: "Hungry", d: "The field keeps moving, and so do we. When the usual approach doesn't fit you, we go looking for the one that will." },
			],
		},
	],
};
export default page;
