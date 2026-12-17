# Atelier Living — Luxury Interior Design & Curated Furniture

A responsive editorial interior design and furniture showcase built with React, TypeScript, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The optimized static bundle is output to `dist/` (including `dist/src/assets/images/` and `dist/.htaccess`).

## Hostinger Deployment

1. Run `npm run build` locally (or configure Hostinger's Node/Vite build step with `npm install && npm run build` and output directory `dist`).
2. Upload the contents of `dist/` into your Hostinger `public_html/` folder.
3. The included `public/.htaccess` file configures Apache SPA fallback routing automatically.

## Integration Notes

- Client-side validation is active on the consultation/contact inquiry form and footer newsletter form. Connect your preferred CRM, form handler, or mailing-list API endpoint before live launch.
- The Selection Bag drawer prepares curated furniture inquiries without simulating live payment processing; integrate Stripe, Shopify Storefront API, or a custom checkout backend before accepting orders.
- Replace illustrative testimonials and fictional studio contact details (`studio@atelierliving.example`) prior to publication.
