# Standard Design Skill

> Applied automatically to every project.

---

## Mobile-First Always

Design for 375px first. Every layout decision starts at the smallest viewport and expands outward.

**Breakpoints:**
- Mobile: 375px (base)
- Tablet: 768px
- Desktop: 1280px
- Wide: 1536px

**Mobile priorities:**
- Single column layouts
- Touch targets minimum 44×44px
- Thumb-reachable primary CTAs (bottom third of screen)
- No hover-only interactions
- Compressed navigation (hamburger or tab bar)

**Why:** More than 60% of web traffic is mobile. Designing desktop-first and then "making it responsive" produces poor mobile experiences. Mobile-first forces prioritization of what actually matters.

---

## Conversion-Centered Design

Every page has exactly ONE primary goal. All design decisions serve that goal.

**Attention Ratio:** Minimize the ratio of interactive elements to conversion goals. A landing page with 1 CTA and 12 nav links has a 12:1 attention ratio. Aim for 1:1 or 2:1.

**Visual Hierarchy Rules:**
1. Primary CTA: highest contrast, largest, most prominent position
2. Value proposition: largest text on the page (H1)
3. Supporting proof: social proof, logos, testimonials — near the CTA
4. Secondary actions: visually de-emphasized (ghost buttons, text links)

**CTA Best Practices:**
- Label must be action + outcome: "Start free trial" not "Submit"
- Primary button: filled, brand color, min 44px height
- One primary CTA per screen — secondary CTAs use ghost/outline style
- Repeat CTA at bottom of long pages

**Above the Fold:**
- Headline answers: what is this, who is it for, what's the benefit
- CTA visible without scrolling on mobile
- No carousels — they kill conversion

---

## Accessibility — Non-Negotiable Baseline

WCAG 2.1 AA is the minimum. These rules apply to every project.

**Color Contrast:**
- Normal text (< 18px): 4.5:1 minimum
- Large text (≥ 18px or 14px bold): 3:1 minimum
- UI components and icons: 3:1 minimum
- Never convey information with color alone

**Touch & Click Targets:**
- Minimum 44×44px for all interactive elements
- 8px minimum spacing between adjacent targets

**Focus States:**
- All interactive elements must have visible focus states
- Focus ring: 2px solid, offset 2px, brand color or high-contrast
- Never use `outline: none` without providing a custom focus style

**Keyboard Navigation:**
- Tab order must follow visual reading order
- All functionality accessible via keyboard
- Modal/drawer: trap focus inside, Escape to close
- Skip-to-content link as first focusable element

**ARIA:**
- Icon-only buttons must have `aria-label`
- Form inputs must have associated `<label>` or `aria-label`
- Navigation landmark: `<nav aria-label="Main">`
- Dynamic content: use `aria-live` for status messages

**Reduced Motion:**
- Wrap animations in `@media (prefers-reduced-motion: reduce)`
- Provide instant/no animation alternative

---

## Color Psychology — Ground Every Palette Choice

Colors carry meaning. Every palette choice must be justified by the product's ICP and positioning.

**By Industry/Emotion:**
- **Blue** (trust, stability, technology): fintech, SaaS, healthcare, B2B tools. Used by: Stripe, Linear, Notion, Figma
- **Green** (growth, health, success, money): health tech, sustainability, finance dashboards, success states
- **Orange/Amber** (energy, urgency, creativity): marketplaces, creative tools, conversion CTAs, warnings
- **Purple** (premium, creativity, innovation): AI products, premium tiers, creative platforms
- **Dark/Black** (premium, sophisticated, technical): developer tools, luxury, high-end SaaS
- **White/Light** (clean, simple, approachable): consumer apps, healthcare UX, onboarding flows

**Practical Rules:**
- Primary color: brand identity, main CTAs, key interactive elements
- Secondary color: supporting actions, highlights, illustrations
- Accent: sparingly — error states, badges, notifications (max 10% of UI)
- Neutral scale: 90% of the UI surface — backgrounds, borders, text
- Semantic colors are non-negotiable: success #22c55e range, error #ef4444 range, warning #f59e0b range

**Dark Mode Consideration:**
- If building a tool used in focused/professional contexts (dev tools, analytics, editors) — offer dark mode
- Consumer/marketing pages: light mode default
- Token-based colors make dark mode implementation straightforward

---

## Every Component Needs All States

Incomplete component design causes developer confusion and UI bugs. Every interactive component must define:

**Button States:**
- Default, Hover (lighten/darken 10%), Active/Pressed (scale 0.97), Focus (ring), Disabled (opacity 0.5, cursor not-allowed), Loading (spinner replaces label, same dimensions)

**Input/Form States:**
- Default, Focus (brand color border), Filled, Error (red border + error message below), Success (green check), Disabled
- Error messages: specific and actionable ("Enter a valid email" not "Invalid input")
- Real-time validation: validate on blur, not on every keystroke

