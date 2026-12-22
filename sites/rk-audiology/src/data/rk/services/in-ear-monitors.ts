// /services/in-ear-monitors: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
// The three numbers ("x,000+", "Less than .0x%", "xx") are Angie's placeholders.
import { B, L, type ServicePage } from "./types";

const page: ServicePage = {
	description: `To get an in-ear monitor you can trust, you need an impeccable impression. Impressions are $185.`,
	hero: {
		label: `In-Ear Monitors in Austin`,
		heading: `Sealed tight, all night.`,
		photo: { src: "/assets/rk/photos/gn-tattoo-guitar.jpg", alt: "A man with tattooed arms holding a guitar, a hearing device behind his ear." },
		pos: "50% 40%",
	},
	intro: {
		heading: `Distracted?`,
		text: `If you're thinking about your in-ear monitor on stage, it's not doing its job.`,
	},
	points: {
		heading: `A flawless impression\nmeans you forget it's there.`,
		text: `So we sweat the millimeters and the bends, the ridges, the angles...`,
		stats: [
			{ value: `x,000+`, label: `Impressions taken` },
			{ value: `Less than .0x%`, label: `Rejected by the lab` },
			{ value: `xx`, label: `States musicians have traveled from` },
		],
		buttons: [B.book, B.newPatients],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `To get an in-ear monitor you can trust, you need an impeccable impression.`,
		heading: `Impressions are\nhalf science, half art.`,
		text: `The science is in the best practices, and we follow them. The art is knowing when circumstances require a judgment call: when deep enough turns into too deep, when the silicone is set before the timer says so, or when an impression that looks fine isn't.

It's the part that took us decades to figure out.`,
		buttons: [B.book, { label: "See Pricing", href: L.pricingHere, ghost: true }],
	},
	quotes: true,
	steps: {
		label: `What to Expect`,
		heading: `It'll take about 40 minutes.`,
		items: [
			{ title: `The Clean`, text: `We look before we start the impression. With a video otoscope, we both see what's in your ear. If we find wax in the way, out it comes with the Earigator™ (it feels amazing!)—no extra charge.` },
			{ title: `The Impression`, text: `We do two sets since so much detail is required. Silicone goes in past the second bend, where the seal actually forms. We do this process with your jaw held open so it sets around your canal the way it sits when you're working. Then it comes out, and we read it—depth, surface, and whether it caught everything it needed to.` },
			{ title: `The Assist`, text: `Every lab has its own specific requirements. We know them, and we don't send anything that won't clear. Along with the impression goes a full brief: cartilage firmness, canal width, symmetry, and jaw dynamics.` },
		],
		after: `That's our part. If you're in town when they arrive, bring them by—we'll check the fit, show you the best way to get them in and out, and teach you how to care for them.`,
		buttons: [B.book, B.faq],
	},
	features: [
		{
			id: "on-file",
			heading: `Keep your\nears on file.`,
			text: `Silicone is still the most accurate impression, so that's what we use. Then, we digitally preserve it.

We use the industry's latest 3D technology to "keep your ears on file," down to the micron. So if you ever need to change labs, replace a lost monitor, or order a backup set, you don't have to come back in. We just send the file.`,
			buttons: [B.book],
		},
		{
			id: "labs",
			heading: `Here are the labs we work with most often.`,
			slots: ["Lab logos to come"],
		},
		{
			id: "on-site",
			heading: `Crazy schedule?`,
			lead: `We'll come to you.`,
			text: `Getting all your band members into a chair on a tour day isn't realistic, so we don't ask. Venue, hotel, or studio, we bring the equipment to you for one flat fee on top of impressions.`,
			prices: [
				{ name: `1-4 people`, price: `$350 + impressions` },
				{ name: `5-10 people`, price: `$500 + impressions` },
				{ name: `11+ people`, price: `$650 + impressions` },
			],
			buttons: [{ label: "Just Ask", href: L.ask }],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much do\nimpressions cost?`,
		big: `Impressions are $185.`,
		text: `That includes two full sets, the video otoscopy before we start, and wax removal if there's any in the way. If you order your monitors through us, it also covers the fitting visit when they arrive. The monitors themselves come from your lab and are priced separately.`,
	},
	faq: [
		{
			heading: `You may still be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{ q: `Why are impressions cheaper somewhere else?`, a: `Some places charge $50 to $150 for a set for impressions. We charge $185, which covers two full sets, video otoscopy, wax removal if needed, and the time it takes to get impressions that clear the lab the first time. We also include a fitting appointment, if you're in town to come back for it.` },
				{ q: `The impression costs extra? I thought it was included.`, a: `Yes, and this comes up a lot. The monitors and impressions are separate purchases from two different businesses—your lab builds the monitors, and an audiologist takes the impressions.` },
				{ q: `How can I pay?`, a: `We take all major credit cards, Google Wallet, Apple Pay, and CareCredit, which lets you spread the cost over time.` },
				{ q: `What's the cost if I need wax to be removed first?`, a: `Usually, ear cleaning costs nothing. We clean during the impression appointment as needed, no extra charge. If an ear is completely impacted, there may be $125 cleaning charge.` },
				{ q: `When will I have to pay for this again?`, a: `We recommend new impressions every three years. Between now and then, if your fit is good and nothing's changed, new monitors can be built from the digital scan of your ears on file.` },
				{ q: `Is getting customs worth it versus universals?`, a: `Universals run $50 to $1,500, and they're a good choice for many people. They're built to fit an average ear, though, and no ear is average. So the seal is approximate—maybe good at first, but worse after three songs when your jaw's been moving. That's when they can become a distraction, or you pull them out entirely.` },
				{ q: `I've had impressions rejected. Will yours be?`, a: `We can't promise a lab will never send something back. What we can tell you is that it's incredibly rare with our impressions and we know what each lab wants before we start—depth, material, how much of the outer ear they need. If one ever does come back, we'll take new impressions at no charge.` },
				{ q: `I don't have a lab. Can you order my in-ear monitors, too?`, a: `Yes, we can order your monitors. We'll go through the options with you—which lab, how many drivers, and what you want on the faceplate, whether that's your band's logo, a color, or something fun and flashy. We place the order, the monitors come back to us, and you come in for a fitting. Ordered through us, a set runs $500 to $3,000 depending on the lab and how you build them.` },
				{ q: `If I order from you, do you do a fitting appointment?`, a: `Yes, and the fitting fee is included. We check the seal and take a real-ear measurement to show what's actually reaching your eardrum. Then, we cover the practical part—getting them in and out, keeping them clean, and how to work with your sound engineer.` },
				{ q: `What if I want to test the monitors I already have?`, a: `Bring them in. A real-ear measurement shows what your monitors are actually delivering to your eardrum, which isn't always what it seems like on the stage. Musicians have driven a long way for this.` },
				{ q: `Can you come to us to do impressions?`, a: `Yes, we can come to your venue, hotel, or studio. There's a flat fee on top of impressions based on how many people we're seeing: $350 for one to four, $500 for five to ten, and $650 for eleven or more. Managers book this for whole bands, and we'll see engineers and crew in the same visit.` },
				// "How far will you travel, and how much notice do you need?" is left out: Angie's answer is "[Ask Janet]".
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `Can't wait to see you out there.`,
		beat: `We were fans first. Getting to be a tiny part of what makes Austin so... Austin is the best part of this job.`,
		long: "beat",
		buttons: [B.book, B.fullPricing],
	},
};
export default page;
