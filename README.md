# KELSTERBITE — Multi-page digital platform

## Burger customizer update
The product customizer now uses independently rendered 2D SVG ingredient layers rather than one flat burger graphic or a video. The original recipe is composed from its menu ingredients; ingredient-removal controls hide the matching original layer, add-ons introduce their own layer, and Double Patty adds another patty. The artwork animates ingredient additions/removals, supports pointer/touch horizontal rotation, and includes optional 360-degree auto-rotation. Reduced-motion preferences are respected.

The SVG artwork is an interactive visual prototype, not approved photography and not an allergen or preparation guarantee. Before launch, replace/refine it with restaurant-approved transparent ingredient photography while preserving the same layer API and recipe mapping. Validate every burger against actual kitchen builds.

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
This remains a frontend implementation, not a live ordering platform. Checkout does not submit orders. There is no backend, shared customer database, payment, restaurant notification, real authentication or loyalty ledger. Product image layer artwork is illustrative SVG and must be checked against approved product photography and kitchen recipes. Stock imagery elsewhere must be replaced with authentic Kelsterbite photography. Allergens are not guessed.

## Production sequence
1. Approve real product photos and ingredient-layer assets; verify every recipe and modification with the restaurant.
2. Connect Supabase database, Auth, Storage, RLS and server-side order/price validation.
3. Add real checkout, order state transitions and restaurant notifications.
4. Implement verified-purchase loyalty ledger, rewards, referrals and consent controls.
5. Protect admin with server-enforced staff roles and management workflows.
6. Add menu-grounded AI assistant with safe allergen handling.
7. Run accessibility, mobile, security and end-to-end testing.

## Hosting
Next.js static export can host the frontend on GitHub Pages but cannot run server-side order, auth, database or admin APIs. A backend-capable host is required for production. Do not enable live ordering on the static preview.
