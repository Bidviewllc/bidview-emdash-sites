// Every RK page module, keyed by its PAGES slug (src/data/page-settings.ts).
// Each holds the page's editable text, lists and photos (Pages → <page> in the
// admin), with Angie Schultz's Draftium wording as the starting values.
// Keys that differ from the address: "book-appointment" is /schedule-appointment,
// "patient-resources" is /new-patients, "services" is the /services hub.
import type { RkPage } from "./types";
import about from "./about";
import contact from "./contact";
import home from "./home";
import newPatients from "./new-patients";
import pricing from "./pricing";
import schedule from "./schedule";
import servicesHub from "./services-hub";

export const HS_PAGES: Record<string, RkPage> = {
	home,
	about,
	contact,
	pricing,
	services: servicesHub,
	"book-appointment": schedule,
	"patient-resources": newPatients,
};
