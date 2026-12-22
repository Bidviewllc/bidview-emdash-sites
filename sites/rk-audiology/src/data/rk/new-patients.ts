// New Patients page (/new-patients; its PAGES key is "patient-resources"):
// text, lists and the hero photo, with Angie Schultz's Draftium wording as the
// starting values (copied 2026-12-21).
// *Words* in asterisks are italic, [words](/link) a link; a line break stays one.
// The patient forms link is a placeholder (#todo-patient-forms) until RK's
// forms address is known.
import { line, para, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-smile.jpg", alt: "A woman smiling." },
	text: [
		line("np_hero_label", "Hero – Label (the page's H1)", "New Patients"),
		line("np_hero_display", "Hero – Headline", "You are so welcome here."),
		para("np_hero_sub", "Hero – Line under the headline", "Did you know your first visit can be free? Book a 60-minute initial consult, no charge."),
		para("np_welcome_text", "Welcome – Text", "Starting care at a new practice can come with a lot of unknowns.\nLet's clear things up! This page covers what most new patients want to know.\n\nIf you'd rather call, we'd be delighted to talk—[contact us anytime](/contact)."),
		line("np_concerns_heading", "What's bothering you – Headline", "What's bothering you?"),
		para("np_concerns_text", "What's bothering you – Text", "Choose a service below and click to read all the details. If you're not sure, reach out. We're happy to help!"),
		line("np_practical_heading", "Practical stuff – Headline", "Let's cover all\nthe practical stuff."),
		line("np_forms_heading", "Practical stuff – Patient forms headline", "Patient Forms"),
		para("np_forms_text", "Practical stuff – Patient forms text", "Once you book, we'll send a few simple forms over. Fill them out before you come in, or knock them out [here](#todo-patient-forms)—whatever's easier for you."),
		line("np_insurance_heading", "Practical stuff – Insurance headline", "Insurance & Medicare"),
		para("np_insurance_text", "Practical stuff – Insurance text", "Most of what we do is private pay. Hearing exams are the exception—insurance may help cover those, though it varies widely from plan to plan, and Medicare has its own rules. The good news: you don't have to sort it out alone.\n\nSheila, our in-house insurance specialist, checks your benefits for free before you ever come in. Just ask! That way, you'll know what to expect—no surprises."),
		line("np_payment_heading", "Practical stuff – Payment headline", "Payment Options & Financing"),
		para("np_payment_text", "Practical stuff – Payment text", "We take cash, checks, all the major credit cards, Google Wallet, and Apple Pay. For bigger purchases, CareCredit lets you spread the cost out over time.\n\nIf you're in a tough situation, please tell us. Cost shouldn't be the reason you don't get help. We'll do our best to come up with a solution."),
		line("np_end_heading", "Closing – Headline", "No reason required."),
		para("np_end_text", "Closing – Text", "If your ears are on your mind, that's reason enough.\nCome on in; we'd be delighted to meet you."),
		line("np_end_button", "Closing – Button", "Schedule Appointment"),
	],
	lists: [
		{
			after: "np_concerns_text",
			field: "np_concerns",
			label: "What's bothering you – Services",
			sub: [
				{ slug: "name", label: "Service" },
				{ slug: "quote", label: "What the patient says" },
				{ slug: "button", label: "Link text" },
				{ slug: "link", label: "Link (e.g. /services/tinnitus)" },
			],
			default: [
				{ name: "Hearing Loss & Devices", quote: "\"Everyone's mumbling.\"", button: "See What's Going On", link: "/services/hearing-loss" },
				{ name: "Ear Cleanings (Wax Removal)", quote: "\"I need this wax gone.\"", button: "Say No More", link: "/services/ear-cleanings" },
				{ name: "Tinnitus (Ringing in Ears)", quote: "\"Enough with the ringing!\"", button: "Let's Find the Cause", link: "/services/tinnitus" },
				{ name: "Annual Hearing Exam", quote: "\"Probably time I got tested.\"", button: "It's So Easy & So Important", link: "/services/annual-hearing-exam" },
				{ name: "In-Ear Monitors", quote: "\"The stage mix is rough.\"", button: "Get Customs", link: "/services/in-ear-monitors" },
				{ name: "Hearing Protection", quote: "\"Foam plugs don't cut it.\"", button: "See Your Options", link: "/services/hearing-protection" },
				{ name: "Communication Earpieces", quote: "\"Can't hear what I need to.\"", button: "Individuals & Groups", link: "/services/communication-earpieces" },
			],
		},
		{
			after: "np_payment_text",
			field: "np_faq",
			label: "Questions",
			sub: [
				{ slug: "q", label: "Question" },
				{ slug: "a", label: "Answer", type: "text" },
			],
			default: [
				{ q: "What should I bring?", a: "Bring your medication list and hearing devices you wear (even ones we didn't fit). If you're new to us and have a recent hearing test, bring it along too." },
				{ q: "Can I come in today?", a: "Often, yes. Contact us during office hours at either location. A real person will answer and let you know what's available today." },
				{ q: "Should someone join me?", a: "If you'd like. A spouse or friend may catch what you miss, and if they know you well, they can even offer insight into our conversation." },
				{ q: "Is parking easy?", a: "Very. Westlake has a free lot at The Schoolyard with no time limit (park on any side). South Austin has a lot out front, and we're at street level." },
				{ q: "How do I reschedule?", a: "Just reach out and let us know. Call the office or send a message, and we'll find you another time. Life happens; we'll work with you!" },
				{ q: "I have a question first.", a: "Ask away! Call either office, send us a message, or come in for a free consult and ask in person. You don't have to be a patient to talk with us." },
			],
		},
	],
};
export default page;
