# Medik – Medical eCommerce Replica

A **Next.js 15 + React 19 + Tailwind CSS + Framer Motion** rebuild of the [Medik WooCommerce Theme](https://themeforest.net/item/medik-woocommerce-theme/25428459) demo ([medik.wpenginepowered.com](https://medik.wpenginepowered.com/)).

## Tech stack

- **Next.js** (App Router)
- **React** + **TypeScript**
- **Tailwind CSS** (Medik colors: `#076cec`, `#35c7df`, `#263036`)
- **CSS scroll animations** (fadeInLeft, fadeInRight, fadeInDown, fadeInUp via Intersection Observer)
- **Lucide React** icons

## Pages (matching demo sitemap)

| Route | Page |
|-------|------|
| `/` | Home Default |
| `/covid-19-supplies-demo` | COVID-19 Supplies Demo |
| `/pressure-monitor-demo` | Pressure Monitor Demo |
| `/thermometer-demo` | Thermometer Demo |
| `/hand-sanitizer` | Hand Sanitizer Demo |
| `/medik-shop` | Medik Shop Demo |
| `/about` | About |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog post |
| `/collection` | Collection |
| `/shop` | Shop |
| `/product/[slug]` | Product detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/wishlist` | Wishlist |
| `/my-account` | My Account |
| `/contact` | Contact |
| `/store-locator` | Store Locator |
| `/privacy-policy` | Privacy Policy |
| `/shipping-details` | Shipping Details |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Note on assets

Product images load from the official Medik demo CDN (`medik.wpenginepowered.com`). For production, replace with licensed assets.
