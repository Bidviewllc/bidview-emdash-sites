// Contact page (/contact): text and the hero photo, with Angie Schultz's
// Draftium wording as the starting values (copied 2026-12-21).
// *Words* in asterisks are italic; a line break stays one.
// The question form's fields are set in Plugins → Forms → Contact.
import { line, para, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-phone-call.jpg", alt: "A woman talking on a phone next to another woman." },
	text: [
		line("contact_hero_label", "Hero – Label (the page's H1)", "Contact Us"),
		line("contact_hero_display", "Hero – Headline", "We'd love to hear from you."),
		line("contact_online_heading", "Book online card – Headline", "Book Online, Anytime"),
		para("contact_online_text", "Book online card – Text", "Booking online is quick and easy. Simply choose your location, select the service that best fits your needs, and secure a day & time that work for you."),
		line("contact_online_button", "Book online card – Button", "Pick a Location to Start"),
		line("contact_today_heading", "Same-day card – Headline", "Want to Be Seen Today?"),
		para("contact_today_text", "Same-day card – Text", "Give us a call, and we'll do our best to get you in today—same-day demos included. (Yes, that means you may walk out wearing a hearing device!)"),
		line("contact_today_button", "Same-day card – Button", "Call Your Preferred Location"),
		line("contact_new_heading", "New patients card – Headline", "New Patients, Welcome"),
		para("contact_new_text", "New patients card – Text", "You don't need a referral to book an appointment. If you have questions first, please feel free to call us, [drop a note below](#ask), or click \"What to Expect.\""),
		line("contact_new_button", "New patients card – Button", "What to Expect"),
		line("contact_offices_heading", "Offices – Headline", "We have two convenient locations in Austin, Texas."),
		line("contact_office_button", "Offices – Book button", "Book Appointment"),
		line("contact_ask_heading", "Question form – Headline", "Have a question? Just ask."),
		para("contact_ask_text", "Question form – Text", "Call us or send a note about anything, and we'll get back to you within one business day."),
	],
};
export default page;
