// /services/communication-earpieces: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, L, type ServicePage } from "./types";

const page: ServicePage = {
	description: `Giving them solid earpieces is like giving them a superpower. Not with a department? We fit individuals and small groups, too.`,
	hero: {
		label: `Communication Earpieces in Austin`,
		heading: `When there's no time for "Say again?"`,
		note: `Not with a department? We fit individuals and small groups, too.`,
		photo: { src: "/assets/rk/photos/gn-ear-buds.jpg", alt: "A man with short dark hair, seen from behind, a device behind his ear." },
		pos: "50% 35%",
		buttons: [{ label: "Jump to the Info", href: "#individuals" }],
	},
	intro: {
		heading: `Giving them solid earpieces is like giving them a superpower.`,
		text: `Everything around your crew is loud, and it's going to stay that way. Drop in a tiny custom-fit device, built specifically for the situation, and suddenly: they can hear straight through all of it. The first time. Loud and clear.`,
	},
	points: {
		heading: `A great earpiece earns its keep.`,
		tiles: [
			{ title: `Minute One`, text: `It seals, it settles, and the radio comes through clean right away.` },
			{ title: `Hour Six`, text: `Still in place, and so comfortable nobody's given it a second thought.` },
			{ title: `Year Ten`, text: `Their hearing is still intact because they never had to crank up the volume.` },
		],
		buttons: [B.quote, B.team],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `Standard issue is shaped for an average ear that nobody has. So two things happen: earpieces slip out and have to be pushed back in all shift, and since the seal isn't tight, the volume goes up (and up).`,
		heading: `One is annoying.\nThe other, permanent.`,
		text: `Fiddling with an earpiece is a distraction.\nRunning it at volume for twenty years is hearing loss.

A custom fit solves both at once—it stays in, it seals, and the radio comes through without ever being loud.`,
		buttons: [B.quote, B.team],
	},
	quotes: true,
	steps: {
		heading: `A dozen details\nadd up to a perfect fit.`,
		text: `A custom earpiece is only ever as good as the impression it was built from. Here's everything we scrutinize to get each one just right.`,
		style: "tiles",
		items: [
			{ title: `The Wax`, text: `Silicone copies whatever it touches. If there's earwax in the way, it means we get a copy of that. So we clear it out before we start.` },
			{ title: `The Cartilage`, text: `Ear canals vary in firmness, and there's no way to tell by looking. We use a thicker silicone that captures any firmness correctly.` },
			{ title: `The Canal`, text: `No canal runs straight, and no two are alike—not even on the same person. Each ear gets its own impression.` },
			{ title: `The Second Bend`, text: `The ear canal bends twice, and some impressions stop at the first. Going past the second bend helps us get the best possible seal.` },
			{ title: `The Jaw`, text: `The canal shifts when the mouth opens. We take the impression with the mouth held open so the seal holds with movement.` },
			{ title: `The Bowl`, text: `An earpiece anchors in the bowl of the outer ear, not just the canal. We capture both so the device sits securely.` },
			{ title: `The Landmarks`, text: `The ridges and folds around the ear opening are how the lab orients everything else. We ensure they are sharp and defined.` },
			{ title: `The Pressure`, text: `Force the silicone in and the ear distorts—the earpiece comes back pinching. We take our time and let it find its own shape.` },
			{ title: `The Voids`, text: `Bubbles and creases in the silicone become flaws in the finished earpiece. Ours go out smooth and sealed the whole way through.` },
			{ title: `The Cure`, text: `Silicone has to set completely before it comes out. Pull it early, and it deforms—we wait it out, both ears, every time.` },
			{ title: `The Lab`, text: `Every lab has its own rules, and we build to them. We also send detailed notes, so nothing about your ears is left to interpretation.` },
			{ title: `The Fitting`, text: `When the earpieces come back, so does your team. Each one goes in the ear it was built for and gets checked before it's used.` },
		],
		after: `It's a lot of attention for something the size of a thumbnail, which is why it works.`,
		buttons: [B.quote, B.faq],
	},
	features: [
		{
			id: "individuals",
			heading: `Party of one\n(or just a few)?`,
			text: `We serve some of Austin's biggest departments. Each one? It's full of individuals. So when you reach out, you can expect the same precision whether you're buying for yourself, for a few people, or for a whole department.`,
			ticks: [`Motorcyclists`, `Private pilots`, `Race and track drivers`, `Broadcast and on-air talent`, `Production and event crews`, `Security teams`, `Dispatchers and control rooms`],
			buttons: [B.book, { label: "Pricing", href: L.pricingHere, ghost: true }],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much does\na communication\nearpiece cost?`,
		text: `For an individual, the impression and fitting appointments are $150 and include a cleaning if you need one. The earpiece itself is $185.

Large groups get a quote built around what you actually need. Reach out and we'll figure out the details together—including purchase orders, city contracts, and tax exemption, all of which we've handled before.`,
	},
	faq: [
		{
			heading: `FAQ for Large Groups`,
			items: [
				{ q: `Do we come to you, or can you come to us?`, a: `Either. Most departments come to one of our two Austin offices, but for larger groups, we'll come to you and take impressions on-site. There's a flat on-site fee that scales with headcount. We'll fold it into your quote.` },
				{ q: `How long does the whole process take?`, a: `Plan on a few weeks from impressions to earpieces in ears. The impression appointment runs 30 to 45 minutes per person, the lab needs time to build, and then we schedule fittings. For a large crew, we'll stage it so your people aren't all out at once.` },
				{ q: `What if an earpiece doesn't fit when it arrives?`, a: `We make it right. That's the point of the fitting appointment—it goes in the ear it was built for, and we check it before anyone takes it into the field. If something's off, we sort it out with the lab, or, in the worst case, take a new impression.` },
				{ q: `Will these work with the radios our people already carry?`, a: `Yes. Tell us what your team is using, and the earpieces get built to match—shoulder radios, headsets, belt packs. You don't have to be replacing equipment to work with us.` },
				{ q: `What happens when we hire someone new?`, a: `Send them in. New hires get the same impression and the same earpiece as everyone else, and we can add them to your account rather than starting a new quote every time.` },
				{ q: `Can you handle our purchasing process?`, a: `Yes. Purchase orders, city contracts, tax exemption—we've worked through all of it. Give us a heads-up about what you're working with, and we'll take care of it.` },
			],
			buttons: [B.quote, B.team],
		},
		{
			heading: `FAQ for Individuals`,
			items: [
				{ q: `Can I wear this in one ear and still hear what's around me?`, a: `Yes. Most people in this line of work wear one, keeping the other ear open for everything happening around them. We'll talk through which side and how much seal you want before we take the impression.` },
				{ q: `How many visits are needed?`, a: `Two. The first is the impression appointment, which lasts about 30 to 45 minutes. Then the lab builds your earpiece and you come back for the fitting. We'll check it in the ear it was made for and go over how to wear and clean it.` },
				{ q: `What if my ears are waxy the day I come in?`, a: `We handle it. Cleaning is part of the process here—we won't take an impression over wax. If your ears are fully impacted (it rarely happens), there may be an additional $125 charge. You'll know before we do anything.` },
				{ q: `Is this the same thing as hearing protection?`, a: `It's both, really. The job is hearing your radio. But an earpiece that seals properly means you're not running the volume high to beat the background noise, and that's what can help save your hearing over twenty years.` },
				{ q: `How long will these last?`, a: `Years. Some of our clients are still wearing custom pieces we made five to ten years ago. With regular daily use, most people come back somewhere in the three-to-five-year range, usually because something got lost or damaged.` },
				{ q: `Can I use my HSA or FSA?`, a: `People do use HSA and FSA cards with us. We'd suggest checking with your plan on this particular service, or ask us—we're happy to help. We also accept CareCredit.` },
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `Copy that.`,
		beat: `You can't turn the world down. You can hear what matters anyway.`,
		long: "beat",
		buttons: [B.quote, B.team],
	},
};
export default page;
