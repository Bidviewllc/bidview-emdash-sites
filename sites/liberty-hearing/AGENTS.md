# Liberty Hearing Center (`sites/liberty-hearing/`)

Live audiology site (`libertyhearingcentertx.com`, College Station, TX) on Cameron's Cloudflare account (`239e9d015c7a3a39cdc2e9400312f553`).

## Two-Worker Production Architecture
- **Main site Worker (`liberty-hearing`, `sites/liberty-hearing/`):** D1 `liberty-hearing-db` (`c6fbfd7c-5c0f-42fc-9ff2-00dccd78892a`), R2 `liberty-hearing-media`, shared KV `SESSION` (`028dfa4da881449cb1fcfb8ae46b6e2e`). Pages are **prerendered static HTML** to eliminate EmDash's ~11 MB cold start. Hourly cron `0 * * * *` only. **NEVER re-enable Smart Placement or a per-minute keep-warm cron** (both measured worse/ineffective).
- **Forms Worker (`liberty-hearing-forms`, `forms-worker/`, ~6.6 KiB):** Owns `libertyhearingcentertx.com/api/contact*` and `www.*/api/contact*` (Workers Routes take precedence over Custom Domains). Deploy separately (`cd forms-worker && npx wrangler deploy`). Keep `src/pages/api/contact.ts` intact as fallback.

## Production Gotchas (Do Not Re-Learn)
- **NEVER set `trailingSlash: "always"`** in `astro.config.mjs` — it 404s `/` and breaks `/_emdash/admin` API calls. Use `build: { format: "directory" }` only.
- **NEVER put page CSS in `.astro` `<style>` blocks** — Astro silently omits stylesheet links in this project. Put all CSS in `public/assets/global.css`.
- **Chain build and deploy:** Verify `npm run build` exits 0 before `npx wrangler deploy` (a running `wrangler dev` triggers `dist/client: Device or resource busy` and would otherwise ship stale `dist/`). Install with `npm install --ignore-scripts`; never delete `node_modules/.vite` while `astro dev` is running; kill only your own PID/port.
- **Admin-UI-only CMS policy:** Do not add inline `createEditable()` handles without explicit approval from Vince.
- **Contact form & Turnstile spam defense:** `TURNSTILE_SECRET` (public sitekey `0x4AAAAAAE6gmKYYw7Z0RjWU`), `RESEND_API_KEY`, and `LEAD_TO` live on **both** Workers. Failing Turnstile or timing (`lhc_fs < 2000ms`) intentionally returns `303` and writes `[BLOCKED: <reason>]` to D1 without sending email so patient inquiries are never lost — check D1 if a client reports a missing lead email.
- **SEO & Schema single-emitter rule:** `<EmDashHead>` via `createPublicPageContext` emits description/canonical/OG tags — never duplicate them in `Base.astro` and never pass `siteName` (prevents duplicate bare `WebSite` JSON-LD; `Base.astro` emits `og:site_name` + `SITEWIDE_SCHEMA` + `schemaForPath()`). Do not hand-edit generated `src/lib/page-schema.ts`.
- **DNS rollback:** Pre-launch Squarespace DNS snapshot and restore procedure live in [LAUNCH-ROLLBACK.md](LAUNCH-ROLLBACK.md). NEVER touch the Google Workspace `MX` or `TXT` verification records.
