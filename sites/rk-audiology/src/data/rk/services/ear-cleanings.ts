// /services/ear-cleanings: Angie Schultz's Draftium page (copied 2026-12-21), in her order.
import { B, type ServicePage } from "./types";

const page: ServicePage = {
	description: `Water at body temperature, flowing a few minutes per canal. Plus, a camera, so you watch it all happen! People tell us it's spa-like.`,
	hero: {
		label: `Earwax Removal & Ear Cleanings in Austin`,
		heading: `Clean ears are a whole vibe.`,
		note: `Ear feeling blocked right now? Call us. We'll do our best to get you in today.`,
		photo: { src: "/assets/rk/photos/gn-hair-bun.jpg", alt: "A woman with dark hair in a bun, seen from behind, wearing small hoop earrings." },
		pos: "50% 30%",
		buttons: [{ label: "Call for Same-Day Appointments", href: "#same-day" }],
	},
	intro: {
		heading: `Ears are sexy.\nCorrection: clean ears are sexy.`,
		text: `But agh! We're working blind in there—a Q-tip (we were told not to use), a pinky (in a pinch), and an extra rotation or two because, dang, why does that feel so good?`,
	},
	points: {
		heading: `With all due respect to The Swab...`,
		tiles: [
			{ title: `Wax is Actually Good`, text: `It traps dirt, slows bacteria, and works its way out on its own.` },
			{ title: `Until It Can't Come Out`, text: `A swab pushes more than it pulls, sending wax past the point of return.` },
			{ title: `Earbuds Don't Help`, text: `Worn hours a day, they seal the canal and stop wax from getting out.` },
		],
		buttons: [B.book, B.newPatients],
	},
	statement: {
		slot: "Photo and Best Practice Pro badge to come",
		lead: `No wonder things feel itchy, swampy, blocked up.

Packed in like that, wax isn't going anywhere on its own—and it's sitting somewhere you can't see or reach.`,
		heading: `Turns out, there\nis something better\nthan a Q-tip.`,
		text: `Water at body temperature, flowing a few minutes per canal. Plus, a camera, so you watch it all happen! (Gross? Mmm-hmm. Just try to look away...) People tell us it's spa-like.

We think you'll love it.`,
		buttons: [B.book, B.ask],
	},
	quotes: true,
	steps: {
		label: `What's Included`,
		heading: `Plan for about a half\nan hour, start to finish.`,
		items: [
			{ title: `The Riff`, text: `Like any good jam, we start loose. You tell us what's been going on, and we listen. Whether it's fullness, itching, everything sounding a little underwater, or pure curiosity.` },
			{ title: `The Reveal`, text: `A tiny camera goes in, and your ear canal shows up on a monitor beside you. Whatever is actually going on in there, you see it, too. Blocked or perfectly clear, you'll know in about ten seconds.` },
			{ title: `The Rinse`, text: `If there's wax, out it comes. The Earigator™ (yes, that's an actual thing) holds water at exactly your body temperature and sends it in at a gentle, steady stream that gets behind the wax and floats it out. It takes just a few minutes per side.` },
			{ title: `The Rebook`, text: `Then, it's back to the monitor for the after picture, which is when most people ask when they can come again. We usually encourage a time or two a year, but if yours build up faster, we'll say so.` },
		],
		after: `It's a short visit with an immediate payoff. Try it once, and you'll get it.`,
		buttons: [B.book, B.faq],
	},
	sameDay: { heading: `Feeling motivated?`, text: `Call and we'll try to get you in today.` },
	features: [
		{
			id: "earigator",
			heading: `Meet Earigator™,\nin all her glory.`,
			text: `Irrigation has a bad reputation, and it earned it. The metal syringe, the cold water, the bowl under your chin—that's what most people think of as "ear flushing."

Earigator™ is a different animal. The tool warms water to exactly your body temperature (no cold shock, no spinning room) and delivers it at a pressure that can't put your eardrum at risk. Just three to five minutes an ear, and no mess. Few clinics have this; we're proud to be one of them.`,
			buttons: [B.book],
		},
	],
	pricing: {
		label: `Pricing`,
		heading: `How much do ear cleanings cost?`,
		text: `Every ear cleaning starts as an office visit, $95. That covers the conversation, the look on the monitor, and an answer about what's going on—even if the answer turns out to be that your ears are already clear.

If there's wax to remove, the cleaning is $115 on top of that, for a total of $210. That's the most an ear cleaning will ever cost you, one ear or both.`,
		buttons: [B.book],
	},
	faq: [
		{
			heading: `You may also be wondering...`,
			text: `If something's really bugging you today, or you're feeling especially motivated to finally take care of this ear thing, give us a call.`,
			items: [
				{
					q: `Is it safe to put water in my ear?`,
					a: `For a healthy ear, yes. The canal is skin, and it handles water fine—the reason we've been taught to be so careful is that not every ear is healthy, and you can't tell from the outside. If your eardrum is perforated or you have PE tubes or you've had ear surgery, water can get somewhere it shouldn't. That's why we look before we touch anything.

If your ears aren't a candidate for irrigation, we'll see it on the monitor and clean them another way or send you to a physician first if that's what's needed.`,
				},
				{
					q: `Will it make me dizzy?`,
					a: `That's a real risk with traditional irrigation, and it comes down to temperature. Your inner ear helps run your balance, and it's sensitive to water that's cooler or warmer than your body—that mismatch is what makes the room spin. Doctors actually use it on purpose as a balance test.

Earigator™ holds water at exactly your body temperature, so there's no mismatch to react to. That's why it was designed the way it was. If you do feel a little off afterward, it passes quickly, and we'll have you sit for a few minutes before you get up.`,
				},
				{
					q: `What if I have a perforated eardrum or tubes?`,
					a: `Then irrigation isn't the right approach, and we won't use it. Water in a middle ear that isn't sealed off can cause an infection or worse.

The same goes for anyone with PE tubes, a history of ear surgery, or an active infection. If any of that applies to you, tell us at the start—and if you're not sure, that's fine too. We'll see it on the monitor before we do anything.

When irrigation is off the table, wax can often still come out manually, with fine instruments and the camera. If what we find needs a physician first, we'll tell you that plainly and help you figure out where to go.`,
				},
				{
					q: `Is a machine better than cleaning by hand?`,
					a: `Not better—different, and we use both when needed.

There are three ways to remove wax: irrigation, suction, and manual removal with fine instruments. Irrigation handles most of what we see, and it's faster and more comfortable than the alternatives, which is why it's our first choice.

Some ears aren't candidates for irrigation, and some wax sits where water can't reach. In those cases, we clean by hand, with the camera guiding every move.`,
				},
				{
					q: `Does it hurt?`,
					a: `No. Most people are surprised by how pleasant it is.

You can expect body-temperature water and gentle pressure. If your ear is sore going in (badly impacted ears sometimes are), you might feel some pressure as the wax releases, but the cleaning itself isn't the painful part.

Tell us if anything feels off and we'll stop. There's no reason to push through discomfort here.`,
				},
				{
					q: `When is earwax actually a problem?`,
					a: `When it stops moving.

Wax is supposed to migrate out on its own, carrying dirt and dead skin with it. That process works behind the scenes for most people, most of the time. The trouble starts when wax gets packed in past the point where it can make that trip—then it accumulates, and eventually it blocks the canal entirely. That's called a cerumen impaction.

A blocked canal can muffle your hearing, make your ear feel full or itchy, cause an earache, or lead to an infection. Some people notice it right away. Others adjust to it so gradually they don't realize how much they'd lost until it comes out.`,
				},
				{
					q: `What causes earwax buildup in the first place?`,
					a: `Sometimes, it's what you're doing. Sometimes, it's just how you're built.

The habits are the ones we've already covered on this page—cotton swabs, earbuds worn for hours, anything that goes in and pushes wax the wrong direction. Hearing devices do it too, which is why anyone wearing them needs clear ears to get the most out of them.

But plenty of people do everything right and still build up. Some ear canals are unusually narrow, or curve in a way that makes the trip out harder. Some people simply produce more wax than average or produce a drier type that doesn't travel as well. Age plays a role, and so does genetics.

If that's you, it isn't a hygiene problem, and there's nothing to fix. It just means you'll want a cleaning more often than someone else.`,
				},
				{
					q: `What about at-home kits and gadgets?`,
					a: `There's a lot out there—softening drops, bulb syringes, the little camera scoops you may have seen on social media, water flossers people repurpose, and ear candles.

They all share the same problem. You can't see your own ear canal, so you're working blind in a space you don't know the shape of. Kits often soften wax without fully removing it, which leaves you feeling more blocked than when you started. Water flossers use air and water pressure that can drive wax deeper. And ear candles don't work at all—studies have found they produce no suction, and the residue people point to afterward is the candle, not their earwax. They can be dangerous, too.

The real risk is if your eardrum is perforated and you send liquid in after the wax, it can end up somewhere it shouldn't. That's the reason wax removal is a job for someone with a camera and training, and it's most of what you're paying for here.`,
				},
				{
					q: `Isn't this cheaper at my doctor's office?`,
					a: `Usually not. An ENT or urgent care visit generally runs $150 to $400, so this tends to be around the same cost (or often less expensive) and faster.

It's also worth knowing that relatively few offices clean ears at all, and fewer have an Earigator™. A lot of people come to us after being told elsewhere that their ears looked clear—and then they see on the monitor that they weren't.

If what we find needs a physician, we'll say so and help you get there. For wax, we do this dozens and dozens of times per week.`,
				},
				{
					q: `Why would I pay $95 and leave without a cleaning?`,
					a: `Because a fair number of people who come in certain they have wax don't.

Ears feel blocked for plenty of reasons that have nothing to do with earwax. Allergies are a big one here—Austin is rough that way, and inflamed eustachian tubes feel a lot like a plug. Fluid behind the eardrum does too. Occasionally, we find something that needs a physician first, like an infection or a perforation, which means a cleaning would have to wait regardless.

You'll see all of it on the monitor either way. The $95 buys you an answer, not a guess—and if there's nothing to remove, we're not going to invent something.`,
				},
				{
					q: `Does insurance cover it?`,
					a: `No. We've yet to see a plan that covers routine ear cleaning.

The good news is that it's typically HSA and FSA eligible, and we can run those cards here.

If you're coming in for something broader—a hearing evaluation or a new patient visit—cleaning is often included in that appointment at no separate charge. This is worth knowing if you were planning on both.`,
				},
				{
					q: `How often should I come in?`,
					a: `Once or twice a year is right for most people.

More often if you build up quickly—some people come every three or four months and prefer it that way. More often, too, if you wear hearing devices or in-ear monitors, since those don't work properly through a layer of wax.

We'll tell you where you land after we've looked. Plenty of people book their next visit before they leave, just to stay ahead of it.`,
				},
				{
					q: `How do I take care of my ears afterward?`,
					a: `Mostly by leaving them alone.

Your ears go back to doing what they do—producing wax, moving it out—and the best thing you can do is stay out of the way. No swabs. If you can give the earbuds a break now and then, that helps too.

If you're prone to buildup, we may suggest drops on a schedule to keep things moving. That's a conversation we'll have based on what we actually see in there, not a blanket recommendation.

If your ears feel off again before your next visit, come in. You don't need to wait for it to get bad.`,
				},
				{ q: `Do you offer same-day appointments?`, a: `Often, yes. A blocked ear is uncomfortable enough that we try to hold room for it. [Contact us](/contact) and we'll tell you what's open.` },
			],
			buttons: [B.book, B.ask],
		},
	],
	close: {
		lead: `Ready for the lean-in?`,
		beat: `Half an hour with us, and those ears aren't just feeling better—they're ready for company.`,
		long: "beat",
		buttons: [B.book, B.fullPricing],
	},
};
export default page;
