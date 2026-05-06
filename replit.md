# Raising Success Workshop — A2P Opt-In Landing Page

## Overview
This repo is the **A2P / 10DLC submission** version of the Success Formula
landing page. It mirrors the marketing content of the production
`vibecodebeast/Success-formula` site but **all lead-capture forms have been
removed** and replaced with a GHL chat widget. The chat widget is the sole
opt-in mechanism Twilio reviewers see when they verify the campaign.

The production webinar registration site (with full forms, GHL contact
upsert, and Zoom redirect) lives in `vibecodebeast/Success-formula`.

## Architecture
- **Frontend**: React + Vite single-page application (Wouter routing)
- **Backend**: Express server (minimal, serves static frontend); the GHL
  upsert / opportunity / Zoom routes still exist in `server/routes.ts` but
  are not invoked from this site (the page has no forms)
- **Styling**: Custom CSS (`home.css` for the marketing page, `legal.css`
  for `/privacy` and `/terms`)
- **Routing**: `/` → Home, `/privacy` → Privacy Policy, `/terms` → Terms &
  SMS Terms, `/thank-you` → confirmation, fallback → NotFound

## Key Files
- `client/index.html` — HTML shell. Contains a clearly-marked slot for the
  GHL chat widget script (`<!-- BEGIN GHL CHAT WIDGET -->`). Paste the
  embed snippet from the GHL dashboard between the markers.
- `client/src/pages/home.tsx` — Marketing landing page. Closes with a
  "Chat with our team" section that includes the on-page TCPA consent
  disclaimer Twilio requires.
- `client/src/pages/privacy.tsx` — Privacy Policy at `/privacy`. Contains
  the standard "Mobile information is not shared" SMS callout Twilio looks
  for.
- `client/src/pages/terms.tsx` — Terms of Service + SMS Terms at `/terms`.
  Specifies program description, message frequency cap, fees disclaimer,
  STOP / HELP keywords, supported carriers, eligibility.
- `client/src/pages/legal.css` — Shared styles for the two legal pages.
- `client/src/App.tsx` — Wouter router with `/privacy` and `/terms` wired
  in.

## A2P Submission Checklist
1. **Brand registration** — handled in Twilio / GHL by Tyler.
2. **Opt-in URL** — submit this site's deployed URL.
3. **Privacy Policy URL** — `<deployed-url>/privacy`.
4. **Terms / SMS Terms URL** — `<deployed-url>/terms`.
5. **Sample messages** — provide 2–3 representative SMS bodies (workshop
   reminder, replay link, promo).
6. **Opt-in flow description** — visitor opens page → taps chat bubble →
   provides phone + first name → consents on screen → receives
   confirmation SMS.

## What's NOT in this repo
- Lead-capture forms (registration, booking) — those live in
  `vibecodebeast/Success-formula`
- Stripe integration — Stripe webhooks fire directly into GHL inbound
  webhook triggers; no app-side handling
- WebinarJam attendance sync — built in `Success-formula/server/routes.ts`
  (currently a `/webhook/zoom` route awaiting WebinarJam migration)

## Page Sections (top to bottom)
1. Announcement bar
2. Hero (logo, headline, countdown — no registration card)
3. Photos band
4. Marquee ticker
5. Host section (Shawn Lynch)
6. "What we cover" — 5 skills + AI card + takeaway grid
7. "Who this is for" — 3 audience cards
8. Testimonials
9. FAQ
10. Final CTA (text only, no button)
11. **Chat CTA + SMS consent disclaimer** (drives visitors to the chat
    widget bubble; on-page TCPA language)
12. Footer with Privacy / Terms / Contact links

## Brand Guide Reference
- Dark Background: `#131924`
- Dark Secondary: `#1C2333` (cards, panels)
- Dark Tertiary: `#252E42` (borders, elevated surfaces)
- Blue Primary: `#5BB8E8` (logo "Formula", accents)
- Green CTA: `#27AE60`
- Fonts: Outfit (headings 600/700/800) + Inter (body 300–600)
