# AppointPanda ranking plan: how we target each page and how we rank on all of them

Prepared 6 Dec 2026. This plan answers the owner's question: "how you want to target these pages and how we'll be able to rank on all these pages". It also contains the precise audit behind each recommendation.

**Evidence used:** `.audit/11-keyword-map.md` and `.json` (keyword map and competitor review), `.audit/gsc/*` (Search Console: Apr = 3 months to 27 Apr 2026, Dec = 28 days to 6 Dec 2026, partly during the outage), `.audit/12-crawl.md`, every file in `src/content/`, the guide components in `src/components/guide/`, `scripts/generate-sitemaps.js` and `public/llms.txt`.

**Code snapshot:** HEAD `e9a7037` plus the uncommitted UI work another session has in the tree. `src/components/guide/ServiceGuide.tsx`, `pages/clinics/index.tsx`, `pages/insurance/*` and others were changing while this was written, so check line numbers in those files before editing. Line numbers in `src/content/*` were unchanged.

**Automated checks run for this audit** (scripts load the content with jiti):
- Titles and descriptions: all 200 area+treatment `metaTitle`s are unique, and so are all 200 descriptions.
- Prices: every AED figure in the 200 area notes, 19 blog posts, 12 reason pages, 34 area entries, the hub, 22 national guides and 12 Dubai guides was checked against the cost tables. Section 4 lists the 6 real inconsistencies.
- Repetition: only 1 sentence repeats in 3 or more area notes ("Insurance does not cover whitening."), so the notes are not templated copy.
- PAA coverage: questions from the keyword map were compared with the FAQs and H2s on each page (section 4.4).
- Links: inbound internal links per page type were derived from the components (section 3.2).

---

## 0. The strategy in one page

1. **Each URL targets one search intent, and no two URLs share one.** The ownership table (1.2) is the rulebook. Any new page, title or FAQ has to fit it.
2. **Spend effort where we are already close.** Clinic profiles average position 13 on 37k impressions. Area+treatment long-tail sits at positions 10–25 (JBR veneers @12, Mirdif Invisalign @11, Al Warqa Invisalign @9). Insurer pages average position 8–10. Dubai treatment guides sit at about position 50 and are the long-term prize. National guides (about position 60) are support pages.
3. **Win on data no competitor has, and keep it honest.** That means live clinic counts, Friday, late and 24-hour counts, median Google ratings, clinic-listed "from" prices (only where 2 or more clinics list one), itemised AED tables with a review date, and DHA vs DHCC licensing. Never publish invented ratings, "best" rankings or per-clinic prices.
4. **Use internal links to make the money pages the most-linked pages.** Every link chain should run: hub → Dubai guide → area+treatment, and area → area+treatment → clinic. Today some high-demand area+treatment pages get **no** link from their own area page (3.3).
5. **Build authority off-site through data-led PR and entity consistency** (section 6). Do not create a fake Google Business Profile.

### Baseline (Search Console, by page type)

| Page type | Apr export: impressions / clicks / impression-weighted position | Dec export (outage month) |
|---|---|---|
| Clinic profiles | 37,340 / 177 / 13 (CTR 0.47%) | 1,037 / 2 / 30 |
| Area+treatment `/dubai/<area>/<treatment>/` | 17,796 / 29 / 51 (255 URLs) | 187 / 0 / 33 |
| Other emirates (now noindex, "coming soon") | 9,738 / 34 / 57 | 8 |
| Insurance | 4,245 / 26 / 20 | 255 / 0 / 23 |
| Blog | 3,402 / 4 / 49 (most impressions went to URLs that are now retired) | 3 |
| Dubai area pages | 2,994 / 2 / 45 | 160 / 0 / 29 |
| National guides `/services/x/` | 1,973 / 0 / 63 | 472 / 0 / 57 |
| Dubai guides `/dubai/services/x/` | (not live yet) | 7,526 / 3 / 50 |
| `/dubai/` hub | 453 / 4 / 70 | 71 / 2 / 53 |
| Home | 395 / 16 / 53 | – |

---

## 1. Page inventory and one target intent per URL

### 1.1 Inventory (indexable today)

| Type | URL pattern | Count | Index rule (code) |
|---|---|---|---|
| Home | `/` | 1 | always |
| Dubai hub | `/dubai/` | 1 | always |
| Area pages | `/dubai/<area>/` | 34 written. 28 are in the sitemap: 6 (arabian-ranches, dubai-hills, dubai-sports-city, jvt, discovery-gardens, al-rashidiya) have fewer than 5 clinics and are noindex | `MIN_AREA_CLINICS_TO_INDEX = 5` (src/content/dubai.ts:518) |
| Area+treatment | `/dubai/<area>/<treatment>/` | 200 with hand-written notes (20 areas × 10 treatments), plus database-qualified combinations | a note plus ≥5 area clinics, or ≥10 area clinics + ≥3 confirmed + 2 data blocks (`isAreaServiceIndexable`, dubai.ts:526; DubaiAreaServiceGuide.tsx:24-28) |
| Dubai guides | `/dubai/services/<slug>/` | 12 | always |
| National guides | `/services/<slug>/` | 22 | always |
| Reason pages | `/dubai/reasons/<slug>/` + index | 12 + 1 | always |
| Blog | `/blog/<slug>/` | 19 (all rewrites; 18 retired slugs 301) | published and not retired |
| Clinic A–Z | `/clinics/` | 1 | always |
| Clinic profiles | `/clinic/<slug>/` | 831 in sitemap (1,231 return 200; 386 are noindex as thin or unverified) | `clinicIndexable` |
| Insurance | `/insurance/`, `/insurance/<insurer>/` | 1 + insurers with ≥3 confirmed clinics | `MIN_CLINICS_FOR_INSURER_INDEX = 3` |
| Tools | `/tools/dental-cost-calculator/` | 1 | always (`/find-clinics/` is noindex) |

### 1.2 Intent ownership (anti-cannibalisation rulebook)

| Intent / query pattern | Owner URL | Must NOT target it |
|---|---|---|
| brand, "appointpanda", "book dentist online dubai" | `/` | – |
| "dentist dubai", "dentists in dubai", "dental clinic dubai", "dental clinics in dubai" | `/dubai/` | `/` (brand-led title), `/clinics/` (A–Z directory angle) |
| "<treatment> dubai / in dubai / price / cost / best / specialist / near me" (12 treatments) | `/dubai/services/<x>/` | `/services/<x>/` (no "Dubai" in title, H1 or meta), reason pages, blog |
| "<treatment>" with no city, "what is", "how long", "does it hurt", "x vs y" | `/services/<x>/` | Dubai guide (no long procedure walk-through) |
| "<treatment> dubai" for the 10 treatments with no Dubai guide (all-on-4/full mouth, gum, extraction, fillings, dentures, bridges, bonding, sedation, sealants, X-rays) | `/services/<x>/` (keeps "in Dubai") | Dubai guides must link out, not answer it (see 2.3) |
| "<treatment> <area>", "<specialist> <area>", "<treatment> near/at <landmark>" | `/dubai/<area>/<x>/` | area page (lists and links only) |
| "dentist/dental clinic <area>", "<area> dentist open friday" | `/dubai/<area>/` | – |
| symptoms / situations ("toothache dubai", "broken tooth", "bleeding gums", "swollen face tooth") | `/dubai/reasons/<slug>/` (local action: where to go, how fast, what it costs) | blog (home care, causes), guides |
| home care / recovery / "is it normal" / "how long after" (no booking intent) | `/blog/<slug>/` | national guides (summarise in one paragraph and link) |
| "<clinic name>", "<clinic> reviews/branch/hours" | `/clinic/<slug>/` | area pages (list the clinic, never target its name) |
| "dental insurance dubai/uae", "does insurance cover dental" | `/insurance/` | `/dubai/`, `/faq/`, home (they link, no FAQPage duplicate) |
| "<insurer> dental", "dentist accepting <insurer>" | `/insurance/<insurer>/` | – |
| "dental cost calculator", "dental price list dubai" | `/tools/dental-cost-calculator/` | – |

### 1.3 Templates per page type

For each type: primary query pattern · secondary/semantic · title formula · H1 · what makes it rank · honesty constraints.

**Title budget.** `SEOHead` always appends " | AppointPanda" (15 chars, `src/components/seo/SEOHead.tsx:65`). Today every national and Dubai guide title is 63–74 characters in full, so the end of the title is cut off in results. The rule below assumes fix P0-7 (append the brand only when the whole title fits in 60). Until that ships, keep base titles to ≤45 characters for pages where the brand matters.

**Home `/`**
- Primary: brand + "find a dentist in Dubai" / "book a dentist online Dubai". Secondary: compare clinics, appointment request.
- Title: `AppointPanda: Book a Dentist in Dubai Online` (44). H1 (keep): "Find a Dubai dentist you can trust."
- Ranks by: brand signals, links from PR, sitewide nav.
- Honesty: no "best dentists" or "verified" claims beyond the verification policy.

**Dubai hub `/dubai/`**
- Primary: "dentist dubai", "dentists in dubai", "dental clinics in dubai". Semantic: DHA, DHCC, Friday hours, insurance, area names.
- Title (current, good): `Dentists in Dubai: {N} Dental Clinics by Area`. H1: "Dentists and dental clinics in Dubai".
- Ranks by: the live count, the 34-area index with counts, the licence checker steps, and inbound links from every page.
- Must add: a "Most searched in Dubai" block linking the top 12 area+treatment pages (3.4).

