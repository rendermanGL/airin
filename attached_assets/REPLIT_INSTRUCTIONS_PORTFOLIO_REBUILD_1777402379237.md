# REPLIT INSTRUCTIONS — PORTFOLIO REBUILD
## airinjohn.com · Portfolio Section Overhaul
**Date:** April 2026  
**Scope:** Portfolio index page + all 5 internal pillar pages  
**Risk level:** Medium — touches multiple pages and adds one new route. Admin system, homepage, routing logic, backend, and database are NOT to be touched.

---

## OVERVIEW

This task rebuilds the portfolio section of airinjohn.com. Specifically:

1. **`/portfolio` index page** — rebuilt with new pillar card layout (no images, card-based design)
2. **5 internal pillar pages** — each rebuilt with case study card layout (no images, hardcoded content)
3. **1 new route added** — `/portfolio/go-to-market` for the new GTM pillar

No images anywhere in the portfolio section after this change. All content is hardcoded static data — no database changes required.

---

## CRITICAL RULES — READ BEFORE TOUCHING ANYTHING

- **DO NOT modify** `App.tsx` routing except to ADD the one new route listed below
- **DO NOT modify** the admin system (`/admin/login`, `/admin/dashboard`) — not even a single line
- **DO NOT modify** the homepage (`/`) — no changes to Hero, About, Skills, Testimonials, Contact, or Footer components
- **DO NOT modify** the backend, server, or Drizzle ORM schema
- **DO NOT introduce** any new fonts — Space Grotesk only
- **DO NOT add** border-radius anywhere — all elements must be sharp/square (`border-radius: 0`)
- **DO NOT use** dark backgrounds — all backgrounds are `#FFFFFF` or `#F5F5F7` only
- **DO NOT change** any existing component outside the portfolio pages
- **PRESERVE** all Framer Motion animation patterns already in use on the site

---

## STEP 1 — ADD ONE NEW ROUTE TO App.tsx

Open `client/src/App.tsx`. Find the existing portfolio routes block. Add exactly one new route:

```tsx
<Route path="/portfolio/go-to-market" component={GoToMarketPage} />
```

Import the new page component at the top of App.tsx:
```tsx
import GoToMarketPage from "./pages/portfolio/GoToMarketPage";
```

Do not touch any other route. The full portfolio route list after this change should be:
- `/portfolio` — PortfolioIndex (existing, being rebuilt)
- `/portfolio/go-to-market` — GoToMarketPage (NEW)
- `/portfolio/strategic-marketing` — existing page (being rebuilt)
- `/portfolio/customer-engagement` — existing page (being rebuilt)
- `/portfolio/brand-storytelling` — existing page (being rebuilt)
- `/portfolio/awards-recognition` — existing page (being rebuilt)
- `/portfolio/content-writing` — existing page (unchanged — retain as-is)
- `/portfolio/content-writing/:id` — existing page (unchanged — retain as-is)

---

## STEP 2 — DESIGN SYSTEM REFERENCE

All new components must follow these exact values. Do not deviate.

### Colours
```css
--void:           #FFFFFF;
--deep:           #F5F5F7;
--surface:        rgba(0, 0, 0, 0.02);
--surface-hover:  rgba(0, 0, 0, 0.045);
--border:         rgba(0, 0, 0, 0.07);
--border-active:  rgba(163, 120, 255, 0.35);
--text-primary:   #0A0A0F;
--text-secondary: #4A4A56;
--text-dim:       #8A8A96;
--accent-2:       #A378FF;
--iris-glow:      rgba(163, 120, 255, 0.3);
--iris-subtle:    rgba(163, 120, 255, 0.07);
--grey-100:       #E8E8EC;
--signal:         #00C87A;
```

