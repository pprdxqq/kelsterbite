# Kelsterbite

A responsive restaurant storefront and local demo operations dashboard for Kelsterbite, built around the original black / gold / cream visual identity.

## Run locally

No build step or package manager is required.

1. Clone the repository.
2. Open `index.html` in a browser, or serve the folder with any static server (for example `python -m http.server 4173`).
3. Visit `http://localhost:4173`.

## Included

- Responsive German restaurant landing page
- Menu categories: Smash Burger, Bocadillos, Extras & Snacks
- Product customizer and cart
- Simulated pickup checkout and order confirmation
- Local Bite Club points
- Rule-based Bite Bot assistant
- Staff dashboard: overview, order status updates, CSV export, menu price/category edits, add/remove menu items, demo settings
- Mobile navigation and accessible menu tabs
- Original supplied HTML reference in `reference/kelsterbite_v2.html`

## Staff demo

- Open `/#admin` (or use **Staff Login** in the footer)
- Demo password: `bite2026`

## Important: demo backend only

This repository intentionally runs without Vercel or Supabase for now. Data is persisted in the browser's `localStorage` under `kelsterbite.demo.v1`.

That means:
- Orders are visible only in the same browser profile/device.
- There is no real restaurant notification or kitchen ticket.
- No payment is processed.
- Staff login is a demo gate, not secure authentication.
- Bite Club points are local demo points, not shared customer accounts.

Do not use this prototype to accept real orders. Before launch, replace the local store with a server-side database/API, add secure staff authentication and roles, connect order notifications, confirm menu/allergens/hours, and integrate a real payment or pay-at-pickup workflow.

## Design reference

The reference copy preserves the original uploaded HTML's layout, typography, and styling. Its seven embedded JPEG data URLs have been replaced with a single remote image URL to keep the repository lightweight. The primary design tokens are:

- Gold: `#c9a255`
- Highlight gold: `#e8c97a`
- Black: `#080808`
- Dark: `#101010`
- Cream: `#f2ede4`
- Fonts: Bebas Neue, Inter, Playfair Display
