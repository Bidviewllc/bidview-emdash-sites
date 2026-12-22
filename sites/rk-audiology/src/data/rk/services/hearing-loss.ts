// /services/hearing-loss: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, L, type ServicePage } from "./types";

const page: ServicePage = {
	description: `Most practices are tied to one manufacturer, which means you are too. We offer options from all brands to fit your hearing, life, and budget.`,
	hero: {
		label: `Hearing Loss & Hearing Devices in Austin`,
		heading: `Hearing so good,\nyou forget you're doing it.`,
		note: `What would hearing aids cost you if you need them?`,
		photo: { src: "/assets/rk/photos/gn-hoop-earrings.jpg", alt: "A woman with red hair and large hoop earrings looking down, a hearing device behind her ear." },
		pos: "50% 30%",
		buttons: [{ label: "Get an Estimate", href: L.estimate }],
	},
	intro: {
		heading: `Something has shifted.`,
		text: `You're asking people to repeat themselves, reading lips, laughing a beat longer to catch the joke. It's exhausting, living a half-step behind every conversation and scrambling just to catch up.

Still, you hesitate to reach out for help. What if you end up like other people you know? The ones with a big-ticket hearing aid in a drawer, too clunky, screechy, or itchy to wear.`,
	},
	points: {
		heading: `The fix? Better hearing care.`,
		tiles: [
			{ title: `The Device for Your Ear`, text: `Most practices are tied to one manufacturer, which means you are too. We offer options from all brands to fit your hearing, life, and budget.` },
			{ title: `A Crystal Clean Canal`, text: `Even a little wax can block sound before a device works. So we start every fitting with soothing Earigation—a warm, spa-like experience.` },
			{ title: `A Fit You Won't Notice`, text: `Nine out of ten practices skip real-ear measurement. We measure everything (literally), so you get a device you forget you're wearing.` },
		],
		buttons: [B.consult, B.estimate],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `Our patients often say there's something different about RK, something they can't quite put their finger on. We think it's this:`,
		heading: `We treat the human behind the hearing test.`,
		text: `A hearing test is only data. It can't tell us which conversations you miss or what would make a device feel easy for you. So we ask, and we listen carefully, because we understand what's really at stake.

Our goal is that you never feel processed. Instead, you feel known.`,
		buttons: [B.consult, B.estimate],
	},
	quotes: true,
	steps: {
		heading: `Here's how we figure\nout exactly what you need.`,
		items: [
			{ tag: `First Visit (Optional)`, optional: true, title: `Free Consultation`, text: `If you're on the fence, start here. We offer a free, no-pressure conversation to meet us, ask anything, and figure out whether a full, paid evaluation makes sense for you. With 60 minutes, we can take our time and really make sure we're a great fit.` },
			{ tag: `Evaluation Visit`, group: "evaluation", title: `Comprehensive Evaluation`, text: `This evaluation begins with getting to know you—your work, your hobbies, the rooms where you most want to hear. Then, we look inside your ears on the monitor, clear any wax, and test how you hear across every pitch, in quiet and in the noisy environments that give you trouble. In about 75 minutes, you'll have a clear baseline and understand your hearing better than ever.` },
			{ tag: `Evaluation Visit`, group: "evaluation", title: `Honest Recommendation`, text: `With a complete picture in front of us, we make sense of it together. You'll understand what each of your results means, what your options are, and which one we'd recommend—and why. You'll have plenty of time to ask questions and talk over your considerations with your loved ones.` },
			{ tag: `Evaluation Visit`, group: "evaluation", title: `Device Selection (if needed)`, text: `Since we answer to you and not a manufacturer, we fit all the major brands. We match the device to your hearing profile, your daily life, and your budget—and if you walked in with a brand in mind, we'll weigh it right alongside the rest. We guarantee to find you the best possible solution, from every option available.` },
			{
				tag: `Fitting Visit`,
				title: `Precise Fitting`,
				text: `Here's the step that, unfortunately, nine out of ten practices skip. With real-ear measurement, we measure the sound actually reaching your eardrum and program your device to your specific ear. Then, we make sure it sits comfortably and securely. We test it in the environments most relevant to you, and you can walk out wearing it to try in your real life for a few days.`,
				note: `**Prefer not to wait?**\nWe can often do your fitting during your evaluation visit or even send you home with a demo to try before you decide. Just ask.`,
			},
			{ tag: `Follow-Up Visit`, title: `Check & Fine-Tune`, text: `A great fit takes a little living with it. So you'll come back in 1-2 weeks to tell us how it's working. We'll re-run your measurements, fine-tune the settings, and adjust anything that isn't perfect. We'll also make sure you're confident with day-to-day uses, like streaming to your phone, cleaning, and everything in between.` },
			{ tag: `Ongoing Care`, title: `Maintenance, Cleaning & Support`, text: `We don't disappear after the fitting. We're here for routine cleanings and checks, adjustments as your hearing shifts, repairs, and an annual evaluation to keep you current (no matter which brand you wear or where you bought it).` },
		],
		after: `Whenever you visit, we know you're taking time out of your day to be here. We work efficiently and do as much as we can in a single visit, so there's no reason to come back unnecessarily.`,
		buttons: [B.consult, B.faq],
	},
	features: [
		{
			id: "lyric",
			heading: `Have you met Lyric?`,
			lead: `It's the best advancement we've seen.`,
			text: `Lyric is a hearing device placed just inside your ear canal, so it disappears completely. Our patients say they forget they're wearing it for months at a time!`,
			ticks: [`100% invisible`, `No batteries, no daily handling`, `Worn around the clock, even in the shower`],
			buttons: [B.consult, { label: "About Lyric", href: "/lyric-hearing-aid", ghost: true }],
			after: `While Lyric is undeniably a fan-favorite, we fit every major brand.`,
		},
		{
			id: "new-releases",
			heading: `Just released.`,
			text: `Hearing technology never stops evolving—and because we fit every brand, neither do your options. These devices just dropped:`,
			links: [
				{ label: "New Release Name", href: "#todo-new-release" },
				{ label: "New Release Name", href: "#todo-new-release" },
				{ label: "New Release Name", href: "#todo-new-release" },
				{ label: "New Release Name", href: "#todo-new-release" },
			],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much do\nhearing aids cost?`,
		text: `Your first investment is a comprehensive hearing evaluation, $185.

If hearing technology turns out to be the right path for you, our hearing device packages run $4,500 to $7,200. That includes the devices, the fitting with the real-ear measurement, and three years of coverage: the manufacturer's warranty on the devices, plus everything on our end—follow-up visits, adjustments, your annual evaluation, repairs, supplies, and a loaner set if yours ever need service.

Where you land in that range depends on the technology and features. We'll never, ever recommend more than you need.`,
		buttons: [{ label: "Get an Estimate", href: L.estimate }, B.fullPricing],
	},
	faq: [
		{
			heading: `You may also be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{ q: `Will insurance cover this?`, a: `Every plan is different, so we check for you before you commit to anything. Some policies cover part of the cost of hearing care or devices; many don't. Either way, we'll verify your benefits up front so there are no surprises, and we'll always work to find an option that fits your budget.` },
				{
					q: `Isn't it cheaper to just go to a big-box store?`,
					a: `Up front, sometimes. For a standard hearing loss, it can work.

What you trade is choice. Those retailers carry a handful of house-labeled brands rather than the full manufacturer lineup, so the shortlist is set before anyone looks in your ears. Their programming software is restricted too—certain features aren't available to whoever's fitting you, even on devices that support them. If your hearing is complicated, or your needs change over time, you'll find the edges of what they can do.

Already bought elsewhere? It's truly no problem—we'll help you make the most of it. We do this all the time.`,
				},
				{ q: `How do I know if I'm ready to come in?`, a: `There's no bar you have to clear. We actually recommend everyone get a hearing evaluation each year. It establishes your baseline so any future change is easy to spot, just like tracking your vision or your teeth. So if you've been wondering, or you simply haven't had yours checked lately, you're ready.` },
				{ q: `At what age should I start getting my hearing checked?`, a: `Younger than you'd think. Between concerts, headphones, and everyday noise, hearing can shift decades before "old age" ever enters the picture—and in Austin, we see it constantly. Most of us got our hearing checked every year in school for good reason. We'd love to help you pick that habit back up.` },
				{
					q: `Do I need a physician referral?`,
					a: `Nope. You can book directly with us. In fact, for most hearing concerns, an audiologist is the right first stop, not a second step after the ENT.

If you start at an ENT, they'll usually send you for a hearing test anyway. If you come to us first and we find something that needs medical attention, we'll refer you to a trusted ENT.`,
				},
				{
					q: `What styles of hearing devices are there?`,
					a: `Quite a few, and part of our job is matching the style to you. Broadly, there are behind-the-ear devices (small, discreet, and the most popular), custom in-the-ear devices molded from impressions of your ear, and extended-wear options, like Lyric, that stay in and out of sight for months. Size and style depend on your degree of hearing loss and the features you want; we'll sort through it together.

[See all the styles and technology we offer →](/hearing-aids)`,
				},
				{
					q: `What brands do you carry?`,
					a: `All the major ones: Oticon, Phonak, ReSound, Signia, Sonic, Starkey, Widex, and Lyric. Because we're independent, we're free to recommend whatever genuinely fits you best instead of pushing a single line. Already have a brand in mind? We're glad to work with it.

[Explore the brands we carry →](/hearing-aids)`,
				},
				{
					q: `I already have hearing aids—can you help me?`,
					a: `Absolutely—and we see this all the time. If your current devices never fit right, sit unused in a drawer, or just aren't doing what you hoped, bring them in. We reprogram, adjust, service, and repair every major brand, no matter where you bought them.

Often, a proper fitting with real-ear measurement is all it takes to turn a frustrating device into one you actually want to wear.`,
				},
				{
					q: `Do I need one device or two?`,
					a: `That's a your-ears question, and we'll get to the bottom of it. One device is right when only one ear needs help. When both do, two usually deliver noticeably better results—clearer speech in noisy rooms, a natural sense of direction, and balanced sound. An unaided ear with hearing loss can actually lose sharpness over time.

Either way, we recommend only what you genuinely need.`,
				},
				{ q: `Can I try before I buy?`, a: `Absolutely. You can usually leave wearing a demo and try it out in your everyday life for a few days—no commitment. Not many practices offer this, but we'd rather you experience how a device sounds in your own world than decide in a quiet office. Just ask, and we'll set you up.` },
				{ q: `Is same-day fitting available?`, a: `Often, yes. If you're ready and want to get started, give us a call—we'll do our best to fit you in and send you out wearing hearing devices the same day, even if it's your first visit.` },
				{
					q: `How do I care for my devices?`,
					a: `We walk you through all of it at your fitting, so you'll leave confident. Most care is quick: a daily wipe, keeping them dry, and changing wax guards as needed. Whenever you need a refresher: cleaning, phone pairing, or fixing a common hiccup—our care guide has you covered, brand by brand.

[Visit our Hearing Aid Care guide →](/hearing-aid-care)`,
				},
				{ q: `Do you offer Auracast?`, a: `Yes—it's one of the developments we're most excited about. Auracast is new Bluetooth technology that lets your hearing devices connect straight to public sound systems, like a TV in a waiting room or a speaker at the airport, at a volume that's right for you. Availability depends on the venue and your devices, both of which are expanding fast. We'll help you make the most of it as it becomes available.` },
				{
					q: `Is it really worth the investment?`,
					a: `Devices last three to five years, so the low end of our range comes out around $75 to $125 a month—with three years of care included.

**Waiting may cost you more in other ways.**

Hearing is a skill, and your brain gets out of practice at the parts it stops using. When you finally do get devices, there's an adjustment period—your brain relearning sounds it hasn't processed in years. When you wait longer, that period gets longer. The research goes further, into cognitive load and dementia risk.

There is one real risk, and it happens all the time: spending the money on devices and having them end up in a drawer. The truth is, that's almost never the device's fault—it's care that's too limited to get the fit and programming right, which is why we build three years of it into the price.

If you're not sure, come in for the no-charge consultation. It's sixty minutes, and there's no pressure or obligation to book anything afterward.`,
				},
			],
			buttons: [B.consult, B.ask],
		},
	],
	close: {
		lead: `Because the research doesn't lie. Beyond frustration, untreated hearing loss is tied to social isolation, faster cognitive decline, and deteriorating balance.`,
		beat: `Let's get ahead of it all—now.`,
		long: "lead",
		buttons: [B.consult, B.estimate],
	},
};
export default page;
