// /services/annual-hearing-exam: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, L, type ServicePage } from "./types";

const page: ServicePage = {
	description: `This is the same exam we'd run if you walked in worried about your hearing. The only difference is you don't have to be.`,
	hero: {
		label: `Annual Hearing Exams in Austin`,
		heading: `Hey teeth, share the love.`,
		photo: { src: "/assets/rk/photos/gn-red-ponytail.jpg", alt: "A woman with a red ponytail, seen from behind, a hearing device behind her ear." },
		pos: "50% 35%",
	},
	intro: {
		text: `We follow a schedule for our teeth, our eyes... our hair. Our ears, though? Oh, just whatever screening we had back in grade school.

What?! Turns out, one visit a year may be all you need to protect them. That's half as often as the dentist! So it's settled: ears rule, teeth drool.`,
	},
	points: {
		heading: `Your annual hearing exam\nis a short visit with a big flex.`,
		tiles: [
			{ title: `Clean Ears`, text: `A soothing cleaning is included to clear the ear canal before testing, if needed.` },
			{ title: `Clear View`, text: `Nothing is left unexamined. You leave knowing the full health of your ears.` },
			{ title: `Complete Record`, text: `Your results start a file. Year over year, we can see exactly what's changed.` },
		],
		buttons: [B.book, B.newPatients],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `This is the same exam we'd run if you walked in worried about your hearing. The only difference is you don't have to be.`,
		heading: `The cost is just $185.`,
		text: `Insurance may even cover some of it. We'll help you find out.

We want this to be an easy "yes," so we do as much as we can for as little as we can. Come in and get a good cleaning, a thorough exam, and either a clean bill of health or a proactive plan to protect and restore one of the hardest-working senses you've got.`,
		buttons: [B.book, B.ask],
	},
	quotes: true,
	steps: {
		label: `What's Included`,
		heading: `We check it all (literally).`,
		items: [
			{ title: `Conversation`, text: `We start by getting to know you. Some people come in with a specific concern; plenty come in with none. Either way, a short chat helps us understand your ears in the context of your life.` },
			{ title: `Ear Cleaning`, text: `Wax is one of the most common reasons hearing seems off. If we find any, we clear it with a warm, gentle cleaning before anything else (it feels amazing!). Sometimes, that alone is the whole fix.` },
			{ title: `Video Otoscopy`, text: `Ever seen the inside of your ears? Most people haven't. We look with a small camera and show you everything on the monitor, live. Whatever's going on in there, you'll see it right alongside us.` },
			{ title: `Air & Bone Conduction`, text: `You actually hear two ways: through your ear canal and through the bones of your skull (it's why your voice sounds odd on a recording). We test both, then compare them. It tells us a lot!` },
			{ title: `Speech-in-Noise Testing`, text: `Tuning into a conversation in quiet is one thing; in a busy restaurant, it's another. The noisy version is where trouble usually shows first, so we make sure to measure it carefully.` },
			{ title: `Tympanometry`, text: `Behind your eardrum is a small space meant to stay clear. A cold or allergies can leave fluid or pressure back there, muffling sound. A hearing test can't detect it; we use a quick puff of air that can.` },
			{ title: `Extended High-Frequency Testing`, text: `The first hearing to go is often the high pitches: the "s" and "f" in words, a child's voice, a phone chirping in the next room. We test all the way up there, so an early change never slips by.` },
			{ title: `Your Results & Plan`, text: `When we're done, we go through your results together, plainly. Either you're all set for another year or there's something worth keeping an eye on. We'll walk through it all, at your pace.` },
		],
		after: `It's a short, full visit—and in a city that never really turns down the volume, the sooner you make it, the more there is to protect.`,
		buttons: [B.book, B.faq],
	},
	features: [
		{
			id: "every-year",
			heading: `This is a sequel\nkind of situation.`,
			text: `One exam is a single point on a graph. Come back each year around the same time and those points become a line—one that shows exactly how your hearing is holding up over time.

A change you'd never notice day to day becomes obvious side by side, while it's still easy to act on.`,
			buttons: [B.book],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `Does insurance cover it?`,
		text: `The cost is $185, and insurance may help cover it. Coverage for hearing exams varies widely from plan to plan, and Medicare, in particular, has specific rules. The good news: you don't have to sort it out alone.

Our in-house insurance specialist checks your benefits for free, before you ever come in. You'll know exactly what to expect, with no surprises.`,
		buttons: [B.book, { label: "Ask About Your Coverage", href: L.ask, ghost: true }],
	},
	faq: [
		{
			heading: `You may also be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{
					q: `Why not just get a free hearing test somewhere?`,
					a: `If you see a free hearing test offered somewhere, it most likely is a general screening—a quick beep test that checks whether you respond to a few tones. That's useful, but it's a fraction of what we do.

Our exam looks at how you hear in noise, tests the full range of pitches, checks behind the eardrum, and includes a cleaning. A free test tells you if one thing might be off. Ours tells you what, where, and what to do about it.`,
				},
				{ q: `Is it the same price every time—new patient or returning?`, a: `Yes. Whether it's your first visit or your tenth, you get the complete exam (the whole thing, start to finish), so it's $185 either way. There's no stripped-down repeat visit and no new-patient premium. You're just paying for exactly what you get.` },
				{
					q: `I saw a $125 hearing screening. What's the difference?`,
					a: `The screening is a lighter check—air conduction only, no cleaning, no deeper testing. It's a fine option if you just want a quick baseline or need a test done for work or school.

The $185 comprehensive exam is the full picture, and it's our top recommendation for everyone.`,
				},
				{
					q: `What are my options to pay?`,
					a: `We take the usual—card, cash, HSA/FSA, and CareCredit, if you'd like to spread the cost out.

More than that: if money is ever the reason you're hesitating, just call. Because we're independent, we can be flexible—and we'd rather figure something out than have you put it off.`,
				},
				{ q: `Do I need a referral from my doctor?`, a: `Nope. You can book directly with us, no referral required.` },
				{ q: `Is there an age I should start?`, a: `There's no wrong time to start. We screen from age six on up, and there's real value in an early baseline. It's the reference point everything after gets measured against.` },
				{ q: `Can I just do the AirPods hearing test instead?`, a: `Honestly? Go ahead! There is absolutely no downside to checking. The newer AirPods do a decent job. They just can't look inside your ear. If wax, fluid, or something else is in the way, the test is reading through the blockage, and you'd never know. That's the part that needs eyes on it.` },
				{
					q: `What should I bring?`,
					a: `Not much—your insurance card if you have one, any hearing devices you currently wear, and your completed new patient forms if you're a first-timer.

If you've had a hearing test before and can find the results, bring those too. If it was us that saw you last, we already have them!`,
				},
				{ q: `What happens if you find hearing loss?`, a: `We walk you through exactly what we found, in plain terms, and lay out your options. No action is pushed. We simply arm you with information.` },
				{ q: `Do you offer same-day appointments?`, a: `Often, yes. [Contact us](/contact), and there's a good chance we can see you the same day.` },
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `Hear, hear.`,
		beat: `To your ears, and everything they make more vibrant in your life!`,
		long: "beat",
		buttons: [B.book, B.fullPricing],
	},
};
export default page;