**Area `/dubai/<area>/`**
- Primary: "dentist <area>", "dental clinic <area>" (the clinic form gets more impressions for Business Bay, Karama and Mirdif). Secondary: "<area> dentist open friday/24 hours", "kids dentist <area>". Semantic: 4–6 verified landmarks, metro stations, neighbouring areas.
- Title (current `areaMeta`): `Dentists in {Area}, Dubai: {N} Dental Clinics` (≤52), with the JLT/JBR/JVC/DSO/DHCC short forms. H1: "Dentists and dental clinics in {Area}".
- Ranks by: live counts, Friday/late/24h figures, median Google rating, a clinic list with ItemList and Place/Geo schema, links to the area+treatment pages ordered by demand.
- Honesty: hide figures for `mixedAssignments` areas, and state "as of" dates.

**Area+treatment `/dubai/<area>/<x>/`**
- Primary: "<x> <area>", "<x> in <area>", "<x> clinic <area>". Secondary: specialist titles (implantologist, endodontist, orthodontist), "near <landmark>", "laser/zoom", "porcelain/composite".
- Title: `<Treatment as searched> in <Area>: <Clinics|Specialists> & <Cost|Prices>` (≤45 base). H1: `<Treatment> in <Area>` (component).
- Ranks by: the hand-written note (178–261 words, unique), confirmed-clinic list, clinic-listed price range (n≥2), hours stats, neighbour links. They need inbound links from the area page, the Dubai guide and the national guide (3.3).
- Honesty: never imply that clinics offer the treatment when none have confirmed it (the component handles this). Area price claims must come from data (4.3).

**Dubai guide `/dubai/services/<x>/`**
- Primary: "<x> dubai", "<x> price/cost dubai", "best <x> dubai", "<x> near me". Semantic: DHA Sheryan, DHCC, EBP / basic vs enhanced plans, pre-approval, 5% VAT on cosmetic work, brand names (Invisalign tiers, Straumann…).
- Title (current, good): `<Treatment> in Dubai: Price (AED a–b) & <Clinics|Specialists>`. H1: `<Treatment> in Dubai: prices, clinics and how to choose`.
- Ranks by: the itemised AED table with review date, a quote checklist, insurance and licensing, a featured-areas block **ordered by demand** (P0-5), and links to all 20 area pages.
- Honesty: ranges are indicative; "sorted by Google review count, not a ranking".

**National guide `/services/<x>/`**
- Primary: "<x>", "what is <x>", "<x> procedure/recovery/vs". Semantic: see keyword-map §6.
- Title: `<Treatment>: <2–3 decision facets>`, with no "Dubai" for the 12 treatments that have a Dubai guide. The other 10 keep "in Dubai" and own Dubai intent.
- Ranks by: depth (1,180–2,090 words), comparisons, risks, sources, MedicalWebPage + procedure schema.
- Honesty: no success rates without a cited source; "editorial team, not yet clinically reviewed" until a real DHA-licensed reviewer exists.

**Reason `/dubai/reasons/<slug>/`**
- Primary: symptom + Dubai ("toothache dubai", "broken tooth dubai", "bleeding gums treatment dubai", "swollen face tooth"). The angle is **what to do and where to go in Dubai today**, not treatment pricing.
- Title: `<Symptom> in Dubai: What to Do and Where to Go`. Ranks by: urgency triage, 998 guidance, links to the biggest areas, "what to say when you call".
- Honesty: medical-emergency disclaimers stay.

**Blog `/blog/<slug>/`**
- Primary: informational long-tail with no booking intent (recovery, "is it normal", home care, causes).
- Title: question-form ≤45 base. Ranks by: answer-first paragraphs, FAQ, sources, links up to the owning guide/reason with descriptive anchors.
- Honesty: no city cost claims beyond the guide tables; link to the Dubai guide for prices.

**Clinic A–Z `/clinics/`**
- Purpose: a crawl hub for every profile. Title must not compete with `/dubai/`: `Dubai Dental Clinic Directory: A–Z List by Area`.

**Clinic profile `/clinic/<slug>/`**
- Primary: "<clinic>", "<clinic> reviews", "<clinic> <area>". Title (current): `<Clinic>, <Area>: Reviews, Hours & Location`.
- Ranks by: NAP, hours, map, Google rating with source and count, treatments, nearby clinics.
- Honesty: no AggregateRating schema (correctly absent). Since the title says "Reviews", the page should link to the clinic's Google reviews (Place ID exists) so the intent is met without hosting third-party review text.

**Insurance `/insurance/` and `/insurance/<insurer>/`**
- Primary: "dental insurance dubai/uae"; "<insurer> dental cover", "dentists accepting <insurer>". Insurer pages already rank around position 8–10.
- Title: `Dentists Accepting <Insurer> in Dubai` (the page must then list **Dubai** clinics only, see P1-9).

**Tools `/tools/dental-cost-calculator/`**
- Primary: "dental cost calculator", "dental treatment prices dubai list". Keep separate from guide price H2s by linking from the guides with the anchor "estimate the total for several teeth".

---

## 2. Keyword cannibalisation audit (every conflict found)

Severity: **H** = same primary query on two indexable URLs; **M** = overlapping secondary query or duplicate FAQ; **L** = adjacent and fixable by a link.

### 2.1 National guide vs blog

| # | Sev | Conflict | Evidence | Fix |
|---|---|---|---|---|
| C1 | H | "wisdom tooth (extraction) recovery", "dry socket" | `/services/wisdom-tooth-removal/` title "Wisdom Tooth Removal: Surgery, Recovery & Dry Socket" (services.ts:1315) vs blog "Wisdom Tooth Extraction Recovery Time: Day by Day" (posts-b.ts:17) and "Dry Socket After Tooth Extraction: Signs and Treatment" (posts-b.ts:102) | Retitle services.ts:1315 → `Wisdom Tooth Removal: When It's Needed, Surgery & Cost`. In the guide's recovery section, add links with anchors "wisdom tooth extraction recovery, day by day" → the recovery blog post and "dry socket: signs and treatment" → the dry-socket post. |
| C2 | H | "root canal recovery" | services.ts:828 "Root Canal Treatment: Steps, Pain, Recovery & Crowns" vs posts-b.ts:417 "Root Canal Recovery Time: Pain, Eating and Work" | Retitle services.ts:828 → `Root Canal Treatment: Steps, Does It Hurt & Crowns`. Link from the guide's recovery block with the anchor "root canal recovery time" → the blog post. |
| C3 | H | "full mouth dental implants cost dubai" | posts-b.ts:263 "Full Mouth Dental Implants Cost in Dubai (AED)" vs `/services/all-on-4-implants/` "All-on-4 Implants in Dubai: Cost per Arch & Recovery" (servicesExtra.ts:18), plus the Dubai implants row "Full-arch fixed teeth (All-on-4 style)" | **Merge.** Move the post's two unique H2s ("Why one quote is AED 30,000 and another AED 60,000", "What a complete quote should list") into `extraEnrichment['all-on-4-implants'].sections` (services.ts:1541). Add `'full mouth dental implants'` to `alternateName`. Retitle servicesExtra.ts:18 → `Full Mouth Implants (All-on-4) in Dubai: Cost per Arch`. Add `"how-much-full-mouth-dental-implants": "/services/all-on-4-implants/"` to `src/lib/retiredPosts.json`. |
| C4 | M | "how many days rest after dental implant" | national implants H1 "...bone grafts and recovery" (services.ts:22) vs posts-a.ts:368 | Keep both (distinct depth). In the implants guide recovery block, link with the anchor "how many days to rest after an implant". |
| C5 | M | "pain after filling", "filling fell out cost" | `/services/dental-fillings/` H1 "types, cost and what to expect" (services.ts:1608) vs posts-a.ts:620 and :452 | Keep. Add both posts as links in the fillings aftercare list. The post's "What it costs" H2 must say "Dubai prices: see the fillings guide" (it already cites the same AED range). |
| C6 | L | "same-day crown" | Dubai crowns FAQ "Can I get a same-day crown in Dubai?" vs posts-b.ts:489 | Link the FAQ answer to the post. |

### 2.2 National guide vs another guide

