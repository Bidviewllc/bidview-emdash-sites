// /services/hearing-protection: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, L, type ServicePage } from "./types";

const page: ServicePage = {
	description: `Custom does what foam can't. Most people spend between $300 and $350.`,
	hero: {
		label: `Custom Earplugs & Hearing Protection in Austin`,
		heading: `Sound, on your terms.`,
		note: `Looking for in-ear monitors? That's over here.`,
		photo: { src: "/assets/rk/photos/gn-earplugs.jpg", alt: "A woman in profile while another person places a custom earplug in her ear." },
		pos: "50% 40%",
		buttons: [{ label: "More About IEM", href: "/services/in-ear-monitors" }],
	},
	intro: {
		text: `Foam plugs have one setting: everything muddled. Add the itch that eventually sets in, and in your pocket they go... at your ears' expense.`,
	},
	points: {
		heading: `Custom does what foam can't.`,
		tiles: [
			{
				label: `Custom Earplugs`,
				title: `Filtered`,
				text: `A custom plug with a swappable filter so you can change how much gets in. Heavy at the show, lighter at the bar.`,
				ticks: [`Musicians`, `Concertgoers`, `Hunters`, `Motorcyclists`, `Bar & venue staff`],
			},
			{
				label: `Custom Earplugs`,
				title: `Unfiltered`,
				text: `Same custom plug, just without the filter. No leak at the pool, no ring at the range, and no snore-shock at 2 a.m.`,
				ticks: [`Drummers`, `Shooters`, `Light sleepers`, `Swimmers`, `Shop and yard work`],
			},
		],
		buttons: [B.book, B.newPatients],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `What you need before an earplug, is an impeccable impression.`,
		heading: `Impressions are\nhalf science, half art.`,
		text: `The science is best practices, and we follow them. The art is knowing when circumstances require a judgment call: when deep enough turns into too deep, when the silicone is set before the timer says so, or when an impression that looks fine isn't.

It's the part that took us decades to figure out.`,
		buttons: [B.book, { label: "See Pricing", href: L.pricingHere, ghost: true }],
	},
	quotes: true,
	steps: {
		label: `What to Expect`,
		heading: `Just two short visits.`,
		items: [
			{ title: `The Look`, text: `We look before we start the impression. With a video otoscope, you see what we see. If we find wax in the way, out it comes with the Earigator™ (it feels amazing!)—no extra charge.` },
			{ title: `The Baseline`, text: `Next up is a quick hearing screening. You're about to protect your hearing; you may as well find out where it stands. It also gives you a number to measure against down the road.` },
			{ title: `The Impression`, text: `Now for the impression. Silicone goes into both ears, past the second bend where the seal actually forms, with your jaw held open so it captures your canal as it moves. Then it lifts out, and tedious quality checks begin. We look for creases, voids, and thin spots—anything that would get in the way of a perfect fit.` },
			{ title: `The Build`, text: `Off to the lab. Not just any lab: the one we've vetted and have kept going back to thousands of times for a reason. When we give them a clean impression, we get back a perfect pair.` },
			{ title: `The Fitting`, text: `This is your second visit, and it's the short one. Your earplugs go in, and we make sure they seal and sit right. You learn the rest: how to get them in easily, how to keep them clean, and, if you went filtered, how to swap them when the situation changes.` },
		],
		after: `From there, just pop them in when you want them. Then, forget about them.`,
		buttons: [B.book, B.faq],
	},
	features: [
		{
			id: "encouraging-fact",
			heading: `Encouraging fact.`,
			text: `First, a discouraging one: noise damage is cumulative. Whatever's already gone is gone.

The good news is, it's not a slide. There's no momentum to it. Noise damage only adds up when you're unprotected in loud environments; it stops when you stop it.`,
			buttons: [B.book, B.ask],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much does custom hearing protection cost?`,
		big: `Most people spend between $300 and $350.`,
		text: `Impressions are $150, and that covers everything across both visits: screening, cleaning, impressions, and fitting. The earplugs themselves are $150 per set, unfiltered, or $200 per set, filtered. Electronics and specialty builds cost more. Since they vary, we price them case by case.`,
	},
	faq: [
		{
			heading: `You may still be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{ q: `How long do custom earplugs last?`, a: `Years. We have clients still wearing plugs we made five and ten years ago. People who wear them regularly tend to come back somewhere in the three-to-five-year range, and honestly, most replacements happen because someone lost one—not because they wore out.` },
				{ q: `Can I change how much sound gets through?`, a: `If you go with filtered, yes. The filter pulls out, and a different one goes in, each at a different level. We'll show you how at your fitting so you can swap them yourself—heavier for a loud show, lighter when you still want to hear what's going on.` },
				{ q: `What if my ears have wax in them?`, a: `We won't take an impression through wax, so we'll handle it right then, at no extra charge. Most of the time, that means the Earigator™—warm, gentle water that, honestly, feels awesome.` },
				// Angie's "[Single-ear pricing: $XX]" note is left off this answer.
				{ q: `Can I get just one?`, a: `Sure. Some hunters and shooters only want one ear covered.` },
				{ q: `Who are custom earplugs for?`, a: `Anybody who spends time somewhere loud. Musicians and the people who go see them. Shooters and hunters. Bartenders and venue staff. Motorcyclists. Swimmers. Anyone running a saw, a mower, or a leaf blower on a weekend. And light sleepers, whose loud environment happens to be their own bedroom.` },
				// "How long until I get them?" is left out until Angie fills in "[X]".
				{ q: `Will insurance cover this?`, a: `Almost never, and that's true no matter where you go—insurance covers treatment, and this is prevention.` },
				{ q: `Can I use my HSA or FSA?`, a: `Usually, yes. For most people who pay with their HSA or FSA card, it goes through without a hitch. Some plans want a letter of medical necessity for hearing protection specifically, and a few won't cover it at all—so if you want certainty ahead of time, your plan administrator is the one to ask. We're happy to help you sort it out!` },
				{ q: `Can I split up the payment?`, a: `Yes. We take CareCredit, which lets you spread it out over time. If the cost is what's standing between you and protecting your hearing, say so when you call. We'd much rather find a way than have you go without.` },
				{ q: `Will my employer pay for custom earplugs?`, a: `Sometimes, yes. A number of venue and bar owners around Austin send their staff to us and cover the cost, and it's more common in loud workplaces generally than people expect. It's worth asking. If you're arranging it for a whole crew, get in touch, and we'll take care of everything.` },
				{ q: `What if they don't fit right?`, a: `We make it right. That's what the fitting appointment is for—we check the seal, make sure nothing's rubbing, and you wear them a bit before you go. If something's off, we work it out with the lab, or take a new impression if it comes to that.` },
				{ q: `How do I clean them?`, a: `Use mild soap and warm water, and let them air-dry completely before putting them back in the case. Skip the alcohol and anything harsh—it breaks the silicone down over time. Keep them out of hot cars and steamy bathrooms, since heat warps the shape.` },
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `Stay for the encore.`,
		beat: `At the show, the range, the shop, the open road—wherever you live life loud.\nOr don't. Head home early instead for the best sleep you've had in years.`,
		long: "beat",
		buttons: [B.book, B.fullPricing],
	},
};
export default page;
