# Platform product architecture

## Product hierarchy

- Marketplace is the main platform and storefront: `/marketplace/`.
- Website Builder is the only separately routed product scaffold: `/website/`, with its preparation page at `/website/demo/`.
- Houtly has no public Jobs board or Jobs posting flow.

## Brand and URLs

- Product pages read the brand name and tagline from `frontend/src/lib/platform-config.ts`.
- `NEXT_PUBLIC_PLATFORM_BRAND` and `NEXT_PUBLIC_PLATFORM_TAGLINE` can override defaults at build time.
- Product paths are defined in `platformProducts`; internal links are relative paths so domain changes do not require route changes.

## Boundaries

- Product pages live under separate Next.js route folders.
- Marketplace's existing public app remains at `frontend/public/marketplace/`.
- Product Studio supports Website, Stock Management, and Other. POS has been retired from Houtly.
- Inventory remains an independent stock-management capability and is not a POS terminal.
- Legacy POS sales/settings tables and migration files are retained as historical data/schema; no POS UI, demo, runtime route, or API remains active.
- Existing Job records and related database structures are retained, but public Jobs browsing, posting, saving, and owner-managed Jobs flows are retired.

## Current status

Website Builder is a landing/preparation scaffold. Its demo page clearly states that interactive testing is not enabled yet; it is not presented as a completed website editor.
