# CLAUDE.md — palletrackingodessa.com

Rank-and-rent lead-gen site: pallet racking, Odessa, TX and the Permian Basin.
Same playbook as joylawn.com and beaumontcranes.com (Astro static site -> GSC -> calls -> pitch a local operator).
Keyword map: `keywords.md`. Go-live steps: `launch-checklist.md`. Project instructions: `claude-project-instructions.md`.

## Deploy rules (critical)
- `git push` to `main` = PRODUCTION deploy (Vercel auto-deploys). Never push unless the prompt explicitly says "push".
- "Commit but do not push" means exactly that.
- Run `npm run build` and `node scripts/check.mjs` and fix every error before any commit.
- Never touch DNS, Vercel settings, or any account. That's done outside Claude Code.

## Truth rules (non-negotiable)
- NEVER invent: street address, years in business, crew or fleet size, license/permit/insurance numbers, certifications, reviews, star ratings, testimonials, job counts, response-time guarantees, "24/7", local prices.
- If copy needs a fact we don't have, write neutral copy. Do not guess.
- Brand is "Pallet Racking Odessa" only. No real operator names, logos, photos or trademarks on the site.
- Footer disclosure stays: "Pallet Racking Odessa connects customers with local pallet rack suppliers and installers in the Permian Basin."
- Never name a company or facility as a customer.
- Highway/geography mentions only if accurate. When unsure, leave it out.
- Prices: only the cited national estimates on https://palletrackingodessa.com/pallet-racking-cost/, with the source linked. Always say local quotes vary.
- Legal, permit and insurance topics: general terms only; tell readers to check with the city, their insurer or an attorney.

## Homepage headline
- Standing rule for all sites: "WE WILL GIVE YOU THE MOST THOROUGH, AMAZING, UNBELIEVABLE PALLET RACKING IN ODESSA, TX — GUARANTEED OR IT'S FREE." Keep it as the homepage H1.

## Technical rules
- Astro static, zero client JS by default (the only script is the conditional GA4 tag).
- `trailingSlash: "always"`. EVERY internal link, canonical, sitemap URL, breadcrumb and schema URL is absolute or root-relative AND ends in `/`.
- Canonical host = `https://palletrackingodessa.com` (apex). Never www.
- ALL content and config live in `src/data/site.mjs`, `src/data/guides.mjs` and `src/data/area-faqs.mjs`. Pages in `src/pages` are templates. Edit data first.
- Every phone number, `tel:` link and schema `telephone` reads from `site.mjs` (phoneDisplay / phoneTel). The About copy repeats the number once; update it when the number changes.
- All `tel:` links carry `data-cta="call"` + `data-location`.
- GA4 is not rendered while `ga4Id` is `G-XXXXXXXXXX`.
- Schema: one `@graph` per page. No `address`, `geo`, `aggregateRating`, `review`, `openingHours`. FAQ schema text matches visible text exactly.
- URL structure is flat and frozen once indexed: `/<service-slug>/`, `/pallet-racking-<city>-<st>/`, `/pallet-racking-cost/`, `/guides/<slug>/`.
- Sitemap: `/sitemap-index.xml` (`/sitemap.xml` redirects to it).

## Keyword rules
- One primary keyword per page (see keywords.md). No two pages share a primary keyword.
- The homepage owns "pallet racking odessa tx". There is no separate Odessa city page.

## City page rules
- Each city page must be genuinely unique: own intro, real geography, 2-3 local FAQs in `area-faqs.mjs`. No swapped-city-name pages.
- Wave 2 cities only after Wave 1 shows impressions in GSC.

## Current placeholders to swap
- Phone (210) 281-1191 is Mando's own line. Replace with a local tracking number.
- Form posts to FormSubmit (emails mando@mrmando.ai). The playbook standard is Web3Forms: change the form action in `src/components/QuoteForm.astro`.
- `ga4Id` is still `G-XXXXXXXXXX`.

## SEO
- Read SEO-STRATEGY.md before any keyword research, page build, or site-structure change.
- This repo is a rank-and-rent lead site: apply SEO-STRATEGY.md section 8B.
- For offers, pricing, positioning or competitor analysis, read MARKETING-INTEL.md.