| # | Sev | Conflict | Evidence | Fix |
|---|---|---|---|---|
| C7 | H | "dental sealants (dubai)", 141 impressions @35 | `/services/pediatric-dentistry/` title "Pediatric Dentistry: First Visits, **Sealants** & Fluoride" (services.ts:1196). The Dubai pediatric guide also has the section "First visit, fissure sealants, fluoride and Myobrace" and the FAQ "How much are dental sealants in Dubai?". These compete with `/services/dental-sealants/` "Dental Sealants in Dubai: Cost, Procedure & Lifespan" (servicesExtra.ts:921) | Retitle services.ts:1196 → `Pediatric Dentistry: First Visits, Prevention & Treatment`. In serviceEmirates.ts (Dubai pediatric), shorten the sealant FAQ answer to the price plus a link "fissure sealants: cost and how long they last" → `/services/dental-sealants/`. Add `'dental-sealants'` to pediatric `related` (services.ts:1299). |
| C8 | H | "deep cleaning teeth dubai", "scaling and root planing" | `/services/teeth-cleaning/` title "Scale & Polish **vs Deep Clean**" (services.ts:961). The Dubai cleaning guide has the FAQ "How much is a deep cleaning in Dubai?", a section on deep cleaning and the row "Full-mouth deep clean 600–3,000". All of these compete with `/services/gum-treatment/` H1 "Gum disease treatment in Dubai: **deep cleaning**, periodontists and cost" (services.ts:1563), which already ranks @3 for "gum specialist dubai" | Retitle services.ts:961 → `Teeth Cleaning: Scale & Polish, AirFlow & How Often`. In the Dubai cleaning guide, keep the per-quarter row but drop the "Full-mouth deep clean" row and point to the gum guide with the anchor "deep cleaning for gum disease: prices". Add `'gum-treatment'` to teeth-cleaning `related` (services.ts:1065). |
| C9 | M | "myobrace dubai" (39 @33) | Covered in both the Dubai braces section "Braces for children in Dubai: … Myobrace" + FAQ and the Dubai pediatric section | The braces Dubai guide owns it. Remove "and Myobrace" from the pediatric section title and link "Myobrace and early orthodontics" → `/dubai/services/braces/#…`. |
| C10 | M | "composite veneers dubai cost" | Bonding row "Full-coverage composite (composite veneer) 800–1,500" (services.ts:1687) vs veneers "Composite veneer 800–2,000" (both tables) | Make the bonding row 800–2,000 to match, and link the row label to `/dubai/services/veneers/`. The bonding title stays "Composite Bonding…" (chips and gaps). |
| C11 | L | "all-on-4 dubai" inside the Dubai implants guide | Dubai implants FAQ "Do Dubai clinics offer All-on-4 or full-arch implants?" + table row | Keep the row. End the FAQ with a link "full mouth implants: cost per arch" → `/services/all-on-4-implants/`. |

### 2.3 Reason page vs guide

| # | Sev | Conflict | Evidence | Fix |
|---|---|---|---|---|
| C12 | H | "dental check up and cleaning dubai cost" | reason title "Dental Check-up and Cleaning in Dubai: **Cost** and What Happens" (dubai.ts:627) vs `/dubai/services/teeth-cleaning/` "Teeth Cleaning in Dubai: Scale & Polish Prices (AED 250+)" (serviceEmirates.ts:860) | Retitle dubai.ts:627 → `Dental Check-up in Dubai: What Happens at Your Visit`, with H1 "Your dental check-up in Dubai: what happens and how often". Remove price sentences beyond one line linked "teeth cleaning prices in Dubai". |
| C13 | H | "smile makeover dubai cost" | reason "Smile Makeover in Dubai: How to Plan It and **What It Costs**" (dubai.ts:732) vs `/dubai/services/hollywood-smile/` (the DB slug `smile-makeover` already maps to hollywood-smile, index.ts:70) | Retitle dubai.ts:732 → `Planning a Smile Makeover in Dubai: Where to Start`. Add `'smile makeover'` to hollywood-smile `alternateName`. The reason page links to the Dubai Hollywood smile guide with the anchor "smile makeover and Hollywood smile prices in Dubai". |
| C14 | M | "teeth whitening options dubai" | reason "Yellow or Stained Teeth: **Whitening Options in Dubai**" (dubai.ts:711) vs `/dubai/services/teeth-whitening/` | Retitle dubai.ts:711 → `Yellow or Stained Teeth: Causes and What Fixes Them`. |
| C15 | M | "braces or invisalign / invisalign vs braces" | reason "Crooked Teeth in Dubai: Braces or Clear Aligners?" (dubai.ts:690) vs `/services/invisalign/` title "…& Invisalign vs Braces" (services.ts:183) | The national guide owns "invisalign vs braces". Retitle dubai.ts:690 → `Crooked or Gappy Teeth in Dubai: Your Treatment Options`, and link "Invisalign vs braces compared" → `/services/invisalign/#compare`. |
| C16 | M | "child first dental visit" | reason "Child's First Dental Visit in Dubai: When and What to Expect" (dubai.ts:774) vs national pediatric "First Visits" (services.ts:1196) | Resolved by the C7 retitle. Reason keeps "first visit". |
| C17 | L | "missing tooth: implant, bridge or denture" | reason dubai.ts:669 vs the national implants comparison "Implant vs bridge vs denture" | Keep (symptom vs treatment). Add `'dental-bridges','dentures'` to the reason's `services` (dubai.ts:668) so the reason page links to them. |
| C18 | L | "nervous of the dentist / sedation dubai" | reason dubai.ts:795 maps services `['teeth-cleaning','pediatric-dentistry']` (dubai.ts:794) and never links `/services/sedation-dentistry/` | Change it to `['sedation-dentistry','teeth-cleaning','pediatric-dentistry']`. |
| C19 | L | "bleeding gums treatment dubai" | reason dubai.ts:648 maps only `['teeth-cleaning']` (dubai.ts:647), so it never links `/services/gum-treatment/` | Change it to `['gum-treatment','teeth-cleaning']`. |
| C20 | M | "how to stop toothache" | blog "How to Stop a Toothache Fast" (posts-a.ts:701; 432 impressions in Apr) vs reason "Toothache in Dubai: What to Do and Where to Go" (dubai.ts:563) | Keep both, with split angles: the blog owns home relief and the reason owns "where to go / same day". The reason's first H2 should link "home remedies that actually help" → the blog post, and the blog's CTA should link "same-day dentists in Dubai" → the reason page. |

### 2.4 Area page vs area+treatment page

| # | Sev | Conflict | Evidence | Fix |
|---|---|---|---|---|
| C21 | M | "emergency dentist <area>" | Area FAQ "Is there an emergency dentist in {area}?" (DubaiAreaGuide.tsx:150-154) on all 34 areas, vs note FAQs with the same question on `/dubai/<area>/emergency-dentist/` (notes-b.ts:723, 964, 1205; notes-d.ts:509, 1015, 1267; notes-a.ts:247, 488, 970, 1211) | Keep the area FAQ (it answers with area figures). Directly under the FAQ list, and in the "Late-night and weekend dentists" section, add the link `Emergency dentists in {area}` → `/dubai/{area}/emergency-dentist/` when a note exists. The area+treatment page is the target for "emergency dentist <area>". |
| C22 | M | "kids/pediatric dentist <area>" | Area FAQ "Is there a kids dentist in {area}?" vs note FAQs "Is there a pediatric dentist in …?" (notes-a.ts:585, 826, 1067; notes-b.ts:97, 579, 1061; notes-c.ts:1054) | As C21, with the link `Children's dentists in {area}`. |

### 2.5 Hub, home, directory and insurance

| # | Sev | Conflict | Evidence | Fix |
|---|---|---|---|---|
| C23 | H | "dentist in dubai / find a dentist dubai" | Home title "Find a Dentist in Dubai \| AppointPanda" (src/pages/Index.tsx:113) vs `/dubai/` "Dentists in Dubai: {N} Dental Clinics by Area" (EmirateGuide.tsx:49-51) | Home → `AppointPanda: Book a Dentist in Dubai Online`. `/dubai/` keeps the head term. |
| C24 | H | "dental clinics in dubai by area" | `/clinics/` "All Dental Clinics in Dubai: A–Z by Area" (pages/clinics/index.tsx:35) vs `/dubai/` "…Dental Clinics by Area" | `/clinics/` → `Dubai Dental Clinic Directory: A–Z List`. H1 "Every listed dental clinic in Dubai, A–Z". |
| C25 | M | "does health insurance in dubai cover dental" FAQ in 4 places with different wording | insurance.ts:37 (`/insurance/`), dubai.ts:842 (`/dubai/`), `/faq/` "Does my health insurance cover dental treatment?" (pages/faq.tsx:28), home "Will my insurance cover dental treatment?" (Index.tsx:32). Each page emits FAQPage schema | `/insurance/` owns it. On `/dubai/`, delete dubai.ts:842 and replace it with "Which Dubai clinics accept my insurance?" (answer: link to `/insurance/` + the search filter). On `/faq/` and home, keep a one-line answer that links to `/insurance/`. |
| C26 | M | "how to check a dentist's licence in dubai" | dubai.ts:841 (`/dubai/`) and pages/faq.tsx:20 | `/dubai/` owns it (it has the licence steps). `/faq/` links to `/dubai/#licensing`. |
| C27 | M | "dentist cost dubai" | dubai.ts:838 (`/dubai/`) vs pages/faq.tsx:24 vs the cost calculator | `/dubai/` owns "how much does a dentist cost in Dubai". `/faq/` links to it, and the calculator links to it. |
| C28 | L | insurer pages titled "in Dubai" but counting all emirates | pages/insurance/[...slug].tsx:27 title vs `fetchInsurer` (src/lib/insuranceData.ts) which has no emirate filter | P1-9: filter to Dubai clinics (`city.state.slug = 'dubai'`) for the list, the count and the index threshold. |

### 2.6 Area+treatment titles that miss the query wording (not cannibalisation, but a lost match)

The GSC query wording is from keyword map §9. Each change keeps the base title ≤50 characters.