### Typography — Space Grotesk only
- Section heading H1: `font-weight: 300`, `font-size: clamp(2rem, 4vw, 3.5rem)`, colour `#0A0A0F`, `letter-spacing: -0.02em`
- Section label (above heading): `font-size: 0.65rem`, `font-weight: 300`, uppercase, `letter-spacing: 0.25em`, colour `#8A8A96`. The `//` prefix is always `#A378FF` weight 500.
- Card title: `font-size: 0.85rem`, `font-weight: 400`, colour `#0A0A0F`
- Card body: `font-size: 0.8rem`, `font-weight: 300`, colour `#4A4A56`, `line-height: 1.75`
- HUD ID labels: `font-size: 0.6rem`, `font-weight: 500`, uppercase, `letter-spacing: 0.15em`, colour `#8A8A96`
- Category labels: `font-size: 0.6rem`, `font-weight: 500`, uppercase, `letter-spacing: 0.1em`, colour `#A378FF`
- KPI values: `font-size: 0.9rem`, `font-weight: 500`, colour `#A378FF`
- KPI labels: `font-size: 0.55rem`, `font-weight: 400`, uppercase, `letter-spacing: 0.1em`, colour `#8A8A96`
- Pill text: `font-size: 0.6rem`, `font-weight: 500`, uppercase, `letter-spacing: 0.07em`, colour `#4A4A56`
- CTA / link text: `font-size: 0.65rem`, `font-weight: 500`, uppercase, `letter-spacing: 0.08em`, colour `#A378FF`

### Card panel (glassmorphism)
```css
background: rgba(0, 0, 0, 0.02);
border: 1px solid rgba(0, 0, 0, 0.07);
backdrop-filter: blur(12px);
-webkit-backdrop-filter: blur(12px);
border-radius: 0;
box-shadow: inset 0 1px 0 rgba(255,255,255,0.9);
```
Hover:
```css
background: rgba(0, 0, 0, 0.04);
border-color: rgba(163, 120, 255, 0.3);
box-shadow: 0 0 40px rgba(163, 120, 255, 0.08);
transition: all 400ms ease;
```

### Corner bracket decoration
Every card gets four corner bracket markers (top-left and top-right minimum):
```css
/* top-left */
position: absolute; top: 6px; left: 6px;
width: 8px; height: 8px;
border-top: 1px solid rgba(163,120,255,0.4);
border-left: 1px solid rgba(163,120,255,0.4);

/* top-right */
position: absolute; top: 6px; right: 6px;
width: 8px; height: 8px;
border-top: 1px solid rgba(163,120,255,0.4);
border-right: 1px solid rgba(163,120,255,0.4);
```

### Status badge colours
- Active: text `#A378FF`, background `rgba(163,120,255,0.06)`, border `rgba(163,120,255,0.28)`
- Complete: text `#00C87A`, background `rgba(0,200,122,0.06)`, border `rgba(0,200,122,0.3)`

### Animations — Framer Motion
All section/card entrances:
```tsx
initial={{ opacity: 0, y: 24 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.7, ease: "easeOut" }}
```
Stagger children with `delay: index * 0.08`.

---

## STEP 3 — REBUILD: `/portfolio` INDEX PAGE

**File:** `client/src/pages/Portfolio.tsx` (or whatever the current index file is named — do not rename it)

### Layout structure

```
[Section label]   // CASE FILES · ACTIVE PORTFOLIO
[H1 heading]      Portfolio
[Descriptor]      Six plus years of brand and growth marketing across consumer, lifestyle,
                  and tech-enabled enterprise environments in the UAE and GCC. Five
                  disciplines. Selected case studies. Each file opens into a deeper layer
                  of portfolio content.
[Filter tabs]     ALL · GTM · BRAND · PERFORMANCE · COMMUNITY · CREDENTIALS
[1px divider]
[Pillar card grid]
```

**Remove:** All existing image components, image imports, and any photo/thumbnail rendering on this page.

### Filter tabs
Render as a horizontal row of text buttons. Active tab has iris underline (`border-bottom: 1px solid #A378FF`, colour `#A378FF`). Inactive tabs colour `#8A8A96`. Clicking a tab filters which pillar cards are visible. Default active tab is ALL (shows all 5 cards).

