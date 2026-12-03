-- ============================================================================
-- Project data, December 2026 (run AFTER migration 019_project_facts_and_contact.sql)
--
-- 1. Land parcel / OC / amenities for the 8 existing draft listings.
-- 2. Byculla and Tardeo added to the location catalogue (+ draft location pages).
-- 3. Five more South Mumbai projects (Worli, Byculla, Mahalaxmi) as DRAFTS.
--
-- Everything was researched from public sources (developer pages, press releases,
-- MahaRERA-linked portals) in December 2026. Sources disagree on some numbers, so:
--   * every new listing is saved as a Draft, with "Price on Request" and no
--     configurations or prices. Check each one in the admin before publishing;
--   * figures marked "(confirm)" had conflicting sources;
--   * OC is marked only where the developer itself has said it was received.
-- Check MahaRERA (maharera.maharashtra.gov.in) for the final word on each.
--
-- Safe to run more than once: rows are matched by title / slug.
-- ============================================================================

BEGIN;

-- ---------------------------------------------------------------------------
-- 1. Existing 8 drafts: land parcel and OC
-- ---------------------------------------------------------------------------
UPDATE public.properties SET land_parcel = 'approx. 2.63 acres', oc_received = false,
  oc_details = NULL, listing_type = 'new'
WHERE title ILIKE 'Godrej Trilogy%';

UPDATE public.properties SET land_parcel = 'approx. 2 acres', oc_received = false, listing_type = 'new'
WHERE title ILIKE 'Embassy Citadel%';

UPDATE public.properties SET land_parcel = 'approx. 1.7 acres', oc_received = false, listing_type = 'new'
WHERE title ILIKE 'Mahindra BeaconHill%' OR title ILIKE 'Mahindra Beacon Hill%';

-- Sources give 3.11 and 3.27 acres: left blank until confirmed.
UPDATE public.properties SET land_parcel = NULL, oc_received = false, listing_type = 'new'
WHERE title ILIKE 'Godrej Avenue Eleven%';

UPDATE public.properties SET land_parcel = 'approx. 0.86 acres', listing_type = 'new'
WHERE title ILIKE 'Lodha Vista%';

-- World View is one tower of the ~17-acre Lodha World Towers estate.
UPDATE public.properties SET land_parcel = 'approx. 17 acres (World Towers estate)', listing_type = 'new'
WHERE title ILIKE 'Lodha World View%';

-- Developer: Towers A and B have OC; Tower C (phase 2) is under construction.
UPDATE public.properties SET land_parcel = '5.75 acres', oc_received = true,
  oc_details = 'Towers A & B (Tower C under construction)', listing_type = 'new'
WHERE title ILIKE 'Rustomjee Crown%';

-- The owner's listing document says OC received; public sources conflict.
-- Left OFF: switch "OC received" on in the admin once the OC copy is seen.
UPDATE public.properties SET land_parcel = 'approx. 0.49 acres', listing_type = 'new'
WHERE title ILIKE 'Kalpataru Oceana%';

-- Amenities from public project pages, added as exclusive amenities where a
-- listing has none yet (the admin can edit or remove them).
INSERT INTO public.property_amenities (property_id, custom_label, display_order)
SELECT p.id, a.label, a.ord
FROM public.properties p
JOIN (VALUES
  ('Godrej Trilogy%', 'Clubhouse', 1), ('Godrej Trilogy%', 'Swimming pool', 2),
  ('Godrej Trilogy%', 'Gymnasium', 3), ('Godrej Trilogy%', 'Multipurpose hall', 4),
  ('Godrej Trilogy%', 'Kids'' play area', 5), ('Godrej Trilogy%', 'Covered parking', 6),
  ('Mahindra Beacon%', 'Clubhouse', 1), ('Mahindra Beacon%', 'Swimming pool', 2),
  ('Mahindra Beacon%', 'Gymnasium', 3), ('Mahindra Beacon%', 'Sky lounge', 4),
  ('Mahindra Beacon%', 'Kids'' play area', 5),
  ('Godrej Avenue Eleven%', 'Clubhouse', 1), ('Godrej Avenue Eleven%', 'Swimming pool', 2),
  ('Godrej Avenue Eleven%', 'Gymnasium', 3), ('Godrej Avenue Eleven%', 'Landscaped gardens', 4),
  ('Embassy Citadel%', 'Clubhouse', 1), ('Embassy Citadel%', 'Swimming pool', 2),
  ('Embassy Citadel%', 'Gymnasium', 3)
) AS a(pattern, label, ord) ON p.title ILIKE a.pattern
WHERE NOT EXISTS (SELECT 1 FROM public.property_amenities x WHERE x.property_id = p.id);