**Empty States:**
- Every data-driven view needs an empty state
- Empty state = illustration/icon + headline + subtext + CTA
- Empty ≠ blank: guide the user to the next action

**Loading States:**
- Skeleton screens for content that has known shape (lists, cards, text)
- Spinner for actions with unknown duration (form submit, API call)
- Never block the entire page with a spinner — use inline or section-level loading

**Error States:**
- Toast notifications: success (3s auto-dismiss), error (persistent until dismissed), info
- Inline errors: below the relevant field, in red, specific
- Page-level errors: full error boundary with retry CTA

---

## Typography — Scale and Hierarchy

**Recommended Font Pairings (Google Fonts):**
- **Technical/SaaS:** Inter (body) + DM Serif Display (headings) — professional, readable, modern
- **Consumer/Friendly:** Plus Jakarta Sans (body) + Fraunces (headings) — warm, approachable
- **Developer/Dark Tools:** Geist (body) + DM Mono (code/labels) — technical, clean
- **Premium/High-end:** Neue Haas Grotesk or Söhne (body) + Editorial New (headings)

**Type Scale (8px base, 1.25 ratio):**
- H1: 48px / 52px line-height / 700 weight
- H2: 36px / 40px / 600
- H3: 28px / 34px / 600
- H4: 22px / 28px / 600
- Body Large: 18px / 28px / 400
- Body: 16px / 24px / 400
- Small: 14px / 20px / 400
- Caption/Label: 12px / 16px / 500, letter-spacing 0.04em
- Mono: 13px / 20px / 400

**Rules:**
- Max 2 font families per project
- Body text: never below 14px
- Line length: 60-80 characters for body copy (max-width: 65ch)
- Don't use font-weight below 400 for body text
- Headings on dark backgrounds: slightly lower weight reads better

---

## UX Psychology Laws

These are empirically validated laws from cognitive psychology and HCI research. Apply them to every design decision.

### Hick's Law (Hick & Hyman, 1952)
Decision time increases logarithmically with the number of choices (T = b·log₂(n+1)).

**Apply:** Reduce navigation items to max 7. Use progressive disclosure — reveal options as needed. Never show all features at once. Wizard flows outperform single complex forms.

### Fitts's Law (Paul Fitts, 1954)
Time to acquire a target = function of distance and target size (T = a + b·log₂(2D/W)).

**Apply:** Primary CTAs must be large (min 44px height) and positioned near where the user's cursor/thumb naturally rests. Destructive actions (delete, cancel) must be small and distant from the primary CTA. Put the most-used actions closest to the user's entry point.

### Miller's Law (George Miller, 1956)
Working memory can hold approximately 7 (±2) items at once.

**Apply:** Chunk navigation into groups of 5-7. Break long forms into steps. Never show more than 3-4 pricing tiers. Group related options visually. Limit the number of competing visual elements per viewport.

### Jakob's Law (Jakob Nielsen)
Users spend most of their time on other websites, so they expect yours to work like those sites.

**Apply:** Follow platform conventions (logo top-left, nav top or hamburger on mobile, search icon = magnifier). Only deviate when there's a clear UX benefit. Familiar patterns reduce onboarding friction and cognitive load.

### Von Restorff Effect (Hedwig von Restorff, 1933)
Items that stand out from their peers are more likely to be remembered.

**Apply:** Your primary CTA should be the most visually distinct element on the page. Pricing: highlight the recommended plan with a border, badge, or size difference. Use visual contrast to direct attention — not decoratively but purposefully.

### Serial Position Effect (Hermann Ebbinghaus)
People best remember the first and last items in a series (Primacy + Recency Effect).

**Apply:** Put the most important nav item first. In feature lists, lead with the strongest benefit and end with a compelling one. In pricing tables, the most-wanted tier goes last (premium anchoring). Testimonials: strongest quote first.

### Gestalt Laws (Gestalt Psychology, 1920s)
The brain perceives objects as organized patterns rather than individual elements.

- **Proximity:** Elements close together are perceived as a group. Use spacing to show relationships — 8px between related items, 32px+ between sections.
- **Similarity:** Elements with the same visual style appear related. All primary buttons must look identical.
- **Continuity:** The eye follows paths and alignments. Use consistent grid alignment to create visual flow.
- **Closure:** The mind fills in gaps. Use incomplete shapes to suggest continuation (partial card visible at edge = more content below).
- **Figure/Ground:** Users distinguish foreground from background. Modals need sufficient background overlay (rgba 0,0,0,0.5+).

### Cognitive Load Theory (John Sweller, 1988)
The brain has limited processing capacity. Excessive cognitive load leads to abandonment.

