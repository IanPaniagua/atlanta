```markdown
# Atlanta Pinturas S.A.C — Project Design Skill

> This document is the product-specific design layer for Atlanta Pinturas S.A.C.
> The universal standards (WCAG 2.1 AA, 8px grid, component states, mobile-first 375px,
> breakpoints, focus states, touch targets) are enforced by the base design skill and are
> NOT repeated here. This file tells you what is UNIQUE to this product.

---

## Product Context (Read This First)

Atlanta Pinturas is a 30-year-old Lima-based paint manufacturer selling direct-to-trade
at below-brand pricing. Their primary buyer is an independent maestro pintor running
a 2–8 person crew. He is on an Android device, WhatsApp-native, price-sensitive, and
deeply skeptical of any new supplier's quality claims. He will not fill out a form.
He WILL tap a WhatsApp button if the page earns his trust in under 8 seconds.

Every design decision must pass this test:
"Would a maestro pintor in Villa El Salvador tap this, or would he close the tab?"

The secondary buyer (procurement manager at a small construction company) needs
formal credibility signals — company age, coverage map, professional product catalog.

The website is NOT a transaction engine. It is a TRUST MACHINE that converts
cold referrals into WhatsApp conversations.

---

## Brand Application Rules

### Color Mapping to UI Elements

**PRIMARY (#C8102E) applies to:**
- Primary CTA button (all instances)
- Floating WhatsApp button background
- Active navigation indicator (left border or underline)
- "Garantía Atlanta" badge background
- Section accent lines (4px left-border on blockquotes/testimonials)
- Focus ring: `outline: 2px solid #C8102E; outline-offset: 2px;`
- Price-per-gallon label text on dark cards