Tab values and their corresponding pillar:
- ALL — show all
- GTM — FILE_GTM
- BRAND — FILE_BBS
- PERFORMANCE — FILE_PGM
- COMMUNITY — FILE_CE
- CREDENTIALS — FILE_CR

### Pillar card grid
- 2-column grid, `gap: 2px`
- Cards 1–4 are standard (one column each)
- Card 5 (FILE_CR) spans full width (`grid-column: span 2`)
- On mobile (below 768px): single column, all cards full width

### Pillar card structure (per card)

```
[corner brackets]
[HUD ID label]          e.g. FILE_GTM
[Category tags line]    e.g. "Go-to-market · Product launches"  ← iris colour
[Card title]            e.g. "Go-To-Market and Product Launches"
[Description]           Short paragraph
[1px divider]
["Open File →" link]    Routes to internal pillar page
```

No status badges on pillar cards. No metric pills. Clean and minimal.

### Pillar card data (hardcode exactly as follows)

```
CARD 1
ID: FILE_GTM
Category: Go-to-market · Product launches
Title: Go-To-Market and Product Launches
Description: New product introductions, seasonal activations, and market entry campaigns driving commercial impact across the UAE and GCC.
Route: /portfolio/go-to-market

CARD 2
ID: FILE_BBS
Category: Brand building · Storytelling
Title: Brand Building and Storytelling
Description: Building brand presence, voice, and identity through creative campaigns and narrative-led marketing that drives long-term brand equity.
Route: /portfolio/brand-storytelling

CARD 3
ID: FILE_PGM
Category: Performance · Growth marketing
Title: Performance and Growth Marketing
Description: Data-led campaign execution, channel innovation, and scalable growth systems across owned, earned, and third-party platforms.
Route: /portfolio/strategic-marketing

CARD 4
ID: FILE_CE
Category: Community · Engagement
Title: Community and Engagement
Description: Influencer ecosystems, experiential activations, and community-led growth built through authentic relationships and long-term brand affinity.
Route: /portfolio/customer-engagement

CARD 5 (full width)
ID: FILE_CR
Category: Credentials · Recognition · Writing
Title: Awards, Recognition and Writing
Description: Industry recognition, earned media value, and selected writing samples spanning press releases, award submissions, and email campaigns across the UAE and GCC.
Route: /portfolio/awards-recognition
```

---

## STEP 4 — CREATE NEW PAGE: `/portfolio/go-to-market`

**File to create:** `client/src/pages/portfolio/GoToMarketPage.tsx`

This is a brand new file. Model it structurally on the existing pillar page components.

### Page header block
```
[Back link]        ← Portfolio   (links to /portfolio)
[Section label]    // FILE_GTM · GO-TO-MARKET
[H1]               Go-To-Market and Product Launches
[Descriptor]       New product introductions, seasonal activations, and market entry
                   campaigns designed to drive immediate commercial impact and long-term
                   brand relevance across the UAE and GCC markets.
[1px divider]
```

### Case study card grid
- 2-column grid, `gap: 2px`
- All 4 cards standard width (no spanning)
- On mobile: single column

### Case study card structure (per card)

```
[corner brackets]
[Top bar]
  Left: HUD file ID (e.g. FILE_GTM_001)
  Right: Status badge (Active / Complete)
[Category label]        iris colour
[Card title]
[Sub-line]              Brand · Timeline
[1px divider]
[Context paragraph]
[1px divider]
[CHANNEL STRATEGY label]
[Channel pills]         row of small bordered pills
[1px divider]
[RESULTS label]
[Results list]          each item prefixed with a 4px wide 1px tall iris bar (no bullet)
[1px divider]
[KPI bar]               3-column grid of metric + label pairs
```

### GTM case study data (hardcode exactly)

---

