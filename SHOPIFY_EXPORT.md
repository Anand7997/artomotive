# Shopify Export Guide

This project is a custom Next.js storefront. It cannot be uploaded to Shopify as a Liquid theme without a rebuild, but it can go live with Shopify as the commerce backend:

1. Keep this UI as the customer-facing storefront.
2. Use Shopify products, variants, inventory, payments, and checkout.
3. Deploy the Next.js app to a host that supports API routes, such as Vercel, Render, Fly.io, or a Node server.
4. Point your domain to that deployed storefront.

## Connect Checkout

1. In Shopify, create the Artomotive products and variants you want to sell.
2. Enable Storefront API access and copy the Storefront access token.
3. Copy `.env.example` to `.env.local`.
4. Fill these values:

```bash
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_access_token
SHOPIFY_API_VERSION=2026-04
```

5. Add one ProductVariant GID for each current homepage product:

```bash
NEXT_PUBLIC_SHOPIFY_VARIANT_P1=gid://shopify/ProductVariant/...
NEXT_PUBLIC_SHOPIFY_VARIANT_P2=gid://shopify/ProductVariant/...
```

6. Restart the dev server and test Add to Cart, then Proceed to Checkout.

The checkout route lives at `src/app/api/shopify/checkout/route.ts`. It sends the cart lines to Shopify Storefront API `cartCreate` and redirects buyers to Shopify's hosted checkout URL.

## Important Product Setup Note

The current UI adds each product with its default material and medium size. For full material and size pricing inside Shopify, create Shopify variants for each material/size combination, then extend `src/lib/mock-data.ts` and `src/context/CartContext.tsx` to store the matching variant ID per selected option.

## Deployment Choices

- Best match for this repo: deploy the Next.js app to a normal web host and use Shopify Storefront API plus hosted checkout.
- If you want Shopify Oxygen hosting: migrate the frontend to Hydrogen, then deploy with Shopify Hydrogen CLI.
- If you mean an embedded merchant admin app or app extensions: create a Shopify CLI app and deploy app versions/extensions with `shopify app deploy`.
- If you mean a normal Online Store theme: rebuild this UI in Liquid sections, snippets, assets, and templates.

## Pre-Launch Checklist

- Replace demo Unsplash images with licensed product/customer media.
- Add real product detail and custom upload routes.
- Confirm Shopify variant IDs and prices match the UI.
- Add analytics and consent handling.
- Run `npm run build`.
- Test desktop, tablet, mobile, cart, and checkout.
