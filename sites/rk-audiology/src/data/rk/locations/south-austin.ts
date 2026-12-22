// RK South Austin location page (/locations/south-austin): Angie Schultz's
// Draftium wording, in her order (copied 2026-12-21).
import type { LocationPage } from "./types";

const page: LocationPage = {
	title: "Audiologists & Hearing Aids in South Austin",
	h1: "Audiologists & Hearing Aids in South Austin",
	headline: "Let's look after those ears.",
	sub: "Full-service audiology at Rivertree on Menchaca—just a half mile north of Dan's Hamburgers.",
	hero: { src: "/assets/rk/photos/gn-camera-street.jpg", alt: "A man holding a camera on a city street, with ear cuffs on his ear." },
	heroPos: "50% 30%",
	band: { text: "Here for Lenire? Dr. Tony's the guy you want for the job.", button: "Lenire for Tinnitus", href: "/lenire-tinnitus-treatment" },
	opening: {
		heading: "Austin's loud, just the way we like it.",
		paras: [
			"So maybe you're coming to us to stay ahead of it (monitors that actually fit, or plugs that cut the volume without wrecking the sound). Or maybe you're reaching out because something already shifted (a ringing you can't shake, or a bar that feels a lot louder than it used to).",
		],
		last: "Any of it's worth a visit. We're glad to help.",
	},
	services: {
		heading: "Whatever your ears need, call us.",
		note: "These are the things that bring our neighbors in most often.",
		items: [
			{ slug: "in-ear-monitors", label: "In-Ear Monitors" },
			{ slug: "hearing-protection", label: "Hearing Protection" },
			{ slug: "ear-cleanings", label: "Ear Cleaning" },
			{ slug: "hearing-loss", label: "Hearing Loss" },
			{ slug: "hearing-devices", label: "Hearing Devices" },
			{ slug: "annual-hearing-exam", label: "Annual Exam" },
			{ slug: "tinnitus", label: "Tinnitus" },
		],
	},
	lead: {
		provider: "tony-milesi",
		heading: "Hey there, I'm\nDr. Tony Milesi.",
		paras: [
			"Everyone just calls me Tony, and I lead our South Austin office.",
			"Here's how I see it: hearing was never really about sound. It's about everything sound is attached to—your work, your people, the music you can't imagine missing. Two people can walk in with a similar audiogram and walk out needing completely different things. So I consider it my responsibility to learn your world before I recommend anything for it.",
			"Then we find what actually fits.",
		],
		moreLabel: "More About Dr. Tony",
	},
	today: {
		heading: "Come on by today, really.",
		text: "If today's the day, call us. We hold room in the schedule for same-day appointments.",
	},
	faq: {
		heading: "In case you're wondering...",
		items: [
			{ q: "How do I find you?", a: "We're in the Rivertree condos on Menchaca, between KidWorks and The Grove Apartments. Coming from the south, we're just past Dan's." },
			{ q: "Is parking easy?", a: "Yes. There's a lot right out front, and you can park in any spot. We're at street level in the building closest to Menchaca—the one marked 3625." },
			{ q: "Can I come in today?", a: "Often, yes. Give us a call at {phone_south} during office hours. A real person will answer and tell you what's open today." },
			{ q: "Who will I see?", a: "Dr. Tony leads our South Austin office, so probably him. Our other providers move between locations, so you may meet a few of us over the years." },
			{ q: "Do you take my insurance?", a: "We'll find out for you at no charge. Send us your information, and we'll tell you exactly what your plan covers before you book." },
			{ q: "What should I bring?", a: "Your insurance card, a list of any medications, and any hearing devices you already own. Musicians, bring your instrument if it helps." },
		],
	},
	ask: {
		heading: "Have another question? Just ask.",
		text: "Call us at {phone_south} or [send a note](/contact#ask) about anything, and we'll get back to you within one business day.",
	},
	close: { lead: "Because there's so much in this life to tune into.", beat: "Let's make sure you don't miss a beat" },
};
export default page;
