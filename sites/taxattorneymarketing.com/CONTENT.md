# CONTENT.md - Canonical Copy, Evidence, and Commercial Governance Contract

Single source of copy constraints, approved operator facts, and open commercial gates for **Tax Attorney Marketing by Bidview** (`https://taxattorneymarketing.com`).

## 1. Brand & Operator Truth

- **Site Brand:** Tax Attorney Marketing by Bidview
- **Canonical Production Host:** `https://taxattorneymarketing.com` (domain purchased by Cameron and held in Cloudflare; DNS attachment and live publish remain gated pending review).
- **Backup Domain Note:** `TaxLawFirmMarketing.com` recorded in PRD as backup; not needed once `taxattorneymarketing.com` is approved for cutover.
- **Operator:** Bidview Marketing (`https://bidviewmarketing.com`), founded 2019 by Cameron LiButti (`https://cameronlibutti.com`).
- **Audience & Scope:** B2B marketing engineering and attorney-led video growth program for independent U.S. tax law firms (managing partners, firm owners, and marketing directors), starting with firms handling IRS and state tax controversy.
- **What This Site Is NOT:** Not a law firm, not a taxpayer resource, not a directory, and not a pay-per-lead or lead-resale vendor. No fake local office, no separate Google Business Profile, and no programmatic city pages.

## 2. Approved Facts & Strict Exclusions

### Approved Operator Facts
- Cameron LiButti holds a B.S. in Mechanical Engineering (2008) and spent roughly five years as an MEP consulting engineer in Chicago auditing and retrofitting building systems before entering search and marketing.
- Bidview Marketing was founded in 2019 (Cameron consulting since 2017) and has 13 years of marketing experience (10 years in SEO).
- Bidview has worked with 200+ businesses across 170+ managed locations.
- Production routing target (once staging review clears): `cameron@bidviewmarketing.com` (currently gated to `staging_sink` in `wrangler.jsonc`).

### Hard Exclusions (Never Publish Without Separate Written Substantiation)
- **No founder-page unverified percentages:** Do NOT use "40% of new leads from AI", "95% retention", "$10M revenue", or "doubled leads".
- **No informal competitor or package price anchors:** Do NOT publish "$3,500+" video-only comparisons or unapproved retainer fees.
- **No internal Bidview operating ratios:** Do NOT mention "10/80/10" in client-facing copy. Prospects care about outcomes, attorney time commitment, editorial accuracy, and consultation tracking.
- **No guaranteed outcomes:** Never promise search rankings, AI citations, video reach, lead counts, CPCs, or retained case volume.
- **No synthetic attorney media:** Never synthesize an attorney's voice or likeness, invent client anecdotes, or imply individual legal advice.
- **No placeholder case studies:** `/results/` stays omitted from public build, navigation, and `sitemap.xml` (`resultsApproved: false`) until a specific case study has written client/internal clearance.

## 3. Commercial Scope Governance (Proposed Baseline Pending Sign-Off)

Until Cameron and the delivery lead sign off on unit economics, fee, revision limits, and term:
- Present the **Attorney-Led Growth Program** on `/#offer` as an integrated monthly engagement with an **illustrative monthly baseline scoped per firm**:
  - Target attorney time: roughly 45 minutes of guided recording per monthly cycle plus one consolidated partner approval.
  - Illustrative monthly output under review: 1 flagship YouTube video, 4 short-form vertical clips, 1 priority practice-page video/transcript update, and 1 consultation scorecard, alongside ongoing SEO, AI visibility monitoring, and intake tracking.
  - Google Ads management is scoped only when specified in a firm's proposal, with media spend itemized and paid separately.
  - Revision limits, production cadence, content/account ownership, and handoff terms are documented in writing before signature.

## 4. Bidview Voice Rules Enforced by Automated Tests

1. **Zero em dashes** (`\u2014` or `--`) anywhere in visible prose, headings, titles, meta descriptions, or `llms.txt`.
2. **Zero banned corporate filler words** (`leverage`, `synergy`, `streamline`, `empower`, `holistic`, `game-changer`, `unlock`, `best-in-class`, `cutting-edge`, `next-level`, `dive deep`, `circle back`, `low-hanging fruit`, `move the needle`, `thought leader`, `world-class`, `unleash`, `transformative`, `revolutionary`, `paradigm`, `journey`).
3. **Plain, peer-level diagnosis register:** Respect legal judgment, show how measurements work before asking for trust, and openly disqualify firms looking for cheap personal back-tax lead volume.
