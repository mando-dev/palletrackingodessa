# SEO-STRATEGY.md — Gap-Finding & Filter-Page Playbook

**Read this before any keyword research, page build, or site-architecture work in this repo.**

Source: Chris Koerner, "The Most Passive Online Business No One Talks About" (The Koerner Office, Jul 2025). Distilled into rules. Timestamps in brackets so a human can verify.

Scope note: the video is a **directory-site** playbook. Section 8 says which rules apply to a **service-business site** (e.g. a landscaping company) and which apply to a **directory / rank-and-rent site**. Check which kind of site this repo is before applying anything.

---

## 1. Core thesis (apply to every project)

1. **Win by organizing, not by writing.** Google ranks the page that answers the query fastest. Organized listings with real filters beat 4,000-word blog posts and beat backlinks in low-competition niches. [0:44–0:56]
2. **The filter IS the product.** Real users don't search "best dentist near me." They search "dentist near me that takes Medicaid and speaks Spanish." Build pages around the filter, not the category. [6:52–7:02, 21:02–21:59]
3. **Target niches where page one is junk.** Weak competition = outdated sites, no photos, no reviews, keyword-stuffed GBP names, Wix/Weebly/GoDaddy stacks. If junk ranks, a clean site wins. [1:16–1:34, 5:24–5:38]
4. **Bar for every page:** can a visitor solve their problem faster here than on Google itself? If no, the page isn't done. [32:48–32:54]
5. **Validate with 2–3 independent data points** (e.g. Ahrefs volume + Reddit thread + FB group posts) before building anything. One signal is not demand. [14:27–14:31]
6. **Ship in 24–48 hours, then iterate.** MVP = 10 real listings + the one filter that matters. Not a full site. [23:40–32:54]

---

## 2. Gap-finding playbook (run in this order)

