// Home page (Design 2, Liz's pick, 2026-12-21): text, lists and photos, with
// Angie Schultz's Draftium wording as the starting values (copied 2026-12-21).
// *Words* in asterisks are italic; a line break stays one.
import { line, para, photo, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-hero-tattoo.jpg", alt: "A man with tattooed arms, seen from the side, wearing a hearing device behind his ear." },
	text: [
		line("heading", "Hero – Label (the small line under the headline)", "Independent Audiology Care in {city}, TX"),
		line("home_display", "Hero – Headline (the page's H1)", "Catch the nuance."),
		para("intro", "Hero – Description", "From a laugh to the leaves, we help you hear everything that makes life rich."),
		line("home_band_lead", "Lyric / Lenire band – First part", "Looking for Lyric or Lenire?"),
		line("home_band_soft", "Lyric / Lenire band – Second part (grey)", "We help with both."),
		line("home_opening_heading", "Opening – Headline", "Our ears do a lot for us."),
		para("home_opening_text", "Opening – Text", "They carry every voice, every melody, every small sound that fills in the world around us. And yet, *maybe you've felt a shift*—voices are getting muddy, or the ringing won't go away. Or maybe everything's fine, but your life is loud."),
		line("home_opening_last", "Opening – Last line (larger)", "Either way, hearing is on your mind. Let's fix that."),
		line("home_services_heading", "Services – Headline", "We're here to address your hearing needs."),
		line("home_services_note", "Services – Small line", "These are the services we're asked about most."),
		para("home_statement_lead", "Statement – First paragraph (grey)", "At RK Audiology, we know that our patients have full lives, and what we do here impacts them. It's why we consider it our *responsibility* to bring our best to every appointment."),
		line("home_statement_heading", "Statement – Headline", "... and the ears are just the beginning."),
		para("home_statement_text", "Statement – Text", "Every ear is different, and so is the life surrounding it. Where do you need to hear? What sounds matter most to you? What would make better hearing comfortable and natural for *you*? We take the time to understand it all before we offer a solution."),
		line("home_people_heading", "People – Headline", "We'd like you to meet... everybody."),
		para("home_people_text", "People – Text", "Some of us do the testing, some do the fitting, and some of us order the parts and answer the phones. All of us have the authority to take care of you the best we know how, and each of us intends to."),
		line("home_today_heading", "Same-day banner – Headline", "We can probably see you today."),
		para("home_today_text", "Same-day banner – Text", "If something's really bugging you today or you're feeling especially motivated to finally take care of this “ear thing,” give us a call.\n\nBoth our Westlake and South Austin offices can often see patients the same day."),
		line("home_treated_heading", "How you'll be treated – Headline (also on the location pages)", "How you can expect to be treated once you arrive."),
		para("home_treated_close", "How you'll be treated – Closing box text", "We know this is the kind of appointment that's easy to put off until there's “more time,” however, you don't have to. It's easy to set up a visit that works around your schedule."),
	],
	lists: [
		{
			after: "home_treated_heading",
			field: "home_treated_points",
			label: "How you'll be treated – Points",
			sub: [{ slug: "t", label: "Heading" }, { slug: "d", label: "Text", type: "text" }],
			default: [
				{ t: "Nothing missed.", d: "We don't guess at what's going on; we have the equipment to diagnose accurately. 3D digital ear scanning, video otoscopy, real-ear measurement, and more. Every test happens in front of you, so you see what we see." },
				{ t: "Nothing assumed.", d: "Different lives ask for different solutions. We have to get to know the person between the ears (the Tai Chi instructor, the touring musician, the grandparent at Sunday dinner) so we can confidently recommend your best solution." },
				{ t: "Nothing pushed.", d: "We are independent—we are not owned by a manufacturer or restricted to a product line. So whether you need ear cleaning, custom protection, in-ear monitors, tinnitus treatment, or hearing technology, your ears are our only agenda." },
			],
		},
	],
	photos: [
		photo("home_opening_photo", "Opening – Photo", "/assets/rk/photos/gn-guitar-friends.jpg", "A man playing guitar for a friend, seen from behind, with a hearing device behind his ear."),
		photo("home_statement_photo", "Statement – Photo", "/assets/rk/photos/gn-desk-model.jpg", "A man at his desk working on an architectural model."),
	],
};
export default page;
