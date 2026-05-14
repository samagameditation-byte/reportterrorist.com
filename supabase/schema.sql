-- ReportTerrorist.com Database Schema
-- Run this in Supabase SQL Editor

-- Reports table
CREATE TABLE IF NOT EXISTS reports (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference     TEXT UNIQUE NOT NULL,
  platform      TEXT NOT NULL,
  content_url   TEXT NOT NULL,
  profile_url   TEXT NOT NULL,
  category      TEXT NOT NULL,
  description   TEXT NOT NULL CHECK (char_length(description) <= 2000),
  screenshot_urls TEXT[] DEFAULT '{}',
  anonymous     BOOLEAN DEFAULT FALSE,
  first_name    TEXT,
  last_name     TEXT,
  email         TEXT,
  country       TEXT NOT NULL,
  ip_hash       TEXT NOT NULL,
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'forwarded', 'reviewed', 'actioned', 'dismissed')),
  forwarded_to  TEXT[] DEFAULT '{}',
  forwarded_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Index for lookups
CREATE INDEX IF NOT EXISTS idx_reports_reference ON reports (reference);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports (status);
CREATE INDEX IF NOT EXISTS idx_reports_created_at ON reports (created_at DESC);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER reports_updated_at
  BEFORE UPDATE ON reports
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Row Level Security
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Only service role can access reports (no public access)
CREATE POLICY "Service role full access" ON reports
  FOR ALL
  USING (auth.role() = 'service_role');

-- Storage bucket for screenshots
INSERT INTO storage.buckets (id, name, public)
VALUES ('screenshots', 'screenshots', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: service role can upload
CREATE POLICY "Service role upload" ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'screenshots' AND auth.role() = 'service_role');

-- Public read for screenshots (authorities need access via URL)
CREATE POLICY "Public read screenshots" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'screenshots');

-- Auto-delete reports older than 90 days (run via pg_cron or Supabase Edge Function)
-- SELECT cron.schedule('cleanup-old-reports', '0 3 * * *', $$
--   DELETE FROM reports WHERE created_at < NOW() - INTERVAL '90 days';
-- $$);
