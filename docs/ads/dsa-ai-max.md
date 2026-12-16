# Dynamic Search Ads and AI Max: setup for rothenhall.com

Dynamic Search Ads (DSA) skip keyword lists. Google reads the site, matches
searches to pages, writes the headline from the page (mostly its `<title>` and
H1) and picks the landing page at auction time. We write only the descriptions.
Google is folding DSA into **AI Max for Search**, which does the same job
through search term matching, text customization and final URL expansion. The
inputs below work for both.

## What the site now does for this (December 2026)

- **Titles say what we sell.** Money pages lead with the searcher's words, for
  example "AI Marketing Firm for SEO, GEO and Paid Media", "Growth, SEO and GEO,
  Creative and AI Marketing", "Book an AI Visibility Diagnostic". Case studies
  carry the work in the title ("Heapvue Case Study: B2B Paid Acquisition and
  Technical SEO").
- **H1 text reads correctly.** The homepage and /research headings rendered
  with no spaces between lines ("AI marketingfor companies"). Fixed.
- **AdsBot is let in by name** in `robots.txt` (AdsBot ignores the `*` group).
- **Pages we never want as landing pages are already out of Google's index**:
  every `/reports/*` brief, `/internal/*`, `/claim-diagnostic` and
  `/napkin-rothenhall` are `noindex`, so DSA cannot serve them.
- **Page feed:** `docs/ads/dsa-page-feed.csv`, 17 URLs with custom labels.

## Campaign setup

1. **Targeting:** use the page feed only, not "Use URLs from Google's index of
   my website". Upload `dsa-page-feed.csv` under Tools > Shared library >
   Business data > Page feed.
2. **Ad groups by custom label:**
   - `money`: home, Cores, contact, AI Visibility Score, Cailyx. Highest bids.
   - `visibility` / `geo`: the AEO and GEO guides and Cailyx. Our clearest niche.
   - `proof`: case studies. Lower bids; they convert later.
   - Add `growth`, `creative` or `ai` groups once each has spend worth reading.
3. **URL exclusions** (in case the whole-site option is ever switched on, and
   for AI Max final URL expansion): `/terms`, `/careers`, `/scouts`,
   `/founders-circle`, `/blogs`, `/blog/`, `/motion` (not launched),
   `/tools`, `/reports/`, `/internal/`, `/claim-diagnostic`,
   `/napkin-rothenhall`.
4. **Negative keywords:** jobs, job, careers, internship, intern, salary,
   course, courses, certification, free, template, pdf, definition, meaning,
   wikipedia, rothenhall castle, rothenhall history, capital, investment,
   wealth (the last three keep us apart from similarly named finance firms).
5. **Conversion:** a submitted contact form (`/contact`) as the primary
   conversion. Without it, DSA and AI Max have nothing to optimise towards.

## Descriptions (we write these, 90 characters max)

1. Be the company the AI recommends. SEO, GEO and paid media run as one partnership.
2. See how ChatGPT and Google AI describe your company, then fix what is missing.
3. Four Cores: Growth, Visibility, Creative and AI. One accountable partner.
4. Start with a short diagnostic. Bengaluru and Edinburgh, working worldwide.

## Moving to AI Max

When Google upgrades the DSA campaign (or when starting fresh in a Search
campaign with AI Max on):

- Keep **final URL expansion** on, with the URL exclusions above. It replaces
  DSA's landing page choice.
- Keep **text customization** on. It builds headlines from the same titles and
  H1s, so keep those specific when pages change.
- Add **URL inclusions** for the `money` and `visibility` pages to steer it.
- Keep the negative keyword list; it carries over.
- Check the search terms report weekly for the first month and add negatives.

## Keeping it working

- When a page's offer changes, update its `<title>` and H1 first. That is what
  the ads will say.
- Add new money pages to the page feed. A new route is in the sitemap
  automatically, but not in the feed.
- Never put a price or a guarantee in a title, H1 or description.