**SECONDARY (#1A1A2E) applies to:**
- All H1, H2, H3 text on white backgrounds
- Navbar background (desktop + mobile)
- Footer background
- Product category card backgrounds (with white text)
- Modal overlay background: `rgba(26, 26, 46, 0.75)`

**ACCENT (#F5A623) applies to:**
- Savings callout ("Ahorra S/. 800 por proyecto") — pill badge only
- "Garantía Atlanta" star icon
- Provincial coverage map active-province fill
- "Recomendado" badge on most-popular product
- Highlighted stat numbers in the proof section
RULE: ACCENT never appears on interactive elements (buttons, links). It is
a content highlight only. Maximum 3 visible uses per screen.

**NEUTRAL_100 (#F9FAFB) applies to:**
- Alternating section backgrounds (every other section)
- Product catalog grid background
- Input field fill state

**WHITE (#FFFFFF) applies to:**
- Hero section background
- Card surfaces
- Button labels on PRIMARY background
- Navbar links text

### Typography in Practice

H1 (Barlow Condensed 700, 48px desktop / 36px mobile):
- Used ONLY for the hero headline
- All-caps or Title Case — never sentence case for H1
- Maximum 2 lines on mobile. If headline exceeds 2 lines at 36px, reduce to 32px.
- Color: SECONDARY (#1A1A2E) on white backgrounds
- Example: "LA PINTURA DEL MAESTRO QUE SABE CALCULAR"

H2 (Barlow Condensed 600, 36px desktop / 28px mobile):
- Section titles: Products, Quiénes Somos, Cobertura, Testimonios, Garantía
- Color: SECONDARY on white; WHITE on dark/colored backgrounds
- Letter-spacing: -0.01em for condensed readability at section scale

H3 (Barlow Condensed 600, 26px desktop / 22px mobile):
- Product category names, testimonial attribution headers, benefit titles
- Color: SECONDARY or WHITE depending on background

Body Large (Inter 400, 18px / 28px line-height):
- Hero subheadline only
- Max line length: 65ch (set max-width on the element)

Body (Inter 400, 16px / 24px line-height):
- All standard copy: product descriptions, section body text
- Never drop below 16px for paragraph text (Android rendering + contractor age demographic)

Price Display (Inter 700, 28px):
- Price per gallon figures ONLY
- Color: PRIMARY (#C8102E) — the red price is the anchor signal
- Format: "S/. 28.90 / gal" — never omit the unit

Label / Badge (Inter 500, 12px, letter-spacing 0.06em, ALL CAPS):
- Category tags, "RECOMENDADO" badge, "STOCK DISPONIBLE" indicator
- Always on a colored pill background (PRIMARY, ACCENT, SUCCESS)

### Icon Style

- Style: **Outlined** (Phosphor Icons or Heroicons outline set — NOT filled)
- Reason: Outline icons read as professional/technical in trade B2B contexts;
  filled icons feel consumer/app-like (wrong signal for this ICP)
- Size: 24px standard UI icons; 32px for benefit section feature icons;
  20px for inline icons (WhatsApp button icon, map pin, phone)
- Weight/Stroke: 1.5px stroke for 24px icons; 1.5px for 32px
- Color: always inherit from text color unless used as a status indicator
- Icon-only buttons MUST have aria-label (base skill requirement — enforced here
  specifically for the WhatsApp floating button and the mobile menu toggle)

---

## Primary Conversion Goal

**THE ONE GOAL: Initiate a WhatsApp conversation.**

Not a form submission. Not a purchase. A WhatsApp tap.

Every page, every section, every CTA exists to lower the psychological barrier
to tapping the WhatsApp button. The conversion is: cold visitor → WhatsApp open
with a pre-filled message ("Hola, vi su página y quiero cotizar pinturas").

This is non-negotiable. The ICP does not email. The ICP does not fill out forms.
The ICP taps WhatsApp because that is where all business happens for him.

### AIDA Structure for Homepage

**ATTENTION (Hero — above the fold at 375px):**
Goal: Make the maestro pintor stop scrolling and say "esto es para mí" in under 3 seconds.

- H1: "LA PINTURA DEL MAESTRO QUE SABE CALCULAR"
- Subheadline (Body Large): "Fabricación directa. Precio sin intermediarios.
  Entregamos en Lima y en provincias donde las grandes marcas no llegan."
- Primary CTA: Red button, full-width on mobile — "COTIZAR POR WHATSAPP"
  Pre-fills WhatsApp message: "Hola Atlanta Pinturas, vi su página web y quiero
  cotizar para mi proyecto."
- Trust micro-signal below CTA: "Más de 30 años fabricando. Entrega en 24–48 horas."
  (Inter 14px, NEUTRAL_600 — reduces perceived risk of the tap)
- NO hero image carousel. Single strong background: a clean photo of stacked
  Atlanta paint cans in a warehouse, or a maestro on a clean wall. Static image only.

**INTEREST (Proof Bar + Benefits — first scroll on mobile):**
Goal: Answer "why Atlanta over what I already use?" with specific, visual evidence.

- Social proof bar: 3 stat cards in a horizontal scroll on mobile / inline on desktop
  - "30+ años de fabricación"
  - "Cobertura en 15+ provincias"
  - "+500 maestros y contratistas"
  (Numbers must be real and verified with founder before deployment)
- 3 benefit blocks (icon + H3 + 2-line Body):
  1. "Precio de fábrica" — "Sin ferreterías ni intermediarios. Pagas lo que cuesta
     fabricar, no lo que cuesta el marketing de la marca."
  2. "Rendimiento comprobado" — "El mismo galón rinde igual que Tekno o CPP.
     La diferencia está en tu margen, no en la pared."
  3. "Llegamos donde otros no" — "Distribuimos en provincias. Si tienes una obra
     en Arequipa, Trujillo o Ica, nosotros llegamos."
- Applying Miller's Law: exactly 3 benefits, not 5 or 7. Three is the maximum
  the ICP will read before needing a visual break.

**DESIRE (Testimonials + Products — second/third scroll):**
Goal: Make the skeptical first-time buyer believe "real maestros like me already use this."

See Social Proof Strategy section for exact format.

Product section follows: 3–4 categories with photos, not a full catalog.
Purpose is to confirm "they have what I need" — not to sell on the page.

**ACTION (Garantía + Final CTA — bottom of page):**
Goal: Eliminate the last anxiety. Make the tap feel safe.

- "Garantía Atlanta" block (red left-border, amber star icon):
  "Tu primer pedido llega en el plazo acordado, al precio cotizado, con el
  producto correcto — o lo resolvemos de inmediato. Sin excusas."
- Final CTA: same red button, full-width mobile — "COTIZAR AHORA POR WHATSAPP"
- Applying Serial Position Effect: the last thing the visitor sees before
  deciding is the guarantee + the CTA. These are the highest-salience positions
  on the page.

---

## Pages / Screens to Build (Priority Order)

---

### PAGE 1: Homepage (/)

**Primary goal:** Convert a cold referral visitor into a WhatsApp conversation.

**Hero (above fold at 375px):**
- Headline: "LA PINTURA DEL MAESTRO QUE SABE CALCULAR"
- Visual: Full-bleed product photo (paint cans, warehouse, or project site).
  SECONDARY navbar overlaid. No text over the image — image is background.
- Sub-headline: "Fabricación directa · Precio sin intermediarios · Lima y provincias"
- CTA: Full-width red button — label: **"COTIZAR POR WHATSAPP"**
- Below CTA: "30 años fabricando pinturas en Perú" — Inter 13px, NEUTRAL_600

**Page sections in order:**

1. **Proof Bar**
   Purpose: Instant credibility via numbers (Cialdini: Authority + Social Proof)
   Content: 3 stat cards — years manufacturing / provinces covered / active clients
   Layout: Horizontal scroll on mobile, inline flex on ≥768px
   Background: NEUTRAL_100

2. **Benefits (3 cards)**
   Purpose: Address the 3 Jobs-to-be-Done without feature listing
   Content: As defined in AIDA/INTEREST above
   Layout: Stacked single column on mobile; 3-column on desktop
   CTA: None in this section — do not add a CTA here (Hick's Law: reduce decisions
   until the visitor has consumed the value proposition)

3. **Productos (Category Grid)**
   Purpose: Confirm product range exists; not a sales page
   Content: 4 category tiles — Látex Interior, Látex Exterior, Esmalte, Especialidades
   Each tile: Category photo + H3 name + 1-line description + ghost button "Ver productos"
   (Ghost button goes to a filtered WhatsApp message or catalog page, NOT an e-commerce cart)
   Layout: 2×2 grid on mobile; 4-column on desktop

4. **Testimonials**
   Purpose: Destroy the quality anxiety of the first-time buyer
   Full specification in Social Proof Strategy section below.

5. **Cobertura (Coverage Map)**
   Purpose: Validate the provincial distribution claim — this is the most defensible
   competitive differentiator and must be made visually real
   Content: Simple SVG map of Peru with highlighted provinces/regions. Below map:
   text list of Lima districts served. Amber accent on active provinces.
   Headline: "LLEGAMOS DONDE LAS MARCAS NO LLEGAN"
   CTA below map: ghost button "¿Tu provincia está en la lista? Pregúntanos"
   → WhatsApp pre-fill: "Hola, quiero saber si entregan en [provincia]"

6. **Quiénes Somos**
   Purpose: 30-year credibility anchor for procurement managers and skeptical buyers
   Content: 2 paragraphs max. Year founded, Lima manufacturing base, direct-to-trade
   model. Optional: founder photo (humanizes for B2B trust — Cialdini: Authority).
   DO NOT list all products manufactured here. Do not write marketing copy.
   Write it as a contractor would explain his business to a new client.

7. **Garantía Atlanta**
   Purpose: Final objection removal — directly addresses Job 1 anxiety
   Design: Full-width section, PRIMARY red background, white text
   H2 (white): "GARANTÍA ATLANTA"
   Body (white): The guarantee language verbatim (see PM brief)
   Amber star icons (3) decorative to the left of the guarantee text
   CTA: White button with PRIMARY text — "QUIERO MI PRIMERA COTIZACIÓN"
   → WhatsApp pre-fill as above

8. **Footer**
   Content: Logo, address (Lima), phone, WhatsApp link, Google Maps embed,
   province coverage summary, privacy notice link
   Background: SECONDARY (#1A1A2E), white text
   No social media links in footer unless accounts are active and maintained

**Primary CTA (Fitts's Law application):**
- Floating WhatsApp button: fixed bottom-right, 56×56px circle, PRIMARY red background,
  WhatsApp icon (white), shadow-lg, z-index 50
- Visible on ALL scroll positions on ALL pages
- On mobile: bottom: 24px; right: 16px (thumb-reachable zone)
- aria-label="Contactar por WhatsApp"
- Slight pulse animation on first load (1 cycle, 1.5s) — draws initial attention.
  Wrap in prefers-reduced-motion: respects accessibility baseline.

---

### PAGE 2: Catálogo de Productos (/productos)

**Primary goal:** Give the visitor enough product information to initiate a quote request.
This is NOT an e-commerce page. It ends in WhatsApp, not a cart.

**Hero (above fold):**
- H2: "NUESTROS PRODUCTOS"
- Subheadline: "Pinturas de fabricación propia. Disponibles en Lima y provincias."
- Category filter tabs: Látex | Esmalte | Especialidades | Ver todos
  (Tab bar, horizontally scrollable on mobile — Hick's Law: filters reduce choice overload)

**Page sections in order:**

1. **Category Filter + Product Grid**
   Each product card contains:
   - Product photo (square, 1:1 ratio, white background)
   - H3: Product name
   - Body: 2-line description (coverage per gallon, recommended surfaces)
   - ACCENT badge if "MÁS VENDIDO" (only 1 per category — Von Restorff Effect)
   - Small: Available sizes (1/4 gal, 1 gal, 4 gal, cilindro)
   - PRIMARY button: "COTIZAR ESTE PRODUCTO" → WhatsApp pre-fill with product name
   Card layout: 1 column mobile, 2 columns tablet, 3 columns desktop

2. **Volume Inquiry Banner**
   Purpose: Capture construction company ICP with larger order intent
   Content: "¿Necesitas pintura para una obra completa?"
   Subtext: "Cotizaciones por volumen con precio especial. Respondemos en menos de 2 horas."
   CTA: "SOLICITAR COTIZACIÓN DE OBRA" → WhatsApp

3. **Reassurance Footer Strip**
   3 icons + labels: "Fabricación propia" / "Entrega en 24–48h" / "Garantía Atlanta"
   Background: NEUTRAL_100, full width

---

### PAGE 3: Cobertura y Distribución (/cobertura)

**Primary goal:** Convert provincial visitors who assume no direct supplier exists.

**Hero:**
- H2: "DISTRIBUCIÓN EN TODO EL PER