**FILE_GTM_001**
- Status: Active
- Category: Ongoing product launch series
- Title: Product Launch Programme
- Sub: Black Sheep Coffee · April 2025 to Present · UAE, GCC
- Context: Joined Black Sheep Coffee as the sole GCC marketing lead, establishing the campaign framework, content ecosystem, and end-to-end launch process from the ground up. From April 2025 onwards all product launches have been planned and executed in-house within a lean structure and minimal reliance on paid media.
- Channels: Organic social, Creator and UGC, In-store POS, PR and earned media, On-ground activations, App push notifications, Email marketing
- Results:
  - First structured brand campaign delivered 5x ROAS
  - Product launches consistently achieved 5 to 8x ROAS
  - Select products contributing up to 13% of total sales mix
  - Multiple all-time sales records broken
- KPIs: `8x` Peak ROAS · `13%` Sales mix · `AED 41K` Record day

---

**FILE_GTM_002**
- Status: Complete
- Category: Integrated brand and product launch campaign
- Title: Above the Line Brand Launch Campaign
- Sub: Kitopi · Conceptualised 2024, launched January 2025 · UAE
- Context: A key brand within the Kitopi portfolio had been built primarily through performance channels. The opportunity was to expand beyond this and establish stronger top-of-funnel brand presence. Led the brand's first above-the-line campaign built around a radio-led concept.
- Channels: Radio, Video and paid social (Meta and TikTok), Influencer marketing, WhatsApp, PR, In-store, Organic social
- Results:
  - 5x ROAS across the campaign
  - 500,000+ video views
  - First ATL format established as a scalable creative benchmark bridging brand awareness and performance
- KPIs: `5x` ROAS · `500K+` Video views · `07` Channels

---

**FILE_GTM_003**
- Status: Complete
- Category: Multi-market creative coordination
- Title: GCC Multi-Market Creative Coordination
- Sub: Kitopi · June 2023 to January 2025 · UAE, Saudi Arabia, Bahrain
- Context: As part of managing a multi-brand portfolio at Kitopi, led creative coordination and campaign support for brand activations across Saudi Arabia and Bahrain. Each market required careful adaptation of campaign assets, messaging, and execution to align with local audience behaviour and cultural nuances.
- Channels: Campaign asset development, Cross-market coordination, In-market briefing and execution alignment, Brand consistency management
- Results:
  - Enabled consistent campaign execution across multiple markets with aligned creative output
  - Strengthened operational coordination between central and local marketing teams
  - Cross-market creative thinking and cultural adaptation demonstrated
- KPIs: `03` Markets · `UAE · KSA · BH` Coverage · `Creative` Coordination

---

**FILE_GTM_004**
- Status: Complete
- Category: New channel development and direct response
- Title: WhatsApp Segmentation Campaign
- Sub: Kitopi · 2023 to 2024 · UAE
- Context: The brand relied heavily on aggregator platforms and paid social for acquisition and retention. Identified WhatsApp as a high-potential channel and developed a segmentation-based direct response strategy. Structured audiences into first-time users, repeat customers, and churned users, each with tailored messaging and incentives.
- Channels: WhatsApp direct messaging, Customer segmentation (3 audience types), Weekly campaign execution, Data-led messaging optimisation
- Results:
  - 27x ROAS — the highest-performing channel within the portfolio
  - 42% uplift in menu views across aggregator platforms
  - Scalable and repeatable direct response framework established
- KPIs: `27x` ROAS · `+42%` Menu views · `03` Segments

---

## STEP 5 — REBUILD: `/portfolio/brand-storytelling`

**File:** existing BrandStorytelling page component

Remove all images. Replace existing layout with case study card grid matching the structure defined in Step 4.

### Page header block
```
[Back link]        ← Portfolio
[Section label]    // FILE_BBS · BRAND BUILDING
[H1]               Brand Building and Storytelling
[Descriptor]       Building brand presence, voice, and identity through creative campaigns
                   and narrative-led marketing that drives long-term brand equity.
[1px divider]
```

