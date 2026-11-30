-- 0002_delivery_state.sql
-- Tracks notification delivery state, in-flight leases, and idempotency keys separately from initial D1 row creation.

ALTER TABLE lead_submissions ADD COLUMN delivery_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE lead_submissions ADD COLUMN delivery_lease_until_ms INTEGER NOT NULL DEFAULT 0;
ALTER TABLE lead_submissions ADD COLUMN delivery_idempotency_key TEXT NOT NULL DEFAULT '';
ALTER TABLE lead_submissions ADD COLUMN delivery_last_error TEXT NOT NULL DEFAULT '';
ALTER TABLE lead_submissions ADD COLUMN delivered_at TEXT NOT NULL DEFAULT '';
