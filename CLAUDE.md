# Atlanta Pinturas — Project Notes

## Design Skills (Always Apply)

Two design skill files govern every UI decision in this project. Read both before making any
visual or UX change:

- **`design-standar-skill.md`** — Universal standards: mobile-first 375px, WCAG 2.1 AA,
  8px grid, UX psychology laws (Hick, Fitts, Miller, Von Restorff, Serial Position),
  Cialdini conversion principles, component states, AIDA framework.

- **`design-skill.md`** — Atlanta-specific layer: color mapping rules, typography usage,
  icon style (outlined, Heroicons/Phosphor), ICP profile (maestro pintor on Android),
  the ONE conversion goal (WhatsApp tap), AIDA homepage structure, page-by-page specs.

### Critical Design Rules (Quick Reference)
- WhatsApp FAB: **PRIMARY red (#C8102E)**, 56×56px, bottom-right, pulse 1 cycle w/ prefers-reduced-motion
- ACCENT (#F5A623): content highlights only, max 3 visible uses per screen, NEVER on interactive elements
- Icons: **outlined** style only (Heroicons outline / Phosphor) — not filled
- Hero H1: "LA PINTURA DEL MAESTRO QUE SABE CALCULAR" — uppercase, Barlow Condensed 700
- Primary CTA label: "COTIZAR POR WHATSAPP" — full-width on mobile
- WhatsApp pre-fill: "Hola Atlanta Pinturas, vi su página web y quiero cotizar para mi proyecto."
- Body text: never below 16px (Android + contractor age demographic)
- Max line length: 65ch for body copy

---

## Overview
Single-page marketing site for Atlanta Pinturas S.A.C. (Peruvian B2B paint manufacturer).
Goal: convert cold visitors into WhatsApp inquiries. No DB, no auth, no CMS.

## Key Decisions
- No `output: 'export'` — Vercel handles both static pages and the /api/contact route
- All WhatsApp links use `buildWhatsAppUrl()` from lib/constants.ts — never hardcode phone
- Feature flags in lib/constants.ts control referral section, provincial coverage, distributor CTA

## Env Vars
See .env.example. Need RESEND_* for contact form and NEXT_PUBLIC_WHATSAPP_NUMBER for all CTAs.

## TODO
- Replace placeholder images in public/images/ with real product/testimonial photos
- Replace Google Maps embed placeholder in ContactSection with real embed code
- Replace placeholder phone/address with real business info
- Verify Resend domain for RESEND_FROM_EMAIL
- Replace filled SVG icons with Heroicons outline equivalents