**Apply:** One primary action per page or modal. Pre-fill forms where possible. Use defaults that match the most common choice. Progressive onboarding — ask for minimum info first, collect more later. Inline validation prevents re-reading error states.

### Doherty Threshold (Walter Doherty, IBM, 1982)
Productivity soars when a computer and its users interact at a pace of less than 400ms.

**Apply:** Target <100ms for hover states, <300ms for page transitions, <1000ms for data loads. Show skeleton screens within 200ms. Optimistic UI for simple actions (like/save). Never leave the user wondering if their action registered.

---

## Conversion Psychology

Based on Robert Cialdini's research (Influence, 1984) and subsequent UX studies. These principles explain why users take action — and must be used ethically.

### Social Proof
People look to others when uncertain. The more uncertain the decision, the more powerful social proof is.

**UI Application:**
- Place testimonials directly adjacent to the primary CTA — not in a separate section
- Use specific numbers over vague claims: "14,382 teams" not "thousands of teams"
- Show recognizable brand logos (authority transfer): display them above the fold near the headline
- Star ratings: show count alongside score. "4.9★ (2,341 reviews)" is more persuasive than "4.9★"
- Real-time social proof: "12 people signed up today" (only if true and verified)
- For B2B: case studies with specific ROI numbers outperform generic quotes

### Authority
People defer to credible experts and institutions.

**UI Application:**
- "As seen in" press logos near the hero — if legitimately covered
- Credentials, certifications, security badges relevant to the industry
- Founder credentials/photo for early-stage products (trust transfer from person to product)
- For regulated industries (fintech, health): compliance badges above the fold

### Reciprocity
When you give first, people feel compelled to give back.

**UI Application:**
- Free tier / free trial before asking for credit card
- Valuable resource (guide, template, calculator) offered before email ask
- Tool that delivers immediate value before the conversion ask
- The quality of the free offering sets expectations for the paid offering

### Commitment & Consistency
Once people take small steps, they're more likely to take larger ones.

**UI Application:**
- Multi-step forms: start with easy/non-threatening questions (name, not credit card)
- Progress bars in onboarding: "Profile 60% complete" drives users to finish
- Micro-commitments: "Save for later" or "Add to wishlist" before the purchase
- Goal-setting in onboarding: "What do you want to achieve?" creates personal investment

### Scarcity & Urgency (use ethically)
Available items seem more valuable when their availability is limited.

**UI Application:**
- Only use if genuinely true: "3 spots left" when 3 spots actually remain
- Time-limited offers: countdown timers (only if deadline is real)
- Edition limits: "Founding member pricing" for early adopters
- **Warning:** Fake scarcity damages trust permanently when discovered. Never fabricate it.

### AIDA Framework (Attention → Interest → Desire → Action)
The structural model for any landing page or conversion-focused page.

**Hero (Attention):** Bold headline that names the transformation, not the product. Sub-headline explains how.
**Features/Benefits (Interest):** 3-4 key outcomes with supporting proof. Benefits first, features as support.
**Social Proof (Desire):** Testimonials, case studies, numbers that make the outcome believable.
**CTA (Action):** Single, clear, risk-reduced call to action. "Start free — no credit card" removes friction.

### Trust Signals by Context
- **Fintech/Healthcare:** SOC2/HIPAA badges, SSL indicator, privacy policy link in footer
- **E-commerce:** Money-back guarantee, secure checkout icon, return policy visible on product page
- **SaaS:** Free trial (no credit card), cancel anytime, customer support availability
- **B2B:** Client logos, case study links, named team/founders, physical address in footer

---

## UX Patterns by Product Goal

Different goals require fundamentally different page structures and prioritization. Apply the right pattern based on the primary conversion goal.

### SaaS Landing Page (Goal: Free Trial / Demo Sign-up)

**Above-fold formula:**
1. Nav: Logo left + 2-3 links right + primary CTA button ("Start free trial")
2. Hero headline: transformation statement ("Ship code 3x faster" not "The best IDE")
3. Sub-headline: how it works in one sentence + who it's for
4. Primary CTA + secondary CTA ("See demo" as ghost button)
5. Social proof bar: logos of known customers

**Below fold (in order):**
- Product screenshot/video (animated, showing actual product)
- 3 key benefits with icons (not 10 features — benefits)
- Expanded social proof (1-2 detailed testimonials with photo + title + company)
- Feature deep-dive (3 sections, each with screenshot + explanation)
- Pricing (anchor high, recommend middle, low as fallback)
- FAQ (address the top 5 objections)
- Final CTA section (repeat hero-level messaging + primary CTA)

**Conversion killers to avoid:** Abstract hero imagery, feature-first messaging, no social proof above fold, pricing that requires contacting sales (B2C SaaS), more than 3 nav links.

### B2B Lead Generation (Goal: Demo Request / Contact Form)

