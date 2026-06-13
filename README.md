# AUTORQ

Custom precision metalworks storefront built with Next.js, Tailwind CSS, GSAP, Lenis, and Framer Motion.

The UI covers metal wall art, key stands, pen stands, clocks, cycle gear docks, helmet stands, nameplates, desk pieces, and custom product commissions. Shopify export is intentionally a later phase.

## Local Development

```bash
npm install
npm run dev
```

The dev server normally starts at `http://localhost:3000`. If that port is busy, Next.js will choose another port.

## Shopify Checkout Setup

This repo is a custom storefront, not a Shopify Liquid theme. Shopify will later power products, variants, inventory, payments, and hosted checkout through the Storefront API.

1. Copy `.env.example` to `.env.local`.
2. Fill `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_ACCESS_TOKEN`, and `SHOPIFY_API_VERSION`.
3. Add the `NEXT_PUBLIC_SHOPIFY_VARIANT_*` values for the catalog products.
4. Restart the dev server.
5. Test Add to Cart, then Proceed to Checkout.

The checkout API route is `src/app/api/shopify/checkout/route.ts`.

For the full handoff plan, read `SHOPIFY_EXPORT.md`.

## Verification

```bash
npm run lint
npm run build
```
