# KELSTERBITE — Multi-page digital platform

This branch starts the rebuild against the supplied Master Build Prompt.

## Routes
- Home: /
- Menu: /menu/
- Product detail/customization: /menu/[product]/
- Cart: /cart/
- Checkout readiness: /checkout/ (live submission deliberately disabled)
- Order confirmation: /order-confirmation/ (no false success state)
- Bite Club: /bite-club/ (membership disabled pending backend)
- About: /about/
- Contact: /contact/
- Admin: /admin/ (disabled pending server-side authentication)

## Local development
Run npm install, then npm run dev.

## Source-verified menu
Menu names, burger prices, single/double prices, ingredients, extras and opening hours were transcribed from the supplied kelsterbite_v2.html. Smash Burgers: El Clásico 6/9 EUR; Muuh York 8/11 EUR; Smoky Joe 8/11 EUR; Eggmek 9/12 EUR; Chickeriki 7/10 EUR. Bocadillos: Krosse Krabbe 6 EUR; Philly-Cheese Steak 13 EUR; NY-Chopped Cheese 9 EUR; Chicken-Chopped Cheese 9 EUR; Mergues 9 EUR; Tiger Shrimps 9.90 EUR. Menu upgrade +5 EUR with drink and French Fries.

## Honest launch blockers
This is the first frontend architecture, not a live ordering platform. Checkout does not submit orders. There is no backend, shared customer database, payment, restaurant notification, real authentication or loyalty ledger. Product image layer preview is structural only and must be replaced with approved, product-specific transparent ingredient photography. Stock images must be replaced with authentic Kelsterbite product photography. Allergens are not guessed.

## Production sequence
1. Approved product photos and ingredient layers.
2. Supabase database, Auth, Storage, RLS and server-side order/price validation.
3. Real checkout, order state transitions and restaurant notifications.
4. Verified-purchase loyalty ledger, rewards, referrals and consent controls.
5. Protected admin with staff roles and management workflows.
6. Menu-grounded AI assistant.
7. Accessibility, mobile, security and end-to-end testing.

## Hosting
Next.js static export can host the frontend on GitHub Pages but cannot run server-side order, auth, database or admin APIs. A backend-capable host is required for production. Do not enable live ordering on the static preview.
