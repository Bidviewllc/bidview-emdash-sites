// RK Westlake location page (/locations/westlake): Angie Schultz's Draftium
// wording, in her order (copied 2026-12-21).
import type { LocationPage } from "./types";

const page: LocationPage = {
	title: "Audiologists & Hearing Aids in Westlake",
	h1: "Audiologists & Hearing Aids in Westlake",
	headline: "Everything but the drive.",
	sub: "Full-service audiology in The Schoolyard—next door to Eanes Elementary, off Bee Cave Road.",
	hero: { src: "/assets/rk/photos/gn-cafe-coffee.jpg", alt: "A woman in a light jacket sipping coffee in a sunlit café." },
	heroPos: "50% 25%",
	band: { text: "Here for Lyric? You're in the right place. Dr. Villarreal is happy to help.", button: "Lyric Hearing Aids", href: "/lyric-hearing-aid" },
	opening: {
		heading: "You get your eyes checked. Your teeth. Perhaps your skin. Somewhere along the way, did ears fall off the list?",
		paras: [
			"Until... something shifted.",
			"Voices are getting muddy in restaurants. A ringing showed up that won't leave. An ear won't clear no matter what you do. Or maybe it's a new awareness—you'd simply like a baseline to measure against last year, and monitor again next year.",
		],
		last: "All are perfect reasons to swing by for a visit.",
	},
	services: {
		heading: "Whatever you need, we can help.",
		note: "These are the most common reasons people call.",
		items: [
			{ slug: "hearing-loss", label: "Hearing Loss" },
			{ slug: "ear-cleanings", label: "Ear Cleaning" },
			{ slug: "tinnitus", label: "Tinnitus" },
			{ slug: "hearing-devices", label: "Hearing Devices: Fittings & Service" },
			{ slug: "annual-hearing-exam", label: "Annual Hearing Exam" },
			{ slug: "in-ear-monitors", label: "In-Ear Monitors for Musicians" },
			{ slug: "hearing-protection", label: "Hearing Protection" },
		],
	},
	lead: {
		provider: "victoria-villarreal",
		heading: "Welcome, I'm Dr.\nVictoria Villarreal.",
		paras: [
			"Most patients call me Dr. V, and I lead our Westlake office.",
			"What I've learned over the years is that hearing was never really about sound. It's about everything sound is attached to—people, places, music. Two people can walk in with similar test results and completely different lives. So I consider it my responsibility to go beyond your biology to understand your world.",
			"Only then can I recommend the right solution for you.",
		],
		moreLabel: "More About Dr. V",
	},
	today: {
		heading: "We can probably see you today.",
		text: "If you're ready to take care of what's bothering you, call us. We hold room for same-day appointments.",
	},
	faq: {
		heading: "In case you're wondering...",
		items: [
			{ q: "How do I find you?", a: "We're in The Schoolyard on Bee Cave Road, next door to Eanes Elementary, just east of Camp Craft Rd. Look for Building A, Suite A102." },
			{ q: "Is parking easy?", a: "Yes. Free surface parking on-site with no time limit, plus accessible spaces in the garage. Park on any side and come through the courtyard." },
			{ q: "Can I come in today?", a: "Often, yes. Give us a call at {phone_westlake} during office hours. A real person will answer and let you know what's available today." },
			{ q: "Who will I see?", a: "Dr. Victoria Villarreal leads our Westlake office, so you'll most likely see her. If another provider can see you sooner, we'll offer that too." },
			{ q: "Do you take insurance?", a: "We're a private pay clinic and do not take insurance. However, we'll verify your benefits at no charge, so you can make informed decisions." },
			{ q: "What should I bring?", a: "Bring your medication list and hearing devices you wear (even ones we didn't fit). If you're new to us and have a recent hearing test, bring it along too." },
		],
	},
	ask: {
		heading: "Have another question? Just ask.",
		text: "Call us at {phone_westlake} or [send a note](/contact#ask) about anything, and we'll get back to you within one business day.",
	},
	close: { lead: "Because there's so much in this life to tune into.", beat: "Let's make sure you don't miss a beat" },
};
export default page;