| File:line | Current | GSC phrasing | New metaTitle |
|---|---|---|---|
| notes-a.ts:497 | Veneers on Palm Jumeirah: Cost & Clinics | dental veneers (clinic) at/in palm jumeirah (397 @19) | `Dental Veneers in Palm Jumeirah: Clinics & Cost` |
| notes-a.ts:256 | Veneers Umm Suqeim: Prices & What to Ask | dental veneers (clinic) in/near umm suqeim 2 (254 @21) | `Dental Veneers in Umm Suqeim: Clinics & Prices` |
| notes-a.ts:738 | Veneers Dubai Marina: Composite vs Porcelain | dental veneers clinic in dubai marina (155 @22) | `Dental Veneers in Dubai Marina: Clinics & Cost` |
| notes-a.ts:1003 | Invisalign in JBR, Dubai: Cost & **Reviews** | "Reviews" means review visits but reads as patient reviews we do not host | `Invisalign in JBR, Dubai: Clinics & Cost` |
| notes-c.ts:777 | Dental Implants in Mirdif, Dubai: Cost | implantologist mirdif (77 @28) | `Dental Implants in Mirdif: Implantologists & Cost` |
| notes-c.ts:1085 | Root Canal in Al Warqa, Dubai: Cost | root canal treatment warqa, endodontist al warqa | `Root Canal Treatment Al Warqa: Endodontists & Cost` |
| notes-c.ts:990 | Invisalign in Al Warqa: Price & Access | clear aligners al warqa (39 @14) | `Invisalign & Clear Aligners in Al Warqa: Cost` |
| notes-c.ts:967 | Veneers in Al Warqa, Dubai: What They Cost | porcelain veneers al warqa | `Veneers in Al Warqa: Porcelain & Composite Cost` |
| notes-c.ts:872 | Teeth Whitening in Mirdif: Costs & Options | laser teeth whitening mirdif | `Laser & Home Teeth Whitening in Mirdif: Cost` |
| notes-a.ts:400 | Teeth Whitening Umm Suqeim: Options & Cost | laser teeth whitening umm suqeim (59 @16) | `Laser Teeth Whitening in Umm Suqeim: Cost` |
| notes-b.ts:683 | Teeth Cleaning in Motor City, Dubai | dental hygiene teeth cleaning motor city (70 @15) | `Teeth Cleaning & Dental Hygiene in Motor City` |
| notes-b.ts:563 | Kids' Dentist in Motor City, Dubai | childrens dentistry motor city (58 @18) | `Children's Dentistry in Motor City, Dubai` |
| notes-b.ts:587 | Braces in Motor City: Costs for Children | orthodontic braces motor city (68 @17) | `Orthodontic Braces in Motor City: Cost` |
| notes-a.ts:38 | Invisalign in Jumeirah: Prices & Providers | invisalign dentist jumeirah (55 @23) | `Invisalign Dentist in Jumeirah: Clinics & Prices` |
| notes-c.ts:801 | Pediatric Dentist in Mirdif: Family Guide | pediatric dentist in mirdif (39 @18) | `Pediatric Dentist in Mirdif: Clinics & Prices` |

Already well matched (no change): notes-a.ts:979 "Dental Veneers in JBR: Prices & Clinics", notes-a.ts:521 "Invisalign Dentist in Palm Jumeirah", notes-a.ts:617 "Root Canal Specialist in Palm Jumeirah", notes-c.ts:849 "Root Canal Treatment in Mirdif: Cost".

---

## 3. Internal linking architecture

### 3.1 Target architecture

```
Home ──► /dubai/ ──► 34 area pages ──► area+treatment (by demand) ──► clinic profiles
  │         │  └──► 12 Dubai guides ──► "Where to look" (top 6 by demand) + all 20 area+treatment
  │         └──► 12 reasons ──► Dubai guide / national guide / biggest areas
  └──► /services/ ──► 22 national guides ──► Dubai guide (1 strong CTA) + 20 area chips
                                   ▲