### BBS case study data (hardcode exactly)

---

**FILE_BBS_001**
- Status: Active
- Category: Brand building and content strategy
- Title: Building Brand Presence in the GCC
- Sub: Black Sheep Coffee · April 2025 to Present · UAE, GCC
- Context: A globally recognised brand entering the GCC without a defined regional voice or content system. Built the regional Social Media Toolkit integrating global guidelines with local relevance. Established a team-led content format, introduced leadership storytelling, and directed creative strategy across all channels.
- Channels: Social media, Influencer ecosystem, PR, Leadership content, Brand partnerships
- Results:
  - 150%+ engagement uplift across social channels
  - First regional playbook adopted across GCC and shared globally by leadership
  - First GCC brand collaborations established
- KPIs: `150%+` Engagement uplift · `GCC` Regional playbook · `Active` Status

---

**FILE_BBS_002**
- Status: Complete
- Category: Brand building and digital growth
- Title: Building Regional Brand Presence and Digital Identity
- Sub: Wild & The Moon · October 2020 to May 2023 · UAE, KSA, France, Netherlands
- Context: Brand with strong physical presence but limited digital identity and community in the GCC. Built digital presence from zero — developed content strategy, scaled creator ecosystem, led brand collaborations, and supported multi-market campaigns across four markets.
- Channels: Social media, Influencer ecosystem, Brand collaborations, Experiential activations, PR
- Results:
  - 13,000+ organic followers built from zero
  - Expanded brand reach across four markets
  - Contributed to 23% YoY growth across 17+ store locations
- KPIs: `13K+` Organic followers · `23%` YoY growth · `17+` Stores

---

**FILE_BBS_003**
- Status: Complete
- Category: Brand marketing and creative development
- Title: Brand Identity and Campaign Storytelling Across a Multi-Brand Portfolio
- Sub: Kitopi · June 2023 to January 2025 · UAE, GCC
- Context: Managing multiple brands within the Kitopi portfolio required building distinct identities and ensuring consistent storytelling across each concept while maintaining commercial performance. Developed brand positioning and campaign narratives across multiple brands, aligned with creative and culinary teams to ensure product storytelling matched brand identity.
- Channels: Content strategy, Aggregator platform optimisation, Campaign storytelling, Digital and in-store channels
- Results:
  - Improved brand clarity and consistency across multiple concepts
  - Supported portfolio-wide growth through stronger storytelling alignment
  - Consistent brand presence maintained across all customer touchpoints
- KPIs: `Multi` Brand portfolio · `UAE · GCC` Markets · `Complete` Status

---

## STEP 6 — REBUILD: `/portfolio/strategic-marketing`

**File:** existing StrategicMarketing page component

Remove all images. Replace existing layout with case study card grid.

### Page header block
```
[Back link]        ← Portfolio
[Section label]    // FILE_PGM · PERFORMANCE MARKETING
[H1]               Performance and Growth Marketing
[Descriptor]       Data-led campaign execution, channel innovation, and scalable growth
                   systems across owned, earned, and third-party platforms.
[1px divider]
```

### PGM case study data (hardcode exactly)

---

**FILE_PGM_001**
- Status: Complete
- Category: Performance marketing strategy and execution
- Title: Performance Marketing at Scale Across a Multi-Brand Portfolio
- Sub: Kitopi · June 2023 to January 2025 · UAE, GCC
- Context: Performance marketing was central to driving commercial outcomes across a multi-brand portfolio within a tech-enabled environment. Led performance strategy across multiple brands — developed campaign frameworks, audience segmentation, and messaging strategies. Delivered regular reporting to senior leadership.
- Channels: Paid social campaigns, Aggregator promotions, WhatsApp campaigns, Performance reporting systems
- Results:
  - 30% YoY sales growth across the portfolio
  - 3x ROAS on brand campaigns and up to 13x on tactical campaigns
  - 33% increase in sales within a single quarter
