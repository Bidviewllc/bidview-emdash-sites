// Services hub (/services; its PAGES key is "services"): the hero text and photo.
// Angie wrote no hub page, so the headline is the homepage's services heading.
// The tiles come from the Services records (name and summary).
import { line, type RkPage } from "./types";

const page: RkPage = {
	hero: { src: "/assets/rk/photos/gn-music-is-love.jpg", alt: "A woman in a red jacket that reads \"Music is love,\" seen from behind under red light." },
	text: [
		line("services_hero_label", "Hero – Label (the page's H1)", "Services"),
		line("services_hero_heading", "Hero – Headline", "We're here to address your hearing needs."),
	],
};
export default page;