Blog posts ──(descriptive anchor)──┘   and ──► reason page for "where to go now"
```

**Anchor-text rules**
1. Link to a Dubai guide with the price/clinic intent: "Invisalign prices and clinics in Dubai" (`dubaiLinkLabel`). Never use "click here", and never use `shortName` ("Kids in Dubai").
2. Link to an area+treatment page with "<Treatment> in <Area>" exactly as the H1. For the 30 high-opportunity pages, use the GSC wording where it differs ("Implantologists in Mirdif", "Laser teeth whitening in Umm Suqeim").
3. Link to a national guide with "how <treatment> works" or "full <treatment> guide". Do not include "Dubai".
4. Link from a blog post to a guide or reason with a descriptive noun phrase from the target's H1. One link per target per post.
5. Link to an area page with "Dentists in <Area>".
6. Do not link to noindex pages from prime slots (hero, "Where to look", tiles). Chips in "More guidance" are acceptable.

### 3.2 Current inbound links per page type (derived from the components)

| Page type | Sources (component:line) | Approx. inbound per page | Status |
|---|---|---|---|
| National guide | every area page "How each treatment works" list (DubaiAreaGuide.tsx:306); `/services/`; related tiles; Dubai guide "Read the full guide" (ServiceEmirateGuide.tsx:228); area+treatment "Full guide" (DubaiAreaServiceGuide.tsx:193); blog posts | 40–80 | Strong. `gum-treatment` and `dental-sealants` have **0** `related` inbound (no guide lists them in `related`) |
| Dubai guide | national guide hero + cost + local section; all 34 area pages (DubaiAreaGuide.tsx:301); area+treatment (DubaiAreaServiceGuide.tsx:195); hub tiles (EmirateGuide.tsx:208) | 60+ | Strong, but the hub anchors are `shortName` ("Kids in Dubai", "Cleaning in Dubai", "Emergency in Dubai") |
| Area page | hub (EmirateGuide.tsx:122); neighbours (DubaiAreaGuide.tsx:328); every area+treatment page in the area (hero + breadcrumb); Dubai guide "Where to look"; reason pages (only the 6 `DUBAI_BIGGEST_AREAS`) | 10–25 | OK |
| Area+treatment **with note** (200) | area tile (1); Dubai guide "By area" chip (ServiceEmirateGuide.tsx:197); national guide area chips (ServiceGuide.tsx:170-172, new); neighbours' same-treatment chips; same-area `related` chips | 6–12 | OK, but the order on area pages ignores demand |
| Area+treatment **without note** with demand (motor-city/tooth-extraction 78 @18, al-warqa/dental-fillings 76 @17, motor-city/sedation-dentistry 69 @20, motor-city/dental-crowns 68 @19, mirdif/wisdom-tooth-removal 48 @19, al-warqa/wisdom-tooth-removal 46 @15) | **No area tile**: `tileCount = Math.max(6, notedCount)` = 10 in the 20 noted areas, and the 10 noted treatments always fill the slots (DubaiAreaGuide.tsx:125-128). The only remaining links are `related` chips from sibling pages | 0–2 | **Weak or orphaned. P0-2** |
| Reason | every area page (12 chips); every area+treatment page (matching reasons); hub; both guide types | 50+ | Strong |
| Blog (19) | RelatedArticles on the national + Dubai guide for each `relatedGuides` entry; `/blog/` index (**only the first 10 posts are in the HTML**: `PAGE_SIZE = 10` with a client-side "load more", src/pages/BlogPage.tsx:24); 5 post-to-post links | 1–7 | `10-easy-home-remedies-relief-sensitive-teeth` is linked only from 3 low-traffic national guides (bonding, gum, fillings); `truth-teething-fever` from 2 |
| Clinic profile | area cards (12) + link list (60) (src/lib/dubaiData.ts:20-21); area+treatment lists; `/clinics/` A–Z (all); insurer pages; home "most reviewed" | 2–6 | OK since `/clinics/` shipped |
| Insurer pages | `/insurance/` list; "Other plans" (12) on each insurer page | 1–13 | Not linked from clinic profiles or area pages |

### 3.3 Exact link fixes

1. **Area page treatment tiles: rank by demand and include confirmed non-note treatments.** In `src/components/guide/DubaiAreaGuide.tsx:125-128`, replace the sort and `tileCount` with:
   ```ts
   const PRIORITY = ['veneers','invisalign','dental-implants','root-canal','teeth-whitening','pediatric-dentistry','teeth-cleaning','braces','emergency-dentist','hollywood-smile'];
   const treatmentLinks = services
     .map((s) => ({ s, n: data.treatmentCounts[s.slug] || 0, note: !!areaServiceNote(area.slug, s.slug) }))
     .filter((t) => t.note || t.n >= AREA_SERVICE_RULE.minTreatmentClinics)
     .sort((a, b) => Number(b.note) - Number(a.note) || PRIORITY.indexOf(a.s.slug) - PRIORITY.indexOf(b.s.slug) || b.n - a.n);
   const tileCount = Math.min(16, Math.max(6, treatmentLinks.length));
   ```
   This links motor-city/tooth-extraction and the other pages above whenever ≥3 clinics confirm the treatment, which is the same rule that makes them indexable. Better still, put a per-area GSC order in `src/content/dubai.ts` (`topTreatments?: string[]` on `DubaiArea`), e.g. JBR `['veneers','invisalign',…]`, Mirdif `['invisalign','dental-implants','teeth-whitening','root-canal','pediatric-dentistry','wisdom-tooth-removal',…]`, Motor City `['tooth-extraction','teeth-cleaning','sedation-dentistry','dental-crowns','braces','dental-implants','pediatric-dentistry',…]`, Al Warqa `['veneers','root-canal','dental-fillings','dental-implants','invisalign','teeth-cleaning','wisdom-tooth-removal']`.
2. **Dubai guide "Where to look": reorder by demand and drop noindex areas.** `src/content/serviceEmirates.ts` `areas:` arrays (lines 157, 270, 390, 502, 616, 722, 836, 937, 1047, 1158, 1267, 1371). Today they feature dubai-hills and arabian-ranches (noindex, <5 clinics) and downtown-dubai/difc (no notes), and they omit the GSC winners. Keep the existing per-area `note` text where the area stays, and write a new note for each added area.
   - veneers (502): `jumeirah-beach-residence, palm-jumeirah, umm-suqeim, dubai-marina, al-warqa, bur-dubai`
   - invisalign (270): `mirdif, palm-jumeirah, jumeirah, al-warqa, jlt, business-bay`
   - dental-implants (157): `mirdif, palm-jumeirah, al-warqa, motor-city, healthcare-city, jumeirah`
   - root-canal (836): `palm-jumeirah, al-warqa, mirdif, karama, healthcare-city, business-bay`
   - teeth-whitening (722): `mirdif, umm-suqeim, business-bay, dubai-marina, jumeirah, karama`
   - teeth-cleaning (937): `motor-city, al-warqa, jlt, business-bay, karama, al-qusais`
   - pediatric-dentistry (1158): `mirdif, motor-city, al-barsha, jumeirah, al-qusais, umm-suqeim` (removes arabian-ranches and dubai-hills while they are noindex)
   - braces (390): `motor-city, mirdif, al-barsha, jvc, karama, healthcare-city` (removes arabian-ranches)
   - invisalign also drops dubai-hills.
3. **Hub: link the money pages.** In `src/components/guide/EmirateGuide.tsx:208`, change the tile title from `${s.shortName} in ${emirate.name}` to `${headingOf(s)} in ${emirate.name}`. Add a "Most searched in Dubai" chip row linking these 12 pages with H1 anchors: JBR veneers, Palm veneers, Mirdif Invisalign, Umm Suqeim veneers, Dubai Marina veneers, Palm Invisalign, Mirdif implants, Al Warqa veneers, Palm root canal, Jumeirah Invisalign, Bur Dubai veneers, Al Warqa root canal.
4. **Related-treatment graph** (feeds the national guide tiles and the area+treatment "More guidance" chips):
   - services.ts:1299 pediatric `related` → `['teeth-cleaning','dental-sealants','braces','emergency-dentist']`
   - services.ts:1065 teeth-cleaning → `['gum-treatment','teeth-whitening','pediatric-dentistry','root-canal']`
   - services.ts:167 dental-implants → `['all-on-4-implants','dental-crowns','dental-bridges','wisdom-tooth-removal']`
   - services.ts:1422 wisdom-tooth-removal → `['tooth-extraction','sedation-dentistry','emergency-dentist','dental-implants']`
   - services.ts:684 hollywood-smile → add `'dental-bonding'`
5. **Reason → treatment mapping**, src/content/dubai.ts. The services are listed in display order, so put the owning guide first.
   - :647 bleeding-gums `['gum-treatment','teeth-cleaning']`
   - :668 missing-tooth `['dental-implants','dental-bridges','dentures','dental-crowns']`
   - :584 broken-tooth `['emergency-dentist','dental-bonding','dental-crowns','veneers']`
   - :773 childs-first-visit `['pediatric-dentistry','dental-sealants']`
   - :794 dental-anxiety `['sedation-dentistry','teeth-cleaning','pediatric-dentistry']`
   - :752 wisdom-tooth-pain add `'tooth-extraction'`
6. **Blog index crawlability.** In `src/pages/BlogPage.tsx:24`, render all posts in the server HTML (`PAGE_SIZE = 50`). With only 19 posts, pagination is not needed.
7. **Blog → guide anchors.** In every post, the first link to the owning guide uses the guide's H1 noun phrase. Add post-to-post links for the orphan-ish posts: sensitive-teeth ← `pain-normal-dental-filling` and `how-treat-tooth-decay-gum-line`; teething-fever ← the Dubai pediatric guide FAQ "When should my child first see a dentist?".
8. **Area+treatment "More guidance" chips** (DubaiAreaServiceGuide.tsx:197-205): only link `related` area pages that have a note or ≥3 confirmed clinics (pass `treatmentCounts` or use `areaServiceNote`), so chips do not point at noindex pages.
9. **Clinic profile → area+treatment.** On profiles, render the listed treatments that have an area page as links ("Invisalign in Mirdif") instead of plain text. This adds up to 831 contextual links into the area+treatment layer.
10. **Insurer pages.** On the clinic profile insurance list and the area page insurance FAQ, link each confirmed insurer to `/insurance/<insurer>/`.
11. **Legacy NEAREST_GUIDE map** (`pages/[stateSlug]/[citySlug]/[serviceSlug].tsx:16-24`): `'gum-treatment'` and `'all-on-4-implants'` are dead entries because both now have guides. `'deep-cleaning': 'teeth-cleaning'` should be `'gum-treatment'`. Remove the two dead entries.

---

## 4. Content audit

### 4.1 AED price consistency (6 issues; every other figure matches)

| # | File:line | Issue | Fix |
|---|---|---|---|
| P1 | services.ts:1235 | Pediatric `price` 200–600 "per check-up", but both tables say "Child's check-up 200–500". The 600 shows in the area+treatment badge and the cost block | Change it to `{ from: 200, to: 500, … }` |
| P2 | services.ts:1094 (emergency 400–1,200), :1597 (extraction 300–1,000), :1324 (wisdom simple 500–1,500); serviceEmirates.ts:979, :1196 | "Simple extraction" has three ranges | Use **300–1,000** for any simple extraction (tooth-extraction owns it), and label the wisdom row "Simple wisdom tooth extraction (fully erupted) 500–1,500" so the difference is explained. Set emergency → 300–1,000. |
| P3 | services.ts:841, serviceEmirates.ts:765, :810 | Root canal "Crown afterwards 1,500–4,500" vs crown guide 1,200–4,500 (PFM from 1,200) | Change to 1,200–4,500 to match, or label it "zirconia or E.max crown afterwards" |
| P4 | dubai.ts:630, dubai.ts:838, DubaiAreaGuide.tsx:169 | "a check-up with cleaning typically costs AED 250 to 1,000" mixes `teeth-cleaning.price` (250–1,000 covers AirFlow) with the table rows "Scale and polish 250–800" and "Check-up, cleaning and X-rays 350–1,000" | Say "a scale and polish typically costs AED 250 to 800, or AED 350 to 1,000 with a check-up and X-rays". In DubaiAreaGuide.tsx:169, read the two rows from `costTableOf(cleaning)` instead of `cleaning.price` |
| P5 | services.ts:1687 | Bonding composite veneer 800–1,500 vs veneers 800–2,000 | See C10 |
| P6 | serviceEmirates.ts:526 | Hollywood smile title "Price (AED 12,000+)" while the Dubai answer leads with 20,000–50,000 for 10 porcelain teeth | Acceptable (composite starts at 12,000). Keep it, but make the first sentence of the answer "from AED 12,000 (composite) to AED 100,000" so the snippet matches the title. |

### 4.2 Unverified local claims (stated as fact without data)

**Area price-level claims.** We hold clinic-listed `price_from` data, so either show it (n≥2) or soften the claim.
- notes-a.ts:30 Jumeirah "often quote towards the middle or upper end"
- notes-a.ts:499 and :513 Palm "towards the top/higher end"
- notes-a.ts:527, :537, :551, :667 Palm "upper end … partly because of rent"
- notes-a.ts:744 Marina "mid-market to premium"
- notes-b.ts:1037 Business Bay "often towards the middle or top"
- notes-c.ts:293 Al Qusais "middle or lower end"
- notes-d.ts:779, :906 DHCC "upper half/part of the range"
- dubai.ts:828 and :844 "Deira, Bur Dubai and Karama … often cheaper for routine treatment"

Fix: replace each with "Clinics here set their own prices; compare two written quotes", **or** render "Clinic-listed starting prices in {area}: AED a–b (n clinics)" from `data.priceRange`. The component already does this when n≥2, so delete the sentence from the note.

**Capability generalisations:**
- notes-b.ts:300 (Al Barsha "larger medical centres … under one roof … on-site 3D scanner")
- notes-b.ts:782 ("JVC neighbourhood clinics often work with visiting implant surgeons")
- notes-b.ts:97 and the other "Several {area} clinics list children's dentistry/take same-day…" lines in FAQ answers

Fix: replace "several/many" with the live count (`data.treatmentCounts`) or "ask the clinic whether…".

**Transit and landmark claims to verify against RTA/official sources before the next content review:**
- dubai.ts:300 "The Red Line has a Discovery Gardens station on its Route 2020 branch": confirm the current station name.
- Area entries use "Dubai Mall metro station" (official name: "Burj Khalifa/Dubai Mall").
- Hospital emergency-department claims in dubai.ts:188, 315, 330, 344, 361, 378 (Saudi German Al Barsha, Mediclinic Parkview, Rashid, Mediclinic City, Dubai Hospital) are consistent with public information but must carry a review date. Re-check them twice a year.

**Repeated boilerplate:** "Sheryan" appears 160 times across the 200 notes (notes-a 38, b 46, c 46, d 30), because each note restates the licence check that the component already renders in "Insurance and licensing" (DubaiAreaServiceGuide.tsx:159-169). Remove it from the notes over time and spend the words on local facts (landmark proximity, hours, which treatments local clinics confirm).

### 4.3 Other-emirate leftovers

- No stray Sharjah or Abu Dhabi references in Dubai pages. The Sharjah mentions in Al Qusais, Al Nahda and Al Mamzar (dubai.ts:383-406, 465-466; notes-c.ts:258-708) are correct border context.
- They do repeat "Dubai clinics are DHA-licensed, Sharjah clinics MOHAP-licensed" in about 15 notes. Keep it once per page (in the note's local paragraph) and drop it from tips and FAQs.
- `insuranceNote()` (src/content/index.ts:96-121) still carries Abu Dhabi Thiqa and Northern Emirates branches. That is fine because those pages are noindex.
- `llms-full.txt` labels prices "Indicative UAE cost" (generate-sitemaps.js:132), but they are Dubai ranges. Change it to "Indicative Dubai private-clinic cost".

### 4.4 Missing PAA questions (from keyword-map questions vs current FAQs and H2s)

Add these as FAQ entries, with answer-first, 40–60 words:
- `/services/dental-implants/`: "What is the success rate of dental implants?". Cite a source such as the ITI or a systematic review. No number without a citation.
- `/services/invisalign/`: "How many hours a day do you wear Invisalign?"
- `/services/veneers/`: "How much do veneers cost per tooth?"
- `/services/teeth-whitening/`: "How many shades whiter can teeth get?"
- `/services/root-canal/`: "Root canal vs extraction: which is better?" and "How long does a root-canal-treated tooth last?"
- `/services/teeth-cleaning/`: "Is air polishing better than scaling?" and "Is teeth cleaning covered by insurance?"
- `/services/emergency-dentist/`: "What counts as a dental emergency?" and "Can I go to A&E for tooth pain?"
- `/services/dental-crowns/`: "How much does a dental crown cost?"
- `/services/all-on-4-implants/`: "Who is a candidate for All-on-4?", "How much is All-on-4 in Dubai per arch?" and "Does insurance in Dubai cover full-arch implants?"
- `/services/gum-treatment/`: "What is a gum graft?", "How much is a gum graft in Dubai?" and "Does insurance in Dubai cover periodontal treatment?"
- `/services/dental-fillings/`: "Can you get an abscess after a filling?" (link the blog) and "Do Dubai clinics still use amalgam?"
- `/services/dental-bonding/`: "How much is composite bonding in Dubai?"
- `/services/sedation-dentistry/`: "How much is IV sedation in Dubai?" and "Who gives IV sedation (anaesthetist vs dentist)?"
- Dubai implants: "Who is licensed to place implants in Dubai?"
- Dubai veneers: "How do I choose a veneers dentist in Dubai?"
- Dubai Hollywood smile: "What should a Hollywood smile quote include?"
- Dubai emergency: "Where can I find a dentist open on Friday or late at night in Dubai?"
- Area pages (all 34): "Which clinics in {area} accept my insurance?" (answer from `clinic_insurances` if ≥3, else a link to `/insurance/`), plus a "24-hour" figure in its own question.
- Area+treatment top-30: one landmark question per page ("Is there an Invisalign clinic near City Centre Mirdif?", "…near Nakheel Mall?", "…near The Walk?"). Answer only from clinic addresses, never guessed.

### 4.5 Thin sections

| Page | Words (hand-written) | Fix |
|---|---|---|
| Reason pages | 252–413 (dental-anxiety has only 2 FAQs) | Add "What it usually costs in Dubai" (1 line + link), "Which area" (biggest areas with live counts), and 2 FAQs each. Target 450–600 words. |
| Area entries without area+treatment notes (international-city 192, al-rashidiya 197, discovery-gardens 199, festival-city 199, DIP 199, sports-city 200, al-quoz 203, jvt 203, dubai-hills 207, difc 211, al-mamzar 214, arabian-ranches 219, al-safa 220) | ~200 | Acceptable while counts are small. Add the landmark block and "neighbouring area with more clinics". Arabian Ranches has demand ("dental clinic in arabian ranches dubai" 95 @18, "medcare arabian ranches 3") but is noindex (<5 clinics). See P2-4. |
| healthcare-city/teeth-cleaning note | 178 local words (the minimum) | Add 1 paragraph (hygienist availability in DHCC; DHCR licence check). |
| notes-c.ts:1054 Al Warqa pediatric FAQ "Some local clinics may have one" | weak, hedged answer | Replace it with the live count of clinics listing children's dentistry, plus a link to Mirdif. |

### 4.6 AI-writing tells

These are low. Of the common tells, only "not just" (19), "it is worth" (9) and "whether you" (62, mostly the legitimate "ask whether you need…") occur. No "delve", "navigate", "seamless", "world-class" or "state-of-the-art". The real pattern risk is **structural sameness**: every note has a "How much is X in {area}?" FAQ (13 braces, 12 veneers, 11 whitening…) and a licence sentence. Rotate the FAQ set per area using the keyword-map questions (landmark, Friday/evening, specialist title).

### 4.7 Date consistency

- `CONTENT_REVIEWED = '2026-10-21'` (src/content/index.ts:42) is used for the sitemap `<lastmod>` and llms.txt.
- `GUIDES_UPDATED = '2026-11-15'` (services.ts:11) is used for schema `dateModified`.
- All blog rewrites say `2026-12-06`.

Use one date per page: the sitemap `lastmod` for guides should equal `GUIDES_UPDATED`, and `CONTENT_REVIEWED` should be bumped when guides change.

---

## 5. Technical

### 5.1 Titles and descriptions

| Check | Result | Fix |
|---|---|---|
| Full title (with " \| AppointPanda") >60 | **all 22 national** (63–74), **all 12 Dubai guides** (68–74), 17 of 19 blog posts, 1 of 200 area+treatment | P0-7: in `SEOHead.tsx:65`, `const fullTitle = safeTitle.includes(SITE_NAME) \|\| safeTitle.length + 15 > 60 ? safeTitle : \`${safeTitle} \| ${SITE_NAME}\``. Google shows the site name separately, so nothing is lost. |
| Duplicate titles among 200 area+treatment notes | **none** (200 unique, checked) | – |
| Duplicate descriptions among area+treatment notes | none | – |
| Descriptions >155 (clipped with "…" at 158 by `clip`) | national: dental-implants 164, hollywood-smile 163, gum-treatment 160, dental-bridges 160, invisalign 159, teeth-whitening 158, root-canal 158, pediatric-dentistry 158, all-on-4 157, dental-x-rays 157. Dubai: invisalign 159, root-canal 159, veneers 158, teeth-cleaning 158, dental-implants 157, braces 156. Note bur-dubai/emergency-dentist 157. Static: home (186), /about/ (211), /emirates/ (187), /services/ (175), /insurance/ (167) per the crawl | Rewrite each to ≤155 characters. |
| Reason titles | all ≤45 + suffix fine except checkup (C12) and the anxiety title (60). | Retitle per C12–C15. |
| Area titles | `areaMeta` ≤52 + suffix = up to 67 | Fixed by P0-7. |

