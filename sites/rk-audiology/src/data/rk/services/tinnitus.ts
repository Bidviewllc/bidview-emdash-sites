// /services/tinnitus: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, type ServicePage } from "./types";

const page: ServicePage = {
	description: `That sound in your ears is called tinnitus, and it isn't usually happening on its own. Finding the cause is where treatment begins.`,
	hero: {
		label: `Tinnitus Evaluation & Treatment in Austin`,
		heading: `Ringing ears? We start with why.`,
		photo: { src: "/assets/rk/photos/gn-profile-light.jpg", alt: "A man's profile in black and white, lit by a single strong light." },
		pos: "50% 30%",
	},
	intro: {
		heading: `Ringing, buzzing, hissing, humming.`,
		text: `That sound in your ears is called tinnitus, and it isn't usually happening on its own. Something else is often behind it.`,
	},
	points: {
		heading: `Finding the cause is\nwhere treatment begins.`,
		tiles: [
			{ title: `Sometimes It's Wax`, text: `Enough of it pressed against the eardrum can set off ringing.` },
			{ title: `Often It's Hearing Loss`, text: `For many people, the ringing shows up before they notice trouble hearing.` },
			{ title: `Or It's Not Your Ears at All`, text: `Your jaw, stress, diet, a medication you're taking—all of it can play a part.` },
		],
		buttons: [B.book, B.newPatients],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `No test can show us exactly what you're hearing with tinnitus. That's because:`,
		heading: `Your brain is\nmaking the sound.`,
		text: `Hearing runs on a signal from your ear up to your brain. When something interferes with that signal, your brain compensates by listening harder, and past a certain point, it starts hearing its own activity (like a microphone turned up too loud). That's the ringing.

The good news is we have many ways to identify these interruptions in our comprehensive hearing evaluation.`,
		buttons: [B.book, B.ask],
	},
	quotes: true,
	steps: {
		label: `What to Expect`,
		heading: `We go in order,\nsimplest answer first.`,
		items: [
			{
				title: `Rule Out Wax`,
				text: `Wax can be the whole story. Enough of it against the eardrum can cause ringing, and clearing it can sometimes fix the problem. Removing wax also gives us a more accurate hearing test.

We can usually use the Earigator™—it feels amazing!`,
			},
			{
				title: `Check Your Hearing`,
				text: `During the same visit, we conduct a comprehensive hearing evaluation, including air and bone conduction, speech-in-noise, tympanometry, and extended high-frequency testing.

This tells us if hearing loss is the culprit.`,
			},
			{
				title: `Treat What We Find`,
				text: `Hearing loss is the most common answer to tinnitus. If it's yours, we treat it: [read how](/services/hearing-loss). If your results point outside our lane (your jaw, a medication you're taking, etc.), we'll tell you.

Plus, we still have one more (power!) tool in our kit...`,
			},
			{
				title: `Address What Lingers`,
				text: `Sometimes we treat the cause, and the ringing sticks around (often quieter). Sometimes the cause is stress or something else we can't fix directly. That's when we go after the symptom.

[Keep scrolling to learn about Lenire](#lenire), a device for tinnitus.`,
			},
		],
		buttons: [B.book, B.faq],
	},
	features: [
		{
			id: "lenire",
			heading: `Meet Lenire.`,
			lead: `Remember how ringing comes from your brain? That's where Lenire does its work. It's simple.`,
			text: `Just wear headphones and hold a small paddle on your tongue twice a day, thirty minutes at a time, for twelve weeks. Over time, the tingle and the sound work together to change how your brain processes the ringing.`,
			buttons: [{ label: "More About Lenire", href: "/lenire-tinnitus-treatment" }],
			after: `In one real-world study, 91.5% of 220 patients had a clinically meaningful reduction in tinnitus. Results vary. [See the research on Lenire's website.](#todo-lenire-research)`,
			quote: {
				text: `It's really quite soothing! One of our patients affectionately tells her family not to bother her; she's "zapping."`,
				by: `Paula Rivers, audiologist (the "R" in RK Audiology)`,
			},
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much does it\ncost to treat tinnitus?`,
		text: `The first step is a comprehensive hearing evaluation, which is $185. Earwax removal with the Earigator™ is included if needed. What comes next depends on what we find.

If Lenire is part of the solution, it's $2,900, which covers the device, the fitting, and three follow-up visits. Insurance doesn't cover it. However, we do accept CareCredit, and if cost is the obstacle, tell us.`,
		buttons: [B.book, B.fullPricing],
	},
	faq: [
		{
			heading: `You may also be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{
					q: `What causes ringing in the ears?`,
					a: `Most often, the cause is hearing loss. Tinnitus is frequently the first sign, showing up before other more predictable symptoms. Wax pressed against the eardrum can do it too, which we can sometimes clear the same day.

Beyond that, it can come from jaw tension, a medication you're taking, or stress, and sometimes it's more than one thing at once. The evaluation helps us sort out what's causing it.`,
				},
				{
					q: `Can earwax really cause tinnitus?`,
					a: `Yes. Enough of it pressed against the eardrum can set off ringing, and clearing it sometimes settles the whole thing. It's the simplest cause and the fastest to rule out, which is why we start there.

We use a video otoscope so you see what we see, and if there's wax to remove, we take care of it during the same visit—it's included in the cost of the evaluation, not billed separately.`,
				},
				{
					q: `Why is tinnitus worse at night?`,
					a: `Tinnitus can become more noticeable at night because there's nothing competing with it. The American Tinnitus Association has been known to compare it to a candle: barely noticeable in a room with the lights on, impossible to miss in a dark one.

During the day, your brain has traffic, conversation, background noise... even the refrigerator. At night, all of that drops away, and the ringing has the room to itself. Nothing about it has actually changed, and being tired makes it harder to ignore.`,
				},
				{
					q: `Does stress make tinnitus worse?`,
					a: `Often, yes—though it's less that stress creates the ringing and more that it turns up the volume on ringing you already had. A stretch of bad sleep, a hard month, a big life change, and it can get louder for a while before settling back down.

That works the other way too. Tinnitus is stressful, which makes it louder, which makes it more stressful. It can be a real loop.`,
				},
				{
					q: `Why do my ears ring after a concert?`,
					a: `That may be your ears telling you the volume was too high. The hair cells in your inner ear took a hit, and the ringing is part of how they respond. Most of the time, it fades within a day or two.

When it doesn't, or when it keeps happening after every show, that's worth paying attention to—the damage that causes it doesn't undo itself. [Custom hearing protection](/services/hearing-protection) can help.`,
				},
				{
					q: `Can you stop the ringing?`,
					a: `Yes, sometimes the ringing stops. If wax is the cause, clearing it can end the ringing completely. If hearing loss is the cause, treating it often quiets the ringing, though not always and not always entirely.

For most people, the realistic goal is not silence. It's a version of tinnitus that doesn't keep you up or pull your attention all day. That's what Lenire is designed to do, and it's what the research measures—how much the tinnitus bothers you, not how loud it is. We'll tell you honestly what we think is possible in your case before you spend anything beyond the evaluation.`,
				},
				{
					q: `How much should I expect to spend in total?`,
					a: `The evaluation is $185, and for some people, that's the whole bill—if wax turns out to be the culprit, we clear it and you're on your way. If we find something more, the cost depends on what it is.

Lenire is $2,900, which covers the device, the fitting, and three follow-up visits. Hearing devices vary quite a bit ([see the range](/services/hearing-loss#pricing)).`,
				},
				{ q: `Is Lenire the same price everywhere?`, a: `No. Pricing varies by clinic, and published figures put it around $4,000. Ours is $2,900 all in—the device, the fitting, and three follow-up visits.` },
				{
					q: `Does insurance cover any of this?`,
					a: `The evaluation is $185, and insurance may help cover it.

Coverage for hearing exams varies widely from plan to plan, and Medicare in particular has specific rules. The good news: you don't have to sort it out alone. Our in-house insurance specialist checks your benefits for free, before you ever come in. You'll know exactly what to expect, with no surprises. Just ask.

Lenire is different. No insurance plan covers it right now, and neither does Medicare. For hearing devices, [learn more here](/services/hearing-loss#pricing).`,
				},
				{
					q: `What are the long-term costs?`,
					a: `Very little. Once you finish with Lenire, the device is yours. There are no subscription or ongoing fees, and it comes with a three-year warranty covering repair or replacement of the device or headphones.

The only thing that wears out is the tongue tip, which costs $350 to replace when needed.`,
				},
				{
					q: `What are my options to pay?`,
					a: `Credit card, cash, Apple Pay, or Google Wallet. We also accept CareCredit, which lets you spread the cost over time.

If the cost is what's standing in your way, tell us. We'd rather find a way to make it work than have you skip the appointment.`,
				},
				{
					q: `Is it worth it?`,
					a: `"Worth it" depends on what you're comparing it to. For $185, you find out what's actually going on. For a lot of people, that's the first straight answer they've gotten. If wax turns out to be the cause, it may be the best money you spend all year.

Lenire is a bigger decision, and we won't pretend otherwise. It's $2,900 and twelve weeks of daily use. It can deliver great results, but it doesn't work for everyone. What we can tell you is that we'd rather talk you out of it than sell it to you—if you're not a good candidate, we'll say so before you spend anything.`,
				},
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `You've been living\nwith this long enough.`,
		beat: `Come find out what's causing it, and we'll take it from there. You are not alone.`,
		long: "beat",
		buttons: [B.book, B.fullPricing],
	},
};
export default page;
