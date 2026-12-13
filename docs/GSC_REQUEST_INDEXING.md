# Instructions for Claude in the browser: request indexing for the real pages

You are working in Google Search Console for **https://www.parmarproperties.in/** for the site owner.
The owner is already signed in. These are real, public pages that Google has "Discovered" but not yet indexed.
Your job is to ask Google to crawl them, a batch per day.

## Rules

- Only use **URL Inspection › Request indexing**. Do not use Removals, do not change settings, users or verification.
- If Google asks you to sign in or approve anything, **stop and ask the owner**.
- Daily quota is about 10 requests. When Google says the quota is exceeded, **stop** and report where you stopped.
- For every URL: paste it into the **"Inspect any URL"** bar at the top, wait for the result, then:
  - "URL is not on Google" / "Discovered - currently not indexed" / "Crawled - currently not indexed": click **Request indexing** and wait for the confirmation.
  - "URL is on Google": skip.
  - "Excluded by 'noindex' tag" or "Page with redirect": skip and note it (do not request).
  - "Not found (404)": skip and note it.
- Do the URLs in the order listed. Keep a tick list so tomorrow's run continues where today stopped.

## Batch A (do first, about 10)

1. https://www.parmarproperties.in/listing/locations/lower-parel
2. https://www.parmarproperties.in/listing/locations/malabar-hill
3. https://www.parmarproperties.in/listing/locations/sewri
4. https://www.parmarproperties.in/listing/locations/parel
5. https://www.parmarproperties.in/listing/locations
6. https://www.parmarproperties.in/listing/locations/lower-parel/residential/buy
7. https://www.parmarproperties.in/listing/locations/malabar-hill/residential/buy
8. https://www.parmarproperties.in/listing/locations/dadar-east/residential/buy
9. https://www.parmarproperties.in/listing/about
10. https://www.parmarproperties.in/contact

## Batch B (next day, about 10)

1. https://www.parmarproperties.in/listing/properties/piramal-mahalaxmi
2. https://www.parmarproperties.in/listing/properties/godrej-avenue-eleven
3. https://www.parmarproperties.in/listing/properties/runwal-malabar
4. https://www.parmarproperties.in/listing/properties/7-mahalaxmi
5. https://www.parmarproperties.in/listing/properties/lodha-aureus
6. https://www.parmarproperties.in/listing/properties/bayline-residences
7. https://www.parmarproperties.in/listing/properties/lokhandwala-minerva
8. https://www.parmarproperties.in/listing/properties/nirban-avenue-1
9. https://www.parmarproperties.in/listing/properties/palais-royale
10. https://www.parmarproperties.in/listing/properties/presidence-marina

## Batch C (day after, the rest)

1. https://www.parmarproperties.in/listing/properties/s3-epitome
2. https://www.parmarproperties.in/listing/properties/suraj-lumina
3. https://www.parmarproperties.in/listing/properties/the-odyssey-shapoorji-pallonji
4. https://www.parmarproperties.in/listing/market-intelligence/bandra-west-micromarket
5. https://www.parmarproperties.in/listing/market-intelligence/buying-penthouse-mumbai
6. https://www.parmarproperties.in/listing/market-intelligence/capital-gains-structuring
7. https://www.parmarproperties.in/listing/locations/sewri/residential/luxury-collection
8. https://www.parmarproperties.in/listing/developers

## After the three batches

1. Go to **Indexing › Pages** and write down **Indexed** and **Not indexed**.
2. Open **Discovered - currently not indexed** and **Crawled - currently not indexed**, click **Export › Download CSV**.
3. Open **Excluded by 'noindex' tag** and **Not found (404)**, click **Export › Download CSV**.

## Report format

```markdown
# Request-indexing report, <date>

Indexed: <n>  Not indexed: <n>

| URL | Result (requested / already on Google / noindex / redirect / 404 / quota reached) |
|---|---|

Stopped at: <url or "finished batch">
Anything unexpected:
- ...
```