### 5.2 Schema coverage per page type

| Type | Present | Gap / fix |
|---|---|---|
| Sitewide | Organization + WebSite with `@id` (pages/_document.tsx:36-70) | Add `sameAs` (LinkedIn, Instagram, X, Crunchbase once created), `foundingDate`, `knowsAbout: ["dentistry","dental clinics in Dubai"]`. Blog Article `publisher` should be `{ "@id": ".../#organization" }` (pages/blog/[postSlug].tsx:31). |
| Home | FAQPage (HOME_FAQS) | Fine (organization/website helpers return null). |
| /dubai/ | MedicalWebPage (City), Breadcrumb, FAQPage, ItemList | Fine. |
| Area | MedicalWebPage + Place + GeoCoordinates + ItemList + Breadcrumb + FAQPage (DubaiAreaGuide.tsx:172-199) | Fine. |
| **Area+treatment** | Breadcrumb, FAQPage, ItemList only (DubaiAreaServiceGuide.tsx:73) | **Add** a MedicalWebPage with `about: [ {procedure @id from the national guide}, {Place name, containedInPlace Dubai, geo centroid} ]`, `dateModified = areaStats.asOf`, `isPartOf #website`. |
| Dubai guide | MedicalWebPage + procedure + Breadcrumb + FAQPage + ItemList | Fine. |
| National guide | MedicalWebPage + MedicalProcedure subtypes + Breadcrumb + FAQPage + ItemList ("… clinics in Dubai") | On the 12 guides that have a Dubai guide, drop the Dubai ItemList (ServiceGuide.tsx:211) to keep the page non-geo. |
| Reason | MedicalWebPage + MedicalSignOrSymptom + Breadcrumb + FAQ | Fine. |
| Blog | Article + Breadcrumb; FAQ rendered as HTML | Add FAQPage from `rewrite.faqs` (they are already in props). Set `dateModified` = `rewrite.dateModified`. |
| Clinic profile | Dentist + PostalAddress + Geo + OpeningHours + availableService; no AggregateRating (correct, because the ratings are third-party Google ratings) | Add `sameAs: https://www.google.com/maps/place/?q=place_id:{googlePlaceId}` when present. |
| Insurance | Breadcrumb + FAQPage (template FAQs identical across insurers) | FAQPage on insurer pages repeats the same 3 Q&As with the name swapped, which is low value. Keep it in the HTML but emit the FAQPage schema only on `/insurance/`. |
| Tools | Breadcrumb + FAQPage | Add `WebApplication` (applicationCategory "HealthApplication", offers price 0). |

