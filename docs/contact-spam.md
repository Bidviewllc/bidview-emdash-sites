# Reviewing EmDash contact form quarantine

All rules run inside the receiving Worker. Messages and submitted URLs stay local to the handler during classification. Each deployment reads the shared matcher at build time. Rebuild each affected Worker after changing the rules. The Bidview and Liberty contact Workers have separate deployment targets from the site frontends.

## Finding a flagged message

Use the site's own authorized D1 console. Review the latest timestamps, IDs and reasons first. Open a specific record privately only if needed. Do not paste personal information into GitHub or Slack, or open submitted URLs. Follow the site's existing secure process for a genuine inquiry. No automated release, resend, or retroactive scan runs in production.

| Destination | Where to look |
| --- | --- |
| New Leaf | `form_submissions` with `delivery_status = 'blocked'`. The reason is in `delivery_detail`. |
| Bidview Marketing and Liberty (including its fallback) | `contact_submissions` with `extra LIKE '[BLOCKED:%'` |
| Chicago Marketing Agency | `ec_form_submissions` with `read_status = 'spam'` |
| Tax Attorney Marketing | `lead_submissions` with `delivery_status = 'suppressed_spam'`. Check `moderation_status`. |
| Ontario, Duet, GCM Homes, Florida Medical Hearing Aids, America's Best Hearing, Audiology and Hearing Centers, Campbell, Cary, JC, Maico, Raleigh, Roberts, Rose and WNC | `contact_quarantine` created on the first match. Query `SELECT id, created_at, reason FROM contact_quarantine ORDER BY created_at DESC LIMIT 50;` |

Some existing contact forms block links, non-ASCII text or certain email domains. Those heuristics now preserve matches for review under `legacy-spam`. This can include legitimate inquiries. The marketing sites also consider whether the writer is requesting a service. A matching content rule stops notification. Existing CAPTCHA, validation and honeypot behavior varies by site and may stop a request before the content check.

## Scope and testing

The scope is first-party forms with a message or note that can reach staff. The matcher does not filter direct email, third-party scheduling, newsletter addresses, structured pricing or wellness answers, or service forms without a message. Harness is a demo, Audiologist Directory and Commonwealth have placeholder forms, and Lakeside Lactation uses third-party scheduling.

Run `node --test scripts/contact-quarantine.test.mjs sites/ontario-hearing/tests/*.test.mjs sites/taxattorneymarketing.com/tests/*.test.mjs` on Node 24 from the repository root. Run New Leaf's own tests from its site directory with dependencies installed. The tests use synthetic data and fake delivery services. After deployment verify actual quarantine and delivery separately. A thank-you screen alone does not distinguish a saved lead from a quarantined submission.
