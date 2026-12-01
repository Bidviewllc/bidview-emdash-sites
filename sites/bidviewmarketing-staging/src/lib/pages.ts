// Marketing pages (industries, services, insight articles).
//
// The page LIST is src/data/site-map.json. The page CONTENT is one JSON file per
// page under src/data/pages/, written to content-brief/BRIEF.md and checked by
// content-brief/validate.mjs. To add a page: add it to site-map.json, add its
// JSON file, run the validator.
import siteMap from '../data/site-map.json';

export interface AccordionItem {
  title: string;
  body: string[];
  bullets?: string[];
}
export interface PageSection {
  h2: string;
  body: string[];
  bullets?: string[];
  after?: string[];
  accordion?: AccordionItem[];
}
export interface PageData {
  path: string;
  eyebrow: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: PageSection[];
  faq: { q: string; a: string }[];
  related: string[];
}
export interface SiteMapEntry {
  path: string;
  group: string;
  kind: 'hub' | 'page' | 'article';
  label: string;
  term: string;
  also: string[];
  linksTo?: string;
}

export const ENTRIES = siteMap as SiteMapEntry[];
const entryByPath = new Map(ENTRIES.map((e) => [e.path, e]));

const files = import.meta.glob<PageData>('../data/pages/**/*.json', { eager: true, import: 'default' });
const pageByPath = new Map<string, PageData>();
for (const page of Object.values(files)) pageByPath.set(page.path, page);

export const normalizePath = (pathname: string) => {
  const p = pathname.toLowerCase();
  return p.endsWith('/') ? p : `${p}/`;
};

export const getPage = (pathname: string) => pageByPath.get(normalizePath(pathname));
export const getEntry = (path: string) => entryByPath.get(path);
export const hasPage = (path: string) => pageByPath.has(path);

const depth = (path: string) => path.split('/').filter(Boolean).length;

/** Industry hubs shown on /industries/ and in the header, in display order. */
export const INDUSTRY_PATHS = [
  '/law-firm-marketing/',
  '/accounting-firm-marketing/',
  '/financial-advisor-marketing/',
  '/healthcare-marketing/',
  '/healthcare-marketing/dental-marketing/',
  '/audiology-marketing/',
  '/architecture-firm-marketing/',
  '/engineering-firm-marketing/',
  '/m-and-a-advisor-marketing/',
];

/** Service pages shown in the header, in display order. */
export const SERVICE_NAV_PATHS = [
  '/services/ai-search-visibility/',
  '/services/local-seo/',
  '/services/google-business-profile/',
  '/services/website-design/',
  '/services/paid-ads/',
  '/services/client-voice/',
  '/services/authority-video/',
  '/services/fractional-cmo/',
];

/** Pages listed as cards at the bottom of a hub. Only pages that have content. */
export function childrenOf(path: string): SiteMapEntry[] {
  const list =
    path === '/industries/'
      ? INDUSTRY_PATHS.map((p) => entryByPath.get(p)).filter((e): e is SiteMapEntry => !!e)
      : ENTRIES.filter(
          (e) => e.kind !== 'article' && e.path !== path && e.path.startsWith(path) && depth(e.path) === depth(path) + 1,
        );
  return list.filter((e) => pageByPath.has(e.path));
}

export const articles = () => ENTRIES.filter((e) => e.kind === 'article' && pageByPath.has(e.path));

/** Home > ... > this page, from the path segments. */
export function breadcrumbFor(path: string): { label: string; href?: string }[] {
  const parts = path.split('/').filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];
  let acc = '/';
  parts.forEach((part, i) => {
    acc += `${part}/`;
    const last = i === parts.length - 1;
    const label = acc === '/insights/' ? 'Insights' : (entryByPath.get(acc)?.label ?? part);
    if (last) crumbs.push({ label: pageByPath.get(acc)?.eyebrow ?? label });
    else if (entryByPath.has(acc) || acc === '/insights/') crumbs.push({ label, href: acc });
  });
  return crumbs;
}

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const linkLabel = (path: string) => {
  const core: Record<string, string> = {
    '/marketing-audit/': 'Request a marketing audit',
    '/free-tools/': 'Free tools',
    '/results/': 'Results',
    '/insights/': 'Insights',
    '/about/': 'About Bidview',
    '/contact-us/': 'Contact',
  };
  return core[path] ?? entryByPath.get(path)?.label ?? path;
};
