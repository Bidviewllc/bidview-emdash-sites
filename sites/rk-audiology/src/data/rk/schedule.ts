// Schedule appointment page (/schedule-appointment; its PAGES key is still
// "book-appointment"): text and the hero photo, with Angie Schultz's Draftium
// wording as the starting values (copied 2026-12-21).
// The booking links are the live site's scheduler links (rkaudiology.com, checked
// 2026-12-21). The free-visit links are still placeholders: fill them in the admin.
// *Words* in asterisks are italic; a line break stays one.
import { line, para, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-latte.jpg", alt: "A woman holding a coffee cup with latte art." },
	text: [
		line("book_label", "Hero – Label (the page's H1)", "Schedule Appointment"),
		line("book_display", "Hero – Headline", "We look forward to seeing you!"),
		line("book_online_heading", "Book online – Headline (both cards)", "Book Online, Anytime"),
		para("book_westlake_text", "Book online – RK Westlake text", "Come find us at The Schoolyard. Simply pick the service that fits your needs and grab a time that works."),
		para("book_south_text", "Book online – RK South Austin text", "We're over at Rivertree. Click to choose your service and book a time that suits you—we'll be ready when you get here."),
		line("book_online_button", "Book online – Button", "Pick Your Day & Time"),
		line("book_westlake_link", "Book online – RK Westlake booking link", "https://www.hearinghealthportal.com/scheduling/schedule.aspx?key=102962-4743"),
		line("book_south_link", "Book online – RK South Austin booking link", "https://www.hearinghealthportal.com/scheduling/schedule.aspx?key=102962-4647"),
		line("book_today_heading", "Same-day box – Headline", "Want to Be Seen Today? Give Us a Call"),
		para("book_today_text", "Same-day box – Text", "Call our Westlake team at {phone_westlake} or our RK South team at {phone_south} to check for availability."),
		line("book_today_button", "Same-day box – Button", "Location & Contact Info"),
		para("book_free_text", "Free visit – Text", "If you're not sure we're a fit, please come on in for a 60-minute, no-charge visit to meet us, ask your questions, and experience our office."),
		line("book_free_westlake_link", "Free visit – RK Westlake link", "#free-visit-westlake"),
		line("book_free_south_link", "Free visit – RK South link", "#free-visit-south-austin"),
	],
};
export default page;
