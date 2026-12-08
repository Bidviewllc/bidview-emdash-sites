# Commonwealth Audiology (`sites/commonwealth-audiology/`)

Canonical standalone Astro 6 + EmDash 0.8.0 site (Georgetown, KY) on Cameron's Cloudflare account (`239e9d015c7a3a39cdc2e9400312f553`).

## Cloudflare Resources & Deploy
- **Staging:** Worker `commonwealth-audiology-staging` (`https://commonwealth-audiology-staging.cameron-239.workers.dev/`), D1 `commonwealth-audiology-staging-db` (`fde1d6dc-e694-4a68-a50c-55bc5dc5a3c5`), R2 `commonwealth-audiology-staging-media`.
- **Production:** D1 `commonwealth-audiology-db` (`c0ec066d-0263-4753-9e29-b3b5203deeb8`), R2 `commonwealth-audiology-media` (unseeded; prod Worker deploy requires Vince's approval). Shared KV `SESSION` `028dfa4da881449cb1fcfb8ae46b6e2e`.
- **Commands:** `npm install --ignore-scripts`, `npm run deploy:staging` (runs `scripts/deploy-staging.mjs` to patch `dist/server/wrangler.json` with staging bindings), `npm run deploy:production` (requires approval).

## Production Gotchas (Do Not Re-Learn)
- **Immutable media cache (CRITICAL):** EmDash serves media with `cache-control: public, max-age=31536000, immutable`. NEVER overwrite an image using the same `storageKey`/filename — always upload under a new filename, update `media.storage_key` + `ec_posts.featured_image.meta.storageKey`, then delete the old key.
- **D1 SQL imports & FTS5 triggers:** Strip `PRAGMA foreign_keys=OFF;`, `BEGIN TRANSACTION;`, and `COMMIT;` before `wrangler d1 execute --remote --file=...`. Before bulk SQL updates on `ec_posts`, drop `ec_posts` FTS5 triggers, apply updates, run `INSERT INTO _emdash_fts_posts(_emdash_fts_posts) VALUES('rebuild')`, then recreate the triggers.
- **Astro compiler `\n` bug:** Never place a literal `"\n"` escape inside an `.astro` template expression (breaks the Astro compiler). Keep newline splitting inside frontmatter helpers (see `splitParagraphs()` in `src/pages/index.astro`).
- **Booking & form notes:** All booking CTAs link to `/book-appointment/` (Suno iframe), not the external Suno URL directly. `seed/seed.json` is the source of truth for the 3-level nav on first boot. The contact form (`action="#"`) still needs a backend endpoint wired before production launch.
