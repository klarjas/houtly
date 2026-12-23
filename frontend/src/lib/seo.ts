/** Search-engine settings shared by robots.txt, sitemap.xml and the storefront pages. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://houtly.com').replace(/\/+$/, '');

/** First part of every address that needs an account or belongs to the Admin. */
export const privateRoutes = ['account', 'seller', 'admin', 'stock', 'join', 'dashboard', 'product-studio'];

/** Built-in categories; same slugs as MARKETPLACE_SUBCATEGORY_SLUGS in public/marketplace/app.js. */
export const categorySlugs = [
  'phone-screen-protectors', 'computer-skins-wraps', 'phone-accessories', 'laptop-bags', 'keyboards', 'computer-mice',
  'chargers', 'cables-adapters', 'webcams', 'headphones-speakers', 'other-accessories',
];
