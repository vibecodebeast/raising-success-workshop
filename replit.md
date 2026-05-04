# Success Academy OS — Webinar Landing Page

## Overview
A single-page webinar registration landing page for "Success Academy OS" — a free live webinar by Shawn Lynch about raising financially intelligent, entrepreneurial kids.

## Architecture
- **Frontend**: React + Vite single-page application
- **Backend**: Express server (minimal, serves static frontend)
- **Styling**: Custom CSS (no Tailwind for page content — uses dedicated `home.css`)
- **No database needed** — this is a static landing page with forms that post to external webhooks

## Key Files
- `client/src/pages/home.tsx` — Main landing page component with all sections
- `client/src/pages/home.css` — All custom CSS styles matching the original HTML design
- `client/src/App.tsx` — App router, serves Home page at `/`
- `client/index.html` — HTML shell with Outfit + Inter Google Fonts

## Page Sections (top to bottom)
1. Urgency bar (shimmer animation)
2. Sticky nav with logo + registration status
3. Hero section with event details, meta chips, host info, and registration card
4. Photo band (gradient placeholders)
5. Marquee ticker (infinite scroll animation)
6. "What We Cover" — 4 cover cards + takeaway panel
7. "Who This Is For" — 3 audience cards
8. Testimonials — 3 testimonial cards (dark section)
9. Final CTA
10. Lead capture / booking form
11. Footer with social icons

## Features
- Countdown timer (React state, updates every second, targets April 17, 2026 7PM EST)
- Seats remaining progress bar (animates on load)
- Registration form (posts to webhook placeholder URL)
- Booking form (posts to webhook + redirects to Calendly placeholder)
- Responsive layout (breakpoint at 960px)

## External Integration Placeholders
- `YOUR_GHL_WEBHOOK_URL_HERE` — GoHighLevel webhook for form submissions
- `YOUR_CONFIRMATION_PAGE_HERE` — Registration confirmation redirect
- `YOUR_CALENDLY_HANDLE` — Calendly booking link
