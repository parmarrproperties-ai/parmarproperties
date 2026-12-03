-- 019: project facts on every listing, and the corrected public contact details.
--
-- 1. properties gets:
--    listing_type    new | resale | rental  (Resale and Rent tabs on the site)
--    rent_per_month  text shown instead of a sale price for rentals
--    land_parcel     project land size as text, e.g. '5.75 acres'
--    oc_received     Occupation Certificate received (OC badge)
--    oc_details      optional note, e.g. 'Towers A & B (2024)'
--    youtube_url     walkthrough / project film embedded on the detail page
-- 2. Listings whose construction status is "Ready (OC received)" are marked oc_received.
-- 3. site_branding: the landline is replaced by the mobile number and the email is
--    office@parmarproperties.in (the address used on www.parmarproperties.in).
--
-- Safe to run more than once.

ALTER TABLE public.properties
  ADD COLUMN IF NOT EXISTS listing_type   text    NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS rent_per_month text,
  ADD COLUMN IF NOT EXISTS land_parcel    text,
  ADD COLUMN IF NOT EXISTS oc_received    boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS oc_details     text,
  ADD COLUMN IF NOT EXISTS youtube_url    text;

ALTER TABLE public.properties DROP CONSTRAINT IF EXISTS properties_listing_type_check;
ALTER TABLE public.properties
  ADD CONSTRAINT properties_listing_type_check CHECK (listing_type IN ('new', 'resale', 'rental'));

CREATE INDEX IF NOT EXISTS properties_listing_type_idx
  ON public.properties (listing_type)
  WHERE deleted_at IS NULL;

UPDATE public.properties p
SET oc_received = true
FROM public.lookup_construction_status s
WHERE p.status_id = s.id
  AND s.name ILIKE '%OC received%'
  AND p.oc_received = false;

-- Contact details (only if the table exists; older projects may not have it).
DO $$
BEGIN
  IF to_regclass('public.site_branding') IS NOT NULL THEN
    ALTER TABLE public.site_branding ALTER COLUMN contact_landline SET DEFAULT '+91 93222 32899';
    ALTER TABLE public.site_branding ALTER COLUMN whatsapp_number  SET DEFAULT '919322232899';
    ALTER TABLE public.site_branding ALTER COLUMN contact_email    SET DEFAULT 'office@parmarproperties.in';
    ALTER TABLE public.site_branding ALTER COLUMN advisory_email   SET DEFAULT 'office@parmarproperties.in';
    ALTER TABLE public.site_branding ALTER COLUMN social_links     SET DEFAULT
      '{"facebook":"https://www.facebook.com/people/Parmar-Properties/61556751864965/","instagram":"https://www.instagram.com/parmar_properties","youtube":"https://www.youtube.com/@parmarpropertiesofficial","linkedin":"https://www.linkedin.com/company/parmar-properties-and-infrastructure-pvt-ltd/"}'::jsonb;

    UPDATE public.site_branding
    SET contact_landline = '+91 93222 32899',
        contact_mobile   = '+91 93222 32899',
        whatsapp_number  = '919322232899',
        contact_email    = 'office@parmarproperties.in',
        advisory_email   = 'office@parmarproperties.in',
        social_links     = coalesce(social_links, '{}'::jsonb) || jsonb_build_object(
          'facebook',  'https://www.facebook.com/people/Parmar-Properties/61556751864965/',
          'instagram', 'https://www.instagram.com/parmar_properties',
          'youtube',   'https://www.youtube.com/@parmarpropertiesofficial',
          'linkedin',  'https://www.linkedin.com/company/parmar-properties-and-infrastructure-pvt-ltd/'
        ),
        updated_at = now();
  END IF;
END $$;