### 2.1 Ahrefs "near me" deep pages [2:00–2:28, 23:32–23:49]
- Keywords Explorer → search `near me` → go past page 5 → skip brands (McDonald's, Chipotle) → capture weird long-tail (`goat rentals near me`, `mobile car tinting near me`).
- Only two Ahrefs uses matter: (a) long-tail near-me keywords + volume, (b) plug a spammy competitor's domain in to see what it ranks for by accident.
- **Difficulty benchmarks from the video:** KD 4 / 5,300 vol = great for a beginner (bee removal). KD 37 / 33k = too hard. KD 48–57 = too hard. Prefer KD < 15 with any real volume.

### 2.2 `inurl:directory` + niche in Google [2:33–5:38]
- Search `inurl:directory [niche]` (e.g. `inurl:directory martial arts`).
- Look at who ranks in the top 5. If it's a late-'90s site, a PDF, a state gov page from 2009, or an AI-generated junk site → opportunity.
- Cross-check volume/KD in Ahrefs for both `[niche]` and `[niche] near me`.
- Ahrefs is "Street View" — you still have to drive the neighborhood. Always open the SERP manually.

### 2.3 Keywords Everywhere → People Also Ask + Related Searches [5:38–7:02, 22:46–22:57]
- Search `[service] near me`. Scroll past ads and map pack to **People Also Ask** and **People also search for**.
- Every PAA question = a filter or a page. Log them all.
- Pull **GBP attribute modifiers** (women-owned, minority-owned, accepts EBT, kid-friendly, open now, mobile only). Each is a page/filter idea most sites ignore.

### 2.4 Craigslist services → skilled trade [7:02–7:27]
- Browse `services` → `skilled trade`, `labor/move`, `farm+garden`. If people post it and no clean site organizes it, there's demand.

### 2.5 YouTube "best [niche] in [city]" [7:27–7:53]
- If the top YouTube result is a shaky vlog with <500 views, both YouTube and Google are starved for content in that niche/city.

### 2.6 Google Maps spam-spotting [7:54–10:40]
- Maps search `[weird service] [city]` (e.g. `mobile tire repair plano`).
- Flag listings with **exact-match keywords stuffed into the business name** ("Dallas Mobile Tire Shop", "Plumber Near Me 24/7"). They rank by accident because Google has nothing better.
- Click in: no website / stock photos / zero reviews / no lead form / 2007-era site = Google is starved.
- Document the keyword they rank for → check volume (Ahrefs or Keywords Everywhere).
- Ask: could a one-page directory listing 5–10 real providers in this niche+city with clean filters beat this? If yes, build it.
- Run **BuiltWith** (free extension) on their site. Wix / Weebly / Squarespace / GoDaddy = weak tech = weak competition.
- **Note for client/service-business GBPs: do NOT keyword-stuff the business name. It violates GBP guidelines and risks suspension. The lesson here is to *exploit* competitors who do it, not copy them.**

### 2.7 GBP Q&A scraping [10:40–11:21]
- On competitor GBP listings, scroll to **Questions & Answers**: "Do you offer after hours?", "Do you speak Spanish?", "Do you accept insurance?"
- Each recurring question = a filter people care about. Scrape at scale (Manus / Operator / Replit) across a category to find filters with disproportionately high demand.

### 2.8 Facebook group mining [11:21–16:42]
- Join local groups: `Moms of [city]`, `[city] contractors`, `[state] homeschool network`, `weddings in [region]`, niche hobby/owner groups.
- Search inside the group for `"looking for"`, `"recommend"`, `"anyone know a good"`. Sort by most recent. Filter by location.
- **The gold is in the comments**, not the post: Are people saying "I've been looking too"? Is demand already met (everyone has a cleaner)? Which filters do they ask about (budget, mobile, kid-friendly)?
- Scrape patterns at scale with an agent; weight recency (demand shifts year to year).
- **Ask without asking:** post "If you could wave a magic wand and instantly find the best [category] in town, what filters would matter most? Budget? Mobile? Kid-friendly? Just curious." Let the group design your filter UI.
- Keep a **swipe file** (Google Sheet): screenshot, what they asked for, comment count, filters mentioned.

### 2.9 Reddit mining [16:42–20:47]
- Pick high-engagement, non-toxic subs: r/frugal, r/weddingplanning, r/buyitforlife, r/personalfinance, r/moving, r/hvac, r/parenting, r/chronicillness, r/dogs, r/vanlife, plus city subs.
- Search phrases: `recommend a`, `anyone know a good`, `how do I find a good`, `where to get`, `best ___ for ___`.
- Posts like "dentist who doesn't treat me like crap for not having insurance" or "therapist who takes Medicaid and actually answers emails" = directory ideas with emotional urgency baked in. No Google Maps filter exists for these.
- Sort by **Top → all time / year / month**. Repeat questions with hundreds of upvotes = pent-up demand.
- Skip Reddit's UI: Google `site:reddit.com/r/[sub] "recommend a"` and swap the phrase.
- Tools: GummySearch (~$50/mo, run it for one month), Glasp for tagging threads.
- Goal: build the clean page and outrank the Reddit thread itself.

### 2.10 The filter gap (synthesis step) [21:02–23:05]
- Take every filter surfaced above and ask: does any clean site let people filter by this? Usually no.
- Build **micro-directories where the whole site is one filter**: "therapists in Dallas who take sliding scale and answer emails", "event venues that let you bring your own food", "dentists that take Medicaid near me."
- You're not building Uber. You're building tiny answers to big pain points.

---

## 3. Competition-weakness checklist (score the SERP before building)

Count how many of these are true for the current top 5. 3+ = go.

- [ ] Top results are PDFs, gov pages, association pages, or sites that look pre-2012
- [ ] Any top-5 result is obviously AI-generated filler
- [ ] Map pack has keyword-stuffed business names
- [ ] Top Maps listings have no website, stock photos, or <5 reviews
- [ ] Competitor stack is Wix / Weebly / Squarespace / GoDaddy (BuiltWith)
- [ ] No competitor offers the filter people ask for on Reddit/FB
- [ ] Top YouTube result for "best [niche] in [city]" has <500 views
- [ ] Ahrefs KD < 15 for the head term, or a spammy site holds #1 and #2
- [ ] A one-page list of 5–10 real providers would beat what's ranking

---

## 4. Page-architecture rules (what to build)

### 4.1 URL / page hierarchy
```
/                              hub — what this site organizes + primary filter up front
/[category]/                   category hub (only if >1 category)
/[category]/[city]/            city page: 5–10+ real listings, filter controls
/[category]/[city]/[filter]/   filter page — THIS is the money page
                               e.g. /dentists/fresno/takes-medicaid/
                                    /venues/dallas/bring-your-own-food/
/[listing-slug]/               individual provider page (only once listings > ~30)
/faq/ or inline               every PAA question answered on-page
```
- One filter per URL. Never bury the filter behind JS-only state — crawlable URLs.
- Filter pages must have unique intro copy, unique listing set, and the filter name in title/H1/URL.
- Don't create a filter page with <3 real listings. Empty filter pages = thin content.

### 4.2 Listing card — minimum fields [32:09–32:29]
- Name, city, link (website or GBP), phone
- **1–2 decision details that matter for this niche:** hours, pricing, mobile/travel radius, insurance accepted, languages, "available this week", equipment included, etc.
- Real photos, pulled-in reviews where possible (no stock photos)
- Optional badges: verified, responds to email, open late, etc.

### 4.3 On-page
- Title/H1 = the filter + the city, in the words users actually type (copy phrasing from Reddit/FB posts).
- Answer the top 3–5 PAA questions on the page in plain language.
- Schema: `ItemList` on list pages, `LocalBusiness` (or subtype) per listing, `FAQPage` for the PAA block.
- Internal links: hub → city → filter, and every filter page links sideways to sibling filters in the same city.
- Clean, fast, mobile-first. The design gap vs. 2012-era competitors is part of the ranking edge. [1:28–1:34]

### 4.4 Don'ts
- No 4,000-word intros. Listings above the fold.
- No programmatic pages with swapped city names and identical content.
- No fake listings, fake reviews, or placeholder providers.

---

## 5. Validate & launch in 24 hours [31:33–33:40]

1. **Pick the niche** where people are actively searching AND the filter is obvious from what they keep asking.
2. **Find 10 legit listings** via Google Maps, Reddit, Yelp, Facebook. Grab name, city, link, 1–2 key details. Don't ask permission ("permissionless").
3. **Build the MVP** — one page, real listings, one working filter. Carrd / Softr / Notion / Airtable / Tally / Webflow / WordPress / Astro — doesn't matter.
4. **Soft launch** — post in a local FB group; DM listed providers: "I built this page to help people find [service] — want to be listed or featured?" 2–3 yeses = proof. Can be done before the site exists.
5. **Add monetization** (next section). Doesn't need to be perfect, needs to be real.

---

## 6. Monetization options [1:01–1:07, 33:20–33:36]

- Featured / top placement: $10–30/mo to start, raise after trust (wedding example: $20/mo vs The Knot's thousands/yr)
- Profile upgrades / extra filters / badges
- Lead-gen forms → sell leads once a buyer exists (rank-and-rent model)
- Affiliate links to marketplaces
- Display ads (Mediavine) once traffic justifies it
- Later: cut of bookings (only after providers already depend on the site)

---

## 7. Tool stack [23:05–26:27]

| Tool | Use | Cost |
|---|---|---|
| Ahrefs | Near-me long-tail + volume; reverse-engineer spammy competitors. That's it. | Paid |
| Keywords Everywhere | Volume inside Google/Maps/YouTube/Reddit; PAA + related searches | Cheap |
| LowFruits.io | Finds SERPs made of Reddit/Quora/YouTube/low-DA blogs; pulls PAA by niche | Paid |
| BuiltWith (free extension) | Competitor CMS/stack check | Free |
| GummySearch | Reddit topic clustering + trend detection | ~$50/mo, one month |
| Glasp / Evernote / Apple Notes / Google Docs | Swipe file, tag threads | Free |
| Airtable or Google Sheets | Niche research log (see template below) | Free |

### Research log columns
`niche | keyword | KD | volume | filters people ask for | PAA questions | competitor URLs | competitor stack | revenue model | domain ideas | data points (count) | status (idea / validated / build-next / live)`

Rule: a niche moves to **build-next** only when the same request shows up across 2–3 different platforms.

---

## 8. How to apply this per site type

### 8A. Service-business site (e.g. a commercial landscaping company in Orange County)

**Transfers directly:**
- §2.3 PAA → every PAA for `commercial landscaping [city]`, `HOA landscaping`, `landscape maintenance contract` becomes an on-page FAQ or its own page.
- §2.10 filter thinking → filters become **service/intent pages**, not directory filters: HOA landscape maintenance, commercial property management landscaping, retail center landscaping, drought-tolerant commercial landscaping, irrigation audits, bilingual crews, 24-hr storm cleanup. Same logic: one specific intent per URL.
- §2.6 Maps spam audit → audit competitors' GBPs for weak spots (stuffed names, few reviews, no site). Beat them on reviews, photos, posts, and a real site. **Do not stuff the client's GBP name.**
- §2.8 / §2.9 → mine FB groups (property managers, HOA board groups, OC business groups) and Reddit for the exact language buyers use; copy that language into H1s and copy.
- §2.5 → if YouTube has no decent "commercial landscaping Orange County" content, make one.
- §3 checklist → score the SERP for every target keyword before building a page.
- §4.3 on-page + schema rules apply unchanged (`LocalBusiness`/`LandscapingBusiness`, `FAQPage`, `Service`).

**Does not transfer:**
- Don't turn a client site into a directory or list competitors.
- Monetization section is irrelevant; the "monetization" is the lead form and the phone number.
- Backlinks still matter in a competitive metro for a commercial head term. The "no backlinks needed" claim applies to low-KD gaps, not `commercial landscaping orange county`. Win the long-tail filter/intent pages first, let them carry the head term.

### 8B. Directory / rank-and-rent site (e.g. a Spanish-language dentist directory, a crane rental lead site)

Apply everything in §1–§7 as written. Priorities:
1. Pick the one filter the site is known for (e.g. dentists that speak Spanish + take Medicaid; cranes with same-day availability + operator included).
2. City page + filter pages as in §4.1. Listings with the 1–2 details that matter.
3. Validate with the 2–3-data-point rule before adding any new city or category.
4. Soft-launch by DMing listed providers; featured listings or lead resale is the revenue.

---

## 9. The five niches Koerner would build today [26:45–31:33]

5. **Mobile dog groomers in rural areas** — filters: zip, travel radius, pricing, available this week. Monetize: lead gen, featured listings, Mediavine.
4. **Wedding vendors NOT on The Knot / Zola / WeddingWire** — DJs, videographers, caterers, photographers, venues. Position as anti-Knot; $20/mo flat.
3. **Therapists who take Medicaid and respond to emails** — filters: insurance, waitlist status, email-reply-rate badge, languages, gender, specialty. Affiliate + paid upgrades.
2. **Event venues that let you bring your own food** — one filter is the whole site; banquet halls, churches, barns. Seed from Peerspace. Venue outreach + upgrades + ads.
1. **Commercial kitchen rental spaces** — ghost kitchens, meal prep, cottage bakers. Filters: hourly vs daily, equipment included, certification, insurance required, zip. Charge kitchens to list, later cut of bookings.
