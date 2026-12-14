# Ontario contact form quarantine

After Turnstile accepts a submission, the server checks the message for promotional patterns. A match goes only to `contact_quarantine` in Ontario’s D1 database. The clinic receives no email. The first match creates the table. An absent table before the first match is expected. Existing leads are never moved. The honeypot and failed CAPTCHA checks still stop requests before storage.

## Review

Use the authorized Cloudflare D1 console for `ontario-hearing-db`. Start with metadata only.

```sql
SELECT id, created_at, reason
FROM contact_quarantine
ORDER BY created_at DESC
LIMIT 50;
```

Times are UTC. For a suspected false positive, look up only that ID in the same restricted console. The row retains the original name, email, phone, topic (`extra`) and message. Treat these as private patient data. Do not follow submitted links or copy details into issues or logs. Route a confirmed genuine inquiry through the clinic’s approved secure process. There is no automatic resend or deletion.

A storage failure returns HTTP 503 without sending the message. Check D1 availability and table permissions if logs report quarantine storage unavailable.

## Local verification

Use Node 24 and run `node --test tests/*.test.mjs` from this site. The contact tests use synthetic messages, in-memory SQLite, and mocked Turnstile and email calls.
