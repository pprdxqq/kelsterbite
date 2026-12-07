# Kelsterbite

Responsive restaurant website and local ordering-flow prototype for Kelsterbite, Kelsterbach.

## Run locally
Open `index.html` in a browser. No build step or package install is required.

## Included
- Responsive landing page, mobile navigation, accessible menu tabs and local SEO metadata.
- Menu categories, cart, quantity controls, pickup checkout and team order dashboard.
- Demo orders and status updates persisted in the browser's `localStorage`.
- JSON export and local demo-data reset.
- `reference/kelsterbite_v2.html`: lightweight HTML design-reference snapshot based on the uploaded original (palette, typography and content structure).

## Demo backend — important
The order flow is intentionally simulated for end-to-end review. It does **not** send orders to Kelsterbite, notify staff, process payments, or store data on a server. Data exists only in the current browser profile. Checkout makes this explicit to customers.

Before going live, replace the localStorage adapter with a real API and database, add authenticated staff access, server-side price validation, order notifications, privacy/retention controls, and a real payment provider only if online payment is required. Never treat client-side demo order data as production data.

## Source design
The uploaded `kelsterbite_v2.html` was 8.1 MB because it embedded its food photography as base64 JPEGs. The reference snapshot keeps its design tokens:
- Gold: `#c9a255`, highlight gold: `#e8c97a`
- Black: `#080808`, dark: `#101010`, warm white: `#f2ede4`
- Typography: Bebas Neue, Inter, Playfair Display
