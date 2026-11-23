# Launch Checklist — palletrackingodessa.com

Status as of 2026-11-23. Done items were completed in the Nov 23 setup session.

## Done
- [x] Domain registered at Cloudflare Registrar (1 year, auto-renew on)
- [x] Vercel project `palletrackingodessa` on team "Mr Mando's projects", apex + www (www redirects 308)
- [x] Cloudflare DNS: apex A -> 216.150.1.1, www CNAME -> cname.vercel-dns.com, both DNS-only (grey cloud)
- [x] Google Search Console domain property verified by TXT (account mandocustom@gmail.com)
- [x] GitHub repo mando-dev/palletrackingodessa

## Still to do
- [ ] -> CALLRAIL / GHL: buy a local tracking number, then change phoneDisplay + phoneTel in src/data/site.mjs
- [ ] -> WEB3FORMS: new access key, then swap the form action in src/components/QuoteForm.astro (currently FormSubmit, which needs a one-time activation email click)
- [ ] -> GA4: new property, put the Measurement ID in ga4Id in src/data/site.mjs
- [ ] -> GSC: URL Inspection -> Request indexing, in this order:
  - https://palletrackingodessa.com/
  - https://palletrackingodessa.com/pallet-rack-installation/
  - https://palletrackingodessa.com/used-pallet-racking/
  - https://palletrackingodessa.com/pallet-rack-repair/
  - https://palletrackingodessa.com/rack-teardown-relocation/
  - https://palletrackingodessa.com/pallet-racking-cost/
  - https://palletrackingodessa.com/pallet-racking-midland-tx/
  - https://palletrackingodessa.com/pallet-racking-west-odessa-tx/
  - https://palletrackingodessa.com/services/
  - https://palletrackingodessa.com/service-areas/
- [ ] -> KEYWORD PLANNER (Google Ads 921-144-8244): pull real volumes for keywords.md, location Odessa, TX
- [ ] -> MANGOOLS SERPWATCHER: new tracking for palletrackingodessa.com, location Odessa, TX
- [ ] -> BROWSER: tap every Call button and submit the form once on https://palletrackingodessa.com/

## Verify
-> TERMINAL
```
curl -sI https://palletrackingodessa.com/ | head -1
curl -sI https://www.palletrackingodessa.com/ | grep -iE "^HTTP|^location"
curl -s https://palletrackingodessa.com/robots.txt | tail -2
curl -s https://palletrackingodessa.com/sitemap-0.xml | grep -c "<loc>"
```

## Week 2-4: pitch (don't wait for #1)
- Buyer pool: Precision Material Handling, Shoppa's Material Handling (Odessa branch), Alliance Pallet Rack, West Texas Warehouse Equipment. Seen in the map pack on Nov 22-23 2026; none confirmed as advertisers.
- Offer that worked with Fidel: free 30 days of calls, then a flat monthly rent. Flat fee only, no percentage of jobs.