-- ---------------------------------------------------------------------------
-- 2. Locations: Byculla and Tardeo (filter catalogue + draft editorial pages)
-- ---------------------------------------------------------------------------
INSERT INTO public.lookup_locations (slug, name, display_order)
SELECT v.slug, v.name, v.ord
FROM (VALUES ('mahalaxmi', 'Mahalaxmi', 29), ('byculla', 'Byculla', 30), ('tardeo', 'Tardeo', 31)) AS v(slug, name, ord)
WHERE NOT EXISTS (SELECT 1 FROM public.lookup_locations l WHERE lower(l.name) = lower(v.name))
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.locations (name, slug, city, is_active, publication_status, sort_order)
SELECT v.name, v.slug, 'Mumbai', false, 'draft', v.ord
FROM (VALUES ('Byculla', 'byculla', 21), ('Tardeo', 'tardeo', 22)) AS v(name, slug, ord)
WHERE NOT EXISTS (SELECT 1 FROM public.locations l WHERE l.slug = v.slug);

-- ---------------------------------------------------------------------------
-- 3. New projects (DRAFT, price on request)
-- ---------------------------------------------------------------------------
WITH
  loc AS (SELECT id, lower(name) AS name FROM public.lookup_locations),
  apt AS (SELECT id FROM public.lookup_property_types WHERE slug = 'apartment' LIMIT 1),
  uc  AS (SELECT id FROM public.lookup_construction_status WHERE slug = 'under-construction' LIMIT 1),
  oc  AS (SELECT id FROM public.lookup_construction_status WHERE slug = 'ready-oc-received' LIMIT 1),
  src (slug, title, tagline, description, highlights, developer_name, location_name, sub_location,
       status, possession, rera, land, oc_received, oc_details, is_new_launch, sort_order) AS (
    VALUES
    (
      'runwal-raaya-worli', 'Runwal Raaya',
      'Sea-facing luxury towers on a 4.2-acre Worli land parcel',
      'Runwal Raaya is a luxury residential development by Runwal on a land parcel of about 4.2 acres in Worli, with two towers planned and sea views towards the Arabian Sea. MahaRERA lists possession in December 2032, with a developer target of December 2030. MahaRERA: Tower 1 P51900080252, Tower 2 P51900080218.',
      ARRAY['About 4.2-acre land parcel in Worli', 'Two residential towers', 'Large clubhouse with infinity pool', 'Sea-facing residences'],
      'Runwal', 'worli', 'Worli, South Mumbai',
      'uc', 'December 2032 (MahaRERA); target December 2030',
      'P51900080252, P51900080218', '4.2 acres', false, NULL, true, 20
    ),
    (
      'prestige-nautilus-worli', 'Prestige Nautilus',
      'Premium 4, 5 and 6 BHK residences on Dr Annie Besant Road, Worli',
      'Prestige Nautilus by Prestige Group is a premium residential project on Dr Annie Besant Road, Worli, with three towers of 4, 5 and 6 BHK homes and 35+ amenities. MahaRERA lists possession in December 2032.',
      ARRAY['Three towers on Dr Annie Besant Road', '4, 5 and 6 BHK residences', '35+ amenities including indoor and outdoor pools'],
      'Prestige Group', 'worli', 'Dr Annie Besant Road, Worli',
      'uc', 'December 2032 (MahaRERA)',
      'P51900009720', 'approx. 1.75-2 acres (confirm)', false, NULL, false, 21
    ),
    (
      'birla-niyaara-worli', 'Birla Niyaara',
      'Phased luxury development by Birla Estates in Worli',
      'Birla Niyaara is a luxury residential development by Birla Estates (Aditya Birla Group) in Worli, built in phases as part of an integrated development of about 14 acres. Phase 1 (P51900031916) and Phase 2 (P51900054455) are MahaRERA-registered; confirm the possession date for each phase before publishing.',
      ARRAY['Part of an approx. 14-acre integrated development', 'Phase 1 and Phase 2 MahaRERA-registered', 'LEED pre-certified residential project', '35+ amenities'],
      'Birla Estates', 'worli', 'Worli, South Mumbai',
      'uc', 'Phase-wise (confirm with MahaRERA)',
      'P51900031916, P51900054455', 'approx. 14 acres (integrated development)', false, NULL, false, 22
    ),
    (
      'piramal-aranya-byculla', 'Piramal Aranya',
      'Towers beside Rani Baug, Byculla, with OC received for Avyan, Arav and Ahan I',
      'Piramal Aranya by Piramal Realty sits beside the 60-acre Rani Baug gardens in Byculla, on a land parcel of about 7 acres. Towers Avyan and Arav are delivered with Occupation Certificate, Ahan I has received its OC, and Ahan II is topped out and under construction. MahaRERA: Avyan P51900003324, Arav P51900018039, Ahan P51900020330, Ahan II P51900051735.',
      ARRAY['Overlooks the 60-acre Rani Baug gardens', 'About 7-acre land parcel', 'OC received: Avyan, Arav and Ahan I', '40+ amenities'],
      'Piramal Realty', 'byculla', 'Rani Baug, Byculla East',
      'oc', 'Ready; Ahan II under construction',
      'P51900018039, P51900020330, P51900051735', 'approx. 7 acres', true, 'Avyan, Arav & Ahan I', false, 23
    ),
    (
      'piramal-mahalaxmi', 'Piramal Mahalaxmi',
      'Sea and racecourse views from Mahalaxmi, with OC received for the Central Tower',
      'Piramal Mahalaxmi by Piramal Realty has three towers on a land parcel of about 4 acres in Mahalaxmi, with views of the Arabian Sea and the Mahalaxmi Racecourse. The South Tower is delivered, the Central Tower has received its Occupation Certificate, and the North Tower is topped out with finishing work in progress. MahaRERA: South P51900015854, Central P51900016482, North P51900021057.',
      ARRAY['About 4-acre land parcel in Mahalaxmi', 'South Tower delivered; Central Tower OC received', 'Sea and racecourse views'],
      'Piramal Realty', 'mahalaxmi', 'Mahalaxmi, South Mumbai',
      'oc', 'Ready (South & Central); North Tower finishing',
      'P51900015854, P51900016482, P51900021057', 'approx. 4 acres', true, 'South & Central Towers', false, 24
    )
  )
