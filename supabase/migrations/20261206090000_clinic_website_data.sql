-- Facts each clinic publishes on its OWN website, collected by
-- scripts/crawl-clinic-websites.js. Image and logo URLs are references to the
-- clinic's site: they are not copied, and the site shows them only once the
-- clinic has given permission (media_permission = 'granted', e.g. on claim).

ALTER TABLE public.clinics
  ADD COLUMN IF NOT EXISTS website_data jsonb,
  ADD COLUMN IF NOT EXISTS website_checked_at timestamptz,
  ADD COLUMN IF NOT EXISTS website_status text,
  ADD COLUMN IF NOT EXISTS social_links jsonb,
  ADD COLUMN IF NOT EXISTS languages text[],
  ADD COLUMN IF NOT EXISTS services_on_website text[],
  ADD COLUMN IF NOT EXISTS booking_url text,
  ADD COLUMN IF NOT EXISTS website_logo_url text,
  ADD COLUMN IF NOT EXISTS website_image_urls text[],
  ADD COLUMN IF NOT EXISTS media_permission text NOT NULL DEFAULT 'pending';

DO $$ BEGIN
  ALTER TABLE public.clinics ADD CONSTRAINT clinics_media_permission_check
    CHECK (media_permission IN ('pending', 'granted', 'declined'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

COMMENT ON COLUMN public.clinics.website_data IS 'Raw facts from the clinic''s own website (JSON-LD, links, pages read, fetched_at). Internal; not shown as-is.';
COMMENT ON COLUMN public.clinics.website_image_urls IS 'Image URLs on the clinic''s own site. Not copied; show only when media_permission = granted.';
COMMENT ON COLUMN public.clinics.media_permission IS 'pending | granted | declined: whether the clinic allows AppointPanda to show its own photos and logo.';

-- Let the anon role read the public-facing new columns like the rest of clinics.
-- (Column grants follow the table grant; nothing extra needed unless the table
-- uses column-level privileges.)
