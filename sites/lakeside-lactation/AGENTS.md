# Lakeside Lactation (`sites/lakeside-lactation/`)

Live Astro + EmDash site (`lakeside-lactation.com` and `www.lakeside-lactation.com`, Libertyville, IL) on Cameron's Cloudflare account (`239e9d015c7a3a39cdc2e9400312f553`).

## Cloudflare Resources & Deploy
- Worker: `lakeside-lactation` (`wrangler.jsonc`), D1 `lakeside-lactation-db` (`c26964c5-8804-4f65-8595-a99ab845d844`), R2 `lakeside-lactation-media`, shared KV `SESSION` (`028dfa4da881449cb1fcfb8ae46b6e2e`).
- Deploy: `npm run build` then `npm run deploy` (after merging to `main` and bumping `CACHE_VERSION` in `src/worker.ts`). If Wrangler prints `fetch failed` after `Uploaded`, retry once.

## Production Gotchas (Do Not Re-Learn)
- **Elementor ID scoping (CRITICAL):** CSS in `public/v3-css/` / `combined.css` scopes to `.page-1122 .el.el-XXXXXXXX`. Every dynamic Astro component rendering CMS data (`Services`, `Testimonials`, `FAQ`) MUST preserve the exact `el-XXXXXXXX` class and `data-id` attributes or per-element typography/colors fall back to broken defaults.
- **Component twin trap:** Check `src/pages/index.astro` imports before editing section files:
  - `Services.astro` is what renders; sibling `Services.html` is NOT rendered (editing it is a no-op).
  - `Testimonials.astro` imports `Testimonials.html?raw`, injects `<style id="loop-701">`, and swaps only the swiper slides — preserve the outer wrapper-close depth so `.page-1122` does not collapse before Services.
- **Local `.wrangler/state/` route override:** EmDash D1 pages can override filesystem routes in local dev. If edits do not appear locally, stop dev, delete `.wrangler/state/`, and restart.
- **Clean URLs & third-party wiring:** Footer/legal links MUST use clean absolute paths (`/privacy-policy/`, `/terms-of-service/`, `mailto:lauren@lakeside-lactation.com`, `#about`/`#services`/`#faq`), never legacy `*/index.html` or `cdn-cgi/l/email-protection` paths (Workers returns 404). Keep GTM (`GTM-TWJJQRHW`), GA4 (`GT-5MRPRLX3`), and IntakeQ booking modal (`popup%3Aopen` intercept) intact.
