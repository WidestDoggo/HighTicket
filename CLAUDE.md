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

Dark, high-contrast, conversion-focused. Zinc-950 background, white/zinc text,
amber accent for CTAs. Generous spacing, big type in the hero, no clutter.

## Decisions pending (update this file when they lock)

- Brand name: placeholder is **"The Closing Room"**
- Pricing: placeholders are **$97/mo** and **$997 lifetime**
- Whop checkout URLs: empty until Phase 3 (human pastes them into `src/config.js`)
- Custom domain: not yet connected
