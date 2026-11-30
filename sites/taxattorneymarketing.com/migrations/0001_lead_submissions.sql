-- 0001_lead_submissions.sql
-- Server-side lead persistence for Tax Attorney Marketing by Bidview.
-- Every legitimate inquiry is stored in D1 before HTTP 200 is returned to the browser.

CREATE TABLE IF NOT EXISTS lead_submissions (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL UNIQUE,
  firm_name TEXT NOT NULL,
  firm_website TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  matter_types_json TEXT NOT NULL DEFAULT '[]',
  bottleneck TEXT NOT NULL DEFAULT '',
  problem_note TEXT NOT NULL DEFAULT '',
  landing_page TEXT NOT NULL DEFAULT '/',
  submitted_from_page TEXT NOT NULL DEFAULT '/contact/',
  utm_source TEXT NOT NULL DEFAULT '',
  utm_medium TEXT NOT NULL DEFAULT '',
  utm_campaign TEXT NOT NULL DEFAULT '',
  utm_term TEXT NOT NULL DEFAULT '',
  utm_content TEXT NOT NULL DEFAULT '',
  content_id TEXT NOT NULL DEFAULT '',
  source_bucket TEXT NOT NULL DEFAULT 'unknown',
  lead_stage TEXT NOT NULL DEFAULT 'unique_submission',
  moderation_status TEXT NOT NULL DEFAULT 'clean',
  environment TEXT NOT NULL DEFAULT 'staging',
  delivery_status TEXT NOT NULL DEFAULT 'stored_staging_only',
  delivery_receipt_id TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_lead_submissions_created_at
  ON lead_submissions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_lead_submissions_stage_status
  ON lead_submissions (lead_stage, moderation_status);