- KPIs: `30%` YoY growth · `13x` Peak ROAS · `33%` Quarterly uplift

---

**FILE_PGM_002**
- Status: Active
- Category: Channel development and growth infrastructure
- Title: Channel Activation and Communications Ecosystem Build
- Sub: Black Sheep Coffee · 2025 to Present · UAE, GCC
- Context: Led the expansion of Black Sheep Coffee's communication ecosystem by activating new high-impact channels and building a structured, repeatable system across owned and third-party platforms. Identified untapped opportunities within existing agreements to unlock high-visibility placements.
- Channels: Digital OOH placements, Third-party app push notifications, Owned app push notifications, Email marketing
- Results:
  - First OOH presence established with a recurring quarterly cadence
  - Two high-impact third-party communication channels activated
  - Owned media channels built and fully operationalised
- KPIs: `OOH` First presence · `02` New channels · `Active` Status

---

**FILE_PGM_003**
- Status: Complete
- Category: Tactical performance campaign
- Title: Seasonal Performance Campaign — Summer Detox Range
- Sub: Wild & The Moon · Summer 2021 to 2022 · UAE
- Context: Summer slowdown required a conversion-led campaign without compromising brand positioning. Developed and executed a targeted performance campaign with a time-bound promotional mechanic designed to drive sales during a traditionally low-traffic period.
- Channels: Paid digital, Social advertising, Email marketing, In-store activation
- Results:
  - 10x ROAS from approximately 1,000 EUR media spend
  - Conversion-led results achieved without compromising brand positioning
- KPIs: `10x` ROAS · `~1K EUR` Spend · `Complete` Status

---

## STEP 7 — REBUILD: `/portfolio/customer-engagement`

**File:** existing CustomerEngagement page component

Remove all images. Replace existing layout with case study card grid.

### Page header block
```
[Back link]        ← Portfolio
[Section label]    // FILE_CE · COMMUNITY AND ENGAGEMENT
[H1]               Community and Engagement
[Descriptor]       Community-led growth through creators, activations, and partnerships
                   built on authentic relationships and long-term brand affinity.
[1px divider]
```

### CE case study data (hardcode exactly)

---

**FILE_CE_001**
- Status: Active
- Category: Influencer and community marketing
- Title: Creator Ecosystem and Community Growth Programme
- Sub: Black Sheep Coffee · April 2025 to Present · UAE, GCC
- Context: Built a scalable creator ecosystem focused on long-term relationships and consistent engagement. Designed and implemented a barter-first creator model. Established ambassador-style engagement and shifted content toward team-led, personality-driven formats.
- Channels: Creator ecosystem, Organic social, Ambassador network, Community activations
- Results:
  - 500+ creators activated generating 1,000+ pieces of content
  - 6.2M+ organic views during peak period
  - Barter-first model established as a scalable, low-cost acquisition system
- KPIs: `500+` Creators · `1,000+` Content pieces · `6.2M+` Organic views

---

**FILE_CE_002**
- Status: Complete
- Category: Experiential and community marketing
- Title: Community Building, Experiential Events, and Brand Collaborations
- Sub: Wild & The Moon · October 2020 to May 2023 · UAE, KSA
- Context: Expanded the brand beyond a quick-service format into experience-led engagement aligned with its wellness positioning. Planned and executed experiential programmes including workshops, collaborations, and activations. Launched a Ramadan supper club format and developed educational event formats with wellness partners.
- Channels: Experiential events, Brand partnerships, Influencer engagement, PR, Social amplification
- Results:
  - Increased event attendance and footfall across activations
  - PR coverage secured across UAE lifestyle publications
  - Brand positioning strengthened within wellness communities
- KPIs: `UAE · KSA` Markets · `PR` Coverage secured · `Complete` Status

---