INSERT INTO public.properties (
  slug, title, name, tagline, description, project_overview, highlights,
  developer_name, lookup_location_id, sub_location, locality, location_details,
  property_type_id, status_id, possession_date, possession, rera_id, rera_number,
  land_parcel, oc_received, oc_details, listing_type,
  is_new_launch, recently_added, price_on_request,
  publication_status, is_active, status, sort_order, meta_title, meta_description
)
SELECT
  s.slug, s.title, s.title, s.tagline, s.description, s.description, s.highlights,
  s.developer_name, (SELECT id FROM loc WHERE loc.name = s.location_name ORDER BY id LIMIT 1), s.sub_location, s.sub_location, s.sub_location,
  (SELECT id FROM apt),
  CASE WHEN s.status = 'oc' THEN coalesce((SELECT id FROM oc), (SELECT id FROM uc)) ELSE (SELECT id FROM uc) END,
  s.possession, s.possession, s.rera, s.rera,
  s.land, s.oc_received, s.oc_details, 'new',
  s.is_new_launch, true, true,
  'draft', false, 'inactive', s.sort_order,
  s.title || ' | ' || initcap(s.location_name) || ', Mumbai',
  left(s.tagline || '. ' || s.description, 250)
FROM src s
WHERE NOT EXISTS (SELECT 1 FROM public.properties p WHERE p.slug = s.slug);

-- Amenities for the new projects (as published on the developer / portal pages).
INSERT INTO public.property_amenities (property_id, custom_label, display_order)
SELECT p.id, a.label, a.ord
FROM public.properties p
JOIN (VALUES
  ('runwal-raaya-worli', 'Infinity pool', 1), ('runwal-raaya-worli', 'Clubhouse', 2),
  ('runwal-raaya-worli', 'Gymnasium', 3), ('runwal-raaya-worli', 'Private theatre', 4),
  ('runwal-raaya-worli', 'Sports courts', 5), ('runwal-raaya-worli', 'Landscaped gardens', 6),
  ('runwal-raaya-worli', 'Kids'' play area', 7),
  ('prestige-nautilus-worli', 'Swimming pool', 1), ('prestige-nautilus-worli', 'Indoor pool', 2),
  ('prestige-nautilus-worli', 'Gymnasium', 3), ('prestige-nautilus-worli', 'Multi-purpose court', 4),
  ('prestige-nautilus-worli', 'Clubhouse', 5), ('prestige-nautilus-worli', 'Jogging track', 6),
  ('prestige-nautilus-worli', 'Kids'' play area', 7),
  ('birla-niyaara-worli', 'Swimming pool', 1), ('birla-niyaara-worli', 'Indoor pool', 2),
  ('birla-niyaara-worli', 'Gymnasium', 3), ('birla-niyaara-worli', 'Cricket pitch', 4),
  ('birla-niyaara-worli', 'Podium parking', 5),
  ('piramal-aranya-byculla', 'Clubhouse', 1), ('piramal-aranya-byculla', 'Swimming pool', 2),
  ('piramal-aranya-byculla', 'Gymnasium', 3), ('piramal-aranya-byculla', 'Landscaped podium', 4),
  ('piramal-aranya-byculla', 'Kids'' play area', 5), ('piramal-aranya-byculla', 'Garden views (Rani Baug)', 6),
  ('piramal-mahalaxmi', 'Clubhouse', 1), ('piramal-mahalaxmi', 'Swimming pool', 2),
  ('piramal-mahalaxmi', 'Gymnasium', 3), ('piramal-mahalaxmi', 'Landscaped deck', 4),
  ('piramal-mahalaxmi', 'Kids'' play area', 5)
) AS a(slug, label, ord) ON p.slug = a.slug
WHERE NOT EXISTS (
  SELECT 1 FROM public.property_amenities x WHERE x.property_id = p.id AND x.custom_label = a.label
);

COMMIT;

-- Check: SELECT title, land_parcel, oc_received, oc_details, listing_type, publication_status
--        FROM public.properties ORDER BY sort_order;
