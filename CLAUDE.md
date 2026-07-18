# CLAUDE.md — HighTicket sales site

## Objective

A one-page sales site that sells access to a paid Discord community for
high-ticket sales coaching. Two tiers: a monthly subscription and a one-time
lifetime purchase. Both buttons open Whop checkout links in a new tab.
Payments, roles, and server access all run through Whop — this site only
sells and links out. No backend, no auth, no data collection.

## Stack

- Vite + React (JSX, no TypeScript)
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin; theme in `src/index.css`)
- Single page, no routing

## Hard rules

- **All checkout URLs live in `src/config.js`** (`MONTHLY_CHECKOUT_URL`,
  `LIFETIME_CHECKOUT_URL`). Never hardcode a checkout URL anywhere else.
  Wiring real payments must stay a one-file edit.
- Pricing buttons disable gracefully while their URL constant is an empty string.
- Commit after every working section.

## Page structure (top to bottom)

1. Hero — headline promise, subhead, CTA scrolls to pricing
2. Offer — what's inside the Discord (coaching, library, calls)
3. Pricing — two cards (Monthly, Lifetime); card is a reusable prop-driven
   component (`src/components/PricingCard.jsx`)
4. FAQ — price, access, refunds, what happens after payment
5. Closing CTA — restate promise, repeat both buttons

## Design direction

Dark editorial, high-contrast, conversion-focused. The design system is synced
to the user's Claude Design ("Design System") project via DesignSync — keep the
two in step when tokens or components change.

Tokens (defined in `src/index.css` `@theme`):
- Colors: `ink` #0d0c0a (bg), `panel` #131210, `line` #292620 (hairlines),
  `bone` #efe9dc (text + primary buttons), `muted` #9c9482, `brass` #c9a868 (accent)
- Type: `font-display` Fraunces (light weight, italics for emphasis),
  `font-sans` Inter (body). Loaded from Google Fonts in `index.html`.

Rules: sharp corners (no border radius on buttons/cards), hairline `line`
borders between sections, uppercase letter-spaced brass overlines, numbered
editorial lists over icon card grids, the Lifetime pricing card inverts to a
bone background. No glow gradients, no emoji, no rounded glassy cards.

## Decisions pending (update this file when they lock)

- Brand name: placeholder is **"The Closing Room"**
- Pricing: placeholders are **$97/mo** and **$997 lifetime**
- Whop checkout URLs: empty until Phase 3 (human pastes them into `src/config.js`)
- Custom domain: not yet connected