**FILE_CE_003**
- Status: Complete
- Category: Experience marketing and in-store activation
- Title: In-Store Experience and Community Activation
- Sub: Kitopi · 2023 · UAE
- Context: Developed and executed an in-store activation designed to increase footfall, drive organic engagement, and create a memorable brand experience within a high-traffic retail environment. The concept centred around personalised caricature illustrations on coffee cups, transforming a standard purchase into a shareable brand interaction.
- Channels: In-store activation, UGC and organic social, Influencer engagement, PR and editorial coverage
- Results:
  - 45% increase in social engagement
  - 65% uplift in in-store foot traffic
  - Coverage secured across Time Out Dubai and What's On
  - 50+ creators engaged generating organic content
- KPIs: `+65%` Foot traffic · `+45%` Social engagement · `50+` Creators

---

**FILE_CE_004**
- Status: Complete
- Category: Brand partnerships and experiential marketing
- Title: Brand Collaborations and Large Scale Event Activations
- Sub: Kitopi · June 2023 to January 2025 · UAE
- Context: Opportunity to extend brand presence beyond delivery platforms through high-visibility partnerships and event activations. Led co-branded campaigns and coordinated activations at major events. Managed end-to-end execution across partnerships and events.
- Channels: In-store experiences, Event activations, Co-branded campaigns, Social amplification
- Results:
  - Brand presence secured at Formula One Abu Dhabi and COP28
  - Co-branded partnerships with Red Bull and Humantra delivered strong visibility
  - Contributed to portfolio-wide growth through partnership and event marketing
- KPIs: `F1 · COP28` Events · `02` Brand partners · `Complete` Status

---

## STEP 8 — REBUILD: `/portfolio/awards-recognition`

**File:** existing AwardsRecognition page component

Remove all images. The content for this page already exists on the site — **do not replace or overwrite the existing case study content**. Simply rebuild the layout to match the card structure defined in Step 4 (case study card layout), stripping out any image rendering and applying the updated card design system.

If the existing content is already structured as cards or list items, map it into the case study card component format as closely as possible. Use `FILE_AW_` prefix for any HUD IDs.

---

## STEP 9 — DO NOT TOUCH

The following files and routes must remain completely unchanged:

- `/portfolio/content-writing` — keep existing layout and content exactly as-is
- `/portfolio/content-writing/:id` — keep existing layout and content exactly as-is
- All admin pages (`/admin/login`, `/admin/dashboard`)
- All homepage components
- `tailwind.config.ts`
- `index.css` global variables (you may add new utility classes but do not remove or change existing ones)
- The backend server
- Drizzle ORM schema
- Any existing component outside `client/src/pages/portfolio/`

---

## STEP 10 — AFTER ALL CHANGES: VERIFICATION CHECKLIST

Before marking this task complete, verify:

- [ ] `/portfolio` loads with 5 pillar cards, no images, filter tabs functional
- [ ] All 5 filter tabs show/hide correct cards
- [ ] FILE_CR card spans full width
- [ ] "Open File →" links navigate to correct routes
- [ ] `/portfolio/go-to-market` loads with 4 case study cards
- [ ] `/portfolio/brand-storytelling` loads with 3 case study cards, no images
- [ ] `/portfolio/strategic-marketing` loads with 3 case study cards, no images
- [ ] `/portfolio/customer-engagement` loads with 4 case study cards, no images
- [ ] `/portfolio/awards-recognition` loads with card layout, no images
- [ ] All "← Portfolio" back links return to `/portfolio`
- [ ] Status badges render correctly (Active = iris, Complete = green)
- [ ] KPI bars render correctly at bottom of each case study card
- [ ] Channel pills render as small bordered tags
- [ ] No border-radius anywhere in portfolio section
- [ ] No dark backgrounds anywhere in portfolio section
- [ ] Space Grotesk is the only font in use
- [ ] `//` prefix markers are `#A378FF` throughout
- [ ] Admin routes still load and function correctly
- [ ] Homepage is completely unchanged
- [ ] Mobile layout: single column on screens below 768px
- [ ] No console errors