**Key differences from B2C:**
- Authority and credibility come before features
- Decision makers need ROI justification, not just feature lists
- Trust is built over multiple visits (add remarketing consideration)
- Forms: fewer fields = more submissions. Ask for only what you need to qualify the lead.

**Structure:**
1. Hero: problem-focused headline + authority signals (customers you've helped)
2. ROI/outcome stats ("Customers save 14 hours/week") — specific numbers only
3. Logos of recognizable clients (grouped by industry if niche)
4. Case study spotlight: one detailed story with before/after
5. How it works (3-step process — reduces perceived complexity)
6. Team/founders (humanizes the company)
7. CTA: "Get a demo" with minimal form (name, email, company size)

### E-Commerce Product Page (Goal: Add to Cart)

**Above fold:**
- High-quality product images (multiple angles, zoom, lifestyle)
- Product name + short description
- Reviews summary (star rating + count) — directly under product name
- Price (clear, with original if on sale)
- Variant selector (size/color) — large touch targets
- Primary CTA: "Add to Cart" or "Buy Now" — full-width on mobile

**Conversion boosters:**
- Real-time stock indicator ("Only 3 left" if true)
- Shipping estimate + free shipping threshold progress bar
- Social proof: recent purchases ("Elena just bought this"), reviews with photos
- Return policy (visible without scrolling)
- Cross-sell: "Frequently bought together" (below the fold)

### Content / Editorial (Goal: Engagement + Return Visits + Email Capture)

**Reading experience rules:**
- F-pattern layout: most important info on left and in headings
- Line length: 60-75 characters (set with max-width: 65ch)
- Generous line height (1.7-1.8 for body text)
- Sub-headings every 3-4 paragraphs — readers scan before committing
- Pull quotes for long-form content (visual rest + highlights key ideas)

**Email capture timing:**
- Mid-article (after reader has invested ~1min) outperforms above-fold pop-ups
- Exit-intent modal: last chance, requires strong value offer
- Never ask for email in the first 10 seconds

### Lead Gen / Service Business (Goal: Quote Request / Consultation)

**Trust-first structure:**
- Headline: the outcome the client wants, not your service name
- Credentials visible immediately (years in business, projects completed, certifications)
- Process explanation: removes uncertainty ("Here's exactly what happens next")
- Portfolio/case studies: visual, with results
- Pricing: transparent or price range — "starting from $X" reduces bounce from unqualified leads
- Primary CTA: low-commitment ask ("Get a free estimate" vs "Hire us")

---

## Visual Hierarchy & Reading Patterns

Eye-tracking research shows predictable patterns in how users scan pages. Design to match these patterns.

### Reading Patterns

**F-Pattern** (text-heavy pages: blogs, documentation, search results)
- Users read the first line fully, then scan left edges of subsequent lines
- Critical information must be at the start of paragraphs and headings
- Lists and sub-headings are read; long paragraph blocks are skipped
- Implication: never bury the key point in the middle of a paragraph

**Z-Pattern** (sparse pages: landing pages, dashboards, login screens)
- Eyes travel: top-left → top-right → diagonal to bottom-left → bottom-right
- Primary message: top-left or top-center
- CTA placement: top-right (nav bar CTA) or bottom-right (terminal anchor)
- Logo always top-left — any deviation increases recognition time

**Gutenberg Diagram** (balanced layouts: editorial, cards, grids)
- Users naturally gravitate to top-left (Primary Optical Area) and bottom-right (Terminal Anchor)
- Weaker zones: top-right, bottom-left
- Place CTAs in Terminal Anchor (bottom-right) for natural flow completion

### Visual Hierarchy Implementation

**Size:** Largest element = most important. H1 should be visually dominant. CTA button bigger than surrounding text.

**Contrast:** High contrast = high priority. Use contrast intentionally — don't make everything high-contrast or nothing stands out (Von Restorff Effect).

**Color:** Saturated colors attract attention. Brand color used consistently = CTA signal. Gray = secondary. Use brand color for one thing only to maintain its attention-getting power.

**White Space (Negative Space):** Space around an element makes it more important (Law of Figure/Ground). The CTA needs breathing room — 24-32px margin from nearest elements.

**Position:** Above-the-fold content gets more attention. Left side of screen gets more attention than right (for LTR languages). Users trust left-aligned content in text-heavy contexts.

### Spacing System — 8px Grid

All spacing values should be multiples of 8:
- 4px: within a component (icon to label)
- 8px: between related elements (list items, inline elements)
- 16px: between components in a group
- 24px: between groups
- 32px: section internal padding
- 48px: between sections
- 64px: major section separators
- 96px+: hero-level spacing

**Why 8px:** Fits all common screen sizes exactly. Reduces inconsistency. Maps naturally to CSS and design tool grids.