### 5.3 Sitemap coverage vs indexable rules

`scripts/generate-sitemaps.js` mirrors the page rules exactly:
- areas use the same clinic filter and threshold (lines 40-74, 324-350)
- area+treatment uses `isAreaServiceIndexable` with identical `uniqueBlocks` (lines 354-392, compared with src/lib/dubaiData.ts:314-323)
- notes need ≥5 area clinics
- profiles use `clinicIndexable`, live emirate only
- posts exclude `retiredPosts.json`
- insurers use ≥3 clinics

Gaps:
1. **The committed `public/sitemap*.xml` and `llms.txt` are stale static-only output.** `sitemap-service-locations.xml` has 0 URLs, `sitemap-guides.xml` lacks dental-sealants and dental-x-rays, and `sitemap-static.xml` still lists the redirected `/image-credits/`. They are regenerated by `npm run build`, but if Supabase env is missing at build time the generator silently falls back to static-only (lines 49-60), dropping 831 profiles and all area+treatment pages. **Fix:** fail the build (`process.exit(1)`) when `VERCEL_ENV === 'production'` and Supabase env is missing. Add `public/sitemap-*.xml`, `public/llms*.txt` to `.gitignore` or stop committing them.
2. Insurer sitemap counts clinics across all emirates (line 448-466). Align it with P1-9 (Dubai only).
3. Area+treatment "note" pages are indexable with **zero** clinics confirming the treatment, once the area has ≥5 clinics (DubaiAreaServiceGuide.tsx:27; generator lines 383-390). The keyword map rule was ≥3 confirmed clinics. That leaves 200 template-shaped pages whose title says "Clinics & Prices" while the clinic block says none have confirmed it, which is a scaled-content/doorway risk. **Fix (P1):** run a one-off count of `treatmentClinics` for the 200. Pages with 0 confirmed stay indexable only if the area has ≥10 clinics **and** the note is in the top-30 GSC list. Otherwise set `noindex, follow` until a clinic confirms. Pages already ranking 9–25 keep their index status.
4. No `<lastmod>` on area pages (intentional). Add `lastmod = stats.asOf` when the count changes, which the generator can compute from `clinics.updated_at` max per area.
5. **Legacy blog URLs with impressions and no redirect:** 8 slugs (P0-1).

### 5.4 llms.txt gaps (generator: scripts/generate-sitemaps.js:75-124)

1. It lists **all 34 areas**, including the 6 noindex ones. Apply the same `areaCounts` filter as the sitemap.
2. Dubai guides are listed with **no description**. Append the Dubai `answer` (40–60 words with the AED range), the most quotable sentence on the site.
3. It does not list area+treatment pages or blog posts. Add a "Popular local pages" section (the top-30 GSC list) and a "Articles" section (19 posts with excerpt).
4. Add a "Key facts (as of {date})" block: total listed clinics, number of areas, how licensing works (DHA vs DHCR), 998, the price ranges for the 12 treatments (one line each), and "ratings are Google ratings; AppointPanda does not rank clinics".
5. Naming: the llms.txt "Children's Dentistry" vs the page title "Pediatric Dentist". Use the title form.
6. `llms-full.txt`: include the Dubai cost tables and the Dubai FAQs, and label them "Indicative Dubai private-clinic cost (reviewed {GUIDES_UPDATED})".

---

## 6. Off-page and GEO plan for Dubai

### 6.1 Google Business Profile: an honest position

Google's guidelines require in-person contact with customers at the business address or within a service area. Online-only businesses are not eligible. **Do not create a GBP for AppointPanda** unless it has a staffed office that receives visitors during stated hours. A virtual-office GBP risks suspension and a hit to brand trust. Instead:
- Help listed clinics keep **their** GBPs accurate (hours, categories, website). Our profiles mirror that data, and the clinic-name queries (our biggest demand) depend on it.
- Use Bing Places only if the same eligibility applies. Prioritise **Bing Webmaster Tools + IndexNow**, because ChatGPT search and Copilot use Bing's index.

### 6.2 Entity consistency and citations

- Use one canonical description everywhere (About page, Organization schema, llms.txt, LinkedIn, Crunchbase, social bios): "AppointPanda is a directory of dental clinics in Dubai with treatment guides and costs in AED. Patients compare clinics and send appointment requests; it is not a clinic and does not provide treatment." This is already in `_document.tsx:49`.
- Create and link these profiles (`sameAs`): LinkedIn company, Crunchbase, Instagram, X, Facebook page, YouTube (short explainers), and MAGNiTT or Wamda if a startup profile applies.
- Add a Wikidata item only after independent press coverage exists.
- UAE business citations, with name, URL and email identical across all of them: yellowpages-uae.com, connect.ae, the Dubai Chamber member directory (if a member), and Dubai SME / in5 directories if eligible.

### 6.3 Digital PR (data-led, using data only we hold)

1. **"Dubai Dental Price Tracker"** (quarterly). Publish the median clinic-listed "from" price per treatment and per area, only where n≥5 clinics list a price. State the method and the date. Pitch to Gulf News, Khaleej Times, The National, Time Out Dubai, What's On, and Dubai Eye 103.8 Business Breakfast.
2. **"Where to find a dentist on a Friday night"**: an interactive map of late/Friday/24-hour clinic counts per area, built from listed hours. Pitch to ExpatWoman, Time Out and hotel concierge newsletters (JBR/Palm visitors).
3. **"Back-to-school dental check"** (August) and **"Ramadan dental hours"** (seasonal): what changes, plus the clinics that list adjusted hours. Pitch to Sassy Mama Dubai, school parent newsletters and parenting groups.
4. **"Invisalign, braces or aligners: what Dubai residents actually pay"**: published price ranges with the line items (no invented averages). This targets the weak "braces price in dubai" SERP, where spam pages rank.
5. **Data partnerships with property portals.** Bayut/MyBayut and Property Finder already write "dental clinics in <community>" roundups that rank (keyword map §4). Offer them live clinic counts and hours per community, with attribution links to `/dubai/<area>/`.

### 6.4 Partnerships

- Relocation companies, HR/benefits platforms and insurance brokers (not insurers, to avoid implied affiliation): an "Using your dental benefit in Dubai" explainer linking `/insurance/`.
- Coworking operators in JLT, Business Bay and DIFC: "dentists near the office" pages.
- Clinics: an optional "Find us on AppointPanda" badge with a **brand** anchor. Never require it for listing, and never use keyword anchors.

### 6.5 Getting cited by AI search (GEO)

1. **Quotable facts on every money page.** Every Dubai guide and area page should have one 40–60-word answer block containing the number, the unit, the date and the source label, e.g. "As of {date}, AppointPanda lists N clinics in Mirdif; M list Invisalign. Invisalign in Dubai typically costs AED 6,000–25,000 per course." The `answer` fields already do most of this. Add the live count and the date.
2. **Crawler access.** robots.txt already allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and Applebot-Extended (public/robots.txt:4-5). Keep it that way.
3. **llms.txt fixes** (5.4).
4. **Entity consistency** (6.2), plus a named clinical reviewer **only** if a real DHA-licensed dentist reviews. Otherwise keep "editorial team, not yet clinically reviewed".
5. **Answer formats AI engines lift:** tables with units (already present), "X vs Y" comparison tables, and step lists. Keep H2s phrased as the question.

### 6.6 Measurement plan

**Search Console (and the API or Looker Studio, because GSC RE2 filters cannot use lookahead).** Define page groups with a CASE on the page URL:
- area+treatment: `^https://www\.appointpanda\.ae/dubai/[a-z0-9-]+/[a-z0-9-]+/$`, excluding `/dubai/(services|reasons)/`
- area: `^https://www\.appointpanda\.ae/dubai/[a-z0-9-]+/$`, excluding services and reasons
- Dubai guide: `/dubai/services/`
- national guide: `^https://www\.appointpanda\.ae/services/[a-z0-9-]+/$`
- reason: `/dubai/reasons/`
- blog: `/blog/`
- clinic: `/clinic/`
- insurance: `/insurance/`

**Query groups:** "<treatment> dubai" (Dubai guide), "<treatment> <area>" (area+treatment), "dentist <area>" (area), "<clinic> reviews" (profiles), "<insurer> dental" (insurance).

**Targets.** Baseline is the Apr export. Measure 28-day windows from the date each fix ships.

| Group | Baseline | 90 days | 6 months |
|---|---|---|---|
| Top-30 area+treatment pages (keyword map §9) | best pos 9–25, ~0 clicks | 15 of 30 at pos ≤10 for the primary query; 150 clicks/28d | 25 of 30 top 10 |
| Dubai guides (12) | pos ~50 (Dec) | pos ≤25 on "<x> dubai" for 6 of 12 | pos ≤10 for 4 of 12 (start with root canal, braces price, teeth whitening, Hollywood smile, where the SERPs are weakest) |
| Clinic profiles | 37k impr, CTR 0.47%, pos 13 | CTR 1.5% (title + rating source) | CTR 2.5% |
| Area pages (28 indexable) | pos 45 | pos ≤20 on "dentist/dental clinic <area>" for 10 areas | top 10 for 10 areas |
| Insurer pages | pos 8–20 | keep pos ≤10, CTR 3% | – |
| National guides | pos 60 | pos ≤30 on head term for 8 of 22 | – |

