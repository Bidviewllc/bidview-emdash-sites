# Tax Attorney Marketing by Bidview (`taxattorneymarketing.com`)

Standalone B2B acquisition website operated by **Bidview Marketing** (`https://bidviewmarketing.com`) targeting independent U.S. tax controversy and tax law firms.

## Architecture & Stack

- **Location:** `bidview-emdash-sites/sites/taxattorneymarketing.com/` (keeps `thechicagomarketingagency` and `cameronlibutti.com` untouched).
- **Pre-rendered HTML + Modular ESM Compiler (`scripts/build.mjs`):** Zero third-party build bloat; compiles all routes, `sitemap.xml`, `robots.txt`, and `llms.txt` from centralized config (`src/config/site.mjs`) and copy governance (`CONTENT.md`).
- **Cloudflare Workers + D1 Lead Persistence (`src/worker.mjs` + `migrations/0001_lead_submissions.sql` + `migrations/0002_delivery_state.sql`):**
  - Enforces `X-Robots-Tag: noindex, nofollow` and `Disallow: /` on `robots.txt` whenever served on a preview host (`*.workers.dev` or `localhost`) or when `ENVIRONMENT !== "production"`.
  - Redirects `www.taxattorneymarketing.com` to `https://taxattorneymarketing.com`, and any `http://` request on the apex or www host to the matching `https://` URL (`301` for GET and HEAD, `308` for other methods). Host, scheme, and trailing-slash fixes are one redirect, so they do not chain.
  - Validates `POST /api/contact` on the server, blocks accidental taxpayer SSNs/EINs (`422`) before persistence, separates honeypot-flagged spam (`202`), keeps one inquiry row per `submissionId` in D1 (`lead_submissions`), separates row persistence from provider notification acceptance (`saved_pending` -> `sending` lease -> `accepted` / `failed_retryable` / `ambiguous_timeout`), recovers failed notifications from the stored inquiry on retry, and prevents duplicate sends across overlapping retries.
  - Sends the inquiry notification through the Cloudflare Email Routing `EMAIL` binding (`CONTACT_DELIVERY_MODE = "cloudflare_email"`). The binding has no idempotency key, so a send that ends without a confirmed outcome is replayed up to 3 total sends, all with the same `Message-ID`. Resend stays in the Worker as an optional transport (`CONTACT_DELIVERY_MODE = "resend"` plus `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`); production does not use it.

## Routes

| Route | Purpose | Indexable (Prod) |
|---|---|---|
| `/` | Homepage: Tax Attorney Marketing & Tax Law Firm Marketing + `/#offer` | Yes |
| `/video-content/` | Flagship service page: Attorney-led video workflow & editorial storyboard | Yes |
| `/seo/` | Traditional & local search architecture for IRS and state disputes | Yes |
| `/google-ads/` | Optional scoped paid search & negative-keyword screening | Yes |
| `/ai-visibility/` | AI visibility, AEO & ChatGPT prompt benchmark + sample report | Yes |
| `/intake-tracking/` | Five-stage inquiry-to-consultation reconciliation & deduplication | Yes |
| `/resources/` | Practical guides for tax law firm marketing | Yes |
| `/resources/seo-for-tax-attorneys/` | Practical SEO guide for tax controversy firms | Yes |
| `/resources/how-to-get-tax-resolution-clients/` | How to get tax resolution clients: bought leads, CPA referrals, SEO, and Google Ads | Yes |
| `/resources/irs-notice-pages-for-tax-resolution-firms/` | Which IRS notices get a page, what a CP504 page says versus a CP2000 page, and how fast to call | Yes |
| `/resources/tax-resolution-leads-vs-google-ads-and-seo/` | Compare shared leads, exclusive bought leads, tax lien lists, and owned Google Ads plus SEO | Yes |
| `/resources/tax-attorney-website-design/` | What a tax attorney website should include, how builds compare, and how to keep rankings through a redesign | Yes |
| `/about/` | Bidview engineering roots, senior delivery accountability, partner sign-off | Yes |
| `/contact/` | B2B firm inquiry form with taxpayer PII shield & idempotent retry | Yes |
| `/privacy/` | Privacy Notice identifying Bidview Marketing as operator | Yes |
| `/terms/` | Terms of Use (B2B scope, no legal advice, commercial governance) | Yes |
| `/404.html` | Helpful 404 directory | `noindex` |
| `/results/` | **Gated (`resultsApproved: false`)** — omitted until a verified case study clears | Omitted |

## Commands

```sh
node scripts/build.mjs          # Build static HTML, CSS, sitemap.xml, robots.txt, llms.txt
node scripts/build.mjs --check  # Verify committed public/ output matches source modules
node --test tests/*.test.mjs    # Run voice, SEO, canonical, and staging intake tests
node scripts/dev-server.mjs     # Run local Worker + SQLite D1 staging preview on :4388
```

## Explicit Production Gates (Do Not Execute Without Separate Approval)

1. **Commercial sign-off:** Confirm monthly retainer fee, exact video/clip cadence, revision limits, and contract term with Cameron and the delivery lead (`src/config/site.mjs`).
2. **Case proof clearance:** Keep `SITE.features.resultsApproved = false` until a reviewed case study has written approval for numbers and attribution.
3. **Production delivery (live):** D1 `taxattorneymarketing-db` is bound with both migrations applied, `ENVIRONMENT` is `"production"`, the custom domains serve the Worker, and notifications use the Cloudflare `EMAIL` binding. Email Routing must stay enabled on the zone, with `cameron@bidviewmarketing.com` as a verified destination address.
