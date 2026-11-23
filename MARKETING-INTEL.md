# MARKETING-INTEL.md — Competitor Reverse-Engineering Playbook

**Read this before any work on offers, pricing, positioning, ad angles, landing-page structure, or competitor analysis in this repo.** For ranking/keyword/page-architecture work, read `SEO-STRATEGY.md` instead.

Source: Chris Koerner (The Koerner Office), YouTube video on white-label software businesses (GoHighLevel). Raw transcript: `docs/transcripts/ghl-white-label-koerner-transcript.txt` (reference only — don't load it unless a rule here needs checking). Timestamps in brackets.

Scope note: the video is about white-labeling SaaS, but the part that transfers to every project is the **method**: find proven operators, reverse-engineer how they acquire customers, copy the structure of what's working. Income figures in the video ($4.5M/month, "67 businesses at $50K–$500K/month", etc.) are unverified claims. Treat them as direction, not data.

---

## 1. Core rules

1. **Vertical positioning beats generic.** "CRM for insurance agents" outsells "CRM." Same product, narrower label. Every offer, headline, and page should name the specific buyer. [1:06–3:23]
2. **Marketing is the hard part, not the product.** Products are commodity; positioning, offer, and client-success systems are the moat. [3:23–5:05, 10:30]
3. **The offer is the product.** Aim for an offer the buyer feels stupid saying no to (e.g. a free trial the competitor has never removed). Copy the offer structure of proven operators. [5:05–7:30]
4. **Don't reinvent. Copy structure, change the surface.** Proven ad angles, pricing, page structure, onboarding. [9:45–10:30]
5. **A long-running ad is a winning ad.** Ads killed in days didn't work. Ads live for months did. [5:05–7:30]
6. **Simplify the headline over time.** The competitor's early site showed a long, clumsy headline; the current one is short. Start with the short one. [7:30–9:00]
7. **Outbound beats waiting for SEO or ads** when traffic mix is mostly direct. Direct/referral-heavy traffic means the owner is doing outbound (calls, texts, email, voice agents). [10:00–11:00]
8. **Talk to buyers early.** After a week of research, get real prospects on the phone. Research alone is analysis paralysis. [end]

---

## 2. Reverse-engineering toolkit (all free or free-tier)

### 2.1 Meta Ads Library (facebook.com/ads/library) [5:05–7:30]
- Search by company, industry, or keyword. Filter **start date** to 4+ months ago (or earlier).
- Prioritize: ads running for months, advertisers with **multiple** long-running ads (= scale).
- Capture: hook, offer, CTA, creative format, landing page.
- UK/EU view shows spend ranges (disclosure laws); US view doesn't.
- Hand screenshots to an agent (Manus etc.) and ask it to identify the advertiser, their stack, and their offer.

### 2.2 Wayback Machine (web.archive.org) [7:30–9:00]
- Look at the competitor's **first** snapshots: original headline, original price, original offer.
- Diff vs. today: what did they change (price up, headline simpler, design cleaner) and what did they never change (the free trial = core of the offer).
- Also pull old onboarding pages, welcome emails, and training pages if archived.

### 2.3 SimilarWeb (free account) [9:00–10:30]
- Check: visits/week, country split, **channel mix** (direct / organic / paid / referral / social), growth trend.
- Napkin math for revenue: monthly visits × trial-signup rate (~3%) × trial→paid (~20%) × price. Label it an estimate.
- Interpretation: high direct + low paid = outbound-driven. High organic = SEO moat (hard to copy; note it).

### 2.4 BuiltWith (free Chrome extension) [10:30–12:00]
- Shows the site's stack: CMS, payment processors, pixels (Facebook pixel ⇒ they run FB ads), forms, analytics.
- Weak/old stack = weak competitor. Funnel-builder form fingerprints reveal which platform they white-label.
- Skip the paid export-via-Upwork trick: it likely violates BuiltWith's terms. Use the extension for 1–2 sites at a time.

### 2.5 LinkedIn Sales Navigator (free trial) [12:00–13:00]
- See which industries and company sizes a competitor's customers fall into, and how their messaging differs per segment.
- Don't scrape or contact individuals from it for this purpose.

### 2.6 Helpers
- **Outscraper**: pull every business of a type from Google Maps for cold outreach lists. [3:23]
- **AI agents (Manus / Claude)**: scrape awards/directory pages, find company names, dig for pricing on Reddit/X/Facebook when it isn't public. [1:06–3:23]
- Awards/leaderboard pages of a platform (e.g. tiers by customer count) are a free list of proven operators in every niche.

---

## 3. Workflow (run in this order)

1. **Pick one niche/vertical** (passion + experience; or the one with least competition from the awards-page list). [14:00+]
2. **List 3–5 proven operators** in it (awards page, Meta Ads Library, Google).
3. **Teardown each** with §2 tools and fill the template in §4.
4. **Extract the pattern**: shared offer, shared price band, shared headline structure, shared trial/guarantee, shared channels.
5. **Build our version**: same structure, our own words, our own proof, a narrower vertical if possible.
6. **Copy the onboarding system**: welcome email, setup call script, training materials (use AI to draft, Wayback to see the originals).
7. **Get buyers on the phone** within a week. Outbound first.

---

## 4. Competitor teardown template (save as `research/competitors/<name>.md`)

```
# <Competitor>
URL: | Niche: | Price(s): | Free trial/guarantee:
Wayback: first snapshot date, original headline, original price, what changed
Current headline + subhead + CTA:
Offer structure (what's included, bonuses, risk reversal):
Meta Ads Library: # active ads, oldest start date, hooks, formats, landing pages
SimilarWeb: visits/wk, country split, channel mix, growth
BuiltWith: stack, pixels, forms, payments
Customers (Sales Navigator / site): industries, sizes
Onboarding assets found:
Napkin revenue estimate (label as estimate):
What to copy / what to do better / gaps:
```

---

## 5. How to apply this per project type

- **Client service-business site (e.g. commercial landscaping):** run the teardown on the 2–3 top-ranking competitors. Use it for: service-page headlines, offer/guarantee framing, pricing-page structure, FAQ language, review/proof placement. Rankings and page architecture still follow `SEO-STRATEGY.md`.
- **Rank-and-rent / directory site:** use Meta Ads Library and SimilarWeb on the businesses that would *buy* the leads, to learn what they already pay for and how they advertise, then shape the pitch around that.
- **Agency / productized-service offers (e.g. AI voice agents for service businesses):** pick one vertical, name the buyer in the headline, copy the proven offer structure of existing white-label operators, price in the observed band, use outbound first.

---

## 6. Guardrails (do not skip)

- **Copy structure, angles, and offers. Never copy text, images, logos, testimonials, or case studies verbatim.** The video's "change as little as possible" applies to the offer logic, not the wording or assets.
- **No fabricated proof**: no invented reviews, results, customer counts, or logos. Only claims we can substantiate.
- **Income and growth numbers from the video or from competitor estimates are not claims we can make.** Don't put them on any site or in any ad.
- **Respect platform terms** for every tool above. No bulk scraping of personal data.
- **Affiliate/promo links in the transcript are the creator's. Don't reuse them in any project.**

---

## 7. Division of labor

- **Research that needs a browser or many sources** (Ads Library, SimilarWeb, Wayback, Sales Navigator): done by a browser agent. Output goes to `research/competitors/` using the §4 template.
- **Claude Code** reads those files and turns them into page copy, offers, and structure. Don't have Claude Code guess at competitor data it can't fetch. Ask for the teardown file first.