**Other measurement:**
- GA4: track AI referrals as a channel (referrers `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`) and appointment requests by landing-page group.
- Server logs: count monthly hits from GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot.
- Monthly AI-answer panel: 30 fixed prompts ("best way to find a dentist in Mirdif", "how much is Invisalign in Dubai", "is there a 24 hour dentist in Dubai"…). Record whether AppointPanda is cited or linked.
- Bing Webmaster Tools: indexed pages, plus the "AI performance" report where available.

---

## 7. Prioritised fix list

### P0 (this week; highest ranking impact, low risk)

| ID | File | Exact change |
|---|---|---|
| P0-1 | `src/lib/retiredPosts.json` | Add 301s for 8 legacy URLs that had GSC impressions and are neither live nor redirected. First run `curl -I` on each to confirm it returns 404: `"best-dental-implants-in-dubai-marina-cost-clinics-dha-guide-": "/dubai/dubai-marina/dental-implants/"` (884 impressions), `"invisalign-in-downtown-dubai-costs-clinics-what-to-expect-20": "/dubai/services/invisalign/"` (533), `"dental-cleaning-scaling-in-karama-dubai-aed-prices-clinics": "/dubai/karama/teeth-cleaning/"` (124), `"post-root-canal-pain-causes-treatment-when-to-see-a-dentist-2024": "/blog/root-canal-recovery-time/"` (66), `"emergency-dentist-in-deira-dubai-24-hour-clinics-walk-in-gui": "/dubai/deira/emergency-dentist/"` (60), `"teeth-whitening-in-jbr-dubai-laser-zoom-home-kit-prices-aed": "/dubai/jumeirah-beach-residence/teeth-whitening/"` (47), `"crown-falls-off-causes-treatment-when-to-see-a-dentist-2026": "/blog/tooth-filling-fell-out/"` (26), `"bridge-fell-out-causes-treatment-when-to-see-a-dentist-2024": "/services/dental-bridges/"` (24). |
| P0-2 | `src/components/guide/DubaiAreaGuide.tsx:125-128` | Tile list per 3.3 #1: include treatments with ≥3 confirmed clinics, order by demand, `tileCount` up to 16. Import `AREA_SERVICE_RULE` from `@/content/dubai`. |
| P0-3 | `src/content/areaService/notes-e.ts` (new) + `src/content/areaService/index.ts` | Write notes for motor-city/tooth-extraction, motor-city/sedation-dentistry, motor-city/dental-crowns, al-warqa/dental-fillings, al-warqa/wisdom-tooth-removal and mirdif/wisdom-tooth-removal (pos 15–20 today), using the `AreaServiceNote` rules. **Only after checking that the area has clinics confirming the treatment.** Register them with `...notesE` in index.ts. |
| P0-4 | `src/content/areaService/notes-*.ts` | Apply the 15 metaTitle changes in section 2.6 (file:line listed). |
| P0-5 | `src/content/serviceEmirates.ts` `areas:` at lines 157, 270, 390, 502, 616, 722, 836, 937, 1047, 1158, 1267, 1371 | Reorder or replace per 3.3 #2. Remove dubai-hills and arabian-ranches while they are noindex. Write a one-line `note` for each new area. |
| P0-6 | services.ts:1315, :828, :1196, :961; servicesExtra.ts:18; dubai.ts:627, :732, :711, :690; src/pages/Index.tsx:113; pages/clinics/index.tsx:35 | Retitles from C1, C2, C7, C8, C3, C12, C13, C14, C15, C23 and C24 (exact strings in section 2). |
| P0-7 | `src/components/seo/SEOHead.tsx:65` | Append " \| AppointPanda" only when the result is ≤60 characters (5.1). |

### P1 (next 2–4 weeks)

| ID | File | Exact change |
|---|---|---|
| P1-1 | `src/content/blog/posts-b.ts:263` + services.ts:1541 + retiredPosts.json | Merge the full-mouth-implants post into the All-on-4 guide (C3) and 301 the post. |
| P1-2 | services.ts:167, :684, :1065, :1299, :1422 | Update the `related` arrays per 3.3 #4. |
| P1-3 | dubai.ts:584, :647, :668, :752, :773, :794 | Update the reason `services` arrays per 3.3 #5. |
| P1-4 | `src/components/guide/EmirateGuide.tsx:208` | Use `headingOf(s)` for the anchor. Add the "Most searched in Dubai" chip row (3.3 #3). |
| P1-5 | services.ts:1235, :1094, :1597, :1324, :841, :1687; serviceEmirates.ts:765, :810, :979, :1196; dubai.ts:630, :838; DubaiAreaGuide.tsx:169 | AED consistency fixes P1–P5 (section 4.1). |
| P1-6 | notes-a.ts:30, :499, :513, :527, :537, :551, :667, :744; notes-b.ts:97, :300, :782, :1037; notes-c.ts:293, :1054; notes-d.ts:779, :906; dubai.ts:828, :844 | Remove or replace the unverified price-tier and capability claims (4.2). |
| P1-7 | `src/components/guide/DubaiAreaServiceGuide.tsx:73` | Add a MedicalWebPage with procedure + Place/Geo `about` and `dateModified` (5.2). |
| P1-8 | services.ts / servicesExtra.ts / serviceEmirates.ts `metaDescription` | Rewrite the 16 descriptions listed in 5.1 to ≤155 characters. Also home, /about/, /emirates/, /services/ and /insurance/. |
| P1-9 | `src/lib/insuranceData.ts` (`fetchInsurer`, `fetchInsurers`) + `scripts/generate-sitemaps.js:448-466` | Count and list Dubai clinics only (`city.state.slug === 'dubai'`). Add 2–3 sentences of insurer-specific copy (network names, the TPA such as NextCare/NAS/MedNet where known from the insurer's own site, with a source link). Emit the FAQPage schema only on `/insurance/`. |
| P1-10 | dubai.ts:841-842, pages/faq.tsx:20-28, src/pages/Index.tsx:32 | Consolidate the duplicate FAQs (C25–C27). |
| P1-11 | `src/pages/BlogPage.tsx:24` | `PAGE_SIZE = 50` so all posts are in the server HTML. |
| P1-12 | serviceEmirates.ts (Dubai pediatric sealant FAQ and section; Dubai cleaning deep-clean FAQ and row; Dubai implants All-on-4 FAQ) | Answer in one line and link to the owning guide (C7, C8, C11). |
| P1-13 | `scripts/generate-sitemaps.js:75-157` | llms.txt and llms-full.txt changes 1–6 (5.4). Also fail the production build when Supabase env is missing (5.3 #1). |
| P1-14 | `src/components/guide/DubaiAreaServiceGuide.tsx:24-28` + generator lines 383-390 | Tighten note-page indexing to require confirmed clinics, except the top-30 GSC pages (5.3 #3). Run the count first. |
| P1-15 | `pages/_document.tsx:36-70`, `pages/blog/[postSlug].tsx:23-35` | Organization `sameAs` once the profiles exist. Article publisher `@id`. FAQPage for blog rewrites. |
| P1-16 | `src/content/index.ts:42`, services.ts:11, generate-sitemaps.js:41 | Use one review date per page type (4.7). |
| P1-17 | `pages/[stateSlug]/[citySlug]/[serviceSlug].tsx:16-24` | Clean up NEAREST_GUIDE (3.3 #11). |

### P2 (next quarter)

| ID | Area | Change |
|---|---|---|
| P2-1 | Content | Add the PAA questions in 4.4 to national and Dubai guide FAQs. Add landmark questions to the top-30 notes, answered from clinic addresses. |
| P2-2 | Content | Reason pages to 450–600 words with a cost line, biggest areas and 2 more FAQs (4.5). |
| P2-3 | Profiles | Link the treatments on clinic profiles to the area+treatment pages (3.3 #9) and insurers to insurer pages (3.3 #10). Add a "See Google reviews" link using `googlePlaceId`. |
| P2-4 | Areas | Arabian Ranches / Mudon (≈200 impressions @10–18 but noindex): index only if ≥5 clinics fall within the community boundary after coordinate reassignment. Otherwise keep noindex and add "Arabian Ranches and Mudon" as a named neighbourhood on the Motor City / Dubai Sports City pages. |
| P2-5 | Other emirates | 9.7k impressions (Apr) went to emirate pages that are now noindex "coming soon". When an emirate launches, set `LIVE_EMIRATES` and ship `serviceEmirates` metaTitles for the top demand first: Hollywood smile Abu Dhabi/Sharjah (638), veneers Sharjah (418), teeth cleaning Sharjah (427). |
| P2-6 | Arabic | Test Arabic area names in the H1 subtitle and 2 Arabic FAQs on the Business Bay, Deira and Al Qusais pages (~1.9k Arabic impressions in GSC). Measure for 8 weeks before scaling. |
| P2-7 | E-E-A-T | A named DHA-licensed clinical reviewer for the 12 Dubai guides, **only if real**. Add a `reviewedBy` Person with a licence-lookup link. |
| P2-8 | Content hygiene | Remove the repeated Sheryan and MOHAP sentences from the notes. Rotate the FAQ templates (4.2, 4.6). |
| P2-9 | Data PR | Build the "Dubai Dental Price Tracker" and "Friday-night dentists" data pages (6.3). |
| P2-10 | National guides | On the 12 national guides with a Dubai guide, shorten the "Clinics in Dubai offering X" list to 3 clinics + a link to the Dubai guide, and drop the Dubai ItemList schema (keeps the page non-geo). |
