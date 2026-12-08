# Bidview EmDash Sites (`bidview-emdash-sites`)

Monorepo of Bidview client Astro + EmDash CMS sites (`sites/*`) and shared Cloudflare Workers (`workers/*`).

## Source of Truth & Deploy Rules
- `main` on GitHub is the single source of truth; deploy only from a clean, freshly pulled `main` using each site's exact command in [DEPLOYMENT-RUNBOOK.md](DEPLOYMENT-RUNBOOK.md). Never trigger unapproved live deploys.
- Production Workers live in Cameron's Cloudflare account (`239e9d015c7a3a39cdc2e9400312f553`) unless noted in a site's `wrangler.jsonc`.
- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET`, `DATAFORSEO_*`, `SLACK_ALERTS_WEBHOOK`, `GCM_*`) live only in Cloudflare Worker secrets or GitHub Actions secrets — never commit secrets.
- Install dependencies per site (never at repo root) with `npm install --ignore-scripts` on Windows to skip native `better-sqlite3` builds; clear `node_modules/.vite`, `.astro`, `dist`, and `.wrangler/deploy` before production deploys.

## Key References
- [DEPLOYMENT-RUNBOOK.md](DEPLOYMENT-RUNBOOK.md) — per-site Cloudflare deploy & rollback procedures
- [PRICE-CALCULATOR-PLAYBOOK.md](PRICE-CALCULATOR-PLAYBOOK.md) — static calculator export workflow (`scripts/export-calculator-static.cjs`)
- [docs/specs/2026-10-13-reviews-sync-design.md](docs/specs/2026-10-13-reviews-sync-design.md) — `workers/reviews-sync` architecture, D1 IDs, cron schedule, and write-safety invariants
- Per-site production gotchas live in `sites/<site>/AGENTS.md` (with `@AGENTS.md` `CLAUDE.md` pointers where present).

## Repo Hygiene & Verification Commands
Run before opening or updating any PR:
```bash
node scripts/lint-repo-hygiene.mjs
node --test scripts/lint-repo-hygiene.test.mjs
node --test workers/reviews-sync/tests/*.test.mjs
node --test sites/taxattorneymarketing.com/tests/*.test.mjs
```
- Never commit duplicated upstream `.agents/skills/**` bundles, plain-text git symlink stubs, inactive nested `sites/*/.github/workflows/` copies, or departed Nov 2026 staff names in active docs/configs/workflows (enforced by `scripts/lint-repo-hygiene.mjs` and `.github/workflows/repo-hygiene-ci.yml`).
