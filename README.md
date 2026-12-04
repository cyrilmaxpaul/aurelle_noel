# AURELLE — The Noël Collection

A responsive Christmas-themed two-product demo store built with React, TypeScript, Vite and Material UI.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository.
4. Set **Build command** to `npm run build`.
5. Set **Build output directory** to `dist`.
6. Deploy.

The `public/_redirects` file enables SPA route fallback on Cloudflare Pages.

## Demo behaviour

- Cart and demo orders persist in browser LocalStorage.
- Promo code: `NOEL100` (₹100 off orders of ₹500 or more).
- Checkout is simulated. No payment is collected and no real order is sent.
- Reviews and ratings are sample/demo content.
- Order tracking is a local demonstration timeline, not live courier tracking.

## Product photos

Your original photos are in `public/images/` when included in the project archive:
- `bottle.jpg`
- `aromaglow.jpg`

Replace these files with retouched versions if you make improved product photos. Keep the filenames unchanged, or update `src/data/products.ts`.

## Before sharing publicly

Update the sample prices, product specifications, demo reviews, sale messaging and contact details. Only publish product claims you have verified. Replace demo checkout with a secure backend/payment integration if you ever accept real orders.
