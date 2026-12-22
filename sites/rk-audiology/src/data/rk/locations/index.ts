// Location pages' words, by office slug (the office records' `slug`).
import type { LocationPage } from "./types";
import westlake from "./westlake";
import southAustin from "./south-austin";

export type { LocationPage } from "./types";
export const LOCATION_PAGES: Record<string, LocationPage> = {
	westlake,
	"south-austin": southAustin,
};
