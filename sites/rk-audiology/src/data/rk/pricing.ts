// Pricing page (/pricing): text, lists and the hero photo, with Angie Schultz's
// Draftium wording as the starting values (copied 2026-12-21).
// Every price lives in a field or a list row, so the office can change prices
// in the admin (Pages → Pricing) without a developer. A blank line in a
// paragraph field or an FAQ answer starts a new paragraph; a single line break
// stays one. *Words* in asterisks are italic, [words](/link) a link.
// Left out on purpose (Angie's open notes, see the page build report):
// "How long do hearing aids last?" ([Ask Janet to help me]), "What does it
// cost to add someone later?" and "Is there a discount if a few of us come in
// together" ([Ask Janet]), and "The cost is [XXX]." in the Direct Treatment Plan answer.
import { line, para, type RkPage, type RkSubField } from "./types";

/** Sub fields for a price table: one row per priced item. */
const PRICE_ROW: RkSubField[] = [
	{ slug: "name", label: "Item" },
	{ slug: "price", label: "Price (leave empty for none)" },
	{ slug: "note", label: "Note", type: "text" },
];
/** Sub fields for an FAQ list. */
const FAQ: RkSubField[] = [
	{ slug: "q", label: "Question" },
	{ slug: "a", label: "Answer", type: "text" },
];

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-document.jpg", alt: "A woman in a suit looking at a document." },
	text: [
		// Hero and the service picker
		line("pricing_label", "Hero – Label (the page's H1)", "Pricing"),
		line("pricing_display", "Hero – Headline", "What we charge and why."),
		line("pricing_sub", "Hero – Line under the headline", "Hearing care pricing can be hard to find online."),
		para("pricing_note", "Hero – Text", "Most practices don't publish for reasons we understand—every situation is a little different, and a number without context can mislead as easily as it can help. Still, we believe you deserve as much information as we can give you upfront."),
		line("pricing_pick_heading", "Service picker – Headline", "So pick a service—\nand see what it costs:"),
		line("pricing_section_label", "Every section – Small label above the service name", "Pricing"),
		line("pricing_faq_heading", "Every section – FAQ headline", "You may also be wondering..."),

		// Hearing tests
		line("pricing_tests_heading", "Hearing tests – Headline", "Hearing Tests"),
		line("pricing_tests_lead", "Hearing tests – First line", "A comprehensive hearing evaluation is $185"),
		para("pricing_tests_text", "Hearing tests – Text", "The 60- to 90-minute appointment covers an unrushed conversation about what you're noticing, a thorough look inside your ears on the monitor, and the full battery of tests: air and bone conduction, speech-in-noise, tympanometry, and extended high-frequency testing. If wax is in the way, we clear it while you're here, no extra charge."),
		line("pricing_tests_more", "Hearing tests – Price table headline", "More About Hearing Tests"),

		// Hearing devices
		line("pricing_devices_heading", "Hearing devices – Headline", "Hearing Devices"),
		line("pricing_devices_lead", "Hearing devices – First line", "Your first investment is a Comprehensive Hearing Evaluation, $185."),
		para("pricing_devices_text", "Hearing devices – Text", "If hearing technology turns out to be the right path for you, our hearing device packages run $4,500 to $7,200."),
		line("pricing_devices_more", "Hearing devices – What's included section headline", "More About Hearing Devices & Care"),
		line("pricing_devices_included_heading", "Hearing devices – What's included headline", "What's Included"),
		line("pricing_devices_details_button", "Hearing devices – Details button", "Get All the Details"),
		line("pricing_estimate_heading", "Estimate – Headline", "How much would hearing aids cost you?"),
		para("pricing_estimate_text", "Estimate – Text", "Watch this short video and then use our simple calculator."),
		line("pricing_estimate_button", "Estimate – Button", "Get an Estimate"),
		line("pricing_estimate_link", "Estimate – Button link (the calculator)", "#todo-hearing-aid-estimate"),
		line("pricing_devices_label", "Device pricing – Small label", "Hearing Device Pricing"),
		line("pricing_tiers_heading", "Device pricing – Three options headline", "Why does the\nprice vary so much?"),
		line("pricing_tiers_intro", "Device pricing – Three options intro", "Let's review the three most common options."),
		line("pricing_tiers_close", "Device pricing – Line under the three options", "If your life doesn't demand it,\nwe won't ever recommend it."),
		line("pricing_range_heading", "Device pricing – Within the ranges headline", "What moves a price within those ranges?"),
		para("pricing_range_text", "Device pricing – Within the ranges text", "Beyond the technology level, a few things nudge the number. Coverage is one—both the manufacturer's warranty on the devices and care coverage are typically set when you buy. Our pricing generally reflects three years.\n\nStyle matters too, since custom and invisible devices take more work to make than a standard receiver-in-canal. Features like rechargeability or accessories, such as a TV connector, can also move it a bit either way."),
		line("pricing_curious", "Device pricing – Estimate line", "Curious what hearing aids would cost you?"),

		// Ear cleanings
		line("pricing_cleanings_heading", "Ear cleanings – Headline", "Ear Cleanings"),
		para("pricing_cleanings_text", "Ear cleanings – Text", "Every ear cleaning starts as an office visit ($95). We look in your ears on the monitor with you, so we both see what we're dealing with.\n\nIf there's wax, we remove it ($115)—almost always with an Earigator™, which feels like a warm rinse and takes a few minutes per side."),
		line("pricing_cleanings_more", "Ear cleanings – Price table headline", "More About Ear Cleanings"),

		// Tinnitus
		line("pricing_tinnitus_heading", "Tinnitus – Headline", "Tinnitus\n(Ringing in Ears)"),
		para("pricing_tinnitus_text", "Tinnitus – Text", "Treating tinnitus starts with finding what's causing it, so the cost depends on what we find. A Comprehensive Hearing Evaluation is $185, and for some people that's the whole bill.\n\nIf the ringing lingers, we can treat it directly with Lenire, an FDA-approved device you use at home. Pricing varies by clinic and published figures put it around $4,000. Ours is $2,900, all in. We set it lower so more people can try it. You keep the device afterward; no subscription required."),
		line("pricing_tinnitus_more", "Tinnitus – Price table headline", "More About Tinnitus"),

		// Hearing protection
		line("pricing_protection_heading", "Hearing protection – Headline", "Hearing Protection"),
		para("pricing_protection_text", "Hearing protection – Text", "Most people spend a total of around $300 to $350 for a set of custom earplugs. The cost comes from two places: the impressions and the plugs themselves.\n\nImpressions are $150 and cover two appointments: the one where we take them and the one where we fit you. The earplugs are $150 per set unfiltered, or $200 filtered. Anything more involved—electronics or a specialty build—gets priced before we order."),
		line("pricing_protection_more", "Hearing protection – Price table headline", "More About Custom Earplugs"),

		// In-ear monitors
		line("pricing_iem_heading", "In-ear monitors – Headline", "In-Ear\nMonitors"),
		para("pricing_iem_text", "In-ear monitors – Text", "Impressions for in-ear monitors are $185. That covers two full sets, video otoscopy, and wax removal if there's any in the way.\n\nThe monitors themselves vary in cost (anywhere from $500 to $3,000). Most musicians order directly from their lab and pay for them separately. If you'd rather we handle it, we can order for you, and the fitting appointment is included when they arrive."),
		line("pricing_iem_more", "In-ear monitors – Price table headline", "More About In-Ear Monitors"),
		line("pricing_iem_onsite_q", "In-ear monitors – On-site FAQ question", "Will you come to our hotel/venue/studio to do impressions? How much does it cost?"),
		para("pricing_iem_onsite_a", "In-ear monitors – On-site FAQ answer (fees are the list below it)", "Yes, we'll come to you. We bring the equipment to you for a flat fee, plus the cost of impressions."),

		// Communication earpieces
		line("pricing_comms_heading", "Communication earpieces – Headline", "Communication Earpieces"),
		para("pricing_comms_text", "Communication earpieces – Text", "A communication earpiece costs $335 total; that includes $185 for the earpiece and $150 for the impression and fitting appointments. A cleaning is included if you need one.\n\nIf you're outfitting a department or a crew, we quote it. Send us the headcount and what you're connecting to, and we'll price it properly. Purchase orders, city contracts, tax exemption—we've handled all of it."),
		line("pricing_comms_more", "Communication earpieces – Price table headline", "More About Communication Earpieces"),
		line("pricing_comms_dept_heading", "Communication earpieces – Departments FAQ headline", "FAQ for Departments"),
		line("pricing_comms_indiv_heading", "Communication earpieces – Individuals FAQ headline", "FAQ for Individuals"),
	],
	lists: [
		{
			after: "pricing_pick_heading",
			field: "pricing_jump",
			label: "Service picker – Buttons",
			sub: [{ slug: "t", label: "Button" }, { slug: "href", label: "Link (#section on this page, or a page address)" }],
			default: [
				{ t: "Hearing Tests", href: "#hearing-tests" },
				{ t: "Hearing Devices", href: "#hearing-devices" },
				{ t: "Ear Cleanings", href: "#ear-cleanings" },
				{ t: "Tinnitus / Lenire", href: "#tinnitus" },
				{ t: "Hearing Protection", href: "#hearing-protection" },
				{ t: "In-Ear Monitors", href: "#in-ear-monitors" },
				{ t: "Comms Earpieces", href: "#communication-earpieces" },
				{ t: "Not sure? Ask us.", href: "/contact" },
			],
		},

		// Hearing tests
		{
			after: "pricing_tests_more",
			field: "pricing_tests_prices",
			label: "Hearing tests – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "Every Year", price: "$185", note: "There's no new patient premium; visit us annually." },
				{ name: "Insurance May Help", price: "", note: "Coverage varies a lot. Call us and we'll check yours." },
				{ name: "Ear Cleaning", price: "Free", note: "If wax is in the way, we clear it at no additional charge." },
			],
		},
		{
			after: "pricing_tests_more",
			field: "pricing_tests_faq",
			label: "Hearing tests – FAQ",
			sub: FAQ,
			default: [
				{ q: "Why does the price vary from provider to provider?", a: "A Comprehensive Hearing Evaluation generally runs $100 to $300 depending on where you go, with about $150 as the national average. Hospital audiology departments run higher, sometimes $350 or more. We're at $185.\n\nWhat moves the number is how much testing actually happens. A basic appointment might be a tone test and a conversation. A comprehensive evaluation adds bone conduction, speech-in-noise, tympanometry, and extended high-frequency testing—and takes considerably longer. The tricky part is all of it gets categorized under \"hearing test.\" Ours is as comprehensive as it gets." },
				{ q: "I've seen free hearing tests offered elsewhere. Why not just do that?", a: "Sometimes pharmacies, health fairs, and hearing aid retailers offer free screenings, and there's nothing wrong with taking one—it'll tell you whether at least one part of your hearing is worth looking into.\n\nWhat it won't do is diagnose anything. A screening is pass or fail. It doesn't tell you the type of loss, the degree, or the shape of it, which is what determines what to do next. It's also generally the first step in a sales process rather than a clinical one." },
				{ q: "I saw a $125 hearing screening on your site. What's the difference?", a: "The screening is a basic test—air conduction only, tones from 250 to 8,000 Hz, and caps at about 30 minutes. It's built for school and job requirements, where someone needs a pass or fail on paper.\n\nThe comprehensive evaluation is what tells you what's actually happening: bone conduction as well as air, speech-in-noise testing, tympanometry, and extended high-frequency testing out to 20,000 Hz. It's about 75 minutes, and you leave understanding your hearing rather than holding a result.\n\nIf you book a screening and something turns up, we'll talk about whether the full evaluation makes sense." },
				{ q: "Is a test worth it if I don't have symptoms?", a: "That's the best time to come, honestly. Hearing changes slowly enough that most people don't notice until they've lost a fair amount, and a baseline taken while things are good is what makes a change visible later." },
				{ q: "How often should I come in?", a: "We recommend coming in once per year for a Comprehensive Hearing Evaluation. That's $185 annually.\n\nIf you wear hearing devices you bought from us, your annual evaluation is already included for the length of your care coverage." },
				{ q: "Do insurance plans cover this?", a: "Sometimes insurance helps. It varies a lot by plan, and it's not always obvious.\n\nOriginal Medicare covers a hearing exam only when a physician orders it to diagnose a medical condition—not routine tests or exams for fitting hearing aids. Medicare Advantage plans vary.\n\nSheila, our in-house insurance verification specialist, will check for you before you book. It's free, and you'll know what you'd owe before you come in. Just contact us to inquire." },
				{ q: "What are my options to pay?", a: "We take the usual—card, cash, HSA/FSA, and CareCredit if you'd like to spread the cost out.\n\nMore than that: if money is ever the reason you're hesitating, just call. Because we're independent, we can be flexible—and we'd rather figure something out than have you put it off." },
			],
		},

		// Hearing devices
		{
			after: "pricing_devices_included_heading",
			field: "pricing_devices_included",
			label: "Hearing devices – What's included (short list)",
			sub: [{ slug: "t", label: "Item" }],
			default: [
				{ t: "Help choosing the right solution" },
				{ t: "The devices themselves" },
				{ t: "A three-year manufacturer's warranty (typically)" },
				{ t: "A fitting programmed with real-ear measurement" },
				{ t: "45-day trial window for your devices" },
				{ t: "Every visit, adjustment, and cleaning for three years (typically)" },
				{ t: "A complete annual hearing evaluation" },
				{ t: "All repairs and supplies" },
				{ t: "Help with everything your devices connect to" },
				{ t: "A loaner set of devices if service is needed" },
				{ t: "One replacement if you lose or damage a device" },
				{ t: "A discount when you're ready to upgrade" },
				{ t: "A discount if you extend your coverage" },
				{ t: "A no-charge demo when new technology comes out" },
				{ t: "Weekly coaching emails, if you want them" },
			],
		},
		{
			after: "pricing_devices_details_button",
			field: "pricing_devices_details",
			label: "Hearing devices – What's included (all the details)",
			sub: [{ slug: "q", label: "Item" }, { slug: "a", label: "Details", type: "text" }],
			default: [
				{ q: "Help choosing the right solution", a: "We fit Oticon, Phonak, ReSound, Signia, Starkey, Widex, and Lyric, so the recommendation starts with your hearing rather than with a single manufacturer's catalog." },
				{ q: "The devices themselves", a: "We decided together on the technology level, the style, and whether to treat one ear or both." },
				{ q: "Typically, a three-year manufacturer's warranty", a: "The warranty covers the hardware itself. Terms vary by manufacturer, and your exact coverage is set when you buy." },
				{ q: "A fitting programmed with real-ear measurement", a: "A tiny microphone goes in your ear canal to measure what's actually reaching your eardrum, so the programming matches your ear instead of an average one. Test box measurements confirm the devices meet the manufacturer's own specs before they leave with you." },
				{ q: "45-day trial window", a: "The clock starts the day you're fitted, not the day you order. If your devices go back to the manufacturer for repair or a remake during that window, it starts over. If you decide to return them, the refund is the purchase price less $400 per device." },
				{ q: "Every visit, adjustment, and cleaning for three years (typically)", a: "Come in as often as you need while we're getting it right; most people come back three to five times in the first stretch alone. Real-ear measurement gets re-run at every adjustment, not just the first fitting." },
				{ q: "A complete annual hearing evaluation", a: "You get one every year for three years (typically), so we catch any change and keep your devices matched to it. That's a $185 value each year." },
				{ q: "All repairs and supplies", a: "We cover domes, wax guards, and the small parts that get replaced along the way." },
				{ q: "Help with everything your devices connect to", a: "Modern hearing technology talks to a lot of things: phone calls, streaming, the TV, your car, the app on your phone. Come on in, and we'll help you navigate it all." },
				{ q: "A loaner set of devices if service is needed", a: "If yours have to go out to the lab, you go home wearing something. You're never without." },
				{ q: "One replacement if you lose or damage a device", a: "You can use this once per device during the warranty period, with a deductible—usually $450 per device, $200 for a charger." },
				{ q: "A discount when you're ready to upgrade", a: "When it's time for new devices—usually three to five years out—you'll pay less than a first-time buyer." },
				{ q: "A discount if you extend your coverage", a: "If you'd rather keep your care going past the typical three-year coverage, you can extend it at a reduced rate rather than starting over." },
				{ q: "A no-charge demo when new technology comes out", a: "Manufacturers release new platforms every year or two. When something arrives that we think you should hear for yourself, you can try it—no cost, no commitment." },
				{ q: "Weekly coaching emails, if you want them", a: "The program is called 5 Keys to Communication Success: one short email a week for a year, with practical guidance for you and the people you live with. Opt in or out at any point." },
			],
		},
		{
			after: "pricing_tiers_intro",
			field: "pricing_tiers",
			label: "Device pricing – The three options",
			sub: [
				{ slug: "tag", label: "Small line above (e.g. This is us!)" },
				{ slug: "name", label: "Option" },
				{ slug: "price", label: "Price range" },
				{ slug: "text", label: "Text", type: "text" },
			],
			default: [
				{
					tag: "(Not us!)",
					name: "Costco & Big-Box Retail",
					price: "$1600-$3000",
					text: "This is the lowest price in prescription hearing care, and for a standard hearing loss, it can work. Basic testing, fitting, and follow-up are often included.\n\nWhat you may be trading is choice. These retailers carry a handful of house-labeled brands rather than the full manufacturer lineup, and their programming software is restricted (certain features aren't available to the person fitting you, even on devices that support them).\n\nIf your hearing is complicated, or your needs change, there's less room to adjust.",
				},
				{
					tag: "(This is us!)",
					name: "Audiologists & ENTs\n+ Mid-Level Technology",
					price: "$4500-$5500",
					text: "The mid-level pair from a private audiologist or ENT runs $4,100 to $4,700, so this is the middle of the market. It's where a lot of people land.\nCare is generally included for a period of time—we cover three years.\n\nMid-level technology handles ordinary life well: conversation, television, the phone, a restaurant that isn't packed. What it doesn't do is much of the sorting for you when a room gets genuinely hard.\n\nIf most of your listening happens in quiet or one-on-one, you may never miss what the higher tier does.",
				},
				{
					tag: "(This is us, too!)",
					name: "Audiologists & ENTs\n+ High-Level Technology",
					price: "$5500-$9500",
					text: "This is the top of a manufacturer's line and where many of our patients end up. Care is generally included here, too. For us, it's three years.\n\nHigher-level technology does more sorting in a crowded restaurant, a meeting, live music, or a car with the windows down. It also gives us more to work with—more channels, more settings, more room to adjust as your hearing changes.",
				},
			],
		},
		{
			after: "pricing_curious",
			field: "pricing_devices_faq",
			label: "Hearing devices – FAQ",
			sub: FAQ,
			default: [
				{ q: "Is financing available?", a: "Yes, financing is available! We offer CareCredit at both locations, and we take credit cards, cash, Apple Pay, and Google Wallet. Beyond that, we're flexible, and we mean it. If cost is the thing standing between you and hearing well, say something. We'd rather find a way to help than not." },
				{ q: "Does insurance cover hearing care and hearing aids?", a: "Sometimes insurance helps. Some plans cover all or part of hearing technology, and more are adding discount programs. It varies enormously, and most people don't know what their own plan covers (why would you if you haven't needed it yet?). So we check for you before you commit to anything. Sheila is our in-house insurance verification specialist, and she'll tell you what's covered, what your copay is, and what you'd owe out of pocket. That's free, and you can have the answer before you ever walk through the door.\n\nMedicare is the common exception. Original Medicare covers hearing tests only when a provider orders them to diagnose a medical condition—not routine tests, hearing technology, or fitting appointments. Medicare Advantage plans vary, which is another reason to let us check.\n\nOne more thing: if your out-of-pocket somewhere else is close to ours, tell us. We can often match it." },
				{ q: "I already have hearing aids from somewhere else. What is the cost for me?", a: "There are two options, depending on what you need.\n\nIf you bought your devices elsewhere and want us to take care of you: Our Direct Treatment Plan works with the devices you already own and includes: an initial hearing exam, a fitting with real-ear verification, counseling, and post-fitting follow-up visits. For a year, your hearing services and all your supplies are included. Starting in year two, office visits are $95.\n\nIf you just need local support: Maybe you've moved to Austin and need a local audiologist, or your devices are working fine and need a tune-up. Our service package is $450 and covers your first appointment—a clean and check, real-ear measurement, and programming adjustments—plus one follow-up. Additional visits are $95 per visit.\n\nWe work with all brands of hearing instruments, including Oticon, Lyric, Phonak, ReSound, Signia, Starkey, and Widex—no matter where you bought them." },
				{ q: "Is it worth it?", a: "Devices last three to five years, so the low end of our range comes out around $75 to $125 a month—with three years of care included.\n\nWaiting may cost you more in other ways.\n\nHearing is a skill, and your brain gets out of practice at the parts it stops using. When you finally do get devices, there's an adjustment period—your brain relearning sounds it hasn't processed in years. When you wait longer, that period gets longer. The research suggests further difficulties, including cognitive load and dementia risk.\n\nThere is one real risk, and it happens all the time: spending the money on devices and having them end up in a drawer. The truth is, that's almost never the device's fault—it's care that's too limited to get the fit and programming right, which is why we build three years of it into the price.\n\nIf you're not sure, come in for the no-charge consultation. It's sixty minutes, and there's no pressure or obligation to book anything afterward." },
			],
		},

		// Ear cleanings
		{
			after: "pricing_cleanings_more",
			field: "pricing_cleanings_prices",
			label: "Ear cleanings – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "Office Visit", price: "$95", note: "An exam to make sure wax is actually the problem." },
				{ name: "Wax Removal", price: "$115", note: "Added only if we remove wax from your ears." },
				{ name: "Total Cost", price: "$210", note: "The most you'll pay—usually once or twice per year." },
			],
		},
		{
			after: "pricing_cleanings_more",
			field: "pricing_cleanings_faq",
			label: "Ear cleanings – FAQ",
			sub: FAQ,
			default: [
				{ q: "Why would I pay and leave without a cleaning?", a: "Many people come in thinking they have wax, but they don't. Ears feel blocked for plenty of reasons that have nothing to do with earwax. Occasionally, we find something that needs a doctor first—a perforated eardrum, an infection—which means a cleaning would have to wait.\n\nYou'll see all of it on the monitor. You won't be guessing, and you'll leave with a plan." },
				{ q: "Is there a cheaper alternative?", a: "At-home kits and ear candling, the latter of which we do not recommend.\n\nKits run about $15, and plenty of people try one before they come in. The problem is that you can't see your own ear canal. If you have a perforated eardrum—and some people do without knowing it—flushing liquid into your ear can push it somewhere it shouldn't go. Kits also tend to soften wax without fully removing it, which can leave you feeling more blocked than when you started.\n\nEar candling is worth a word, too. Put frankly, it doesn't work.\n\nStudies have found it produces no suction at all, and the residue people point to afterward is the candle, not their earwax. The FDA has warned against it since 2010, and the risks are real—burns, a canal blocked with melted candle wax, a perforated eardrum." },
				{ q: "Why are some places more expensive?", a: "An ENT or urgent care generally runs $150 to $400 for ear cleanings. What you have to consider, though, is that you're not really comparing the same appointment.\n\nMost offices don't have an Earigator™, so removal elsewhere is a longer, more involved process—usually irrigation with a syringe (water pushed in under pressure) or manual removal with fine instruments. Both are legitimate. Both take longer, and neither is comfortable. Syringing in particular isn't safe for anyone with a perforated eardrum or a history of ear surgery, which is one reason we look before we touch anything.\n\nYou may also come across a device called the OtoSet. We bought one early on and don't use it now—it's loud and uncomfortable. Some practices still advertise it." },
				{ q: "What will this cost me every year?", a: "One or two cleanings a year is right for most people, so $210 to $420. Those who build up wax quickly may need more frequent cleanings. If you wear hearing devices or in-ear monitors, you'll need clear ears for those to work properly, so you may need to plan to come in more often. We’re happy to advise you." },
				{ q: "Does insurance cover it?", a: "We've never seen insurance cover an ear cleaning. It's typically HSA and FSA eligible, and we can run those cards." },
				{ q: "Is it worth it?", a: "If your ears are blocked, yes. Wax that fully occludes a canal can noticeably drop your hearing, and clearing it takes only a few minutes. If they're not blocked with wax, you've paid $95 for an exam that tells you what is going on—allergies, pressure, fluid behind the eardrum, something that needs a physician." },
			],
		},

		// Tinnitus
		{
			after: "pricing_tinnitus_more",
			field: "pricing_tinnitus_prices",
			label: "Tinnitus – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "Find the Cause", price: "$185", note: "A comprehensive hearing evaluation. Earwax removal included if needed." },
				{ name: "Treat the Cause", price: "Cost Varies", note: "Hearing loss is the most common cause. [Scroll up for hearing device pricing.](#hearing-devices)" },
				{ name: "Address Anything Remaining", price: "$2,900", note: "If ringing lingers, Lenire may help. All in: device, fitting, and three follow-up visits." },
			],
		},
		{
			after: "pricing_tinnitus_more",
			field: "pricing_tinnitus_faq",
			label: "Tinnitus – FAQ",
			sub: FAQ,
			default: [
				{ q: "What if the evaluation doesn't find a cause—do I still pay?", a: "Yes, the $185 covers the appointment either way. You get a clear picture of your hearing and what we've ruled out, which narrows the field considerably. Also, \"we don't see a hearing problem\" doesn't mean we're out of options. That's often when Lenire comes into the conversation." },
				{ q: "Does insurance cover any of this?", a: "Some plans help with the evaluation, some don't, and Medicare has specific rules. Our insurance specialist checks your benefits for free before you book. Just ask! Lenire isn't covered by any plan right now, and Medicare doesn't cover it either." },
				{ q: "What are my options to pay?", a: "Credit card, cash, Apple Pay, or Google Wallet. We also accept CareCredit, which lets you spread the cost over time. If cost is the obstacle, please let us know. We want you to have this care and may be able to find a way to help." },
				{ q: "Why is your Lenire price lower than other clinics?", a: "Published figures put Lenire around $4,000. Ours is $2,900, and we don't trim anything to get there: you get the device, the fitting, three follow-up visits, and a three-year warranty. We priced it that way so more people can try it. It's been a big relief for many of our patients." },
				{ q: "What are the long-term costs of tinnitus treatment?", a: "Once you've finished, the device is yours to keep—there's no subscription, no monthly fee, and no charge to keep using it. It comes with a three-year warranty covering device or headphone failure, though not damage or loss. The one part that can wear out is the Tonguetip, which is $350 to replace.\n\nSince you own the device, you can use it anytime you need it without paying again. Tinnitus tends to flare during stressful stretches, and a lot of people pick it up again for a while when that happens." },
				{ q: "Is Lenire worth $2,900?", a: "For many people, yes. Here's what the evidence says. In one real-world study, 91.5% of 220 patients had a clinically meaningful reduction in tinnitus. [See the research on Lenire's website.](#todo-lenire-research)\n\nIt's not a guarantee, though. Some people don't respond, and it takes real commitment (thirty minutes, twice daily, twelve weeks). We'll tell you honestly whether we think you're a good candidate before you invest." },
			],
		},

		// Hearing protection
		{
			after: "pricing_protection_more",
			field: "pricing_protection_prices",
			label: "Hearing protection – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "Filtered", price: "$350", note: "Custom with a swappable filter. Impressions included." },
				{ name: "Unfiltered", price: "$300", note: "Same custom earplugs, no filter. Impressions included." },
				{ name: "Cleaning Included", price: "", note: "No separate charge for ear cleaning before impressions" },
			],
		},
		{
			after: "pricing_protection_more",
			field: "pricing_protection_faq",
			label: "Hearing protection – FAQ",
			sub: FAQ,
			default: [
				{ q: "What makes the price go up or down?", a: "The filter, mostly. Filtered earplugs cost $50 more because they have a channel through the plug and a removable insert that controls how much sound gets in. If you don't need to hear anything while you're protected—sleeping, swimming, at the range—unfiltered does the job.\n\nElectronics are the other direction entirely. Those have a circuit inside that amplifies quiet sound and clamps down the moment something loud happens—so a shooter hears the range officer and still gets covered when the shot goes off. They can run up to $2,500, depending on the build, and we'll provide a quote before we order anything.\n\nNothing else moves the number. Not color, not finish, and not what your ear canal looks like." },
				{ q: "Are there cheaper or more expensive options?", a: "The cheapest hearing protection options are the mold-it-yourself kits (about $40, done at your kitchen table with boiling water). They're better than nothing, but they can't get past the second bend of your ear canal, which is the part that seals.\n\nIn-ear monitors are in the higher range, starting around $1,000 and going up from there. Those offer more than hearing protection, though. They feed you a mix off the soundboard so you can hear yourself on a loud stage.\n\nIn between are the other audiologists in town, and we're all priced within range of each other." },
				{ q: "Will insurance cover this?", a: "Insurance almost never covers hearing protection, and that's true no matter where you go. Insurance covers treatment, and this is prevention." },
				{ q: "Can I use my HSA or FSA?", a: "Usually, yes. For most people who pay with their HSA or FSA card, it goes through without a hitch. Some plans want a letter of medical necessity for hearing protection specifically, and a few won't cover it at all—so if you want certainty ahead of time, your plan administrator is the one to ask. We're happy to help you sort it out!" },
				{ q: "Can I split up the payment?", a: "Yes. We take CareCredit, which lets you spread it out over time. If the cost is what's standing between you and protecting your hearing, say so when you call. We'd much rather find a way than have you go without." },
				{ q: "Will my employer pay for custom earplugs?", a: "Sometimes, yes. A number of venue and bar owners around Austin send their staff to us and cover the cost, and it's more common in loud workplaces generally than people expect. It's worth asking. If you're arranging it for a whole crew, get in touch, and we'll take care of everything." },
				{ q: "Is it worth it?", a: "Honest answer: not for everyone. If your foam plugs stay put and don't bother you, keep using them. We give them away at venues around town. But if yours end up in your pocket by nine, then free isn't really free. You're paying for it in the second half of every show, with your long-term hearing. Custom runs $300 to $350 and lasts years, which works out to under $70 a year even if you only get five out of them." },
			],
		},

		// In-ear monitors
		{
			after: "pricing_iem_more",
			field: "pricing_iem_prices",
			label: "In-ear monitors – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "In-office impressions", price: "$185", note: "" },
				{ name: "On-site impressions", price: "$350–$650", note: "" },
				{ name: "Monitors, priced by the lab", price: "$500–$3,000", note: "" },
			],
		},
		{
			after: "pricing_iem_more",
			field: "pricing_iem_faq",
			label: "In-ear monitors – FAQ",
			sub: FAQ,
			default: [
				{ q: "The impression costs extra? I thought it was included with the monitor.", a: "Yes, and this comes up a lot. The monitors and impressions are separate purchases from two different businesses—your lab builds the monitors, and an audiologist takes the impressions." },
				{ q: "Why are impressions cheaper somewhere else?", a: "Impressions run anywhere from $50 to $185, and we can only speak to ours. At $185, you get two full sets, video otoscopy, wax removal if it's needed, and impressions taken to your lab's requirements—what we think it takes to get it right the first time." },
				{ q: "What makes one set of monitors $500 and another $3,000?", a: "Several factors matter: driver count, the lab you pick, and the faceplate features you choose. Labs also run seasonal pricing, and some musicians have endorsement deals that change the math. We're happy to share what we've learned over the years. Just ask." },
				{ q: "Is getting customs worth it versus universals?", a: "Universals run $50 to $1,500, and they're a good choice for many people. They're built to fit an average ear, though, and no ear is average. So the seal is approximate—maybe good at first, but worse after three songs when your jaw's been moving. That's when they can become a distraction or you pull them out entirely." },
				{ q: "What if I need wax to be removed first? How much does that cost?", a: "Usually, it's not an extra cost—we clean automatically during the impression appointment whenever we need to. In rare cases, if an ear is completely impacted, we may charge $125 for a cleaning." },
				{ q: "How soon will I have to pay for this again?", a: "We recommend new impressions every three years. Between now and then, if your fit is good and nothing's changed, new monitors can be built from the digital scan of your ears we have on file after your impression." },
			],
		},
		{
			after: "pricing_iem_onsite_a",
			field: "pricing_iem_onsite",
			label: "In-ear monitors – On-site fees",
			sub: PRICE_ROW,
			default: [
				{ name: "1-4 people", price: "$350 + impressions", note: "" },
				{ name: "5-10 people", price: "$500 + impressions", note: "" },
				{ name: "11+ people", price: "$650 + impressions", note: "" },
			],
		},

		// Communication earpieces
		{
			after: "pricing_comms_more",
			field: "pricing_comms_prices",
			label: "Communication earpieces – Price table",
			sub: PRICE_ROW,
			default: [
				{ name: "All In", price: "$335", note: "Custom earpiece plus impressions for one person" },
				{ name: "Groups Quoted", price: "", note: "Headcount and equipment drive the investment" },
				{ name: "Cleaning Included", price: "", note: "No separate charge for ear cleaning before impressions" },
			],
		},
		{
			after: "pricing_comms_dept_heading",
			field: "pricing_comms_dept_faq",
			label: "Communication earpieces – Departments FAQ",
			sub: FAQ,
			default: [
				{ q: "How much does it cost to outfit a department?", a: "We quote it. What drives the number is headcount, what equipment your people are connecting to, and whether we come to you for impressions. Send us those three things and we'll get you a real number—one you can take to procurement." },
				{ q: "Do you charge to come to us?", a: "Yes, and it's a flat fee based on group size: typically, $350 for one to four people, $500 for five to ten, $650 for eleven or more. That's on top of the per-person cost." },
				{ q: "Purchase orders, city contracts, and tax exemptions?", a: "All of it. We've been through the process with city departments here in Austin, so the paperwork side isn't new to us." },
			],
		},
		{
			after: "pricing_comms_indiv_heading",
			field: "pricing_comms_indiv_faq",
			label: "Communication earpieces – Individuals FAQ",
			sub: FAQ,
			default: [
				{ q: "What's the cheapest way to get a custom earpiece?", a: "There are moldable earpieces you shape yourself—you heat them in hot water and press them into your ear. They run $20 to $40 and they're better than the generic tip that came with your radio. If you're on the radio occasionally, that may be all you need.\n\nWhat they aren't is an impression of your ear canal. A molded-by-hand earpiece sits in the outer ear. Ours is built from a cast of the canal itself, which is what makes it stay put through a full shift and seal well enough to keep the radio quiet to everyone else." },
				{ q: "What will this cost me over time?", a: "Not much. These last years; some of our clients are still wearing pieces we made five and ten years ago." },
				{ q: "Can I use my HSA or FSA?", a: "Often, yes. People use HSA and FSA cards with us regularly. Eligibility depends on your plan and how the expense is documented—some administrators want a letter of medical necessity for hearing protection and custom earpieces. We're glad to provide one when appropriate." },
			],
		},
	],
};
export default page;
