// The seven service pages' words, by service slug (/services/<slug>).
// "Hearing Devices: Fittings & Service" has no page of its own.
import type { ServicePage } from "./types";
import annualHearingExam from "./annual-hearing-exam";
import communicationEarpieces from "./communication-earpieces";
import earCleanings from "./ear-cleanings";
import hearingLoss from "./hearing-loss";
import hearingProtection from "./hearing-protection";
import inEarMonitors from "./in-ear-monitors";
import tinnitus from "./tinnitus";

export const SERVICE_PAGES: Record<string, ServicePage> = {
	"hearing-loss": hearingLoss,
	"ear-cleanings": earCleanings,
	tinnitus,
	"annual-hearing-exam": annualHearingExam,
	"in-ear-monitors": inEarMonitors,
	"hearing-protection": hearingProtection,
	"communication-earpieces": communicationEarpieces,
};
