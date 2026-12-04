import { SUBURBS } from "../data/places";
import { NEIGHBORHOOD_SLUGS } from "./proof";

export const SITE = "https://thechicagomarketingagency.com";
export const ORG_ID = `${SITE}/#organization`;

const NEIGHBORHOOD_NAMES = ["Lincoln Park", "Wicker Park", "Logan Square", "River North", "the Loop", "West Loop", "Bucktown", "Lakeview", "Old Town", "Gold Coast", "Streeterville", "Hyde Park", "Pilsen", "Bridgeport", "Andersonville", "Uptown", "Edgewater", "Rogers Park", "Ravenswood", "Lincoln Square", "Albany Park", "Irving Park", "Avondale", "Humboldt Park", "Ukrainian Village", "West Town", "South Loop", "Bronzeville", "Chinatown", "Little Italy"];
const SUBURB_NAMES = ["Evanston", "Skokie", "Glenview", "Northbrook", "Arlington Heights", "Schaumburg", "Libertyville", "Mundelein", "Vernon Hills", "Lake Forest", "Highland Park", "Waukegan", "Gurnee", "Naperville", "Oak Brook"];

function listWithAnd(items: string[]): string {
	if (items.length <= 1) return items.join("");
	return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export const ORG_DESCRIPTION =
	"The Chicago Marketing Agency is a digital marketing agency serving businesses in Chicago and the surrounding suburbs. " +
	"Its services are SEO, web design, paid advertising, content marketing, social media marketing, video production, and conversion optimization. " +
	`It has a page for each of these ${NEIGHBORHOOD_NAMES.length} Chicago neighborhoods: ${listWithAnd(NEIGHBORHOOD_NAMES)}. ` +
	`It also has suburb pages for ${listWithAnd(SUBURB_NAMES)}, in Cook, Lake, DuPage, and Will counties, Illinois. ` +
	"It also works with businesses elsewhere in Chicagoland.";

type ParentKey = "chicago" | "cook" | "lake" | "dupage" | "illinois";

interface AreaServed {
	"@type": string;
	"@id": string;
	name: string;
	sameAs?: string[];
	containedInPlace?: { "@id": string };
}

interface PlaceRow {
	group: "region" | "neighborhood" | "suburb";
	key: string;
	slug: string;
	type: string;
	name: string;
	qid: string;
	wiki: string;
	kgmid: string;
	parent: ParentKey | "";
	inOrg: boolean;
}

const PARENT_WIKI: Record<ParentKey, string> = {
	chicago: "Chicago",
	cook: "Cook County, Illinois",
	lake: "Lake County, Illinois",
	dupage: "DuPage County, Illinois",
	illinois: "Illinois",
};

function wikiId(title: string): string {
	return `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`;
}

function region(
	key: string,
	type: string,
	name: string,
	qid: string,
	wiki: string,
	kgmid: string,
	parent: ParentKey | "",
): PlaceRow {
	return { group: "region", key, slug: "", type, name, qid, wiki, kgmid, parent, inOrg: true };
}

function neighborhood(
	slug: string,
	name: string,
	qid: string,
	wiki: string,
	kgmid: string,
	inOrg: boolean,
): PlaceRow {
	return {
		group: "neighborhood",
		key: slug,
		slug,
		type: "Place",
		name,
		qid,
		wiki,
		kgmid,
		parent: "chicago",
		inOrg,
	};
}

function suburb(
	slug: string,
	name: string,
	qid: string,
	wiki: string,
	kgmid: string,
	parent: ParentKey,
): PlaceRow {
	return { group: "suburb", key: slug, slug, type: "City", name, qid, wiki, kgmid, parent, inOrg: true };
}

/** Linked places use Wikidata, English Wikipedia, and a Google Knowledge Graph ID. */
const ROWS: PlaceRow[] = [
	region("chicago", "City", "Chicago", "Q1297", "Chicago", "/m/01_d4", "cook"),
	region("illinois", "State", "Illinois", "Q1204", "Illinois", "/m/03v0t", ""),
	region("cook", "AdministrativeArea", "Cook County, Illinois", "Q108418", "Cook County, Illinois", "/m/0nvt9", "illinois"),
	region("lake", "AdministrativeArea", "Lake County, Illinois", "Q484263", "Lake County, Illinois", "/m/0nvd8", "illinois"),
	region("dupage", "AdministrativeArea", "DuPage County, Illinois", "Q109626", "DuPage County, Illinois", "/m/0nvrd", "illinois"),
	region("will", "AdministrativeArea", "Will County, Illinois", "Q483942", "Will County, Illinois", "/m/0l3kx", "illinois"),
	region("metro", "AdministrativeArea", "Chicago metropolitan area", "Q1754965", "Chicago metropolitan area", "/m/01w65s", ""),

	neighborhood("lincoln-park", "Lincoln Park, Chicago", "Q1795453", "Lincoln Park (community area), Chicago", "/m/026ksd", true),
	neighborhood("wicker-park", "Wicker Park, Chicago", "Q7998334", "Wicker Park, Chicago", "/m/02wtmcy", true),
	neighborhood("logan-square", "Logan Square, Chicago", "Q3257855", "Logan Square, Chicago", "/m/04d661", true),
	neighborhood("river-north", "River North, Chicago", "Q7337657", "River North", "/m/0bq2z8", true),
	neighborhood("the-loop", "The Loop, Chicago", "Q70626", "Chicago Loop", "/m/0gz469", true),
	neighborhood("west-loop", "West Loop, Chicago", "", "", "", false),
	neighborhood("bucktown", "Bucktown, Chicago", "", "", "", false),
	neighborhood("lakeview", "Lakeview, Chicago", "Q3216469", "Lake View, Chicago", "/m/01_93c", true),
	neighborhood("old-town", "Old Town, Chicago", "Q682357", "Old Town, Chicago", "/m/08rbfv", true),
	neighborhood("gold-coast", "Gold Coast, Chicago", "", "", "", false),
	neighborhood("streeterville", "Streeterville, Chicago", "Q3500287", "Streeterville", "/m/04czf8r", true),
	neighborhood("hyde-park", "Hyde Park, Chicago", "Q3143666", "Hyde Park, Chicago", "/m/01pm1d", true),
	neighborhood("pilsen", "Pilsen, Chicago", "", "", "", false),
	neighborhood("bridgeport", "Bridgeport, Chicago", "Q2925167", "Bridgeport, Chicago", "/m/02grjs", true),
	neighborhood("andersonville", "Andersonville, Chicago", "", "", "", false),
	neighborhood("uptown", "Uptown, Chicago", "Q2746755", "Uptown, Chicago", "/m/03djg5", true),
	neighborhood("edgewater", "Edgewater, Chicago", "Q3047557", "Edgewater, Chicago", "/m/0311h4", true),
	neighborhood("rogers-park", "Rogers Park, Chicago", "Q3030757", "Rogers Park, Chicago", "/m/02jdwl", true),
	neighborhood("ravenswood", "Ravenswood, Chicago", "Q7296558", "Ravenswood, Chicago", "/m/0fx123", true),
	neighborhood("lincoln-square", "Lincoln Square, Chicago", "Q598857", "Lincoln Square, Chicago", "/m/02y379", true),
	neighborhood("albany-park", "Albany Park, Chicago", "Q2830803", "Albany Park, Chicago", "/m/02y390", true),
	neighborhood("irving-park", "Irving Park, Chicago", "Q3154615", "Irving Park, Chicago", "/m/04sgr1", true),
	neighborhood("avondale", "Avondale, Chicago", "Q2874478", "Avondale, Chicago", "/m/04qwpk", true),
	neighborhood("humboldt-park", "Humboldt Park, Chicago", "Q3143236", "Humboldt Park, Chicago", "/m/03djfv", true),
	neighborhood("ukrainian-village", "Ukrainian Village, Chicago", "Q425765", "Ukrainian Village, Chicago", "/m/0fk710", true),
	neighborhood("west-town", "West Town, Chicago", "Q3567449", "West Town, Chicago", "/m/04t1ml", true),
	neighborhood("south-loop", "South Loop, Chicago", "Q25383226", "South Loop", "/g/11cjkvt3lh", true),
	neighborhood("bronzeville", "Bronzeville, Chicago", "", "", "", false),
	neighborhood("chinatown", "Chinatown, Chicago", "Q2963739", "Chinatown, Chicago", "/m/02kf47", true),
	neighborhood("little-italy", "Little Italy, Chicago", "Q1865650", "Little Italy, Chicago", "/m/067tkl", true),

	suburb("libertyville", "Libertyville, Illinois", "Q1787181", "Libertyville, Illinois", "/m/0sb34", "lake"),
	suburb("mundelein", "Mundelein, Illinois", "Q1812582", "Mundelein, Illinois", "/m/0sb56", "lake"),
	suburb("vernon-hills", "Vernon Hills, Illinois", "Q1973428", "Vernon Hills, Illinois", "/m/0sb9b", "lake"),
	suburb("lake-forest", "Lake Forest, Illinois", "Q575355", "Lake Forest, Illinois", "/m/0sb1r", "lake"),
	suburb("highland-park", "Highland Park, Illinois", "Q576671", "Highland Park, Illinois", "/m/0s9z_", "lake"),
	suburb("evanston", "Evanston, Illinois", "Q462799", "Evanston, Illinois", "/m/0psxp", "cook"),
	suburb("skokie", "Skokie, Illinois", "Q985536", "Skokie, Illinois", "/m/0s5n3", "cook"),
	suburb("glenview", "Glenview, Illinois", "Q1531184", "Glenview, Illinois", "/m/01_c_6", "cook"),
	suburb("northbrook", "Northbrook, Illinois", "Q570986", "Northbrook, Illinois", "/m/0s59c", "cook"),
	suburb("arlington-heights", "Arlington Heights, Illinois", "Q997132", "Arlington Heights, Illinois", "/m/0s4fg", "cook"),
	suburb("schaumburg", "Schaumburg, Illinois", "Q988162", "Schaumburg, Illinois", "/m/0s5md", "cook"),
	suburb("naperville", "Naperville, Illinois", "Q243007", "Naperville, Illinois", "/m/0s6g4", "dupage"),
	suburb("oak-brook", "Oak Brook, Illinois", "Q935479", "Oak Brook, Illinois", "/m/0s5bd", "dupage"),
	suburb("waukegan-gurnee", "Waukegan, Illinois", "Q578289", "Waukegan, Illinois", "/m/0sbbq", "lake"),
	suburb("waukegan-gurnee", "Gurnee, Illinois", "Q277066", "Gurnee, Illinois", "/m/0s9yz", "lake"),
];

function placeNode(row: PlaceRow): AreaServed {
	if (!row.qid) {
		return {
			"@type": "Place",
			"@id": `${SITE}/#place-${row.slug}-chicago`,
			name: row.name,
			containedInPlace: { "@id": wikiId("Chicago") },
		};
	}
	const id = wikiId(row.wiki);
	const node: AreaServed = {
		"@type": row.type,
		"@id": id,
		name: row.name,
		sameAs: [
			`https://www.wikidata.org/wiki/${row.qid}`,
			id,
			`https://www.google.com/search?kgmid=${row.kgmid}`,
		],
	};
	if (row.parent) node.containedInPlace = { "@id": wikiId(PARENT_WIKI[row.parent]) };
	return node;
}

const NODES = ROWS.map(placeNode);
const ORG_AREAS = NODES.filter((_, index) => ROWS[index].inOrg);
const REGION_BY_KEY = new Map<string, AreaServed>();
const NEIGHBORHOOD_BY_SLUG = new Map<string, AreaServed>();
const SUBURB_BY_SLUG = new Map<string, AreaServed[]>();
const SUBURB_COUNTY = new Map<string, ParentKey>();

ROWS.forEach((row, index) => {
	const node = NODES[index];
	if (row.group === "region") REGION_BY_KEY.set(row.key, node);
	if (row.group === "neighborhood") NEIGHBORHOOD_BY_SLUG.set(row.slug, node);
	if (row.group === "suburb") {
		const cities = SUBURB_BY_SLUG.get(row.slug) ?? [];
		cities.push(node);
		SUBURB_BY_SLUG.set(row.slug, cities);
		if (row.parent) SUBURB_COUNTY.set(row.slug, row.parent);
	}
});

function requireRegion(key: string): AreaServed {
	const regionNode = REGION_BY_KEY.get(key);
	if (!regionNode) throw new Error(`Missing area served region: ${key}`);
	return regionNode;
}

const orgNeighborhoods = ROWS.filter((row) => row.group === "neighborhood" && row.inOrg).length;
const orgSuburbs = ROWS.filter((row) => row.group === "suburb" && row.inOrg).length;
const orgRegions = ROWS.filter((row) => row.group === "region" && row.inOrg).length;
if (orgRegions !== 7 || orgNeighborhoods !== 24 || orgSuburbs !== 15 || ORG_AREAS.length !== 46) {
	throw new Error(
		`areaServed organization list must be 7 regions, 24 neighborhoods, and 15 suburbs (46). Got ${orgRegions}, ${orgNeighborhoods}, ${orgSuburbs} (${ORG_AREAS.length}).`,
	);
}

for (const slug of NEIGHBORHOOD_SLUGS) {
	if (!NEIGHBORHOOD_BY_SLUG.has(slug)) throw new Error(`Neighborhood slug missing from areaServed: ${slug}`);
}
for (const slug of NEIGHBORHOOD_BY_SLUG.keys()) {
	if (!(NEIGHBORHOOD_SLUGS as readonly string[]).includes(slug)) {
		throw new Error(`areaServed neighborhood is not a site page: ${slug}`);
	}
}
for (const place of SUBURBS) {
	if (!SUBURB_BY_SLUG.has(place.slug)) throw new Error(`Suburb slug missing from areaServed: ${place.slug}`);
}
for (const slug of SUBURB_BY_SLUG.keys()) {
	if (!SUBURBS.some((place) => place.slug === slug)) throw new Error(`areaServed suburb is not a site page: ${slug}`);
}

export function allAreasServed(): AreaServed[] {
	return ORG_AREAS.slice();
}

export function serviceAreasServed(): AreaServed[] {
	return [requireRegion("chicago"), requireRegion("metro"), requireRegion("illinois")];
}

export function neighborhoodAreaServed(slug: string): AreaServed[] {
	const place = NEIGHBORHOOD_BY_SLUG.get(slug);
	if (!place) throw new Error(`Unknown neighborhood slug: ${slug}`);
	return [place, requireRegion("chicago")];
}

export function suburbAreaServed(slug: string): AreaServed[] {
	const cities = SUBURB_BY_SLUG.get(slug);
	const countyKey = SUBURB_COUNTY.get(slug);
	if (!cities || cities.length === 0 || !countyKey) throw new Error(`Unknown suburb slug: ${slug}`);
	const areas = [...cities, requireRegion(countyKey)];
	if (slug === "naperville") areas.push(requireRegion("will"));
	areas.push(requireRegion("illinois"));
	return areas;
}

export function organizationNode() {
	return {
		"@type": "Organization",
		"@id": ORG_ID,
		name: "The Chicago Marketing Agency",
		url: `${SITE}/`,
		logo: `${SITE}/logo.png`,
		email: "hello@thechicagomarketingagency.com",
		description: ORG_DESCRIPTION,
		areaServed: allAreasServed(),
	};
}
