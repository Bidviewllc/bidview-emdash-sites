# Site overhaul (December 2026)

Branch: `feat/bidview-site-overhaul`. Plan and sitemap: `agency-harness/12-bidview-growth/bidview-site-overhaul-plan.md` and `bidview-site-sitemap-plan.md`.

## Preview

https://bidviewmarketing-overhaul.cameron-239.workers.dev

The preview is a separate Worker (`bidviewmarketing-overhaul`) with its own D1 and R2. It answers `noindex`. The Worker named `bidviewmarketing-staging` is the LIVE site. Do not deploy this branch there until the content is approved.

```
npm run deploy:overhaul
```

The script checks the content, builds with `CLOUDFLARE_ENV=overhaul`, and refuses to deploy unless the built config names the preview Worker. Astro 7 needs Node 22.23.4 or later. On an older Node the script fetches a Node binary through npm for the build.

## What changed

- One header and footer on every page, with Industries and Services menus. One call to action: "Request a marketing audit" -> `/marketing-audit/`.
- Homepage copy (`Pages/bidview-homepage.html`): diagnosis-first message, real headings, static stat numbers, links to every industry and service hub, testimonial order.
- New pages: `/marketing-audit/`, `/free-tools/`, `/results/`, `/insights/`.
- 109 content pages (industries, services, articles) rendered by `src/components/MarketingPage.astro`.
  - Page list: `src/data/site-map.json`.
  - Page content: one JSON file per page in `src/data/pages/`.
  - Rules for the content: `content-brief/BRIEF.md`. Check: `npm run validate:content`.
- Audiology pages moved to `/audiology-marketing/...` and rewritten. Cosmetic healthcare pages fold into the medical spa page. Redirects are in `src/lib/legacy-redirects.ts`.
- `sitemap.xml` and `llms.txt` are generated from the page list.
- Schema: Organization, Person (about page), Service, Article, FAQPage, BreadcrumbList. VideoObject appears when the hero video is set.

## To add a page

1. Add the page to `src/data/site-map.json`.
2. Add its JSON file under `src/data/pages/` (path rules are in the brief).
3. Run `npm run validate:content`.

## Open before launch

Set in `src/lib/site.ts`:

- `HERO_VIDEO`: the recorded homepage video (file, poster, date, transcript). The play button is hidden on production until `src` is set.
- `BOOKING_URL`: the booking link for `/thank-you/`.

Other items:

- Homepage stats (`Pages/bidview-homepage.html`, stats section): the three figures are the ones on the live site. Each needs a verified number, timeframe, and client type.
- Case studies for `/results/`.
- Forms: both audit forms post to the existing forms Worker. The audit page folds its extra fields into `message`, so the Worker needs no change. The preview origin is not in the forms Worker allow list, so a preview submit redirects to the live `/thank-you/`. No test submit was sent, because a submit emails the team.
- Lead routing to Copilot is not built.
- The content is a first draft. An owner review for each field is still needed, and each regulated field needs a compliance read.
- `converted/` and `src/lib/wp-snapshot.ts` are no longer used by any page.
