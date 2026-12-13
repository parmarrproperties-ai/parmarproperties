# Instructions for Claude in the browser: Google Search Console clean-up

You are working in Google Search Console for **https://www.parmarproperties.in/** on behalf of the site owner
(Parmar Properties). The owner is already signed in to Google in this browser.

## Background (what you need to know)

The Page indexing report on 13 Dec 2026 showed 67 indexed and 124 not-indexed pages:

| Reason | Pages | What it is |
|---|---|---|
| Not found (404) | 47 | Mostly property listings that were unpublished or deleted. **Fixed on the site:** a removed listing whose address names an area (e.g. `.../properties/lodha-vista-lower-parel`) now redirects (308) to that area's page (`/listing/locations/lower-parel`). Others still return 404, which is correct. |
| Excluded by 'noindex' tag | 31 | Empty budget, location-category and developer pages are deliberately `noindex`. **Fixed on the site:** the site no longer links to empty pages, so Google stops finding them. |
| Discovered - currently not indexed | 27 | Google has not crawled them yet. Normal for a young site. |
| Crawled - currently not indexed | 6 | Google judged them thin. |
| Page with redirect | 4 | http / non-www / trailing-slash variants. Normal. |
| Alternate page with proper canonical tag | 4 | `?tab=` and filter variants. Normal. |
| Duplicate without user-selected canonical | 4 | Unknown: you will collect the URLs. |
| Soft 404 | 1 | Unknown: you will collect the URL. |

## Rules

- Only do the steps below. Do **not** change users, permissions, settings, ownership verification, or remove the property.
- Do **not** use the Removals tool unless step 6 tells you to.
- If Google asks you to sign in, pick an account, or approve anything, **stop and ask the owner**.
- If a page looks different from these instructions, describe what you see and ask before guessing.
- "Request indexing" has a daily quota (about 10). If Google says the quota is exceeded, stop that step and note it.

## Step 0: Check the fix is live

1. Open `https://www.parmarproperties.in/listing/properties/test-old-listing-worli` in a new tab.
2. **Expected:** the browser ends up on `https://www.parmarproperties.in/listing/locations/worli`.
3. If it shows a "not found" page instead, the fix is not deployed yet: **stop here** and tell the owner
   "The redirect fix is not live yet; merge and deploy it first."

## Step 1: Open the report

1. Go to `https://search.google.com/search-console`.
2. In the property picker (top left) choose the property for `parmarproperties.in`
   (either `https://www.parmarproperties.in/` or the domain property `parmarproperties.in`).
3. Left menu: **Indexing › Pages**.
4. Write down the current numbers for **Not indexed** and **Indexed**.

## Step 2: Collect the URL list for every reason

Scroll to **Why pages aren't indexed**. For **each** row in the table:

1. Click the row.
2. Note the URLs in the **Examples** table (up to 1,000; page through if needed).
3. Click **Export** (top right) › **Download CSV**. Keep the file name as it is.
4. Go back to the report and repeat for the next reason.

Do this for all 8 reasons, including the normal ones.

## Step 3: Spot-check with URL Inspection

Use the search bar at the top ("Inspect any URL in ...") for:

- **3 URLs** from "Not found (404)". Click **Test live URL**. Record whether the live result is
  "Page with redirect" (good: fixed by the redirect), "Not found (404)" (fine if the listing is really gone),
  or "URL is available to Google" (the listing is back; it should be indexed).
- **The Soft 404 URL** and **every "Duplicate without user-selected canonical" URL**: click **Test live URL**,
  then **View tested page › Screenshot** and record what the page shows and the "User-declared canonical"
  and "Google-selected canonical" values.
- **2 URLs** from "Excluded by 'noindex' tag": record the URL. No action needed.

## Step 4: Resubmit the sitemaps

1. Left menu: **Indexing › Sitemaps**.
2. In **Add a new sitemap** enter `sitemap.xml` and click **Submit**.
3. Enter `listing/sitemap.xml` and click **Submit**.
4. Record the status and **Discovered pages** for both. If either says "Couldn't fetch" or shows errors, record the exact message.

## Step 5: Start validation

Back in **Indexing › Pages**, open each reason below and click **Validate fix**
(or **Start new validation** if the last one shows "Failed"):

- Not found (404)
- Excluded by 'noindex' tag
- Soft 404
- Duplicate without user-selected canonical
- Crawled - currently not indexed

Do **not** start validation for "Discovered - currently not indexed", "Page with redirect" or
"Alternate page with proper canonical tag". If a validation is already "Started", leave it.

## Step 6: Request indexing for the important pages

For each URL below, in order: paste it into the URL Inspection bar, wait for the result. If it says
"URL is not on Google" or "Discovered/Crawled - currently not indexed", click **Request indexing** and wait
for the confirmation. If it says "URL is on Google", or "Excluded by 'noindex' tag" (an empty page), skip it. Stop when the daily quota is reached and note
where you stopped.

1. `https://www.parmarproperties.in/`
2. `https://www.parmarproperties.in/listing`
3. `https://www.parmarproperties.in/listing/properties`
4. `https://www.parmarproperties.in/listing/developers`
5. `https://www.parmarproperties.in/listing/locations/worli`
6. `https://www.parmarproperties.in/listing/locations/mahalaxmi`
7. `https://www.parmarproperties.in/listing/locations/lower-parel`
8. `https://www.parmarproperties.in/listing/locations/prabhadevi`
9. `https://www.parmarproperties.in/about`
10. `https://www.parmarproperties.in/listing/commercials`

Use the Removals tool **only** if a 404 URL from step 3 still shows in Google search results with
private or wrong information (e.g. a wrong price). In that case ask the owner before submitting.

## Step 7: Report back

Write a report in this format and give it to the owner (they will pass it to Claude Code):

```markdown
# Search Console report, <date>

Indexed: <n>  Not indexed: <n>

## URLs per reason
### Not found (404)
- <url>
...
(one section per reason, all URLs)

## Spot checks (step 3)
| URL | Live test result | Notes / canonicals |
|---|---|---|

## Sitemaps (step 4)
| Sitemap | Status | Discovered pages | Errors |
|---|---|---|---|

## Validation started (step 5)
- <reason>: started / already running / not available

## Indexing requested (step 6)
- <url>: requested / already on Google / quota reached

## Anything unexpected
- ...
```

Attach the downloaded CSV files from step 2 if you can.
