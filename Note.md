# Houtly — Canonical Project Notes

> **Mandatory:** Before any repository inspection that may lead to a change, and always before editing, read this complete file from the target branch. Do not rely on memory, cached copies, or the old contents of `CLAUDE.md` / `CHATGPT_NOTES.md`. If this file is missing or cannot be read, stop before editing and tell the owner.
>
> This is the single source of truth for project rules. Add or update future project guidance here only. Keep `CLAUDE.md` and `CHATGPT_NOTES.md` as short entry-point pointers to this file.

## 0. Houtly identity and independent-project boundary (highest priority)

- This repository is **Houtly**. All user-facing identity must be **Houtly**: website title, metadata, browser title, visible brand labels, logo, favicon, PWA/app name, splash screen, default brand settings, documentation, package/app display names, and new screenshots or marketing assets.
- Do not display Phsar, 7inOne, or EcomStore as the current product/brand. Those names identify the upstream source project only and may appear in historical migration notes or legacy technical identifiers that cannot safely be renamed without a separate compatibility review.
- Houtly is an independent website intended for accessories and future commerce. Preserve the imported features unless the owner separately requests product-scope changes; do not assume Houtly is still the Phsar marketplace brand.
- Keep Houtly fully isolated from the source project: separate GitHub repository, Render service, Supabase project/database, Telegram bot, private Telegram media channel/storage, domains, secrets, and environment variables. Never reuse source-project IDs, tokens, URLs, databases, buckets, or user data.
- Canonical domain: `houtly.com`. Keep app routes origin-relative and production base URLs configurable. Do not hardcode the old Phsar Render URL or the old 7inOne Render URL anywhere in active Houtly configuration.
- Before changing any legacy key, route, asset filename, API identifier, database object, or storage namespace, check whether it is used by existing code/data. Prefer a safe Houtly-facing label while preserving a legacy technical identifier when renaming would break compatibility.
- When this inherited note refers to Phsar/7inOne screens, filenames, routes, localStorage keys, or historical decisions, treat those references as upstream implementation history—not permission to brand Houtly as Phsar/7inOne. Update the user-facing implementation to Houtly and keep the underlying behavior unless explicitly authorized otherwise.


## 0.1 Accessories-only storefront scope and official business information

- Houtly's public Marketplace is an **Accessories-only** storefront. The only public product category is computer_accessories, displayed as **Accessories**. Keep the existing category key for compatibility; do not rename database category identifiers as part of this frontend scope.
- Public product subcategories include phone and tablet screen protectors, computer skins/wraps, phone accessories, laptop bags, keyboards, mice, chargers, cables/adapters, webcams, headphones/speakers, and other accessories.
- Do not show or promote clothing/fashion, cars/vehicles, general phones/electronics, computers, property, furniture, jobs, books/Library, or other non-accessory categories on the public storefront. Do not expose the public Books/Library navigation or book purchase flows on Houtly.
- Preserve existing book-reader source code, book database tables, migrations, and stored data. Do not delete book data, alter the reader experience, or modify backend/database behavior as part of the accessories-only storefront change.
- Keep seller/public product listings scoped to the Accessories category. Do not physically delete legacy non-accessory listings or user data without a separate explicit authorization and data-impact review.
- Official business service: **មានបិតស្គ្រីន និង អ៊ុតស្កុតកុំព្យូទ័រគ្រប់ប្រភេទ** (screen protectors and computer skins/wraps of all types).
- Official telephone numbers: 010 33 33 38 and 099 33 33 38.
- Official address: ផ្លូវកម្ពុជាក្រោម (St.128), ផ្ទះលេខ 431Eo, ខាងលិចស្តុប D.N. (ស្តុប iBC) ប្រហែល 250 ម៉ែត្រ ជាប់ BRED BANK, ភ្នំពេញ។
- Official map: https://goo.gl/maps/JA7Sb58dUmDYzYg6A
- Official Facebook page: https://web.facebook.com/houtlyshop
- Official Telegram: https://t.me/houtlyshop
- Official TikTok: https://www.tiktok.com/@houtly099333338
- Keep these contact details consistent across the public contact area and future Houtly business information. Do not reuse contact or infrastructure details from Phsar/7inOne.

## 1. Communication and decision authority

- Communicate with the owner in Khmer (ខ្មែរ), briefly, clearly, and practically.
- Avoid asking the owner to repeat information already present in this file or the repository.
- Be explicit about what is known, uncertain, inspected, changed, tested, committed, pushed, merged, or deployed. Never claim work is complete if it is only proposed, previewed, or partially implemented.
- The owner's latest explicit instruction takes precedence over older preferences. If instructions conflict and there is no clear latest decision, stop and ask rather than silently choosing. Follow the more restrictive safety rule in the meantime.
- The owner controls deployment (including Render). Do not deploy on the owner's behalf unless the owner explicitly authorizes that specific deployment.
- `https://houtly.com/` is the intended canonical Houtly domain. Keep production URLs configurable and relative wherever possible; never hardcode a temporary hosting URL. Houtly must use its own Render service, Supabase project, Telegram bot, private Telegram storage channel, and all other infrastructure. Never connect Houtly to Houtly/Houtly infrastructure or reuse its credentials, project IDs, bot, storage channel, or production data. The owner handles deployment and DNS; do not deploy or change DNS without explicit authorization.

## 2. Mandatory work and approval workflow

1. Read this complete `Note.md` from the target branch first.
2. Inspect the current repository state and the relevant files; do not rely on old copies.
3. Explain the proposed scope, reason, affected files, risks, and tests before consequential implementation.
4. Wait for the owner's explicit approval (e.g. **អនុញ្ញាត**) before editing code, changing backend/database behavior, deleting files, redesigning, or making other consequential changes.
5. Work on a dedicated branch and keep changes narrow.
6. Test the relevant behavior and responsive layouts; report any test that could not be run.
7. Open a PR and provide concise review evidence for the changed behavior and tests.
8. Wait for the owner's explicit **Merge** instruction. Never merge without it.
9. The owner handles deployment/publication unless explicitly authorized otherwise.

- Do not push consequential changes, delete files, make broad redesigns, or merge without explicit approval.
- Group related changes into a coherent PR rather than making scattered patches.
- Do not report a change as merged until the merge is actually verified.

## 3. Repository safety and protected systems

- Admin authorization uses `public.user_roles` as the explicit Admin allowlist (`role = 'admin'`). Only trusted backend/service-role operations may assign or change roles; never let browser clients self-promote. Existing `profiles.role = 'admin'` remains a compatibility fallback for accounts not yet represented in `user_roles`.

- Backend changes are prohibited unless the owner explicitly authorizes the specific backend change.
- Do not modify database schema or create migrations unless explicitly authorized.
- Preserve existing Supabase Auth, API, checkout, Telegram upload, and deployment behavior. Do not change these flows as collateral to an unrelated task.
- Preserve the Telegram media pipeline: uploaded product/profile images go through `uploadToTelegram()` in `backend/server.js`; save only `file_id`, `telegram_message_id`, and `image_url: mediaProxyUrl(fileId)`. Serve media through the existing Telegram proxy route. Never move these images to Supabase Storage, local disk, or Base64 in the database.
- Validate image uploads with `imageUploadError(file, maxBytes)`; accepted formats are JPG, PNG, and WEBP. Respect the configured limits (currently intended max 10 images / 20 MB).
- Never expose, commit, or modify secrets, credentials, tokens, private keys, or `.env` values. Never commit `.env` files or user data.
- Avoid broad rewrites, unnecessary dependencies, duplicate CSS patches, and unrelated changes.
- Do not add paid AI APIs or paid services without the owner's explicit cost approval.

## 4. UI/UX and preview requirements

### Protected book-reading experience
- **Strictly prohibited:** Do not change, redesign, restructure, or alter the existing book-reading experience without the owner's explicit prior authorization for that specific change.
- This protection covers the reading layout, page structure, page-turn/flip interaction and animation, PDF rendering, reading controls, navigation, typography, and all other reader UI/UX behavior.
- This restriction applies even when the proposed change is intended as a bug fix, performance improvement, loading-state improvement, skeleton update, or visual enhancement.
- Authorization to modify another Library feature does not imply authorization to change the book-reading experience.
- If a bug or issue is found inside the reader, report the issue and proposed fix first. Do not modify the reader until the owner explicitly approves it.
- When an approved change is limited to another Library feature, preserve the existing reading experience and verify that its behavior remains unchanged.

### Preserve the approved design
- Do not invent a new visual direction when the owner has already approved one. Preserve existing page structure and change only the requested area.
- The owner prefers clean, restrained interfaces: subtle surfaces, thin dividers, limited borders, moderate font weights, and no unnecessary heavy/solid color blocks.
- Avoid heavy/bold/solid styles («ដិត»): no solid blue or dark buttons, thick or messy borders, or bold everywhere.
- Prefer light tints (`--theme-accent-soft` background + `--theme-accent` text), plain text, thin dividers, few borders, and font-weight 500–600.
- Main buttons (submit/create/save) are soft and borderless: `--theme-accent-soft` background, no border, accent text, 12px radius, 44px height, weight 600 (owner decision, Section 13.19; replaces the older outline rule). Never use solid or gradient fills. Inputs keep a thin border. Admin panel buttons keep their existing outline until the owner asks otherwise.
- Hover changes colour only (text/icon to `--theme-accent`): do not add background, border, outline, or shadow on `:hover`. Keep `:focus-visible` outlines for keyboard users.
- Typing boxes (owner 2026-12-24, «border ដិតច្រើនណាស់ពេលចុចសរសេរ»): while in use every input and textarea, Admin included, has one light 1px line (`--hs-field-focus`), no outline, no ring, no strong pink; the text cursor is pink. Boxes with a mistake (`aria-invalid`, `.is-invalid`) stay red; keyboard focus on buttons and links keeps its outline; the book reader is not touched. One rule does this: «Typing boxes» at the end of `houtly-signboard.css`. Do not give a new form its own `:focus` border; a frame around an input (like `.ad-search`) is added to the list there.
- States and small labels (e.g. «✓ មានក្នុងកន្ត្រក», «អស់ស្តុក», badges) have no background; use plain accent/muted text with an icon, not tinted fills.
- Do not wrap elements in bordered boxes/cards by default. Prefer real-app patterns: segmented controls (grey track + white pill), plain list rows with thin dividers, spacing, and soft background tints to group content.
- Overlay controls on photos/videos use see-through glass styling (e.g. `rgba(255,255,255,.14)` with `backdrop-filter: blur`).
- Keep short labels (e.g. «ឆាត», «មានស្តុក / អស់ស្តុក») and put full text in `aria-label` / `title` where appropriate.
- Support both `html[data-theme="colorful"]` (light) and `html[data-theme="dark"]`. Use `--theme-*` CSS variables rather than hard-coded colours.
- Product cards use the standard home card (`productCard`).
- Never generate or edit an image unless the owner directly asks for image creation or editing. A request to design or preview a website UI is not permission to generate an image.
- For UI design work, use a real code-based Live Preview built with HTML/CSS/JS and rendered as a working interface, not an AI-generated image or static image mockup.
- Before editing repository UI code, provide the Live Preview when practical and obtain the owner's approval. Prefer real repository components, styles, and data; if unavailable, label it clearly as a prototype.
- Clearly label a preview as prototype/sample if it does not use real repository components or data. Never imply a prototype is already integrated.
- Match approved references and feedback closely. If a preview misses the agreed direction, correct it before proposing implementation.
- Jobs browsing, posting, and Seller Jobs management were retired by the owner on 2026-12-18. The earlier Jobs-card design note is historical only.

## 5. Interaction feedback and motion stability

### Feedback for every action
- Every action must visibly react (saving, editing, uploading, deleting, adding to cart, following, switching tabs); never let a tap appear to do nothing.
- Use shared helpers in `app.js`, not newly invented alternatives:
  - Spinner → ✓ / shake: automatic for any `api()` / `apiUploadWithProgress()` call that is not GET, on the pressed button (`uxBusy` / `uxDone`). Pass `{ silent: true }` only for background calls (polling, autosave).
  - `uxFlash(el or selector)`: soft-highlight the changed row/card after re-render.
  - `await uxRemove(row)`: fade a row out before removing it.
  - `uxIn(el)`: ease new tab/panel content in.
  - Photo upload: add `ux-uploading` while uploading (dim + spinner) and show the new photo in place immediately.
  - Cart badge pops automatically when the count grows.
- Keep animations short and subtle, use colour/tint only, and respect `prefers-reduced-motion`.

### Drawer and overlay motion
- A Drawer must enter and exit naturally from its intended screen edge; it must not pop abruptly, bounce, jerk, jitter, or feel forced.
- Prefer animating `transform` and `opacity`; avoid animating layout-affecting properties (such as `left`, `top`, `width`, or margins) when they cause reflow or visible position jumps.
- Keep the Drawer and its backdrop transition synchronized. Fade the backdrop opacity smoothly in step with the Drawer opening and closing.
- Keep the Drawer dimensions and position stable throughout the transition. Prevent duplicate event handlers, repeated state toggles, overlapping transitions, or competing CSS rules from interrupting or restarting the motion.
- On close, allow the exit transition to finish before hiding or removing the Drawer from the rendered UI, where the component architecture permits.
- Use a consistent, restrained duration and easing curve for opening and closing. Do not add exaggerated bounce or overshoot.
- Respect `prefers-reduced-motion` by reducing or removing non-essential movement.
- Verify opening and closing on both PC and phone, in both `colorful` and `dark` themes. Check that the backdrop stays synchronized and that the page content, Drawer position, and scroll position do not jump.
- When fixing motion, diagnose and correct the underlying state, lifecycle, event, or CSS conflict. Preserve the approved Drawer design, placement, dimensions, content, and existing functionality; change motion behavior only unless the owner separately approves more.

### No blinking, jumping, or scroll resets
- Never set page-wide `html{scroll-behavior:smooth}`; use JS smooth scrolling only for specific requested actions (e.g. back-to-top).
- Back/Forward must restore the exact previous page position immediately: `showView()` saves each view's scroll (`viewScroll`, `history.scrollRestoration = 'manual'`) and restores it in the same frame; add `.is-restored` to avoid fade-in. Do not scroll to top or replay animations on history navigation.
- Entrance animations must not replay every time a hidden view becomes visible. Play fade-ins once only (e.g. `img-shown`, `home-revealed`, product cards `cd-shown`) or not at all when returning.
- Test history stability: open a page, scroll to the bottom, open an item, press Back, and verify that the previous scroll position remains stable without blinking or jumping.
- Returning to a page still in memory (e.g. product → Back → same category) should show the existing view again; do not reopen it, reset filters, reload, or re-render.
- Do not rebuild a list with `innerHTML` when its data has not changed; preserve loaded `<img>` nodes (see `homeSetHtml`) so photos do not reload or blink.
- Background saves (view counts, «បានមើល», presence, autosave) use `{ silent: true }`. Navigation-only taps (cards, links, logo, menus) never show ✓ / spinner (`UX_NAV`).

## 6. Phone, PC, and themes

- Build every change for phones as well as PC. Phone UI should feel like a real mobile app (e.g. swipe rows with scroll-snap, bottom bars, large touch targets, `:active` feedback instead of hover).
- Phone and PC layouts are intentionally different; do not merely shrink the desktop layout. Keep content order consistent while designing for each screen.
- Verify responsive behavior and both `colorful` and `dark` themes with browser-based tests where applicable.

## 7. Frontend, backend, CSS, and translations

### Code locations
- Frontend SPA: `frontend/public/marketplace/` (`index.html`, `app.js`, `style.css`, `theme.css`, `category-page.css`, `mobile-responsive.css`).
- Backend: `backend/server.js` (Express + Supabase).

### CSS
- `style.css` contains many legacy rules. Add new rules as a block at the **end** of `style.css` with enough specificity (e.g. `html body #view-product …`) instead of scattering new rules through the file. Inspect the cascade first and avoid duplicate/conflicting patches. If an old rule wins, prefer fixing or narrowing that old rule at its source (e.g. make it apply only in the state where it is needed), or use a properly scoped/more specific selector or a property the old rule does not touch.
- **Never use `!important`** in new CSS, changed CSS, or inline styles. Existing `!important` rules may be narrowed or removed when the touched code requires it. Do not use `!important` to override another rule.

### Translation (always — completeness is mandatory)
- Supported languages: Khmer (`km`), English (`en`), Simplified Chinese (`zh-CN`). Treat these three locales as one required set; a feature is not translation-complete if even one locale is missing a required key.
- Write new UI/source text in Khmer and provide a meaningful, reviewed translation for every user-facing string in English and Simplified Chinese. Do not leave the Khmer source text copied into the English or Chinese value as a placeholder.
- The Marketplace currently has two translation registries that must not be confused:
  - `frontend/public/marketplace/i18n.js`: `marketplaceCatalogs` and `marketplaceKeys` power `SiteI18n` and the language-switch completeness gate. When adding a `data-i18n` / `data-i18n-attr` key or another required Marketplace key, add the exact key to the required-key list and provide a non-empty value for it in **all three** catalogs: `km`, `en`, and `zh-CN`.
  - `frontend/public/marketplace/app.js`: add each exact user-facing message to `MARKETPLACE_UI_MESSAGES`, using the existing shape `"ខ្មែរ": { 'zh-CN': "中文", en: "English" }`. This includes visible text, `aria-label`, `title`, `placeholder`, toasts, and server error messages shown to users.
- For `MARKETPLACE_UI_MESSAGES`, every entry must include non-empty `en` and `'zh-CN'` values, including entries keyed by an English server message (e.g. `"Item not found.": { km: "…", 'zh-CN': "…", en: "Item not found." }`). Preserve the exact source key, including punctuation, spacing and Unicode; do not create near-duplicate keys for the same message.
- Whenever a new `SiteI18n` required key is added, update all three catalogs in the same change. Whenever a message is added to `MARKETPLACE_UI_MESSAGES`, provide both translations in the same change. Do not postpone translations to a later PR or assume a fallback will make the catalog complete.
- Dynamic text must preserve the same placeholder names in every locale. Numeric/dynamic messages (e.g. «នៅសល់ 5», «3 ការវាយតម្លៃ») need the appropriate regex entry in `MARKETPLACE_MESSAGE_PATTERNS`; translate the surrounding text while preserving the runtime values.
- **Mandatory pre-PR verification:** run `npm run check` and `npm run translation:scan`. Inspect the scanner report, not only its process exit code: each supported catalog must show `ready: true` and an empty `missing` list; runtime messages must have zero missing English/Chinese values; HTML translation references must have zero missing references. Review any untranslated-text candidates manually.
- `npm run check` runs `scripts/check-i18n.mjs` for `MARKETPLACE_UI_MESSAGES`; it does not by itself prove that every `SiteI18n` locale catalog contains every required key. The translation scanner reports catalog readiness, but its current strict failure condition does not include catalog readiness. Therefore, explicitly inspect the `km`, `en`, and `zh-CN` catalog statuses and missing-key lists until the checker is enhanced and verified to fail on incomplete catalogs.
- Before opening a PR, switch the language selector to English and Simplified Chinese on every affected screen and verify the rendered UI. No Khmer UI text should remain except intentional user-generated content (names, comments, titles). Test the actual language switch; do not infer success merely because the selector is visible or the default Khmer view works.
- If a catalog is incomplete or language switching is blocked, do not hide the warning, weaken the required-key gate, silently fall back to Khmer, or claim the task is complete. Find every missing key, add the correct translations to the correct registry/catalogs, rerun the checks, and verify all three locales before requesting review or Merge.
- When reporting translation work, state which locales were checked, the catalog readiness/missing-key result, the scripts run, and whether the language switch was tested in the browser.

## 8. Database and SQL handoff

- Migrations live in `supabase/migrations/` and are not applied automatically. The owner runs each new migration file in the Supabase SQL Editor.
- Always tell the owner the migration filename and whether it must run before or after deploying the backend.
- When a migration is authorized and created, paste its complete SQL in one ready-to-copy code block in chat when opening the PR and again after merge, together with the filename.
- Stock semantics: `stock` is an in-stock flag (1 = មានស្តុក, 0 = អស់ស្តុក, set by the seller). `stock_quantity` is optional (`NULL` = unlimited). Checkout only decrements a set quantity.

## 9. Testing and review

- Run `npm run check` where applicable.
- For frontend browser testing, serve `frontend/public` with `python3 -m http.server 8765` and use Playwright, mocking `/api/**`.
- Put test images in `frontend/public/_gtest/` and remove them before committing.
- Before PR, test English and Simplified Chinese translations on affected screens.
- State test results and limitations honestly.

## 10. Houtly Product Studio — all products and systems

- Use one centralized **Houtly Product Studio** workflow for installable products: website templates/systems, Stock Management, and future approved products/modules. POS is retired and must not be reintroduced.
- Product Studio is a product lifecycle manager, not merely a ZIP upload form. Track upload status, source ZIP/link, extracted folder, GitHub branch/commit, validation/review status, demo URL, product category/subcategory, version history, PR status, approval/rejection, and rollback availability.
- Admin upload flow: upload/register source ZIP in Houtly Admin Dashboard → store/reference source safely in GitHub → run code-based extraction and validation (GitHub Actions where suitable) → report exact result and source commit. Prefer free GitHub capabilities and existing hosting; do not add paid AI APIs or paid services without explicit cost approval.
- ChatGPT does not continuously monitor new dashboard uploads. After an upload, the owner must share its upload ID, GitHub link, commit, or PR in chat for inspection. Never claim automatic AI review or background monitoring unless actually implemented.
- For each imported source, inspect archive structure, README, entry point, dependencies, framework/runtime, UI, existing features, backend/API/auth/data requirements, security risks, and build/run requirements before integration. Report missing or unsupported capabilities honestly; do not invent features.
- ZIP safety is mandatory: reject path traversal, unsafe symlinks, unexpected executable content, archive bombs/oversized files, and embedded secrets. Never commit `.env`, credentials, tokens, private keys, or user data. Do not execute untrusted imported scripts during inspection.
- Preserve imported product's **original UI 100%** by default: do not redesign or change layout, colours, typography, icons, animations, interactions, button positions, or responsive behaviour. Only make minimum necessary integration changes to connect existing backend/API/auth/data. If a UI change is unavoidable, stop, explain exactly why and what would change, and wait for explicit approval.
- Never overwrite an existing product, style, category, or version during import. Give each import its own isolated folder and version; create a new version/style instead of replacing an existing one. Confirm proposed product name, main category, subcategory, style, and version with the owner before integration. Reuse existing categories where appropriate; do not create duplicates or guess.
- Demo/preview must be isolated from production: use test data and test credentials; do not read, modify, or expose real customer, seller, shop, inventory, order, or payment data. A demo must not silently connect to production APIs or perform real payments.
- Product lifecycle: upload → extract/validate → inspect → propose classification/version → build isolated demo → test → owner reviews and gives feedback → propose fixes → obtain explicit permission before code changes → retest → owner reviews again → open PR → owner explicitly says **Merge** → merge. The owner handles deployment/publication unless explicitly authorized otherwise.
- Provide clear revision history and safe rollback for each product/version. Rejected or superseded versions remain preserved unless the owner explicitly asks to remove them.
- Dashboard statuses should distinguish at least: Uploaded, Extracting, Validation Failed, Ready for Review, Demo Ready, Changes Requested, Approved for PR, PR Open, Merged, and Published. Do not label an item Published merely because a PR was merged; verify deployment/publication separately.
- Product Studio applies to websites, Stock Management, and future approved product systems. Keep products modular and independently versioned; do not mix unrelated product source folders or let one import break another.
- Keep the workflow free-first where practical, but disclose GitHub Actions, hosting, storage, bandwidth, and platform quota limits. Never promise unlimited free usage.

## 11. Project-specific product and architecture decisions

- Marketplace is the parent product; POS is a separate product/folder. Keep architecture rename-friendly.
- Product category pages should follow the product-list presentation and show accurate counts.
- Stock Management is a shared standard multi-store system, not tied to one shop. Each shop can view/manage only its own authorized stock and product listings.
- Product/profile/store photos must continue through the Telegram channel pipeline and media proxy; preserve existing Supabase auth/API and Telegram upload functionality.
- Keep the platform free-first where practical and avoid paid recurring services unless the owner approves the cost.

## 12. Communication and repository-specific handling

- When the owner shares an image link from GitHub, first try to inspect and display the actual image directly using connected GitHub tools (for example, fetch the image file from its repository path and render the returned image bytes). Do not ask the owner to upload the image before trying the GitHub route. If direct access fails, explain the specific access limitation and only then ask for an alternative such as a direct upload. Never claim to have seen an image until its actual image content has been retrieved and inspected.
- If the owner asks to inspect, inspect first; do not silently start modifying files.
- When a UI change is requested, distinguish clearly between a working prototype/preview and code integrated into the repository.


---

# 13. Developer codebase navigation — verified repository map

> **Purpose:** Repository-wide navigation index. Use it to locate a feature before editing. It covers the whole Houtly / Houtly repository, not only Marketplace Category pages.
>
> **Verified snapshot:** default branch main, commit fd6de63ea01082a3cbab05c73f4ed69484f80260, checked 2026-12-14. The recursive Git tree contained 211 tracked files and 61 SQL migration files at this snapshot. Counts and paths will change; refresh this map from the target branch before relying on it.
>
> **Accuracy rule:** Paths and entry points below were checked against the repository tree and source files. Descriptions identify the observed responsibility or entry-point role; they do not promise that a file contains every part of a feature. Before changing a feature, follow its call chain and inspect the current implementation, API route, SQL/RPC and styles together. Never infer a missing feature from a filename.

## 13.1 Quick feature lookup

| Work requested | First place to inspect | Related implementation |
|---|---|---|
| Marketplace home, search, category, product, cart, checkout, account, seller/admin | Clean URLs `/`, `/category/...`, `/product/:id`, `/shop/:vendorId`, `/account`; Next.js rewrites to `frontend/public/marketplace/index.html`, route state in app.js | style.css, theme.css, category-page.css, mobile-responsive.css, i18n.js, backend/server.js |
| Category results / category filters | index.html IDs marketplaceCategoryPage, view-category, categoryViewMount | app.js functions renderCategoryPage, openCategoryPage, leaveCategoryPage, renderProducts, loadProducts; category-page.css |
| Any Marketplace category page | Clean URL `/category/:category/:subcategory?` is rewritten to the Marketplace SPA; `app.js` parses pathname routes and retains legacy hash-link compatibility | Category content remains in the SPA; do not create separate React pages for each category |
| Product cards / product detail | app.js functions productCard, renderProducts and product-detail helpers | index.html view mounts, style.css, product APIs in backend/server.js |
| Marketplace language | i18n.js and app.js translation catalogs | scripts/check-i18n.mjs and scripts/scan-marketplace-translations.mjs |
| Marketplace theme | theme.css | theme controls in index.html/app.js; layout styles in style.css |
| Marketplace phone layout | mobile-responsive.css | matching desktop rules in style.css and structure in index.html |
| Buyer account / profile / addresses / follows | Marketplace account/profile sections in app.js | backend/account-home.js, backend/server.js and SQL migrations |
| Seller dashboard / products / orders / shop | Marketplace seller sections in app.js and seller IDs in index.html | backend/server.js, my-posts.js, inventory.js, seller-chat.js |
| Admin / moderation / platform settings | Marketplace admin sections in app.js and admin IDs in index.html | backend/server.js, moderation.js, product-studio.js |
| Product Studio | frontend/src/app/product-studio/page.tsx | product-studio-panel.tsx, product-studio.module.css, backend/product-studio.js and GitHub Actions workflow |
| Website product page / demo scaffold | frontend/src/app/website/page.tsx and website/demo/page.tsx | product-landing.tsx, product-landing.module.css, platform-config.ts |
| Shared stock management | Marketplace stock view | backend/inventory.js and inventory migrations |
| Buyer/seller chat | Marketplace chat UI in app.js | backend/seller-chat.js |
| Support chat (customer ↔ Admin) | `houtly-chat.js` — `window.openHoutlySupportChat()` (Section 13.25); every entry point uses `data-support-chat` | backend/support-chat.js |
| Storefront home (banner, newest rows, categories), product card, category page and drawer, signboard header | `houtly-signboard.js` and `houtly-signboard.css` (Sections 13.19, 13.23) | index.html `.hs-home`, `.hs-cat` |
| Posting a product or a skin (website and Telegram) | `app.js` — `openListingTypeChooser()`, `renderProductForm(product, kind)`; `backend/post-bot.js` | `backend/server.js` `publishBotProduct()` (Section 13.20) |
| Telegram order notifications | Marketplace account/order UI | backend/order-bot.js |
| Database changes | Exact feature migration first | supabase/migrations/, schema.sql and owning backend module |
| Android wrapper / APK | capacitor.config.json and capacitor-web/ | .github/workflows/build-android-apk.yml |

## 13.2 Top-level repository map

| Path | Responsibility |
|---|---|
| .github/workflows/ | CI, Product Studio ZIP validation and Android APK automation |
| backend/ | Express API, auth/authorization, Supabase, Telegram media and feature route modules |
| capacitor-web/ | Minimal Capacitor web shell and offline fallback |
| docs/ | Architecture, POS system/settings notes, image source notes and screenshot fonts |
| frontend/ | Next.js routes/components plus the static Marketplace app |
| scripts/ | Translation checks/scans, Marketplace CSS build, UI screenshots and Windows sync/update helpers |
| supabase/ | Schema snapshots, standalone SQL scripts and ordered migrations |
| package.json | Root npm workspaces and primary build/check scripts |
| package-lock.json | Locked npm dependency graph; do not edit by hand |
| tailwind.config.js | Root Tailwind configuration |
| capacitor.config.json | Capacitor application configuration |
| README.md | Project overview, stack, setup and feature summary |
| Note.md | Canonical project rules and this code navigation guide |
| CLAUDE.md, CHATGPT_NOTES.md | Short entry-point pointers to Note.md; do not create a second source of project rules |
| CHECK-SYSTEM.bat, ONE-CLICK-SETUP.bat, ONE-CLICK-SETUP-NOTE.txt, SETUP-PC.bat, START-LOCAL.bat, START-AUTO-SYNC.bat | Windows setup, local start, system check and sync helper entry points; inspect each script before running/changing it |

## 13.3 Frontend — Marketplace

**Main directory:** frontend/public/marketplace/

Marketplace is a static HTML/CSS/JavaScript application served from the Next.js public directory. Its main pages are views inside one SPA; do not assume every view has its own frontend/src/app route.

| File | Responsibility |
|---|---|
| index.html | Main document shell: header/navigation, home/category/product/store/profile/seller/stock/admin view containers, menus, dialogs, form fields and asset loading order |
| app.js | Main Marketplace behavior and feature orchestration. Very large file; search the function names in Section 13.4 and inspect nearby callers |
| i18n.js | Khmer, Simplified Chinese and English locale foundation, catalog registration/completeness and language application |
| style.css | Main Marketplace component/layout styles and legacy CSS rules; inspect cascade before editing |
| theme.css | Shared theme tokens and Dark / Colorful theme values |
| category-page.css | Category results layout, filters, sort controls and results bar |
| mobile-responsive.css | Small-screen presentation layer |
| houtly-signboard.js | Storefront home blocks, category menu and sketch map (Sections 13.19, 13.22) |
| houtly-settings.js | Admin › «ការកំណត់»: categories, brands, shop & banners, watermark (Section 13.28) |
| houtly-signboard.css | Signboard header, app frame, home, product page and chat look; loaded last |
| icons/houtly-badge.svg, icons/houtly-sign.svg, icons/houtly-sign-dark.svg (Dark theme, no white box) | HL badge and «ហ៊ួត លី / HOUT LY / 發利» lettering, redrawn from the owner's shop sign photo |
| tailwind.css | Generated/compiled utility CSS asset; inspect build script before editing generated output |
| pwa-install.js | PWA installation behavior |
| manifest.webmanifest | Static Marketplace web app manifest |
| icons/houtly-192.svg, icons/houtly-512.svg | Houtly PWA/app icon assets |
| frontend/public/marketplace.html | Legacy entry document; Next.js redirects `/marketplace.html` to `/` |

### Actual Marketplace HTML anchors

Search these IDs in index.html, then find their references in app.js.

| View | IDs / anchors |
|---|---|
| Home | view-home, `.hs-home` (`.hs-left`: homeTopCarousel, hsNewProductList, hsNewList; hsTiles), `.hs-shelf`, hsMap, homeDeals, homeCategoriesTitle (hidden), homePromoRail, homePropertyList |
| Category results | marketplaceCategoryPage, view-category, categoryViewMount, categoryPageBreadcrumb, categoryResultsTitle, marketplaceTaxonomySidebar, marketplaceSubcategoryFilters, categoryResultsBar, productGrid, productLoadMore, productGridSentinel |
| Product detail | view-product, productDetail |
| Storefront | view-store, storefrontContent |
| Profile/account | view-profile (`.hs-acc`: `.hs-acc-nav`, `#accLive`, `#accRecent`, `#accOrderBot`, `#accAddress`, `#accFeed`; `.acc-panel` section page), profileTabContent, profileForm, telegramSecurityModal |
| Seller | view-seller, sellerDashboardContent, sellerTabProducts, (retired Jobs panel), sellerTabProperty, sellerTabOrders, sellerTabOffers, sellerTabShop |
| Stock | view-stock, stockApp |
| Admin | view-admin, adminPageTitle, adminVendorApplicationsPanel, adminModSearch |
| Shared navigation | searchForm, siteLanguageControl, themeToggleBtn, notificationMenu, profileMenu |

## 13.4 Marketplace JavaScript — main function map

Search exact function names in frontend/public/marketplace/app.js.

| Feature | Main symbols |
|---|---|
| API/session | api, apiRequest, apiUploadWithProgress, apiUploadRequest, loadIdentity, refreshSession, requireLogin |
| Sign-in return (Google, e-mail and Telegram links) | isAuthReturnHash, appRouteFromLocation, boot, refreshSession. `#access_token=…` / `#error=…` is not a route: never rewrite the address before the Supabase client has read it |
| Navigation/scroll | showView, overlayBackGuard, syncBodyScrollLock |
| Branding/startup | applySiteBranding, applyFavicon, renderAppSplashScreen, syncHeader, applyMaintenanceUI |
| Products/cards | productCard, renderProducts, loadProducts, productImage, productDetailContentParts, renderProductDescriptionHtml |
| Category taxonomy/filters | normalizeTaxonomyText, inferMarketplaceSubcategory, renderCategoryTypeTree, renderMarketplaceSubcategoryFilters, renderCategoryActiveFilters, renderCategoryFilters, updateMarketplaceSubcategoryCounts, removeCategoryFilter |
| Category page | renderCategoryPage, openCategoryPage, leaveCategoryPage, updateMarketplaceCategoryHeading, renderCategoryDrawer, openCategoryDrawer, closeCategoryDrawer, renderCategoryNotFound |
| UX feedback | uxBusy, uxDone, uxFlash, uxRemove, uxIn, toast |
| System Sale card | openSystemSaleCardEditor, closeSystemSaleCardEditor, marketplaceCard (Website / Stock Management products only) |
| Account/profile | Account and profile sections in app.js; search the current section headings, profile form IDs and event handlers; do not assume a single renderAccount function exists |
| Seller/shop | Seller section in app.js; shop settings, product/order tabs, renewals and seller action handlers |
| Admin | Admin section in app.js; vendor/product moderation, supplier products, gallery and platform settings |
| Inventory | Stock section in app.js; renderInventory and stock action handlers |

For cart/checkout, search the current app.js for cart state, cart view and checkout event handlers before editing; do not rely on a guessed symbol name.

### Posting forms (ផលិតផល / អចលនទ្រព្យ; Jobs retired) — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `openListingTypeChooser()` | Opens «តើអ្នកចង់បង្ហោះអ្វី?» (`#listingTypeModal`); called by Admin-only desktop, mobile and floating post triggers; the active choices are `[data-create-kind="product"]` and `[data-create-kind="skin"]` (Section 13.20). Book creation is disabled; the existing reader and book data remain untouched. |
| `frontend/public/marketplace/app.js` — `canManageProducts()`, `renderProductForm()`, `openListingTypeChooser()`, `syncHeader()` | Admin-only product create/edit permission (`isAdmin()`); customers are blocked without seller-modal routing; `syncHeader()` exposes header, floating and mobile post triggers only to Admin. After save, the form clears search/filters and opens Accessories sorted newest-first. If the product record saved but a later image step fails, the UI still refreshes Accessories and reports the partial save; an out-of-stock product is explicitly reported as hidden by the public listing API. Related markup/styles: `index.html` `#productFormModal` / `#listingTypeModal`, end of `style.css`, and non-admin header visibility scope in `premium-store.css`; create/edit still use the existing `/api/products*`, listing-details and Telegram image endpoints. Tests: `npm run check`, `npm run translation:scan`, Playwright mocked `/api/**` on PC/phone and both themes |
| `frontend/public/marketplace/app.js` — `submitNewListing()` | Legacy property form → `POST /api/real-estate`; Jobs submission was removed |
| `frontend/public/marketplace/app.js` — `initCambodiaLocationPicker()` | Fills the hidden province/district/commune/village selects from `loadCambodiaGeo()` (`GET /api/locations/cambodia`), writes `location` + `*_code` inputs and `[data-location-summary]`; used by all posting forms and the post edit form (`[data-location-picker="edit"]`) |
| `frontend/public/marketplace/app.js` — `enhanceLocationPicker()` | Replaces the four visible selects with one `.loc-pick-btn` (selects stay hidden and are still what is saved); called at the start of `initCambodiaLocationPicker()`; styles `.loc-pick-btn` in `style.css` |
| `frontend/public/marketplace/app.js` — `openLocationStepSheet()` | Step list `.loc-sheet` (province → district → commune → village, search, back, «បញ្ចប់ត្រឹមនេះ»); sets each hidden select and fires `change`; phone Back via `overlayBackGuard()`; scroll lock via `syncBodyScrollLock()`; styles `.loc-sheet*` in `style.css` |
| `frontend/public/marketplace/app.js` — `openFilledPostMore()` | Opens optional groups `<details class="post-more">` that already hold a value; called from `openModal()` and `restorePostingDraft()`; groups and styles in `index.html` / `style.css` (`.post-more`) |
| `frontend/public/marketplace/app.js` — `DRAWER_MOTION_MS`, `prefersReducedMotion()` | Shared drawer/sheet motion duration (260 ms) and reduced-motion check (Note.md §5); used by `openCategoryFilterDrawer()` / `closeCategoryFilterDrawer()`, `openSellerChatImageSendSheet()` and `openLocationStepSheet()` |
| `frontend/public/marketplace/style.css` — block «Posting forms» at the end; `theme.css` colorful `.field` rule | Phone full-screen forms (≤640px), sticky header/submit bar, lighter fields, chooser bottom sheet; the old colorful property form field rule was removed from `theme.css` so the new field style applies |
| Translations | `MARKETPLACE_UI_MESSAGES` in `app.js`: «ជ្រើសរើសទីតាំង», «ស្រុក/ខណ្ឌ», «រកមិនឃើញ», «លក្ខខណ្ឌ និងអត្ថប្រយោជន៍», «ទំនាក់ទំនង និងតំណ», «វីដេអូ និងផែនទី», «Google Maps តំណ», «YouTube Video តំណ» |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`, geo rows): location path → codes, draft restore, property form, EN/中文 switch, Colorful/Dark, phone/PC |

### Category Page — exact location

- Category results toolbar keeps Sort only (no Grid/List switch since 2026-12-23, Section 13.29); the filters live in the left sidebar. On phones, the sidebar remains available through its Filter drawer trigger.
- Sidebar subcategory and detailed-type choices with a zero count are hidden unless that choice is currently active; an active choice remains visible so it can be cleared.

1. Structure/mounts: frontend/public/marketplace/index.html — search marketplaceCategoryPage, view-category and categoryViewMount.
2. Main behavior: frontend/public/marketplace/app.js — renderCategoryPage() and openCategoryPage(). Related functions: leaveCategoryPage(), renderProducts(), loadProducts() and taxonomy/filter renderers.
3. Category styling: frontend/public/marketplace/category-page.css.
4. Theme variables: frontend/public/marketplace/theme.css.
5. Phone layout: frontend/public/marketplace/mobile-responsive.css.
6. Language: app.js message catalogs and i18n.js.
7. Data/API: category and listing endpoints in backend/server.js plus the relevant Supabase tables/migrations.
8. There is no dedicated Next.js route folder for each Marketplace category in the current tree. Category results are rendered by the Marketplace SPA.

### Category page and chat — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `mainCategoryChipsHtml()` | Main category chips on the category page (`#categorySubcategoryTiles`); shows the admin photo from `state.siteBranding.categoryImages[id]` (same photos as home tiles via `renderHomeTaxonomyTiles()`), icon when none; called by the category page; styles `.category-subcategory-icon.has-image` in `category-page.css`; admin upload `POST /api/admin/category-image` in `backend/server.js` |
| `frontend/public/marketplace/app.js` — `refreshMainCategoryChips()` | Redraws the main category chips only when their HTML changed; called after config load in `boot()` and after `uploadCategoryImage()` / `removeCategoryImage()` |
| `frontend/public/marketplace/app.js` — `isCurrentCategorySelection()` | True when the category page already shows that category + sub-category with no extra list filter; the category click handler returns early so tapping the current category does not redraw or jump |
| `frontend/public/marketplace/app.js` — `openCategoryFilterDrawer()`, `closeCategoryFilterDrawer()` | Phone (≤640px) «តម្រង»: the existing filter sidebar (`aside.amazon-filter-sidebar`) opens as a right side drawer; opened by `#categoryFilterToggle`; closed by `[data-close-category-filters]` (× / backdrop / «មើលលទ្ធផល»), phone Back (`overlayBackGuard()`), `hashchange` and `showView()` when leaving the category view; classes `filter-drawer-open` / `filter-drawer-closing` / `filter-drawer-seen` on `#view-category`; scroll lock in `syncBodyScrollLock()`; markup (head, backdrop, footer) in `index.html`; styles at the end of `style.css`; motion uses `DRAWER_MOTION_MS` / `prefersReducedMotion()` |
| `frontend/public/marketplace/app.js` — `openSellerChat()` | Opens a buyer–seller conversation in `#sellerChatModal` (cached thread at once, then `loadUnifiedSellerChatInbox()` / thread load); focuses `#sellerChatInput` only on mouse/keyboard devices (`(hover: hover) and (pointer: fine)`) — on phone/tablet the keyboard opens only when the person taps the box; called from the chat list rows (`[data-unified-chat]` in `#sellerChatInboxList`), `startBuyerSellerChat()` (product), `startStoreChat()` (shop) and `startListingPosterChat()` (job/property poster) |
| `frontend/public/marketplace/app.js` — `holdSellerChatWidth()` | PC: when `#sellerChatModal` opens from closed, adds `tg-no-resize` for two frames so the panel slides in at its final width (no grow/shrink); the width still animates when switching list ↔ conversation while open; called by `openSellerChat()` and `openSellerChatInbox()`; CSS `.tg-chat.tg-no-resize .tg-shell` in `style.css` |
| `frontend/public/marketplace/app.js` — `showSellerChatHeaderFromInbox()` | While an uncached conversation loads, fills the header name/photo/role from the chat list row (`state.chatInbox`) so only the messages are a skeleton; called by `openSellerChat()` |
| `frontend/public/marketplace/app.js` — `chatInboxSkeleton()`, `rememberChatInboxCount()` | Chat list skeleton built with the real row classes (`.tg-row-wrap` / `.tg-av` / `.tg-l1` / `.tg-l2`) and as many rows as the last loaded list (`localStorage` key `houtly.chatInboxCount`, 1–8, default 3); used by `renderSellerChatInbox()`; count saved by `loadUnifiedSellerChatInbox()` |
| `frontend/public/marketplace/app.js` — `sellerChatMessagesSkeleton()`, `rememberChatThreadShape()` | Message skeleton with the same sides and kinds (text / long / image / product) as the last 8 real messages of that conversation (`localStorage` key `houtly.chatSkShape:<conversationId>`; only side + kind, never message text); shape saved by `applySellerChatThread()` on a fresh load; styles `.chat-sk-*` in `style.css` |
| `frontend/public/marketplace/index.html` — chat list header | No refresh button: the list reloads by itself on open (`openSellerChatInbox()`), after sending, on new messages (`startSellerChatPolling()`), and about every 20 s while open (`sendSitePresence()`) |
| `frontend/public/marketplace/app.js` — `openProductFromChat()` | Product card / pinned product in buyer–seller chat; on phone (≤767px) closes the full-screen chat with `minimizeSellerChatPanel()` before `openProduct()`; called from `#sellerChatMessages` click/keydown and `#sellerChatPinned` |
| `frontend/public/marketplace/app.js` — `openSellerChatImageSendSheet()` | Telegram-style preview sheet (`.chat-photo-sheet`: «បោះបង់» / send) after a photo is picked in `#sellerChatImageInput`; checks JPG/PNG/WEBP and 8 MB; phone Back via `overlayBackGuard()`; styles `.chat-photo-sheet*` in `style.css` |
| `frontend/public/marketplace/app.js` — `sendSellerChatImage()` | Uploads the photo (`POST /api/seller-chat/conversations/:id/image` in `backend/seller-chat.js`), shows it at once from `state.chatOutbox`, keeps the local copy in `state.chatLocalImages[messageId]` until the stored Telegram-proxy photo loads (no empty flash); called by `openSellerChatImageSendSheet()` |
| Tests for the rows above | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**` (phone 390px / PC 1400px, Colorful / Dark): drawer open/close frames and Back, same-category tap, chat card on phone vs PC, photo sheet and no-blink timeline |

### Product detail page — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `renderProductDetail()` | Product detail markup in `#productDetail` (`#view-product`); opened by `openProduct()` / `showView('product')`. PC: `.product-hero-grid` = gallery (original size) + `.product-detail-info` panel that holds title/price, seller, spec, description, location/safety **and reviews** (`.product-trust-reviews-grid` → `renderProductReviewsSection()`); below the hero only «ទំនិញស្រដៀងគ្នា». Phone (≤640px) uses the `k24DetailHtml()` layout and does not show the hero |
| `frontend/public/marketplace/style.css` — block «Product detail PC: app-style info panel» at the end | ≥1024px: the info panel is as tall as the gallery (`contain:size`), scrolls on its own (`overscroll-behavior:contain`), list rows with thin dividers, buy bar `.product-primary-actions` pinned at the panel bottom (`.product-heading-block{display:contents}` + `order`), reviews in one column; hides `#floatingPostBtn` on this view. No `!important` |
| `PRODUCT_SHEET_SECTIONS.reviews` in `app.js` | Still `.product-trust-reviews-grid` (class unchanged after moving it into the panel), so the 641–760px «ការវាយតម្លៃពីអ្នកទិញ» sheet keeps working |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): PC 1440 / 1280, 900, phone 390; Colorful / Dark; panel scroll to reviews; EN / 中文 switch |

### Books («សៀវភៅ», #category/books) — function and feature records

Decision (2026-12-15): books live inside the normal category page (no separate library page, no 3D). `#library` links redirect to `#category/books`.

Decision (2026-12-15, replaces the WEBP-pages decision of the same day): books are **the original PDF, read directly** with pdf.js — no conversion, no page-flip / 3D. The Admin uploads the PDF in parts of 2 MB (decision 2026-12-15; one Telegram document each, 3 at a time, a failed part tried twice more; books posted before keep their ≤18 MB parts and read as they are, posting again makes them 2 MB; no compression); readers fetch only the byte ranges the pages need. Reader: one page on a phone, two pages close together on PC (cover alone, then 1–2, 3–4 …; «១/២ ទំព័រ» switch), pages turn like a real book (decision 2026-12-15, «បត់សន្លឹក»: a leaf turns around the spine and shows the next page on its back; one page on a phone lifts away; cover ↔ inside: the cover swings open or shut while the book slides to the middle); the two pages meet at the spine with a curved shadow and stacked page edges (no gap); swipe / drag (not zoomed) or ‹ › turns pages; zoom with the mouse wheel, ＋ －, double tap / double click (175%) or two fingers (100–250%, ＋ － in ×1.25 steps; the «100%» button shows the level and returns to 100%; a page turn goes back to 100%; pages redrawn sharp); opening: a stand-in Khmer-style cover (Angkor Wat drawing from the owner, faded flag, «សូមរង់ចាំបន្តិច…») at the real page size (the «ផ្កាយដុះកន្ទុយ» loading line at the top was removed on 2026-12-15 at the owner's request: waiting shows only as the page skeletons, whose shine runs in 1 s), then the real cover appears little by little («magic»); other pages wait as soft lines of text on paper, and a book read before shows the pages last seen, blurred, at once (`bookSnapSave()` keeps a 240 px JPEG of the shown pages for the last 6 books in `houtly:books:snap`, `bookSnapFor()`), then the real page fades in; zoomed, drag with the left mouse button / finger moves the page. «ពណ៌ក្រដាស» in the bar (decision 2026-12-15): ពណ៌សៀវភៅចាស់ / ពណ៌ស្ទើរចាស់ / ពណ៌សស្រាលៗ (`#bookReaderPaper`, `data-paper` on `#bookReader`, the colour is multiplied into the drawn page canvas itself (`BOOK_PAPER`, cache key includes the colour; never CSS `mix-blend-mode` — some graphics cards dropped it during a turn and the page under looked blank), sheet background and the waiting pages (soft lines, blurred snapshot, also on a turning leaf) `--book-paper`, so a page still loading has the same paper colour, kept in `houtly:books:paper`, default soft white). Full screen (no address bar): on when a book opens (`bookFullscreen(true)` inside the «អាន» tap), ⛶ `#bookReaderFull` at the top right switches (peek button moves left of it), off when the book closes; Esc only leaves full screen; hidden where the browser cannot (iPhone Safari). When the screen changes size (full screen on/off, window resized) `bookRelayout` measures again at once (also while the book is still loading, so the stand-in is full size and in the middle) and keeps the drawn pages, only resized, until the sharper drawing replaces them — never a flash of the waiting page. Opening is soft: the reader fades in; the book is never hidden (owner: «មិនគួលាក់សៀវភៅ»): when full screen turns on/off it stays where it is, and once the screen has its final size (`bookSettle`) it glides (grows/shrinks, `bookGlideRelayout`) to its new size in the middle. The page behind and the full-screen backdrop take the desk colour (`html[data-theme].book-reading`, needed to beat theme.css), so no white/black strip shows while the screen grows. The book is measured from the stage's own size (`clientWidth/Height`), not its on-screen box. Shut book (decision 2026-12-15): the front cover and a last page that stands alone (the back of the book) are shown in the middle; turning into/out of them the leaf turns and the book slides to/from the middle (`bookTurnAnim`, front vs back). `.book-spread` is `width:fit-content`, else a single page stretched to the old two-page width during the turn and the shut book stayed off-centre. Leaving a book: full screen ends and the reader fades away over the books page (`is-closing`, 0.35 s). Turning a page (decision 2026-12-15): speed like a real page (owner: «មិនគួរលឿនចឹងពេក») — 1 s a page, 1.15 s the cover, `cubic-bezier(.6,.04,.3,1)` (lifted slowly, faster through the middle, laid down gently); the leaf turns at once (owner: waiting before the turn felt stuck; replaces the earlier «turn only when drawn»): a page not drawn yet shows its waiting page on the leaf and the spread (soft lines, or the blurred page last seen — never blank paper, `bookTurnFace()`), the real page appears softly when ready (text revealed top to bottom over the waiting page, 0.8 s, `canvas.is-fade` mask; at once with reduced motion). The next and previous pages are drawn ahead at once (in parallel), then one more spread forward. ‹ › sit beside the book on PC and under the page on a phone (hidden while zoomed on a phone). The earlier WEBP versions were deleted by the owner's SQL (2026-12-15).

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#bookReader` (`#bookReaderBack` see-through back button at the top left, always shown except while the bar is open; `#bookStage` → `#bookHost` → `.book-spread` (`.is-two`) → `.book-sheet` canvases (`.book-wait` while loading); `.book-turn` overlay (`.book-under`, `.book-leaf` → `.book-face`) during a page turn; `#bookZoomIn` / `#bookZoomOut` / `#bookZoomLevel`, `#bookArrowPrev` / `#bookArrowNext`, `#bookSlider`, `#bookReaderToc`, `#bookReaderSpread`), `#bookDrawer` (PDF slots) | The sheet for a tapped book, the PDF reader and the Admin post/edit drawer. The results use the category page (`#categoryViewMount`) |
| `frontend/public/marketplace/app.js` — `openBooksPage()`, `leaveBooksPage()`, `booksPageOn()`, `state.booksPage` (`{ cat }`) | Route `#category/books` (and old `#library`); reached from Home tile `[data-home-books]`, category chip `[data-category-books]` and the category drawer; uses `#view-category.is-books-page` and `showView('category')`. `leaveBooksPage()` runs from `openCategoryPage()` and `showView()` (other views) |
| `app.js` — `renderBooksGrid()`, `renderBooksSidebar()`, `bookHistory()`, `renderProducts()` (early branch), `libToggleSave()`, `BOOK_CATEGORIES`, `booksRowsHtml()`, `bookTopAuthors()`, `bookAuthorKey()`, `bookAuthorPhotoHtml()`, `bookCountRead()` | Covers in `#productGrid` (`.books-grid.is-books`); no «ផុសសៀវភៅ» button and no count line on the books page (2026-12-15: Admin posts a book from «ប្រកាស» → «សៀវភៅ», `[data-create-kind="book"]` in `#listingTypeModal`, shown only to Admin by `openListingTypeChooser()`, opens `openBookDrawer(null)`; `#categoryResultCount` hidden there, the whole `#categoryResultsBar` hidden ≥1024px); while the list loads: skeleton author circles, popular covers and cards (as many as last time, `houtly:books:lastCount`, 6–18); a cover / author photo shows a shimmer behind it until the picture paints over it (the picture is never hidden — a missed load event once left covers grey; `bookMarkLoadedCovers()` + load / error listeners only stop the shimmer); no book sheet since 2026-12-15 — tapping the cover (`.book-open[data-book-open]`) opens the reader at once — the «អាន» / «អានបន្ត» button under the cards was removed on 2026-12-16 (owner); the reading bar on the cover shows progress; under the title, option «A» chosen by the owner: 🕒 time since posted (`bookAgo()`: ថ្មីៗ / Nម៉ោង / Nថ្ងៃ / Nខែ / Nឆ្នាំ, uses `created_at` (sent by the list since 2026-12-16), else `updated_at`), 📄 pages, 👁 readers (`bookCompact()`: 12k) — `bookCardStatsHtml()`, one line on PC, wraps on a phone; the language chip on the cover has no fill, no border and no box-shadow — only a soft text-shadow on the white text (owner, after trying a frame and a box-shadow: «ដក box shadow ប្រើ text shadow វិញ») (the PDF warms on pointerdown), ☆ on the cover saves; title one line with «…» (full title in `title`); reading progress only as the bar on the cover (glass track, glowing fill); on «ទាំងអស់» (not searching) two rows on top, each one line that fits (`.books-row.is-authors` up to 10 / `.is-popular` up to 9 per line, smaller on narrow screens, never cut; `grid-auto-rows:0`) with «មើលទាំងអស់» / «បង្រួម» (`[data-books-row-all]`, `state.booksPage.rowsOpen`, hidden by `booksRowsFit()` when all fit; popular keeps up to 60): «អ្នកនិពន្ធពេញនិយម» (authors by their books' readers, then book count; tap = `state.booksPage.author` filter + «មើលទាំងអស់»; the same filter from the left column trigger «អ្នកនិពន្ធទាំងអស់» (`booksAuthorSelectHtml()`, `[data-books-authors-open]`): no inline dropdown; it opens the existing `#booksAllDrawer` via `openBooksAll('all-authors')`, showing every author (photo or initials + name + book count) in a grid; on a phone the existing «តម្រង» drawer closes before the authors Drawer opens; choosing an author applies the same `state.booksPage.author` filter; the selected-author note's «មើលទាំងអស់» clears it; while an author is chosen the «សៀវភៅពេញនិយម» row is hidden and all of that author's books show) and «សៀវភៅពេញនិយម» (top 10 by `read_count`, «N អ្នកអាន»; no rank number on the covers); `bookCountRead()` posts once per book per browser (`houtly:books:counted`, random `houtly:books:device`, no personal data); Admin «ផុសសៀវភៅ» (no «អានបន្ត» row since 2026-12-15); left column (phone: «តម្រង» drawer) = «ប្រភេទ»: ទាំងអស់ + every book category (empty ones dimmed), then «សៀវភៅរបស់ខ្ញុំ»: «ប្រវត្តិអាន» (books with progress, last read first) and «សៀវភៅរក្សាទុក» (`[data-books-cat]` = all / category / recent (reading history) / saved — «recent», because «history» is the ប្រវត្តិសាស្ត្រ category); saved books `houtly:books:saved`; books show in pages of `BOOKS_PAGE_SIZE` (24): «បង្ហាញបន្ថែម» (`#categoryShowMore`, `state.booksPage.pages`, reset when category / author / search changes) adds the next page. Sidebar/grid write only when the markup changed |
| `app.js` — `loadLibraryBooks()`, `openBook()`, `closeBook()`, `bookOpenDoc()` (shared pdf.js documents, started when the sheet opens), `bookLoadVersion()`, `bookShow()`, `bookPageCanvas()` (cache near the current page), `bookTurn()`, `bookGoTo()`, `bookZoomAt()` / `bookApplyZoom()` / `bookSharpen()`, `bookPlaceArrows()`, `bindBookReader()` (pointer gestures, wheel, keys), `bookIsPdf()` / `bookLangs()` / `bookVersion()` | Book list API and the PDF reader (`/api/library/books/:id/:lang/pdf?r=` with `disableAutoFetch` + 256 KB ranges); `openBook()` shows the stand-in pages at once (size from the version's `ratio`), `bookShow()` keeps them and fills them in; pdf.js and one shared `PDFWorker` load while the books page is open; contents from the PDF outline; progress is account-only in `library_reading_progress` (latest language / reader page / percentage per user + book), loaded by `bookProgressLoad()` and saved by `bookSaveProgress()` through authenticated APIs; guests can read but do not save progress; one account syncs across devices. The legacy local `houtly:books:progress` key is no longer read or written. |
| `app.js` — `openBookDrawer()`, `bookReadPdf()`, `bookUploadPdf()`, `bookRenderPdfPage()`, `saveBookDraft()`, `deleteBookDraft()`, `loadPdfJs()` | Admin shops only: cover (or page 1 as cover), author, category, one PDF per language (km/en/zh, ≤200 MB); checks pages / outline / language, then uploads the file in 2 MB parts (`BOOK_PART_BYTES`) and saves the version. While posting, «បង្រួមចុះ» (`#bookDrawerMinimize`, also Back / closing) hides the panel and the posting goes on: the % shows as a ring on the book's cover (`bookUploads`, `bookUploadBadgeHtml()`, `bookUploadShow()`; a new book's draft card appears at once) and in the pill `#bookUploadPill` (bottom left, tap = open the panel again, `bookDrawerRestore()`); a problem opens the panel again; leaving the site asks first (`onbeforeunload`); a second post waits for the first. Any browser. pdf.js from `vendor/pdfjs/` (Apache-2.0) |
| `app.js` — `bookWaitHtml()`, `bookMakeSpread()`, `bookPutCanvas()` (how: `magic` / `fade` / at once), `bookCloneCanvas()`, `bookTurnAnim()` + `bookFinishTurn()` (one turn at a time; a new turn ends the running one; the new pages lie ready underneath and the old ones stay on screen as `.book-spread.is-leaving` until the leaf is ready; pages under the leaf sit at `translateZ(-2px)` so the landing leaf never flickers behind them; a page already drawn appears at once, only a page that had to load fades in), `bookZoomLabel()`, `BOOK_ZMAX` / `BOOK_ZSTEP` | Opening look, page turn and zoom level of the reader; called from `openBook()`, `bookShow()`, `bookLoadVersion()`, `closeBook()`, `bookApplyZoom()`; reduced motion: no turn / magic. Stand-in cover picture `frontend/public/marketplace/img/book-wait.jpg` (owner's Angkor Wat drawing + faded flag). Translations «សូមរង់ចាំបន្តិច…», «ទំហំដើម» in `MARKETPLACE_UI_MESSAGES` |
| `frontend/public/marketplace/style.css` — blocks ««សៀវភៅ» books (#category/books)…», ««សៀវភៅ» results inside the category page» and ««សៀវភៅ» reader: pages like a real book…» at the end | Covers, sheet, reader, drawer; category-page grid 6/5/4/3 columns (PC → phone), hides sort / view toggle / «ស្ថានភាព» on the books page |
| `app.js` — `loadBookAuthors()`, `renderBookAuthorPick()`, `bindBookAuthorPick()`, `bookAuthorNewReset()`; `index.html` `#bookAuthorPick`, `#bookAuthorNew` (`#bookAuthorNewPhoto` / `#bookAuthorNewFile`, `#bookAuthorNewName`, `#bookAuthorNewSave`) | Post drawer «អ្នកនិពន្ធ»: search existing authors (`GET /api/admin/library/authors`) or create one with name + photo (square 400 px in the browser → `POST /api/admin/library/authors` → Telegram WEBP like the cover); ✏️ `[data-ap-edit]` next to «ប្ដូរ» edits the chosen author in the same form (`bookDraft.editAuthorId` → `PATCH /api/admin/library/authors/:id`, new name and / or photo; every loaded book of that author updates at once); the book saves `author_id` (+ name) |
| `backend/library.js` — `registerLibraryRoutes()`, `publishedPdfVersion()` (60 s cache), `partBuffer()` (96 MB part cache, one Telegram download per part), `sendPdf()`, `prefetchAfter()` (read-ahead, decision 2026-12-15: after a range has been sent — never before or during it — the next 2 parts (1 if parts are over 4 MB) are downloaded from Telegram into the cache; at most 4 at once; failures ignored) | PDF range requests have their own rate limit (1500 a minute per IP, `LIBRARY_PDF_PATH` in `backend/server.js`) instead of the general `/api` 120 a minute; the reader retries opening once after 1.5 s under a fresh address (`&f=…`, skips an error a browser kept) before «មិនអាចផ្ទុកសៀវភៅបានទេ…»; a PDF error answers `Cache-Control: no-store` (a kept 502 once broke a book until it was posted again; #666 also fetched the first part before the headers and was reverted by #667 — do not delay the headers); Admin part uploads (`LIBRARY_PART_PATH`) are outside the general limit too; `GET /api/library/books` (PDF versions only; with `author_id`, `author_photo_url`, `read_count`; author name from `library_authors`), `POST /api/library/books/:id/read` (`{ device }` → RPC `library_mark_read`, once per reader per book, at most 120 new counts an hour per IP), Admin `GET`/`POST /api/admin/library/authors` (same name in any case returns the existing author; a new photo replaces the old), `PATCH /api/admin/library/authors/:id` (name and / or photo; another author with the same name → 409 «មានអ្នកនិពន្ធឈ្មោះនេះរួចហើយ។»; the books' `author` text follows the new name), `author_id` on book create / update (`authorFields()`), `GET`/`HEAD /api/library/books/:id/:lang/pdf?r=<revision>` (HTTP Range → 206, immutable), Admin `POST …/versions/:lang/parts` (one part ≤18 MB, new posts 2 MB → Telegram, `MAX_PARTS` 160) and `PUT …/versions/:lang/pdf` (manifest), other `/api/admin/library/*`; registered in `backend/server.js` |
| `supabase/migrations/20261214100000_library_books.sql`, `20261215100000_library_pdf_pages.sql`, `20261215130000_library_pdf_files.sql`, `20261215160000_library_authors_reads.sql` (`library_authors` name + Telegram photo, `library_books.author_id` / `read_count`, `library_book_reads` (book, reader) once, RPC `library_mark_read`; old author names turned into authors) | `library_books` (incl. `category`) and `library_book_versions` (`format`, `page_count`, `page_ratio`, `pdf_parts` `[{file_id, message_id, bytes}]`, `pdf_bytes`; `chapters` = PDF contents `[{t, p}]`; `pages` no longer used) |
| Book categories («ប្រភេទ», decision 2026-12-16) — `app.js` `bookCats()`, `bookCategoryLabel()`, `loadBookCategories()`, `openBookCats()`, `renderBookCats()`, `bindBookCats()`; `index.html` `#bookCatsDrawer`; `backend/library.js` `loadCategories()` (60 s cache, built-in list until the table exists), `GET /api/library/categories`, Admin `POST` / `PATCH` / `DELETE /api/admin/library/categories[/:key]`; `supabase/migrations/20261216120000_library_categories.sql` (`library_categories` key, name_km / name_en / name_zh, sort; the 9 old categories as first rows) and `20261216140000_library_category_dynamic_keys.sql` (removes the fixed 9-key CHECK and adds a foreign key to `library_categories.key`) | Admin: pencil next to «ប្រភេទ» in the books sidebar opens the editor drawer (right on PC, bottom sheet on phone): add, rename (Khmer required, English / 中文 optional — shown in that site language, else Khmer) and delete (books move to «ផ្សេងៗ», which cannot be deleted; confirm first). `library_books.category` stores any existing key from `library_categories`; unknown keys are normalized to `other`. The foreign key prevents saving a category key that does not exist. |
| Covers inside the book («ក្របក្នុងសៀវភៅ», decision 2026-12-16) — `app.js` `bookLay()`, `bookPageKind()`, `bookPdfIndex()`, `bookFrontUrl()` / `bookBackUrl()`, `bookLoadImage()`, `renderBookInnerCovers()`, `bookInnerCoverForm()`; `index.html` `#bookFrontOn` / `#bookFrontInput` / `#bookFrontPreview`, `#bookBackOn` / `#bookBackInput` / `#bookBackPreview`; `backend/library.js` `coverFields` (multer: cover, front_image, back_image), `innerCoverPatch()`, list fields `front_cover`, `front_image_url`, `back_cover`, `back_image_url` (read without them until the SQL is run, `innerCoverOffAt`, tried again every 2 min); `supabase/migrations/20261216100000_library_inner_covers.sql` | For PDFs without a cover the Admin ticks «ក្របមុខ» (picture optional: the card cover otherwise) and/or «ក្របក្រោយ» (picture needed; save stays off until chosen). Reader pages: [front] + PDF pages + [one plain page only so the back cover stands alone] + [back]; the front opens like a cover, the book shuts on the back in the middle. Covers are drawn as pictures into the page canvas (no highlights on them); highlights, the contents list and «ហាយឡាយរបស់ខ្ញុំ» keep PDF page numbers. |
| All-authors / popular drawer (decision 2026-12-15; sidebar trigger updated 2026-12-17) — `app.js` `openBooksAll(kind)`, `bindBooksAllDrawer()`; `index.html` `#booksAllDrawer` (`#booksAllTitle`, `#booksAllBody`) | The «មើលទាំងអស់» action on the popular-author / popular-book rows and the sidebar «អ្នកនិពន្ធទាំងអស់» trigger reuse one drawer (right side on PC, bottom sheet up to 88% on a phone). The sidebar trigger opens all authors; a selected author filters the books on the page; the selected-author note's «មើលទាំងអស់» clears the filter. Popular-row drawer actions still show all authors or books in a grid; an author → that author's books on the page; a book → opens it. The rows no longer expand in place («បង្រួម» gone). |
| Paid Library access / KHQR payments — `frontend/public/marketplace/index.html` Admin panel `data-admin-panel="library-payments"`, chat-style `#adminDrawer.admin-chat-drawer`, `#bookAccessAdminOpen`, `#bookAccessType`, `[data-book-access-pick]`; `app.js` `switchAdminPanel()`, `syncBookAccessOptions()`, `bindBookDrawer()`; `library-payment.js` `openLibraryAdminSettingsDrawer()`, `closeLibraryAdminSettingsDrawer()`, `setLibraryAdminTab()`, `renderPaymentRequestList()`, `renderPaymentRequestDetail()`, `openPaymentAdmin()`; `style.css` `.admin-chat-drawer`, `.admin-chat-layout`, `.admin-chat-list-col`, `.admin-chat-detail-col`; `backend/library.js` payment settings, request submission, `GET /api/library/my-access`; SQL RPCs `library_update_payment_settings()`, `library_approve_payment()`, `library_has_book_access()`, `library_add_calendar_months()`; migration `supabase/migrations/20261216150000_library_paid_access_khqr.sql`; SQL checks `supabase/tests/library_paid_access_dates.sql` | Library Admin opens from the book Free/Paid area or the Admin dashboard Library entry in a right-side Drawer that reuses the Book Upload drawer shell: same 520px desktop width, full-height edge alignment, header spacing, close control, backdrop and slide motion; phone uses the same full-screen drawer. The drawer opens to a four-tab Admin menu (payment requests, books and users — books/users marked for the next phase — and KHQR settings); selecting a request or settings tab switches to its detail view with «← បញ្ជី» to return. Request APIs and approve/reject actions remain unchanged. Payment requests use the existing payment-request API; selecting one shows its details and the existing approve/reject actions. The Admin panel is temporarily moved into the Drawer and restored to its original Admin-page location on close. Free/Paid buttons sync with the native access value and show/hide book price fields. Buyer payment / history / support drawers remain separate. `library-payment.js` `requestBookOpen()` checks the signed-in buyer's `/api/library/my-access` payment list before opening the payment drawer; if the same book already has a `pending` request, it shows the translated «កំពុងរង់ចាំការពិនិត្យ» status and does not reopen the payment form. A rejected request can start a new payment flow; approved entitlement still opens the reader. Existing payment APIs, entitlements, receipt versioning and Cambodia calendar-month approvals are unchanged. Settings + audit are atomic; membership approvals serialize on the Auth user row. Migration must run before deploying the backend routes. |
| Reading progress sync (decision 2026-12-16) — `app.js` `bookProgressLoad()`, `bookProgress()`, `bookSaveProgress()`; `backend/library.js` `GET /api/library/progress`, `PUT /api/library/books/:id/progress`; `supabase/migrations/20261216130000_library_reading_progress.sql` | Guests can read but never save personal reading position. Signed-in readers save one latest position per account + book (language, reader page, percentage, updated time); opening on another device with the same account resumes there. Progress history is account-scoped; saved-book choices remain separate/local. Migration must run before deploying the backend that uses these routes. |
| Highlights («ហាយឡាយ», decision 2026-12-15) — `app.js` `bookMarksLoad()`, `bookMarksSave()` + `bookMarksFlush()` (PUT 0.7 s after drawing, one page at a time), `bookMarksPaint()` / `bookMarksSvg()`, `bookMarksRenderList()`; `index.html` `#bookMarkBtn`, `#bookMarkTools` (yellow / green / pink, eraser, `#bookMarkLevel` strength 20–75 %, «បិទហាយឡាយ»), `#bookMarksMenu` «ហាយឡាយរបស់ខ្ញុំ»; `backend/library.js` `GET /api/library/progress` (signed-in account's latest position per book), `PUT /api/library/books/:id/progress` (signed in; validates published PDF + language + page and upserts by account + book), `GET /api/library/books/:id/highlights`, `PUT /api/library/books/:id/highlights/:lang/:page` (signed in; a reader sees only their own; ≤ 200 strokes a page, ≤ 300 points a stroke, colours and 0–1 checked); `supabase/migrations/20261215200000_library_highlights.sql` (`library_highlights` user + book + lang + page → strokes jsonb, RLS on, service role only) | Scanned books have no words to select, so a highlight is a marker stroke kept in page units (0–1) and drawn as SVG over the page (one group per colour + strength, so crossing strokes do not darken); it follows zoom, screen size and the page turn. Signing in is required (not signed in: message + sign-in, leaving full screen first so the sign-in can show). Highlights show only once their page is drawn (`.book-sheet:has(> canvas) .book-marks`), fading in with it — never over the waiting page. While marking, the mouse pointer is never hidden: it is a round tip the size of the stroke in the chosen colour and strength (eraser: an empty ring), resized with zoom (`markCursor`); the reading rule that hides the pointer skips `.marking`. While marking, one finger / the mouse draws (two fingers still zoom, ‹ › still turn) and the bar stays away. |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): PC 1366, phone 390; Colorful / Dark; Home tile → books, «ប្រលោមលោក» / «បានទុក», sheet + Back, «អាន» → reader + Back, other category and Back, direct `#library`; EN / 中文 switch |
| Tests (authors / popular) | Playwright (mocked `/api/**`) PC 1366 Colorful / phone 390 Dark: rows order by readers; sidebar «អ្នកនិពន្ធទាំងអស់» opens the existing all-authors Drawer (no dropdown), selecting an author filters books, «មើលទាំងអស់» clears the filter, phone Filter Drawer closes before the authors Drawer opens; title «…», «អាន» / «អានបន្ត» opens the reader at once and counts the read once, back button closes; Admin drawer: edit shows the author, search, pick, create with photo; EN / 中文. `library.js` routes on a local Express server with a fake Supabase: read counted once per device, draft 404, bad device 400, author create / same name / empty name, book create with `author_id`, unknown author 400; migration parsed with pglast |
| Tests (page turn, no flicker) | Animations paused at 99.9 % vs the finished page: 0 changed pixels for flip forward / back (PC two pages, phone one page) and cover close; open shows only the page-edge shadow appearing |
| Tests (page turn) | Playwright with the owner's 165-page PDF served by a mocked Range route: PC 1366 Colorful / phone 390 Dark — stand-in cover same size as the real cover, magic reveal, cover opens / closes, flip forward and back, rapid clicks (one spread left, right page), zoom 250% max and «100%», EN / 中文 («One moment…» / «请稍候…», «Original size» / «原始大小») |
| Tests (PDF) | Real `library.js` on a local Express server with in-memory Supabase / Telegram: Admin posts the owner's 165-page 1.9 MB PDF in 0.8 s (1 part) and a 55 MB PDF in 19 s (4 parts); reader on simulated 4G: tap «អាន» → first page 0.61 s (PC) / 1.04 s (phone, CPU ×4), Range requests only, ‹ › / swipe, wheel zoom + left-drag move, slider jump, Back, progress; a page in the last part of the 55 MB book; old WEBP version hidden |

### Account page («គណនី», `/account`) — function and feature records

Design rules: Sections 13.21 and 13.24 (phones).

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#view-profile .hs-acc` | Profile and `.hs-acc-nav` menu on the left; on the right the overview blocks `.hs-acc-home` (`#accLive`, `#accRecent`, `#accOrderBot`, `#accAddress`, `#accFeed`) or one section in `.acc-panel` (`#profileTabContent`). Dialogs `#profileInfoModal` and `#telegramSecurityModal` are unchanged |
| `frontend/public/marketplace/app.js` — `renderProfile()`, `renderProfileTab()`, `syncAccountSection()` | Fill the page and switch sections through `[data-profile-tab]`; `#view-profile.is-section-open` |
| `frontend/public/marketplace/app.js` — `renderAccountOverview()`, `accountLiveHtml()`, `accountOrderRow()`, `accountNoneHtml()`, `renderAccountAddress()`, `syncAccountBadges()`, `renderAccountFeed()` | Newest order on its way with four steps (`BUYER_STEPS`), recent orders, empty states, default address, menu numbers, «សម្រាប់អ្នក» |
| `frontend/public/marketplace/app.js` — delegated click handler «ការបញ្ជាទិញរបស់ខ្ញុំ» | `[data-order-filter]`, `[data-acc-go]`, Admin shortcuts `[data-acc-post]` and `[data-acc-admin]`; `#accBellBtn` (phones) opens the notices sheet in `bindEvents()` |
| `frontend/public/marketplace/houtly-signboard.js` — `[data-support-chat]` | `data-about` prefills the order in the Admin chat |
| `frontend/public/marketplace/houtly-signboard.css` — block «Account page» | All styles; the old `.acc2` blue account home was removed from `style.css` |
| Tests | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**`: customer / Admin, with and without orders, 320–1600px, both themes, three languages |

### Shop dashboard «ហាង» tab (phone app style) — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#sellerTabShop` (`.sd-si-hero` wraps cover, logo, `#sellerShopStats`, `#sellerShopKpis`; `#sellerShopFields`; `.sd-si-acts` with `[data-sd-view-shop]` / `[data-sd-share-shop]`) | «គ្រប់គ្រងហាង» → «ហាង»: one shop card (cover, logo, name, ★ rating, three numbers), «ព័ត៌មានហាង» rows, «មើលហាង» / «ចែករំលែកហាង» |
| `frontend/public/marketplace/app.js` — `renderSellerHead()` (phone `#sellerHeadShop`) | Phone header is the page title «គ្រប់គ្រងហាង» + verify link (unverified) + share + add (`[data-sd-add]`); the shop is no longer repeated above the tabs. PC sidebar `#sellerSideShop` unchanged |
| `app.js` — `renderSellerShopFields()`, `SHOP_FIELDS`, `state.sellerShopKpi` (set in `renderSeller()` from `/api/vendor/overview`) | Renders name/meta (`.sd-si-statline` on PC, `.sd-si-rate` on phone), KPI tiles and one row per field with `[data-si-edit]` (whole row opens the editor; ✏️ stays on PC; the name row shows on PC only while editing). Keyboard Enter/Space on a row; save via `saveSellerShopProfile()` → `PATCH /api/vendor/profile` (unchanged) |
| `app.js` — seller dashboard click handler (`#sellerShareShop, [data-sd-share-shop]`, `#sellerViewShop, [data-sd-view-shop]`) | Share sheet / open own storefront |
| `frontend/public/marketplace/style.css` — block ««គ្រប់គ្រងហាង» → «ហាង» (phone)» at the end | ≤760px card layout, tap rows, outline action buttons, hides the site footer on `#view-seller` (`body:has(#view-seller.active) > footer`); ≥761px only hides the phone-only parts. No `!important` |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): phone 390, PC 1366; Colorful / Dark; row edit + cancel, PC name ✏️; unverified shop «ការប្រកាស» tab; EN / 中文 switch |

### Phone home (≤640px): blocks without boxes, hiding header row — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `syncHomeHeader(instant)` + scroll listener (just before «ត្រឡប់ទៅខាងលើ») | Home on phone: scrolling past 60px adds `is-compact` to `body > header.hd` (logo `.site-brand-lockup` and `.hd-actions` language/theme fade out; header slides up by `--hd-hide` so only the search box stays); removed only at ≤2px (top). Called by the scroll listener and by `showView()` (instant, so Back restores without animation); off on other views and above 640px |
| `frontend/public/marketplace/index.html` — `body > header.hd .hd-actions` | Class on the right-side header group (language, theme, …) used by the compact header |
| `frontend/public/marketplace/style.css` — block «Phone home: blocks without boxes…» at the end | ≤640px: 8px sides (`.home-top-sections`, `.home-layout-shell`); categories, deals and property without background/border, one thin line between them; swipe rows (`#homeDeals`, `#homePropertyList`) run to the right edge; compact-header transform/opacity (reduced motion: no transition). Old `!important` paddings/margins for `.home-categories-card`, `.home-jobs-panel`, `#homeJobsList` removed at source (tablet/PC computed styles verified unchanged) |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): phone 390 Colorful / Dark (scroll 30 → 400 → 30 → 3 → 0, product → Back keeps compact at the same position, no sideways scroll), tablet 800 and PC 1366 computed styles identical to `main`; EN / 中文 |

## 13.5 Next.js routes and shared React components

**App Router:** frontend/src/app/

| File | Route / purpose |
|---|---|
| page.tsx + next.config.mjs | `/` serves the Marketplace SPA; legacy `/marketplace`, `/marketplace/index.html`, and `/marketplace.html` redirect to `/`; clean route prefixes rewrite to the SPA |
| layout.tsx | Root HTML/body layout and default metadata |
| globals.css | Global Next.js styles |
| dashboard/page.tsx | /dashboard/ — authenticated buyer/vendor/admin dashboard; embeds Product Studio for Admin |
| product-studio/page.tsx | /product-studio/ — standalone Product Studio |
| product-studio/embed/page.tsx | Embedded Product Studio |
| product-studio/product-studio.module.css | Product Studio styles |
| website/page.tsx | /website/ — Website Builder product landing page |
| website/demo/page.tsx | /website/demo/ — Website Builder preparation/demo page |

**Shared components:** frontend/src/components/

| File | Responsibility |
|---|---|
| product-landing.tsx | Shared product landing/demo presentation used by Website Builder |
| product-landing.module.css | Product landing/demo styles |
| product-studio-panel.tsx | Product Studio upload/list/status/demo/version/rollback UI |

**Shared libraries:** frontend/src/lib/

| File | Responsibility |
|---|---|
| platform-config.ts | Brand name/tagline and product route registry; relative paths keep domain changes centralized |
| site-locale.ts | Next.js locale preference and dashboard translation helpers |
| supabase.ts | Singleton Supabase browser client using public URL/anon-key environment variables |

**Frontend config:** frontend/package.json, next.config.mjs, postcss.config.mjs, tsconfig.json, next-env.d.ts and .env.example.

## 13.6 Product Studio and Website Builder

### Product Studio

| Path | Responsibility |
|---|---|
| frontend/src/app/product-studio/page.tsx | Standalone Product Studio route |
| frontend/src/app/product-studio/embed/page.tsx | Embedded Product Studio route |
| frontend/src/app/product-studio/product-studio.module.css | Product Studio styles |
| frontend/src/components/product-studio-panel.tsx | Upload, classification, status, validation runs, demo/version and rollback UI |
| backend/product-studio.js | Authenticated Product Studio list/upload/rollback API and GitHub integration |
| .github/workflows/product-studio-validate.yml | Repository-dispatch ZIP validation; must not execute imported code |
| frontend/src/app/dashboard/page.tsx | Admin dashboard tab embeds Product Studio |

Product Studio is shared across product types, not POS-only. Follow Section 10 for ZIP safety, original UI preservation, isolated versions/demos and approval rules.

### Website Builder

| Path | Responsibility |
|---|---|
| frontend/src/app/website/page.tsx | Website Builder landing route |
| frontend/src/app/website/demo/page.tsx | Website Builder demo/preparation route |
| frontend/src/components/product-landing.tsx | Shared landing/demo component |
| frontend/src/components/product-landing.module.css | Landing/demo styles |
| frontend/src/lib/platform-config.ts | Website product name, description and route values |

**Current limitation at verified snapshot:** Website Builder is a product landing/preparation scaffold. Its demo copy says interactive testing is not enabled yet. Do not describe it as a completed website editor unless later implementation is inspected and verified.

## 13.7 Backend — Express server and feature modules

**Main entry:** backend/server.js

server.js is the Express + Next.js integration point. It initializes middleware, shared Supabase/auth helpers, Telegram/media helpers, core Marketplace APIs and registers feature modules. At the verified snapshot it had 5,179 lines and 125 direct app.get/post/put/patch/delete route declarations. Search the current route declaration rather than duplicating a route in another module.

| File | Responsibility |
|---|---|
| server.js | Server bootstrap, shared middleware, auth/admin/vendor helpers, Telegram media upload/proxy, core Marketplace APIs, Next.js integration and module registration |
| account-home.js | Buyer account home, saved delivery addresses and followed shops; /api/me/addresses, /api/me/follows, /api/me/account-home |
| inventory.js | Private shop stock locations/items/levels/movements/history/transfers/team/invites; /api/inventory/* |
| moderation.js | Admin moderation search/reports/delete/unblock and user notices; /api/admin/moderation/* and /api/me/notices* |
| my-posts.js | Removed from backend source; `/api/my-posts*` is not registered. Historical tables/data/migrations are retained |
| post-bot.js | Separate Telegram bot for Admin posting only; `GET /api/admin/post-bot`, `POST /api/post-bot/webhook` (Section 13.20) |
| order-bot.js | Separate Telegram order-notification bot linking/preferences/webhook; /api/me/order-bot* and /api/order-bot/webhook |
| product-studio.js | Product Studio list/upload/rollback API; /api/admin/product-studio* |
| seller-chat.js | Removed from backend source; `/api/seller-chat/*` is not registered. Historical conversations/data/migrations/media are retained |
| shopping-assistant.js | Rate-limited assistant chat endpoint; /api/assistant/chat; model endpoint/config is environment-driven |
| support-chat.js | User/Admin support conversations, messages and archives; /api/chat* and /api/admin/chats* |

### Other feature API families

| Module | Endpoint family |
|---|---|
| Inventory | /api/inventory/* — locations, items, movements, levels, history, transfers, lookup, team and invitations |
| Seller chat | Retired from Houtly runtime; legacy tables/migrations/source retained without active API registration |
| Support chat | /api/chat* and /api/admin/chats* — support messages, archives and Admin conversations |
| Product Studio | /api/admin/product-studio, /api/admin/product-studio/upload, /api/admin/product-studio/:id/rollback |
| Moderation | /api/admin/moderation/* and /api/me/notices* |
| Owner posts | Retired from Houtly runtime; legacy source/data retained without active API registration |
| Buyer account | /api/me/addresses*, /api/me/follows and /api/me/account-home |
| Order bot | /api/me/order-bot* and /api/order-bot/webhook |
| Shopping assistant | /api/assistant/chat |
| Library | /api/library/books*, /api/admin/library/* (backend/library.js) |

Core Marketplace APIs (products, categories, listings, vendors, orders, offers, reviews, saved items, branding/config, Telegram account/login/media and Admin management) remain in backend/server.js. Exact route inventory changes over time; search the current declaration and inspect its middleware, handler and database objects.

Backend workspace files also include backend/package.json and backend/.env.example. The latter is a variable-name template only. Never copy real secrets into docs or commits.

## 13.8 Supabase database and migration index

**Directory:** supabase/

| Path | Responsibility |
|---|---|
| schema.sql | Schema snapshot/reference; verify freshness before treating it as migration source of truth |
| migrations/ | Ordered incremental database changes; inspect exact SQL and dependencies before database work |
| p2p_marketplace_migration.sql | Standalone P2P marketplace SQL |
| site_branding_migration.sql | Standalone site branding SQL |
| support_chat_archives.sql | Support chat archive SQL |
| telegram_account_security.sql | Telegram account security SQL |
| telegram_login_widget.sql | Telegram login widget SQL |

### Migration index at verified snapshot — 62 files

Filenames are navigation clues, not substitutes for reading SQL. Check dependencies and production state before proposing or applying any migration.

**Seller/buyer chat and seller lifecycle**
- 20261116080000_seller_buyer_chat_and_marketplace_realtime.sql
- 20261116085530_index_seller_message_sender.sql
- 20261116094240_seller_store_chat_product_cards.sql
- 20261116094337_seller_chat_optional_product_pointer.sql
- 20261116094552_seller_chat_backfill_current_product_card.sql
- 20261116110000_seller_voice_chat_preferences.sql
- 20261116143000_seller_chat_image_location.sql
- 20261116190000_product_renewal_lifecycle.sql
- 20261117130000_optional_seller_verification.sql
- 20261117130500_seller_shop_profile_fields.sql
- 20261117131500_marketplace_security_fixes.sql
- 20261117190000_vendor_media_links.sql

**Listings, community, taxonomy and location**
- 202611190001_listing_image_gallery.sql
- 20261119120000_community_photo_feed.sql
- 20261119133000_community_photo_stories.sql
- 20261119160000_unified_marketplace_listings.sql
- 20261119180000_detailed_marketplace_categories.sql
- 20261119190000_cambodia_village_locations.sql
- 20261119200000_profile_default_location.sql
- 20261119210000_listing_poster_chat.sql
- 20261119235900_unified_listing_save_reports.sql
- 20261120010000_universal_my_posts_lifecycle.sql
- 20261120120000_vendor_media_multiple_posts.sql
- 20261120130000_youtube_shorts_links.sql
- 20261120143000_vendor_youtube_shorts_caption.sql
- 20261120150000_shorts_product_showcase.sql
- 20261120_add_listing_youtube_video_url.sql

**Products, suppliers, gifts and assistant**
- 20261121090000_product_variants.sql
- 20261121100000_supplier_product_sources.sql
- 20261121100500_supplier_variant_sources.sql
- 20261121130000_checkout_product_variants.sql
- 20261121220000_add_public_shop_ids.sql
- 20261122100000_smart_product_gallery_candidates.sql
- 20261123000000_create_supplier_registry.sql
- 20261123050000_drop_unused_social_feed_tables.sql
- 20261123100000_drop_retired_social_stories.sql
- 20261123140638_product_gift_images.sql
- 20261123140858_lock_product_gift_images_to_service_role.sql
- 20261123175500_assistant_knowledge_system.sql
- 20261124010000_ananta_training_jobs.sql
- 20261124020000_ananta_telegram_sessions.sql
- 20261124030000_remove_ananta_bot.sql

**Stock, orders, account, moderation and POS**
- 20261130120000_restore_variant_stock_on_cancel.sql
- 20261201090000_stock_is_availability_flag.sql
- 20261201100000_optional_stock_quantity.sql
- 20261201120000_seller_review_images.sql
- 20261201130000_seller_chat_archive.sql
- 20261201140000_product_tags.sql
- 20261201150000_product_original_price.sql
- 20261202100000_recently_viewed.sql
- 20261202180000_job_view_count.sql
- 20261207100000_shop_follows.sql
- 20261207120000_order_bot.sql
- 20261207140000_buyer_addresses.sql
- 20261207160000_moderation.sql
- 20261208100000_seller_verification_docs_and_latin_shop_ids.sql
- 20261208120000_shop_inventory.sql
- 20261208140000_shop_team.sql
- 20261209100000_inventory_ledger_transfers.sql
- 20261209120000_pos_sales.sql
- 20261211100000_pos_settings.sql
- 20261214100000_library_books.sql
- 20261215100000_library_pdf_pages.sql
- 20261215130000_library_pdf_files.sql
- 20261215160000_library_authors_reads.sql
- 20261215200000_library_highlights.sql
- 20261216100000_library_inner_covers.sql
- 20261216120000_library_categories.sql
- 20261216130000_library_reading_progress.sql
- 20261216140000_library_category_dynamic_keys.sql
- 20261216150000_library_paid_access_khqr.sql

**Database rule:** Migrations are not applied automatically. Follow Section 8 of this Note. Never modify schema/migrations without explicit authorization for that specific database change.

## 13.9 Scripts, automation and workflows

### Root scripts

| Path | Purpose / entry point |
|---|---|
| scripts/check-i18n.mjs | Validates Marketplace translation catalog completeness; included in npm run check |
| scripts/scan-marketplace-translations.mjs | Scans Marketplace source for translation strings; npm run translation:scan |
| scripts/build-marketplace-css.mjs | Builds/generated Marketplace CSS as part of prebuild |
| scripts/ui-screenshots.mjs | Playwright UI screenshot capture used by CI |
| scripts/AUTO-SYNC.ps1 | Windows auto-sync helper |
| scripts/LIVE-GITHUB-UPDATE.ps1 | Windows live GitHub update helper |
| scripts/ONE-WINDOW-CONTROLLER.ps1 | Windows one-window controller helper |
| scripts/UPDATE-FROM-GITHUB.ps1 | Windows update-from-GitHub helper |

Inspect PowerShell scripts before execution; they may change local files or Git state.

### GitHub Actions

| Workflow | Trigger / purpose |
|---|---|
| .github/workflows/ci.yml | Push/PR CI: npm install, npm run check, Next.js build, browser install and PC/mobile Light/Dark screenshots |
| .github/workflows/product-studio-validate.yml | Repository-dispatch ZIP validation; validates archive safety and metadata without executing imported code |
| .github/workflows/build-android-apk.yml | Manual or relevant-main-path Android debug APK build using Capacitor |

### Capacitor wrapper

| Path | Responsibility |
|---|---|
| capacitor.config.json | Capacitor app ID/name/web directory configuration |
| capacitor-web/index.html | Minimal app launch shell |
| capacitor-web/offline.html | Offline/connection error page |
| .github/workflows/build-android-apk.yml | Generates/syncs Android project and builds debug APK |

## 13.10 Docs and static assets

| Path | Responsibility |
|---|---|
| docs/platform-product-architecture.md | Marketplace/Website product boundaries, route strategy and scaffold limitations |
| docs/pos-system.md | Live POS routes, API, migration dependencies and checkout rules |
| docs/gift-image-sources.md | Sources and usage notes for generic product gift fallback images |
| docs/fonts/README.md | Screenshot-only font installation notes |
| docs/fonts/Kantumruy_Pro/ | Kantumruy Pro font files and OFL license |
| docs/fonts/Metal/ | Metal font and OFL license |
| docs/fonts/Suwannaphum/ | Suwannaphum font files and OFL license |

The fonts under docs/fonts/ are documented as screenshot/test assets, not website runtime fonts.

## 13.11 Commands and checks

Run from repository root unless stated otherwise.

| Command | What it does |
|---|---|
| npm install | Installs root npm workspaces |
| npm run check | JavaScript syntax checks for backend and selected Marketplace files, then translation completeness validation |
| npm run build | Runs frontend Next.js production build; root prebuild runs Marketplace CSS build first |
| npm run translation:scan | Runs Marketplace translation scanner |
| npm run dev --workspace frontend | Starts Next.js frontend development server |
| npm run dev --workspace backend | Starts Express backend in watch mode |
| npm start | Starts backend/server.js |
| python3 -m http.server 8765 --directory frontend/public | Serves public static assets for browser testing, per project test guidance |

Exact command behavior is defined by the current root/workspace package.json files. Never report a check as passed unless it was actually run and its result inspected.

## 13.12 Safe feature-change trace

Before changing a feature, trace all relevant layers:

1. Entry point: URL, HTML view ID, React route or user action.
2. UI: component/function that renders the view and handles the interaction.
3. Styles: owning CSS/module file, theme variables and mobile overrides.
4. Language: all user-visible strings and translation catalog entries.
5. API: exact endpoint and registration location; identify auth, role and shop-scope middleware.
6. Backend: handler/module, validation, Telegram/media helper or business logic.
7. Database: table, RLS policy, RPC and migration dependencies.
8. Tests: existing syntax/i18n/build/browser tests and relevant regression checks.
9. Impact review: shared components, other routes, both themes, phone/PC and legacy demo behavior.

Do not change a similarly named file until the actual route and call chain prove it owns the behavior. A feature may span several files and layers.

## 13.13 Navigation index maintenance rules

### Function and feature location records

- Whenever a new feature, module, component, API handler, shared/reusable function, or important entry point is created, add its verified location to this navigation index in the **same PR** as the implementation.
- Record the exact repository-relative file path and the actual exported symbol, component name, function name, route, or handler name. A file path without the symbol/entry point is not sufficient when the file contains multiple functions.
- For each record, briefly state: (1) purpose/responsibility, (2) where it is called or how users reach it, and (3) important related files or dependencies. For features spanning layers, include the UI, styles, translations, API/backend, database migration/RPC, and relevant tests where applicable.
- Document new shared/reusable functions and functions that serve as feature entry points or important business logic. Small private helper functions used only inside one file may be grouped under that file's responsibility instead of creating a separate index row for every trivial helper.
- Verify paths and symbol names against the implementation on the target branch before documenting them. Never guess a path, describe planned code as implemented, or list a file/symbol that does not exist.
- When a function or feature is renamed, moved, split, or removed, update its record in the same PR. Remove obsolete locations only after confirming the old path/symbol is no longer active; identify intentionally retained legacy code as legacy.
- Keep records concise and navigational; put detailed design/behavior documentation in the appropriate feature document when needed, and link to it from this index.
- Suggested record format: `| `path/to/file` — `functionName()` | Purpose; caller/route; important related files and tests |`.

- Update this index in the same PR whenever a change adds, removes, renames or materially relocates a route, module, API family, migration, workflow or important entry point.
- Keep the quick lookup and detailed file map consistent.
- For every new feature, document its user-facing route/view, UI entry file, main symbols/components, CSS, translations, API/backend module, database migration/RPC and tests.
- When a file has multiple responsibilities, describe only the relevant responsibility and point to the symbols/sections that prove it.
- Remove stale paths only after confirming they no longer exist on the target branch; distinguish legacy routes/assets from active routes.
- Refresh the repository tree and relevant source files from the target branch before changing this map. Do not rely on this snapshot's file counts or cached paths.
- Keep this index navigational. Detailed implementation rules and owner approvals remain in Sections 1–12 above.


## 13.14 Houtly premium accessories storefront presentation

- Public storefront direction: premium, clean, product-focused Accessories E-commerce; it is not a general marketplace, job board or social-posting platform.
- `frontend/public/marketplace/premium-store.css` is the scoped visual layer for the storefront header, accessories hero, category discovery, product cards, Houtly contact panel and responsive layout. It is loaded after the existing Marketplace styles from `frontend/public/marketplace/index.html`.
- `frontend/public/marketplace/index.html` retains the existing application entry point and runtime scripts. Its default brand subtitle is now “ហាងលក់ Accessories”; the first hero slide is presented as an Accessories Store message.
- The change is presentation-only: preserve existing Supabase authentication/API, product data, Telegram media pipeline, cart/order behavior, account/admin routes, Dark/Colorful themes and Khmer/English/Chinese language controls. No database schema, backend, credentials or deployment changes are part of this work.
- Do not merge until the user explicitly approves after reviewing the PR and checks. Deployment remains the user's responsibility.


## 13.15 Houtly signboard-inspired brand palette

- The owner requested the public website to follow the physical Houtly shop signboard: white base, pink highlight, orange-red display accents, and deep navy lettering.
- In the Colorful theme, use white (#FFFFFF) / warm-white (#FFFAFC) surfaces, pink (#E94B91) highlights, orange-red (#D93616) accents, and navy (#252C8E) brand typography. Keep supporting tints light and borders subtle.
- The Dark theme remains available and must retain its existing dark palette. Do not force a theme switch or remove the user's saved theme preference.
- Keep the Accessories-only E-commerce scope, product discovery, product cards, cart, checkout, contact details and all existing interactions unchanged. This is a presentation-only brand refresh; no backend, database, API, Telegram, Supabase, or deployment changes.

## 13.16 Houtly public property scope removal

- The public Houtly storefront must not display property/rental content or controls. Keep the home-page property highlight, property category filters, property listing-type option, seller property-post tab, property creation option, and property-post form out of the rendered public UI.
- Legacy property source code, API routes, database tables, migrations, and stored records are retained for compatibility and are not deleted or modified by this storefront-only change.
- Legacy direct property-detail URLs should safely return to the Houtly home page rather than expose property listings.
- Keep the public storefront focused on Accessories E-commerce. Do not reintroduce property/rental navigation or sections without a new explicit owner request.

## 13.17 Owner decision — retire POS and Jobs (2026-12-18)

- POS is retired from Houtly's active product surface and runtime: no POS demo, terminal, settings route, POS frontend assets/components, POS backend module/API registration, POS demo-card endpoints, Product Studio POS category, or POS system-sale demo card.
- POS sales/settings database tables and migration files remain as historical data/schema. Do not DROP tables, delete POS sales/settings records, apply or alter POS migrations as part of this removal, or touch the independent Inventory module.
- Product Studio remains available for Website, Stock Management, and Other. Existing historical registry records categorized as POS remain stored but are hidden from active UI; new POS-category uploads are rejected.
- Jobs browsing, homepage/Careers blocks, category and search filters, posting form, Seller Jobs tab, owner My Posts integration, public saved/recently-viewed integration, public Jobs create/view APIs, and unified public Jobs feed are retired.
- Existing `jobs` rows, migrations, moderation/report records, and Telegram media are retained. Do not DROP the Jobs table or purge Job rows/media. Automatic Jobs expiry cleanup that deletes rows and Telegram images is disabled.
- Legacy `/pos/*` routes no longer resolve. Legacy Jobs hashes and detail URLs return to Houtly Home.
- Inventory remains separate and active. Do not remove `backend/inventory.js`, inventory APIs, inventory tables, or Stock Management as part of POS removal.
- Historical Jobs reports and moderation records remain available to Admin for data review; they are not a public Jobs feature.
- This decision supersedes earlier POS demo, POS checkout, POS settings, POS Product Studio, and Jobs-card requirements above. This is feature retirement, not database erasure.


## 13.18 Owner decision — single-store Houtly E-commerce (2026-12-18)

- Houtly is a **single-store E-commerce website**, not a multi-vendor Marketplace.
- Public users may register/sign in only as customers. Do not expose seller-role selection, seller registration, create-shop flows, seller dashboards, or seller application/verification UI.
- Only the official Houtly Admin account may publish, edit, delete, or manage product images. Keep the existing official Houtly vendor record/product ownership compatibility where required by the current schema and APIs; do not let customers create vendor records.
- New book publishing is retired from Houtly's active posting flow: remove the Book choice from the post-type chooser and block creation of new book drafts. Preserve the existing PDF reader, book records, stored files, tables, and migrations unchanged; this retirement is not permission to delete historical book data or modify the protected reader.
- Retire public non-commerce posting/listing surfaces such as property, jobs, community posts and stories. Public discovery, saved items and recently viewed should be product-only.
- Preserve customer authentication, customer profile, Accessories product discovery, cart, checkout, orders, Admin product management, Telegram product media, and the independent Inventory implementation unless the owner separately changes scope.
- This is a feature-scope retirement, **not permission to erase historical data**. Keep legacy seller/vendor records, old listing rows, reports, Telegram media, tables and migrations unless the owner gives separate explicit authorization after a data-impact review. Do not drop database tables as part of this frontend/backend change.
- Buyer-to-seller messaging (`/api/seller-chat/*`) and owner My Posts (`/api/my-posts*`) are removed from the active Houtly codebase, including their backend source modules. Their database tables, migrations, conversations, reports and media remain retained; no historical data is deleted. Dormant legacy frontend helpers/hidden markup are retained temporarily where removing them without a full DOM/event dependency audit could break startup. The separate customer-to-Admin Support Chat (`/api/chat*`, `/api/admin/chats*`) remains active.
- Hide buyer-to-seller chat entry points on customer profile, mobile navigation, product details and legacy storefront headers. Customer checkout, order support and Admin support chat remain separate.
- For the approved implementation, see PR #10 (branch refactor/houtly-single-store-ecommerce). No merge or deployment is implied by this decision.

## 13.19 Owner decision — signboard storefront (2026-12-21)

The owner approved the signboard storefront prototype for **frontend only** (posting through Telegram was requested later, see 13.20). Where this section differs from 13.14 or 13.15 about the header, hero or home layout, this section applies. No backend, database, API, Telegram, Supabase or deployment change is part of it.

### Design rules

- Header follows the physical shop sign: white board, pink block on the left that curves into a pink band below, HL badge and the sign lettering. Do not put the address in the header. The telephone numbers are not in the header; the footer has them (owner 2026-12-24, 13.43).
- The site sits in one centred column (max 1440px, `--hs-frame`; owner decision 2026-12-21, same width as the page-load cover `#refreshCover`) with quiet gutters; the header is not wider than the column.
- The header has one «ប្រភេទ» dropdown instead of a category row. The model finder is removed from the home page.
- Home order (replaced by 13.22): newest skins + «សាកបិត» try-on, category tiles, product shelf with tabs, contact with sketch map. The banner carousel stays in the markup with `hidden`; Admin banner records are untouched.
- Corners are rounded but restrained; large panels have a bigger bottom-left curve, like the sign. Main buttons are soft and borderless.
- Dark keeps its existing palette.
- (Removed with «សាកបិត» in 13.22.) The HL logo appeared on a laptop lid only in «សាកបិត». Normal product cards show no logo. Never draw another company's logo.
- Product photos are always real photos of finished work. The product-page demo («សាកមើល Demo») was cancelled by the owner on 2026-12-21: do not add it back, and no pattern image is stored. «សាកបិត» on the home page stays, with five built-in sample patterns.
- Customers must always be able to reach Admin chat: header, phone bar, product page and contact entry points.

### Function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/houtly-signboard.js` — `window.HoutlySignboard.syncProducts()` | Redraws newest skins from `state.products`; called by `renderProducts()` in `app.js`; markup `#hsNewList` |
| `frontend/public/marketplace/houtly-signboard.js` — `window.HoutlySignboard.renderShelfTabs()` | Tabs above the home product shelf; called by `renderProducts()` |
| `frontend/public/marketplace/houtly-signboard.js` — `laptop()`, `lensOf()` | Code-drawn laptop in perspective, used only by the skin category tile |
| `frontend/public/marketplace/houtly-chat.js` — `window.openHoutlySupportChat({ about })` | Shop chat for customers and the Admin inbox, see Section 13.25 |
| `frontend/public/marketplace/app.js` — `inferMarketplaceSubcategory()` | Accessories subcategory indexes corrected to match the current subcategory list |
| `frontend/public/marketplace/app.js` — `supportChatLauncher` | Retired buyer-to-seller floating button; now always hidden |
| Tests | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**`: PC/phone/tablet, three languages, both themes |

## 13.20 Owner decision — two post kinds and posting through Telegram (2026-12-21)

- Admin posts are either **ផលិតផល** (product) or **ស្កុត** (computer skin). A skin has a fixed category and subcategory, so its form hides category, location, condition and tags. Both kinds are ordinary `products` rows; no new table or column.
- The owner asked for posting through Telegram with its **own new bot** (the Post Bot), not the Order Bot and not the upload/login bot. Never reuse another bot's token: one bot has one webhook, and the server turns the Post Bot off if the token is shared.
- The bot recognises the Admin by the Telegram ID already linked to the Houtly account (`profiles.telegram_id`); only `isAdmin()` can post, checked on every message and again on publish. The upload bot still stores the photos.
- Bot flow: photos (1–10) → kind → product type → name → price in USD → price before the discount or skip (owner 2026-12-24; must be higher, saved as `original_price`) → description or skip → summary → «ផុស». A caption may hold name, price, old price and description on separate lines; with a price in it nothing more is asked. While publishing, the summary message turns into a progress bar with the photo count, then into «បានផុសរួច» or the error with «សាកម្ដងទៀត» (`progress()`). The summary carries the main photo (owner 2026-12-24) and is the only message that stays: `tidy()` deletes questions and answers once the summary shows, and the Admin's own photos once the post is on the website. After a cancel the photos stay. «➕ ផុសបន្ថែម» is under every posted card. Commands: `/post`, `/cancel`.
- Nothing is published before the Admin presses «ផុស». Photos go through `uploadToTelegram()` like website photos. If a step fails, the new product row and stored photos are removed.
- Drafts live in server memory for 30 minutes; a restart loses them. This assumes one backend instance.
- No migration. One new environment variable: `POST_BOT_TOKEN`. The webhook secret is derived from the token. `PUBLIC_APP_URL` sets the webhook at start; without it, the first Admin who opens the post chooser sets it.

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `renderProductForm(product, kind)` | Product form; `kind` is `product` or `skin`, stored in `#productFormModal[data-kind]`; each kind has its own draft; fields hidden for skins carry `data-not-skin` |
| `frontend/public/marketplace/app.js` — `openListingTypeChooser()`, `#postViaTelegram` | Chooser with both kinds; the Telegram row shows only when the Post Bot is configured; it opens the bot, or the account's Telegram linking when not linked yet |
| `backend/post-bot.js` — `registerPostBotRoutes()`, `createTelegramPosting()` (`onMessage()`, `onCallback()`), `parsePrice()`, `parseCaption()` | Bot setup, webhook and conversation; its product type list must match `MARKETPLACE_TAXONOMY.computer_accessories.subs` |
| `backend/server.js` — `publishBotProduct()`, `adminStore()` | Publishes the bot post; `adminStore()` is shared with `POST /api/products` |
| Tests | `npm run check`; real server with fake Telegram and Supabase responses: album, caption, wrong price, double tap, failure and retry, customer refused |

## 13.21 Owner decision — account page (2026-12-21)

- The owner approved the account page prototype: no blue band; the shop's white, pink and navy like the rest of the storefront.
- PC: profile and menu on the left, content on the right. Phone: profile, newest order, a three-column icon menu, then the rest; each section opens as its own page with «←».
- The newest order on its way comes first, with the steps បានបញ្ជាទិញ → កំពុងរៀបចំ → កំពុងដឹក → បានទទួល and «សួរ Admin».
- Single store: do not show «បើកហាងលក់», «ហាងតាមដាន», «ប្រកាសរបស់ខ្ញុំ» or «ហាងរបស់ខ្ញុំ» on this page. Their data and code stay.
- Admin sees shortcuts: post a skin, post a product, stock (when available) and the Admin panel.
- Frontend only; it uses the existing account, order, address, saved and Order Bot APIs.
- 2026-12-21: in the Dark theme the header is plain (no sign edge or pink/blue band, one thin bottom line); the light theme keeps the sign. On PC the language button is an icon like the other header buttons.

## 13.24 Owner decision — phone account page, drawers and footer (2026-12-23)

Approved from a live demo («អនុញ្ញាត»). Where this section differs from 13.21, 13.22 or 13.23, this section applies.

- **Account page on phones (≤767px):** one profile row (language and light / dark are icons beside «កែ»), then one surface with a 3 × 3 icon grid: បញ្ជាទិញ, រក្សាទុក, បានមើល, អាសយដ្ឋាន, ត្រូវវាយតម្លៃ, ការជូនដំណឹង, Telegram, សុវត្ថិភាព, ចាកចេញ. Blocks are 6px apart with 8px corners on `--hs-soft`. The Admin has one row of four (notices, Telegram, security, log out) under the shop tools. «ឆាតជាមួយ Admin» is only in the bottom bar.
- **Drawer:** each item opens from the bottom edge over the page (square corners), not as its own page. One `<dialog id="accSheet">`: `openAccSheet()`, `closeAccSheet()`, `leaveAccSheet()` in `app.js`. It borrows the page's own node (`#profileTabContent`, `#accOrderBot`, `#notificationList`, `#accSecurityBody`) and puts it back on close; phone Back closes it (`overlayBackGuard()`). A dialog is in the browser's top layer, so `toast()` and `appDialog()` place themselves inside it while it is open. On PC the account page shows every section on the right, «បានមើល» and «សុវត្ថិភាព» too (`openAccPanel()`), and the header icons «រក្សាទុក» / «បានមើល» open that section there; on every other PC page they open their drawer.
- **Saved and viewed on the account page:** small rows (`accMiniHtml()`), two side by side on phones, as many as fit on PC, with cart and a red ✕; a tap opens the product. A product whose options are unknown or must be chosen opens its page instead of going in the cart.
- **Tap feedback:** in the account grid and the phone bottom bars a tap shrinks the icon a little (and tints it pink); no background square. The dark theme's pressed colour `--hs-press` is pink, not blue.
- **Empty orders:** no «មិនទាន់មានការបញ្ជាទិញ» block on the account page (phone and PC); it shows only inside «បញ្ជាទិញ».
- **«ចាកចេញ» always asks first:** `confirmLogout()` (drawer on the phone account page, `appDialog()` elsewhere).
- **Footer:** no «ហាងលក់ Accessories» and no rules link (the rules stay in sign-up and the PC account menu). Phones: sign, two numbers, Telegram / ផែនទី / Facebook with names (brand colours in the light theme, white lines in dark), then «© រក្សាសិទ្ធិដោយ ហ៊ួត លី» and the short address. PC: sign, ©, ទំព័រដើម, គណនី. The back-to-top button stays above the footer on phones.
- **Product page on phones:** no «ទីតាំង» block, the footer has it. PC keeps the «ទីតាំង» tab.
- **Shop links (backend change within this approval, no schema change):** Admin › Brand & បដា › «Link ទំនាក់ទំនងហាង» sets Telegram, map and Facebook, stored in `site_settings.site_branding.contactLinks`, sent as `contact_telegram|map|facebook` to `PATCH /api/admin/branding`, checked by `contactLink()` (https and that service's own host only) and returned in `siteBranding.contactLinks`. Never saved = the official link; empty = the icon is hidden. Used by the footer and the PC «ទីតាំង» tab (`applyContactLinks()`, `[data-foot-telegram|map|facebook]`).

## 13.25 Owner decision — shop chat in the style of 7inOne (2026-12-23)

Approved from a live demo («អនុញ្ញាត»).

- **Look:** the Telegram-like chat of 7inOne (`.tg-chat` rules in `style.css`, shared by `#sellerChatModal` and `#supportChat`) in the shop's pink. Houtly's own rules: block «Chat with the shop» in `houtly-signboard.css`.
- **One entry point:** every `[data-support-chat]` calls `window.openHoutlySupportChat({ about })` in `houtly-chat.js`. A customer gets one conversation (440px panel on PC, full screen on phones). An Admin gets the customers' inbox: list with search and unread numbers, list and conversation side by side on PC, one after the other on phones (phone Back returns to the list). The Admin panel menu has «ឆាតអតិថិជន».
- **Sending** shows the message at once (clock, then ✓); a failed message stays with «ចុចដើម្បីផ្ញើម្តងទៀត». The product or order asked about is a strip above the box and goes with the next message.
- **New messages:** an open chat asks the server every 8 s; the number on the chat buttons is refreshed every 60 s. The customer's number is read straight from `support_conversations` (own row only), because `GET /api/chat` marks messages as read.
- **Backend** (`support-chat.js`, no schema change): the unread numbers count up instead of staying at 1; the Telegram notice names «ឆាត».
- **Database:** the tables come from `supabase/support_chat_archives.sql` (not in `migrations/`); the owner ran it on 2026-12-23.
- **Text only.** Photos need a backend and database change; not decided yet. No read receipts: ✓ means sent.
- 2026-12-23: Reopening must not jump. Messages already seen stay in memory (`kept`, cleared when the account changes) and show at once while the server is checked quietly; the loading blocks appear only the first time. For the Admin the inbox returns to the list before the panel slides in (`.is-still`), so only one thing moves.
- 2026-12-23 (owner authorized this backend change): the customer's header has no words under «Houtly»; a green dot with a soft pulse on the logo shows that an Admin has the website open now. It is the real state: `GET /api/chat` answers `shop_online` from the signed-in presence in `server.js` (`isUserOnline()`), refreshed with the messages every 8 s. Never show it always on.
- 2026-12-24 (owner): the product asked about is a card (photo, name, price) in the strip and in the message; a tap closes the chat and opens the product. The message stays plain text: «ខ្ញុំចង់សួរអំពី៖ » + name, then `https://houtly.com/product/<id>`, then the question; `readAsk()` turns the first two lines into the card, so no table changed. Older messages without a link are matched by the exact name. Product data comes from the loaded list or the search, never from `/api/products/:id`, which counts a visit. Any chat button on a product page brings that product, once per product; the page's own button always does.
- 2026-12-24 (owner: «ផ្ទៃដិតពេកហើយ»): light chat surfaces in the colourful theme (own `#fff3f8`, other `#f8f7fa`), no shadows on messages, the day chip or the product strip.
- Customer photos: the inbox shows `profiles.avatar_url` when the server sends it, otherwise (or when the photo fails) the first letter.

## 13.26 Owner decision — categories run by the Admin (2026-12-23)

Approved on a demo with «អនុញ្ញាតទាំងអស់», backend change included. Admin › ទំព័រដើម › ប្រភេទ:

- **Picture:** the chosen photo shows at once with a ring, «កំពុងបញ្ជូនរូប… %» → «កំពុងរក្សាទុក…» → «រក្សាទុករូបហើយ» (only after the server stored it), or «រក្សាទុករូបមិនបាន» with «ព្យាយាមម្តងទៀត». The word Telegram is not shown. Pictures save at once; everything else saves with «រក្សាទុក».
- **Delete:** the red bin asks first. Products are never deleted: on the site they move to «ផ្សេងៗ» (`other-accessories`) by themselves (`inferMarketplaceSubcategory()`; the product keeps its own category in the database). «ផ្សេងៗ» shows by itself while it holds products, even when it was deleted. A deleted category is gone from the editor, no list of deleted ones (owner: «លុបគឺលុបហើយ»); adding the same name, or «ត្រឡប់ទៅលំនាំដើម» for a built-in one, brings it back. ✕ on the photo removes only the photo.
- **Add:** a category (slug `c-…`), types under it and types under a type. Three levels in all, no more (category › type › type).
- «ត្រឡប់ទៅលំនាំដើម» keeps the categories the Admin added.
- Storage: no new table or column. `site_settings.home_layout.categories[]` = `{ slug, label, hidden, removed?, name?, types?: [{ name, kids[] }] }`. `name` is what products save and never changes; a new name goes in `label`. No `types` = the built-in `SUBCATEGORY_TYPES`. A product keeps its type in `detail_type` as «Bluetooth» or «Bluetooth › Mechanical».
- The Telegram posting bot (`backend/post-bot.js`) still offers the built-in list only.

| Location | Purpose |
|---|---|
| `backend/server.js` — `cleanHomeLayout()`, `cleanCategoryTypes()` | Checks and stores the list |
| `backend/support-chat.js` — `shopOnline()` | Green dot of the shop chat |
| `app.js` — `applyAdminCategories()`, `subcategoryTypes()`, `subcategoryTypeKids()`, `isProductOfType()` | Puts the Admin's list into the taxonomy, the filter «ប្រភេទរង» and the post form |
| `houtly-signboard.js` — `catRow()`, `typesPanel()`, `sendPic()`, `deleteCategory()` | The editor |

## 13.22 Owner decision — home layout with banner (2026-12-21)

- Left column: the Admin banner (`#homeTopCarousel`, images from «Brand & បដា»; the old text overlay is hidden), then «ផលិតផលទើបមកដល់» (3 newest products that are not skins) and «ស្កុតទើបមកដល់» (3 newest skins). A row with nothing in it is hidden from customers.
- Right column: «ប្រភេទ» (all categories). Phones and tablets stack the columns.
- «សាកបិត» (the try-on) is removed from the home page by the owner. Do not add it back. This replaces the home order in 13.19.
- Code: `renderNewest()` / `syncProducts()` in `houtly-signboard.js`; markup `.hs-left`, `#hsNewProducts`, `#hsNewSkins`, `.hs-cats` in `index.html`.
- 2026-12-21: the round «+» post button is hidden; on PC Admin posts from «ប្រកាស» in the header (all widths) or the «+» beside each home row.
- 2026-12-21: Admin edits and deletes a product from its product page (`productAdminBarHtml()` in app.js, «កែ» opens `renderProductForm(product)`, «លុប» calls `DELETE /api/products/:id`, which archives a product that has orders). The retired shop dashboard is no longer the way to do this.
- 2026-12-21: Admin › «គ្រប់គ្រងទំនិញ» (`data-admin-panel="products"`, opens first) lists every product and skin from `GET /api/admin/products`, with tabs ទាំងអស់/ផលិតផល/ស្កុត/បានដកចេញ, search, «កែ», «លុប», «ដាក់លក់វិញ» (`PATCH /api/admin/products/:id` status active) and new-post buttons. Edit always loads the full product first (`adminEditProduct()`), so its specifications are never blanked; a product not on sale must be put back on sale before editing. The shop block (`product-seller-card` on PC, `k24-seller` on phones) is removed from the product page because Houtly is one shop; chat is an icon after the heart (`.product-chat-icon`).
- 2026-12-21 (owner authorized this backend change): Admin › «ទំព័រដើម» edits the home page: banner title/subtitle with text sizes and height (ទាប/មធ្យម/ខ្ពស់), titles and sizes of «ផលិតផលទើបមកដល់», «ស្កុតទើបមកដល់», «ប្រភេទ», and category names, order and show/hide (header menu, tiles, shelf tabs). Banner images stay in «Brand & បដា». Stored in `site_settings` key `home_layout` (no schema change) via `PUT /api/admin/home-layout` (Admin only, validated by `cleanHomeLayout()`), returned as `homeLayout` in `/api/config` and cached in localStorage `houtly.homeLayout`. A name the Admin types is shown as written in every language (`data-user-content`); an empty field keeps the translated default. Category renames affect display only, not product data. Code: section 8 of `houtly-signboard.js`; pencil buttons `[data-hs-edit-home]` beside home headings open the editor.
- 2026-12-21: The phone header «ដំឡើងកម្មវិធី» (download app) button and `pwa-install.js` are removed at the owner's request. The site can still be added to the home screen from the browser menu (manifest unchanged).
- 2026-12-21: The reload skeleton: see 13.41.
- 2026-12-21: Every page, Admin (`/admin`), Stock (`/stock`) and the seller view included, uses the same 1440px frame as the home page (the full-width exception for these views is removed at the owner's request).
- 2026-12-21: After «កែ» → «រក្សាទុក» the Admin stays where they were: on the product page it reloads with the new details (`openProduct(id, { fromHistory: true })`, no extra history step); in Admin › គ្រប់គ្រងទំនិញ the list refreshes. Only a new post made outside the Admin panel still opens the category list (`refreshAccessoriesAfterProductSave(editedId)`).
- 2026-12-21: The round badge in the header is the Admin's «Header Logo» (Brand & បដា, `siteLogoUrl`) when one is uploaded (`.site-brand-lockup.has-custom-logo`: `.hs-badge` hidden, `#siteLogoMark` shown first, round, 52px / 44px on phones); with no upload, or if it fails to load, the drawn `houtly-badge.svg` shows. The lettering image `houtly-sign.svg` is unchanged.
- 2026-12-21: The Admin's account page (`/account`) is the shop's, not a buyer's: buyer items (ការបញ្ជាទិញ, រក្សាទុក, បានមើល, អាសយដ្ឋាន, ត្រូវវាយតម្លៃ, ឆាតជាមួយ Admin) and buyer sections (`#accLive`, `#accRecent`, «ដឹកទៅ», «សម្រាប់អ្នក») carry `.hs-buyer-only` and are hidden for `body.is-site-admin`; `renderProfileTab()` sends an Admin on a buyer tab to overview. The Admin gets «គ្រប់គ្រងហាង» tools (ផុសស្កុត, ផុសផលិតផល, គ្រប់គ្រងទំនិញ, កែទំព័រដើម, ផ្ទាំងអ្នកគ្រប់គ្រង) and, on PC, the same Admin links in the side menu (`[data-acc-admin="products"|"home"|""]` opens that Admin panel). Buyers see everything as before.
- 2026-12-21: Home «ប្រភេទ» shows every category as the same small tile (the two big tiles for films and skins were removed by the owner). The dark header keeps the light header's edge and band space (not painted; a 1px inset line, not a border), so the logo and header height do not move when the theme changes; the reload skeleton header uses the same spacing.
- 2026-12-21 (replaces the plain dark header decision): the dark theme has the same pink sign edge and band as «colorful», in a deeper pink `--hs-pink: #b8396f` that sits on dark. Logo position and header height are the same in both themes.
- 2026-12-21: Dark theme is pink and grey, no blue: neutral grey surfaces (style.css), accent `#ec5f9a` / strong `#e94b91` / soft rgba(236,95,154,.14), header sign `#b8396f`; stock pages follow the same pink (overrides at the end of houtly-signboard.css).
- 2026-12-21: Product page has no buyer safety tips and no map/location block (phone `k24DetailHtml({ noSafety: true, locationHtml: '' })`, PC no `renderProductDetailLocation()`); other listing types keep them. Phone product bottom bar has the home menu bar's form: flat bar on the page colour with a top line, icon over a 12px label (ទំព័រដើម, ដាក់កន្ត្រក, ឆាត; contact-only: ហៅ, ឆាត) as `.k24-tab`, and one filled pink «ទិញឥឡូវនេះ» (`.k24-bar-buy`).
- 2026-12-21: Phone header (≤767px) is one row inside the pink sign: logo, then language, theme and, on the far right, the «ស្វែងរក» icon (`#hsSearchToggle`). Tapping the icon opens the search box below the sign (`header.hd.is-search-open`, focus moves to the input, Escape closes and returns focus); the pink never runs under the search box (`--hs-row`). Phone search box: soft filled field, no left magnifier, one pink search icon with no background (`#searchBtn.hs-search-go`, not `.brand-gradient`; the old !important header rule skips it). PC search is unchanged.
- 2026-12-21: Theme button labels are «ងងឹត» (in the light theme) and «ភ្លឺ» (in the dark theme); aria-label «ប្ដូរទៅងងឹត» / «ប្ដូរទៅភ្លឺ».
- 2026-12-21: Home on PC (≥768px) has no side gaps inside the 1440px frame (`#view-home .hs-home.shell` full width). Category tiles are bigger: 92px drawings, 15px names on up to two lines (two-line height kept so rows line up).
- 2026-12-21: Banner has four equal corners (18px PC, 14px phone). The home «ប្រភេទ» panel is light and see-through (`color-mix(var(--hs-tint) 45%, transparent)`). The phone header no longer hides while scrolling (`syncHomeHeader()` only removes `is-compact`): with the search behind an icon, hiding left an empty pink sign.
- 2026-12-21 (replaces «no side gaps»): the home content on PC keeps 24px space on each side inside the 1440px frame; flush to the edge looked too tight (owner).
- 2026-12-21 (owner authorized this backend change): Admin › ទំព័រដើម › ប្រភេទ can change or remove each sub-category's picture (📷 / ✕). Stored like main category pictures (Telegram + `site_settings.category_images`, no schema change) under key `sub:<slug>`; `isCategoryImageKey()` in server.js accepts the main keys and `sub:[a-z0-9-]{1,60}`. The picture replaces the drawing on the home tiles, the header «ប្រភេទ» menu and the editor; with none, the drawing shows.
- 2026-12-21 (within the owner-authorized home_layout feature): «ទំនិញក្នុងហាង» title (`#hsShelfTitle`) is editable with size like the other section titles (`sections.shelf`, backend `cleanHomeLayout()` accepts `shelf`), with a pencil for Admin. Shelf tabs are chips (selected = filled pink). Home product grid: 5 a row from 1024px up to 1536px (14" laptops), 6 a row above 1536px; `PRODUCT_PAGE_SIZE` 30 so rows stay full; scrolling down keeps loading more automatically (existing `initProductInfiniteScroll()`).
- 2026-12-21: Every page load (first visit too) shows the page skeleton (`html.document-refresh`) until the page is ready; on a first visit the splash sits on top and fades into the skeleton, so there is no blank white page between splash and content. Reloads (`html.is-reload`) skip the splash as before.
- 2026-12-21 (owner authorized this backend change): Admin may set the photo order (`PATCH /api/products/:id/images/order`) and delete photos (`DELETE /api/products/:id/images/:imageId`) of any product, like uploads; before, both needed the Admin's own vendor and `vendor_id` match, so products posted by the Telegram bot or without that vendor failed with «ផលិតផលបានរក្សាទុកហើយ ប៉ុន្តែមានបញ្ហាពេលបង្ហោះ ឬរៀបចំរូបភាព». That warning now also shows the server's reason in brackets.
- 2026-12-21: Admin menu (PC side menu and phone tabs) has only: ហាង › គ្រប់គ្រងទំនិញ; ប្រព័ន្ធ › ស្ថានភាពប្រព័ន្ធ; គេហទំព័រ › ទំព័រដើម, Brand & បដា, Watermark រូបភាព. Removed at the owner's request: ពិនិត្យការផុស, ពាក្យស្នើសុំអ្នកលក់, ហាងផ្លូវការ, ការណែនាំសុវត្ថិភាព, គ្រប់គ្រង KHQR និងការទូទាត់ (panels stay in the page but unreachable; `switchAdminPanel()` sends those keys to products).
- 2026-12-22: Admin «Watermark រូបភាព» settings are shown directly in the panel (no popup, `#imageWatermarkModal` removed; only «រក្សាទុក Watermark» button). Preview redraws with a ResizeObserver; text required and size 8–96; busy state on save; when off the fields dim and are disabled; arrow keys move the watermark; leaving the panel with unsaved edits asks with `appDialog`. `.app-dialog-heading` colours use theme variables (title was white on white in the light theme).
- 2026-12-22: Post form «ផុសផលិតផលថ្មី» cleaned up (owner): (1) no «ទីតាំងផលិតផល» picker and no «កំណត់ទីតាំងនេះជាលំនាំដើម» — Houtly is one shop; `#productLocation` stays a hidden «ភ្នំពេញ», new products send province code 12, an edit keeps the saved codes from `product.listing_details`; (2) no «Google Maps តំណ» (the optional part is now «វីដេអូ YouTube»; saving an edit drops an old `google_map_url` spec); (3) «រូបភាពផលិតផល» is the first section; (4) one stock box «ចំនួនស្តុក»: empty = in stock, 0 = out of stock, a number = that count (the `#productStock` select is hidden and follows the box; an out-of-stock product without a count opens with 0). «ស្ថានភាព» unchanged. No backend change. Same day «border ច្រើនពេក» → «គួរមើលទៅដូចបញ្ជី» → «មិនគួរមានផ្ទៃ»: the form is a plain list — no filled groups and no field boxes; each field is a row (name left 170px / 112px on phone, value right) split by a hairline; descriptions, tags and the video link put the name above; a field shows a soft accent ring only while in use; tag chips keep their soft fill; only the modal frame, header line and save-bar line remain (block «Post form as a list» at the end of `style.css`).
- 2026-12-22: Category page left column cleaned up (owner «មើលទៅរញ៉េរញ៉ៃណាស់», demo approved with «អនុញ្ញាត»): no divider lines between groups (18px space), small muted headings, the chosen «ប្រភេទរង» row is a soft accent pill (no left bar), counts in small round chips. The old `#categorySubFilter .category-sub-link` `!important` rules were retired and the site-wide `.store-filter-link.active` bar skips these rows. «ប្រភេទតម្លៃ» (Free / Pay) and the «ទីតាំង» filter are hidden — Houtly is one shop that sells everything. Block «Category sidebar: clean list» at the end of `style.css`.
- 2026-12-22: Category page left column cleaned up (owner «មើលទៅរញ៉េរញ៉ៃណាស់», demo approved): no divider lines between groups (18px space), small muted headings, chosen «ប្រភេទរង» row = soft accent pill (no left bar), counts in small round chips; the «ប្រភេទតម្លៃ» (Free / Pay) group and the «ទីតាំង» filter are hidden (one shop that sells). The old `#categorySubFilter .category-sub-link` `!important` rules were retired; site-wide `.store-filter-link.active` bar skips these rows. Block «Category sidebar: clean list» at the end of `style.css`.
- 2026-12-21: Avatar menu: the Admin has no «គណនីរបស់ខ្ញុំ» (`#profileMenu [data-action="profile"].hs-buyer-only` hidden for `body.is-site-admin`); buyers keep it.
- 2026-12-21 (owner's reference picture): Home on PC (≥768px): banner and a compact «ប្រភេទផលិតផល» panel side by side (`.hs-left` is `display: contents`), the panel shows 6 category cards (3 × 2, soft tint) with «មើលទាំងអស់ →»; the rest stay in the header menu and the category page. «ផលិតផលទើបមកដល់» and «ស្កុតទើបមកដល់» run full width with up to 6 store cards (5 on screens up to 1536px): bordered card, heart on the photo, name, red price, pink «បញ្ចូលកន្ត្រក» pill (`[data-hs-cart]`: adds to cart, or opens the product page when it has options). Section titles have a pink bar; «មើលទាំងអស់ →» is a soft pink pill. Default category title is «ប្រភេទផលិតផល».
- 2026-12-21 (owner's reference picture, PC only ≥768px): Home store cards: no cart pill; a round cart icon sits in the price row (`.hs-cart-icon[data-hs-cart]`). Product page: info in a bordered panel; home-icon crumbs; big red price with old price and a pink discount pill; green «មានស្តុក»; «ចំនួន» stepper (`[data-product-qty]`, capped by stock or 99; `addToCart(p, { quantity })`, buy with more than one goes through `openCheckoutForItems`); filled pink «បញ្ចូលកន្ត្រក», outlined «ទិញឥឡូវនេះ» (zap), heart and chat icons; trust row «សុវត្ថិភាព ការទិញ / ដឹកជញ្ជូនលឿន ទូទាំងប្រទេស / ជំនួយអតិថិជន 010 33 33 38» (owner to confirm the delivery claim). Under the photos: tabs «ព័ត៌មានទំនិញ» (specs, description, warranty) and «ការវាយតម្លៃ» (`[data-product-tab]`), plus a promo card «គ្រឿងបន្លាស់កុំព្យូទ័រ» to the accessories page. Phone product page unchanged. Dark prices on the product page are pink (removed `.product-facts-price` from the old green !important dark price rule).
- 2026-12-21: The PC product page has no «រាយការណ៍ / ចែករំលែក / កូដ» row under the description.
- 2026-12-21: PC product page has three tabs: «ព័ត៌មានទំនិញ» (specs), «ការពិពណ៌នា» (description and warranty), «ការវាយតម្លៃ» (reviews).
- 2026-12-21: Admin edit mode: a «កែប្រែ» switch in the avatar menu under «អ្នកគ្រប់គ្រង» (`#hsEditToggle`) and in the account page «គ្រប់គ្រងហាង» tools for phones (`.hs-acc-editmode`); both `[data-hs-edit-toggle]` role=switch, Admin only. Off by default (saved in localStorage `houtly.editMode`): on home, product and category pages the Admin sees what buyers see. On (`body.hs-edit-on`): `.hs-admin-only` pencils and «ផុស» links, banner photo tools, product «កែ / លុប» bar and the header «ប្រកាស» show. The account page and the Admin panel always keep their tools.
- 2026-12-22: Action feedback v2 (owner «ការរចនាប្រតិកម្មមិនទាន់ទំនើប», demo approved «អនុញ្ញាត»; same in 7inOne and Houtly): busy = the label fades and a thin gradient arc spins in the button's own colour (width stays); done = a green disc pops in and its white ✓ draws itself with a soft green ring, and the table/list row the button sits in (`tr`, `[data-ux-row]`, `.inv-row`) glows green and fades (`uxDone` calls `uxFlash`); failed = short shake with a red tint. `toast()` stacks up to 3 (newest on top) instead of replacing, has a coloured icon disc, a 2.5px countdown bar (3.2s, errors 4.8s) that pauses on hover, a light spring in (from the right on PC) and slides out; reduced motion: no animation, timed close. Block «Action feedback v2» at the end of `style.css`.
- 2026-12-22: Splash (owner's logo files): from the first frame, with no cache too, it shows the owner's HL logo (`icons/houtly-logo.webp`) with the shop lettering «ហ៊ួត លី / HOUT LY / 發利» below it (`icons/houtly-sign.svg`, dark theme `houtly-sign-dark.svg`); before, the letter «P» and plain «Houtly» showed. A logo uploaded in Brand & បដា still replaces the logo. Plain title text is used instead of the lettering when the Admin sets another splash title, colour or background picture (`houtlySplashUsesSign()` in `index.html`, used by `renderAppSplashScreen()` and the Admin preview; `DEFAULT_BRAND_LOGO` in app.js).

## 13.23 Owner decision — one product card, category pages and filters (2026-12-22)

Approved from a live demo («អនុញ្ញាត»). Frontend only. Where this section differs from 13.19 or 13.22, this section applies.

- **Product card:** one card everywhere (home rows, «ទំនិញក្នុងហាង», category, search, «ទំនិញស្រដៀងគ្នា», account feed). No border; the photo fills the width; same corners and size within a grid. Name and category stay on one line each with «…». Price row: selling price, original price struck through beside it, time since posted, heart, cart. The cart and heart icons have no background. The time is hidden after 30 days. No «មានស្តុក» text; «អស់ស្តុក» shows only when sold out.
- **No photo:** the drawing of the item's category with «រូបនឹងមកដល់», not an empty box.
- **Home on phones:** banner → «ប្រភេទផលិតផល» as a 4 × 2 grid without a surface → newest rows → shelf. The shelf has no tabs: «មើលទាំងអស់ →» opens the category drawer, like the one beside «ប្រភេទផលិតផល» and «ប្រភេទ» in the phone bar. «មើលទាំងអស់ →» is plain text, no pill.
- **Banner:** with no banner picture in Brand & បដា, a drawn shop banner shows (product photos no longer fill it). An Admin picture always wins.
- **Category page:** «ទំនិញទាំងអស់» shows every category as an icon grid. Inside a category the other categories are not shown, only its own types (Mouse → Cable, Bluetooth, Wireless 2.4G). The sidebar holds filters only.
- **Filters:** condition, sort, brand, price from–to, colour, «ត្រូវនឹងម៉ូដែល / ទំហំ» (inside a category only) and «មានបញ្ចុះតម្លៃ». Brand, colour and «fits» show only when there are two or more choices. One «fits» field may hold several models separated by commas.
- **Product page on phones:** no report button, no view count, one code only, real category and type, quantity stepper. Contact: «មករកយើង» with Call, Map and Facebook in their own icons (Simple Icons, Font Awesome Free), numbers and address together, no surface. (The contact block on phones was removed 2026-12-23, see 13.24.)
- Footer: see 13.24.

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `productCard()`, `cardAge()`, `productArt()` | The shared card, short age and the category drawing used without a photo; styles `.hc*` in `houtly-signboard.css` |
| `frontend/public/marketplace/app.js` — `renderCategoryNav()` | Icon grid or type chips in `#hcCategoryNav`, back link `#hcCategoryBack`; called by `renderCategoryPage()` and `updateMarketplaceSubcategoryCounts()` |
| `frontend/public/marketplace/app.js` — `SUBCATEGORY_TYPES.computer_accessories`, `PRODUCT_TYPE_GUESSES` | Types per category (keys = `MARKETPLACE_TAXONOMY` names), saved in `detail_type` by the posting form; guessed from the title when missing (e.g. Telegram posts) |
| `frontend/public/marketplace/app.js` — `renderCategoryDrawer()` | Category drawer `#categoryDrawer`, opened by `[data-cat-drawer]`; «ទំនិញទាំងអស់» on one line, then picture tiles two a row, never a product count (owner 2026-12-23) |
| `frontend/public/marketplace/app.js` — `specFilterValues()`, `renderCategoryFilters()` | Filter values and the whole filter list (Section 13.29); «fits» = spec `compatibility`; discount is stored as `activeSpecFilters.discount` |
| `frontend/public/marketplace/houtly-signboard.js` — `categoryTiles()`, `categories()`, `setShopBanner()` | Icon grid, drawer rows and the drawn banner |
| Tests | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**`: 360, 390, 820, 1280 and 1440px, both themes, three languages |
- 2026-12-22 (replaces the toast part of «Action feedback v2»): messages no longer stack. `toast()` shows one at a time and a new one takes the place of the last; light pill, no border, no countdown bar; on phones just above the bottom bar so it never covers the photo, on PC top right. Success and warnings leave after 2 s without a close button; errors stay 4.8 s and can be closed. The product page's «ដាក់កន្ត្រក» tab shows the cart count (`cartCountBadge()`).
- 2026-12-22: The category drawer is a grid, 3 a row (`renderCategoryDrawer()`, `.hc-drawer-cell`): 64px drawing or Admin picture, short name on up to two lines, and the number of items only when there are any. The current category has a light surface.
- 2026-12-22 (replaces «Action feedback v2» everywhere, Admin and Stock included): feedback is quiet, with no green disc, glow, white card or shadow. Hearts (`UX_HEART`) fill at once with a small beat (`uxBeat()`): no spinner, no ✓, no message; a failed save rolls back and shows the error. Other buttons: a thin arc, then a thin ✓, both in the button's own label colour (`uxHideLabel()` / `uxShowLabel()`, `--ux-ink`). Changed rows get a light accent tint, failures a short shake. Messages are a light accent pill (errors light red). Block «Action feedback v3» in `style.css`; pill in `houtly-signboard.css`.
- 2026-12-22 (replaces the 2026-12-21 phone header icons and bottom bar): phones (≤767px) only, PC unchanged. Header after the logo: «រក្សាទុក» (`.hs-saved-top`, count badge), «ដំណឹង» (`#mobileNotifBtn`, dot when unread, opens the notices sheet), «គណនី» (`.hs-account-top`); icons 25px, label 11.5px; under 346px wide «រក្សាទុក» hides so the sign lettering stays clear. Bottom bar: ទំព័រដើម, ប្រភេទ, ឆាត, កន្ត្រក, ស្វែងរក. Search is any `[data-search-toggle]`; it opens the box under the header, and on pages without the header (account) it goes to the home page first. Language and light / dark are `.hs-prefs` (`[data-pref-lang]`, `[data-pref-theme]`, `syncPrefs()`) on the account page, and in the sign-in box because guests cannot open the account page. `.hd-theme` wraps the PC theme button so phones can hide it despite old forced rules.
- 2026-12-22 (replaces the header icons in the entry above; bottom bar, search and `.hs-prefs` stay): the phone header after the logo shows the two official numbers (`.hs-tel-top`, each a `tel:` link, colour `--theme-heading`: dark blue in light, white in dark) and «គណនី». «រក្សាទុក» and «ដំណឹង» are no longer in the phone header; both are on the account page, and the unread dot shows on the «គណនី» icon. Under 356px wide there is no room for the numbers, so one «ហៅ» icon (`.hs-call-top`, 010 33 33 38) shows instead. PC unchanged.
- 2026-12-23: Products never expire (owner). The old marketplace rule that hid a product after 7 days and deleted it with its photos after 14 days is off: `cleanupExpiredProducts()` is removed and nothing deletes a product by age; only an Admin removes one. The database read policies and checkout functions still ask for `renewed_at` within 7 days, so `keepProductsListed()` in `backend/server.js` refreshes `renewed_at` at start and every hour for every product that is not archived. Do not remove it unless those database rules change first. The Admin supplier editor no longer shows an end date or a renew button.
- 2026-12-23: Live search (owner): typing opens a list under the search box (`liveSearch()` in `houtly-signboard.js`, `.hs-find`): photo, name, category, price with the old price struck, at most 6, then «មើលលទ្ធផលទាំងអស់»; nothing found offers Admin chat. Search is by name, product ID (`P-…`, the start of it is enough) and category, words in any order, plus seller tags; not by description or location. One matcher for the list and the results: `productSearchRank()` in `app.js`, filtering the full shop list already on the page, so a search sends no `q` to the server. Extra Khmer / English words for a category go in `SEARCH_CATEGORY_WORDS`; `searchText()` treats ្ដ and ្ត as the same. A search always covers the whole shop, not only the open sub-category.
- 2026-12-23: «មករកយើង» on the home page (owner): on PC (from 1100px) three columns: heading, large phone numbers and address; ហៅ / ផែនទី / Facebook stacked; a small drawn map. From 768 to 1099px two columns, with the three links in a row under the address. Phones keep one column with the map at full width. `renderMap()` in `houtly-signboard.js` draws the map (street name inside the road, distance in the accent colour); its «not to scale» note is only the picture's `aria-label`.
- 2026-12-23 (replaces the separate sub-category head of 2026-12-22): one category page (owner; the behaviour of 7inOne, not its look). The category row (`renderCategoryNav()`, `.hc-cat-row`) always stays on top: 12 tiles across on PC, one swipeable line on phones; choosing one only changes the list under it (`aria-pressed`, scroll kept, the address is replaced, so Back leaves the page in one step). The types of a category (Cable, Bluetooth…) are a filter, «ប្រភេទរង» in the sidebar / drawer (`renderCategoryTypeFilter()`, `#hcTypeFilter`), with counts and only types that have goods. Filter blocks fold (`syncCategorySidebar()`, `.side-toggle`). The big page title is for screen readers only; the «Detailed Type» menu no longer shows on «ទាំងអស់».
- 2026-12-23: Post form follows the sub-category (owner): «ប្រភេទលម្អិត» lists only the types of the chosen «ផ្នែករង» (`SUBCATEGORY_TYPES` in `app.js`; laptop bags: Backpack, Messenger Bag, Sleeve, Hard Case; phone accessories: Case & Cover, Phone Holder) and is hidden when it has none; a saved older type stays selectable. «លក្ខណៈសម្បត្តិ» come from `SUBCATEGORY_SPEC_FIELDS` (`renderProductSpecFields()`): screen films, skins and laptop bags have no «Connection»; bags have «សម្ភារៈផលិត» (saved as `material`) and laptop sizes only. The «ស្លាក (Tag)» block is removed from the form; tags already saved are kept when a product is edited and still help search.
- 2026-12-23: Home, card, header and product page refresh (owner, approved step by step on a live demo with «អនុញ្ញាត»). Where it differs from 13.22 and 13.23, this entry applies; frontend only.
  - **Look:** 8px corners, light surfaces without borders or shadows (`--hs-soft`), one gap everywhere (`--hs-gap`: 16px, phones 10px) between cards, rows, blocks and sections; headings 18px (17px phones).
  - **Home:** category tiles use the Admin's picture when there is one, otherwise the drawing, the same on the home page, category row, header menu and drawer (owner 2026-12-23, replaces «drawings only»). «ផលិតផលទើបមកដល់» and «ស្កុតទើបមកដល់» show 3 each, side by side on PC (`.hs-top.is-pair` in `renderNewest()`); with fewer than 3 the rest of the row stays empty (the «ឆាតជាមួយហាង» tile was removed by the owner, 2026-12-23); «មើលទាំងអស់» opens the category page. «ទំនិញក្នុងហាង» has no «មើលទាំងអស់»: scrolling loads more (`initProductInfiniteScroll()`). «មករកយើង» left the home page.
  - **Card (`productCard()`):** heart and cart are bare icons on the photo, shown on hover or keyboard focus and always on touch screens; they grow a little under the mouse. Price row: price, original price, −%. No posting time.
  - **Header (PC):** «ប្រភេទ» sits left of the heart; every icon has its name under it from 1240px («បញ្ជាទិញ», not «ការបញ្ជាទិញ»); search box without a border, with one «ស្វែងរក» button.
  - **Product page:** tabs ព័ត៌មានទំនិញ / ការពិពណ៌នា / ការវាយតម្លៃ / ទីតាំង are in the right panel under the buy buttons; the service row is under the photo, which stays in view while the panel is read (`.product-gallery-col`). Stock shows only «មានស្តុក» / «អស់ស្តុក», never the count. No view count, posting date or promo card. The code is the short `P-` code and copies on click.
  - **ទីតាំង:** address, phones, links and drawn map live once in `<template id="houtlyPlace">` (`index.html`) and are filled by `HoutlySignboard.placeHtml()`: a tab on PC, a block under the details on phones.

## 13.27 Owner decision — one post form, choices edited by the Admin (2026-12-23)

Approved on a demo with «អនុញ្ញាត», backend change included. Replaces the two-choice window before posting and the two separate forms of 13.20.

- «ប្រកាស» opens the form at once. At the top: **Accessories** or **ស្កុត** (`setProductFormKind()`); switching keeps photos, name and price. «ផុសតាម Telegram Bot» is a small link in the foot when the bot is set up.
- Look: photos left (the first is the main photo, click another or drag it to the first place to make it the main one; dragging also changes the order: a mouse at once, a finger after a short hold, arrow keys too — `bindProductImageDrag()`, `moveProductImage()`), light boxes two a row, no divider lines, one pink «រក្សាទុក». Phones: photos in a row on top, one column of pairs. Styles `.pf-*` at the end of `houtly-signboard.css`.
- **ស្កុត** has photos, name, price, price before discount, colour and the folded words only: no brand, model, «ប្រើជាមួយ», count or condition. Always in stock and new.
- «ស្ថានភាព» starts at «ថ្មី ១០០%». «ប្រភេទរង» is required for Accessories, so no product stays without a category. Descriptions and YouTube are optional and folded.
- **Choices** (brand, connection, colour, works with, material, warranty): typing a new word offers «ទុក «…» ក្នុងបញ្ជី»; «កែជម្រើស» adds, renames and deletes. **Fields**: «កែប្រអប់» adds or removes fields of the chosen category. Saved at once; posted products are never changed.
- **«ផុស auto» (owner 2026-12-24):** the product name fills category, type, brand, connection and colour, in Khmer or English (`fillPostFromTitle()`, `POST_GUESSES` in `app.js`); the category whose word comes first wins, and the Admin's own category names count. A name with «ស្កុត» moves a new post to the skin form. Filled boxes say «ស្វ័យប្រវត្តិ». A box the Admin changed, or a saved value, is never touched. No AI and no request to a server.
- «រក្សាទុក ហើយផុសមួយទៀត» keeps category, details, price and condition, and clears photos, name, count and words.
- Storage: no new table or column. `site_settings.post_options` = `{ lists: { brand: [] }, fields: { keyboards: ['brand', 'x_…'] }, labels: { 'x_…': 'ប្រវែងខ្សែ' } }`, read back from `/api/config` as `postOptions`; what is missing is built in. A field the Admin added is saved in the product's `specifications` under its `x_…` key and shown on the product page with its label. Never delete a label: older products still use it.

| Location | Purpose |
|---|---|
| `backend/server.js` — `cleanPostOptions()`, `PUT /api/admin/post-options` | Checks and stores the choices |
| `app.js` — `setPostOptions()`, `postFields()`, `postList()`, `renderPostFields()`, `bindPostFields()`, `changePostOptions()` | Choices and fields in the form |
| `app.js` — `renderProductForm()`, `setProductFormKind()`, `renderProductImageAlbum()`, `prepareNextProduct()` | The form |

## 13.28 Owner decision — one «ការកំណត់» page for the Admin (2026-12-23)

Approved from a demo, then «ដកការបិទបើក កែផង». Frontend only; no backend, table or SQL change. Replaces the Admin panels «ទំព័រដើម», «Brand & បដា» and «Watermark រូបភាព», and the edit mode, pencils and product-page buttons of 13.19, 13.22 and 13.26.

- **Five tabs:** ប្រភេទ, ម៉ាក, Slide & Title, ហាង, Watermark. Lists of rows; a row opens a side panel (440px, full width on phones, phone Back closes it). One «រក្សាទុក» in the panel saves everything in it, picture included, with its progress; closing with unsaved changes asks first. Order: drag the dots or use the arrow keys, saved at once.
- **Shop pages have no edit controls:** no pencils on the home page, no banner buttons, no «កែ» / «លុប» on the product page, no «កែប្រែ» switch in the account menu. Only the post buttons stay, always shown to an Admin. A product is edited from Admin › គ្រប់គ្រងទំនិញ, where a click on the row opens the form.
- **ម៉ាក** is the same list the post form offers (`postOptions.lists.brand`). A new brand goes on top. Renaming moves the logo and writes the new name into every product on sale that uses it; deleting never changes products. The logo also shows in the brand filter of the category page.
- **Slide & Title** (what changes often): Slide ទំព័រដើម, Title ផ្នែក. **ហាង** (set once): Logo និងឈ្មោះហាង, Link ទំនាក់ទំនង, App និងផ្ទាំងបើក. On this page a banner is called «Slide». Each banner place is saved alone (`/api/admin/hero-image`); an empty place is skipped by the carousel. Fields that nothing on the site shows (hero badge, title, text) are no longer editable, but their stored values are kept.
- `PATCH /api/admin/branding` replaces the whole record: always read `/api/config` first and send every value back, as `saveBranding()` does.

| Location | Purpose |
|---|---|
| `houtly-settings.js` | The page, the side panel `#settingDrawer` and saving; opened by `switchAdminPanel('settings')` through `HoutlySettings.open()` |
| `app.js` — `brandImageSlug()` | Key of a brand logo, stored with the category pictures as `sub:brand-…` |
| `houtly-signboard.js` — `getHomeLayout()`, `homeCats()`, `tileArt()` | Saved layout, categories and drawings used by the page |
| `houtly-signboard.css` — `.st-*` | Styles |

## 13.29 Owner decision — category page, header and card like a large store (2026-12-23)

Approved step by step on a live demo with «អនុញ្ញាត». Frontend only. Where it differs from 13.22, 13.23, 13.25 or 13.28, this section applies.

- **One soft surface:** `--hs-soft` (`#fcfafb`, dark `#252525`) everywhere; boxes one types in get the hairline `--hs-edge`.
- **Category page:** on PC no icon row; the filters are plain text without a box or folding, in this order: ប្រភេទ (with counts; see «Choosing a category»), ម៉ាក (only brands with goods, 6 then «មើលម៉ាកទាំងអស់», logo when there is one), ត្រូវនឹងម៉ូដែល, ពណ៌, តម្លៃ (from–to and «រក», no ready-made price ranges), ការបញ្ចុះតម្លៃ, ស្ថានភាព. The path stands on top of the list from 1024px, so products start right under the header. Above the products: «1–4 ក្នុង 4 លទ្ធផល · កាបូប» and «តម្រៀប៖» without a box; no grid / list switch.
- **Choosing a category** changes only the products: same page, no entrance animation, no skeleton, no jump (`openCategoryPage()` skips `showView()` when the category page is open). Every category stays in the list under «ទំនិញទាំងអស់»; the chosen one is pink with its types under it. Clicking it again folds the types and drops the type filter, the products of the category stay; once more unfolds them (`state.categoryTypesClosed`).
- **Phones:** the icon row stays; the chosen category is pink with a thin line under it, no box; names on one line.
- **Search box (PC):** «ប្រភេទ ⌄» inside it on the left, a solid pink button on the right. Choosing opens the category. A search inside a category stays there and covers the whole shop only when that category has no match (replaces «a search always covers the whole shop»). Enter and «មើលលទ្ធផលទាំងអស់» always open the category page with the word beside the count, from any page; going home clears the word. More than three finds on a wide box (≥600px) show three a row, at most nine (`.hs-find.is-cols`); phones keep one list of six.
- **Header (PC):** រក្សាទុក, ឆាត, កន្ត្រក, ដំណឹង, avatar. The Admin also gets «ប្រកាស» first, an icon with its name like the others, in the accent colour; it is the only post button on the shop pages (no «ផុសផលិតផល» / «ផុសស្កុត» beside the home rows). «បានមើល» is in the account page only. Orders, language (opens under its row) and light / dark (icon and text) are in the avatar menu, for guests too.
- **Card:** the whole picture (never cropped) with 6px corners, no surface, no border, no category line; name in regular weight on up to two lines, red price. The gap below equals the gap beside (16px, phones 10px). Heart and cart on hover; phones show the heart only.
- **Words:** customers see «អ្នកលក់», not «Admin». The Admin panel, the retired book / KHQR texts and the messages the server sends keep «Admin». No Khmer and English mixed in one label: «ទំនិញទាំងអស់», «ហាងលក់គ្រឿងកុំព្យូទ័រ», «គ្រឿងបន្លាស់សម្រាប់…».
- **Skin or product in the Admin list:** `GET /api/admin/products` has no category, so `withAdminCategories()` reads it from the shop list (sold-out products one by one). Without it the «ស្កុត» tab counts 0.
- **Admin › គ្រប់គ្រងទំនិញ:** three in a row (two or one when narrow), 64px picture, pencil and red bin as icons; the state shows only when a product is not on sale.
- Cards in search, the path and the product page show the Admin's category names.

| Location | Purpose |
|---|---|
| `app.js` — `renderCategoryFilters()` (`#hcFilters`), `placeCategoryPath()` | The filter list for PC and the phone drawer; where the path stands |
| `app.js` — `shownCategoryName()` | Category name of a product as the Admin wrote it |
| `houtly-signboard.js` — `syncCategoryButton()`, `openCategory()`, `syncMenu()`, `openLanguages()` | Category in the search box; language and theme rows of the avatar menu |
| `houtly-signboard.css` — block «Shop pages in the manner of a large store» | Styles |
| Tests | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**`: 390, 820 and 1366px, both themes, three languages |

## 13.30 Owner decision — footer with the city skyline and payment logos (2026-12-23)

Approved from a live demo («ស្រាល អនុញ្ញាត»). Frontend only; replaces the footer part of 13.24.

- **Skyline:** the owner's own picture (`icons/houtly-skyline.webp`, transparent), used as a CSS mask, so it always has the footer's colour: soft pink, deep plum in the dark theme. Never stretch it; phones show its middle part (temple and palace).
- **PC (from 768px):** four columns with icons: តាមដាន ហ៊ួត លី (Facebook, Telegram, TikTok), សេវាកម្មអតិថិជន (chat, my orders, my account), ប្រភេទទំនិញ (the Admin's categories), មករកហាង (numbers, address with the map icon, «មើលផែនទី» as plain text, pink and underlined on hover). Below: sign, ©, «យើងទទួលយក៖».
- **Phones:** the compact footer as before: sign, numbers and three icons (Telegram, map, Facebook) in one row, © and street under it, then the payment logos. No TikTok on phones, there is no room (owner).
- **TikTok (PC only):** https://www.tiktok.com/@houtly099333338 is written in `index.html`. Unlike the other three links it cannot be changed in Admin yet: `contactLinks` in the backend knows only Telegram, map and Facebook. Icon from Simple Icons (CC0).
- **Payment logos:** Admin › ការកំណត់ › ហាង › «ធនាគារដែលទទួលយក», up to 6, 240 × 150 px. With none the line is hidden. Only what the shop really accepts; the site itself takes KHQR / bank transfer and cash on delivery, no cards.
- Storage: no backend or database change. The logos are kept with the category pictures under `sub:pay-1` … `sub:pay-6` (`/api/admin/category-image`), like the brand logos.

| Location | Purpose |
|---|---|
| `index.html` — `footer.hs-foot` | Markup |
| `app.js` — `PAY_LOGO_KEYS`, `renderPayLogos()` | Payment logos, called by `applySiteBranding()` |
| `houtly-signboard.js` — `renderCategoryMenu()` | Fills `#hsFootCats` |
| `houtly-settings.js` — `savePayLogos()`, field kind `logos` | The Admin's upload |
| `houtly-signboard.css` — block «Footer» | Styles, colours `--foot`, `--foot-ink`, `--foot-quiet` |

## 13.31 Owner decision — search engines (2026-12-24)

Requested by the owner after an audit of houtly.com. Frontend only; no backend, table or SQL change.

- **Name in search:** the home title and description are written in `index.html` between `<!-- seo:start -->` and `<!-- seo:end -->`. The Admin's «ឈ្មោះ» and «Subtitle» still show in the header and splash, but no longer replace the browser title. Computers come first in it, then phones (owner 2026-12-24); the same sentence is in `SEO_HOME` and its translations in `app.js`. `<h1>` on home is the same sentence, for screen readers and search only.
- **JSON-LD** (`index.html`): `WebSite` and `Store` with the shop address, both numbers, map and Facebook. When a number, address or Facebook link changes, change it here too.
- **Private screens stay out of public pages:** account, shop, stock and Admin pages, the post form, the retired book-posting panel, the sign-in box and the maintenance screen live in `private-views.js`, never in `index.html`. They mount while the app starts so handlers bind, then leave the page for guests. Signing in, or opening one of these pages, puts them back. In the marketplace scripts, find elements with `$()` / `$id()` (they call `HoutlyPrivate.byId()`), not `document.getElementById()`.
- **One head per address:** `/` is `index.html` as it is. Category, product, shop and account addresses go through `src/app/storefront/[...path]/route.ts`, which gives them their own canonical, or `noindex, nofollow` when private. `syncSeoHead()` in `app.js` keeps title, canonical and robots right while browsing.
- **`/robots.txt`, `/sitemap.xml`:** `src/app/robots.ts`, `src/app/sitemap.ts` (home, visible categories, products on sale; refreshed at most every 10 minutes). `/api` stays open except `/api/admin` and `/api/me`, because search engines load the products through it. A new built-in category also goes in `categorySlugs` in `src/lib/seo.ts`; a new private address goes in `privateRoutes` there and in `privatePaths` in `next.config.mjs`.
- **Icon in Google:** `/favicon.ico` (16–144px) and `icons/houtly-icon-192.png`, the HL logo with a clear background (owner 2026-12-24; only the Apple touch icon is on white), linked first in `index.html`. Google needs a real file on a fixed address, so never go back to a `data:` icon. The Admin's favicon still replaces the tab icon.
- **AURORA removed (2026-12-24):** Houtly is the only shop name. The old AURORA screens (supplier products, Smart Gallery, official-shop card, product editor on the shop page) had no button leading to them and were deleted with their styles. Do not bring the name or these screens back.
- **`/` is always home (2026-12-24):** the start script in `index.html` reads the view from the path. The view a tab showed last (`houtly.activeView`) is used only when a sign-in comes back with its data after «#»; before, opening `/` after a category gave a blank page.
- **The name decides the place (owner 2026-12-24, «ហេតុមិនអោយគ្រប់យ៉ាង auto»):** built-in categories are fixed places with their own types and form boxes; skins are always saved under `computer-skins-wraps`. The Admin only types names: saving a category in «ការកំណត់» puts every known name (`PLACE_NAMES`, `placeOf()`, `arrange()` in `houtly-settings.js`) on its own place and moves its picture. Products never change category; a place that keeps products but lost its name comes back under its old name. A free name (e.g. ស្រោមការពារ) keeps its place, or gets one of its own.
- **Names the Admin types are translated (owner 2026-12-24):** category, type and section names go through `shopNameText()` in `app.js`: first the built-in texts, then the word list `SHOP_WORDS` (Khmer / English / 中文, brands and sizes kept), then the name of the built-in category it stands for. With an unknown Khmer word the name stays as typed. The category panel shows both translations while typing. No service and no cost; add new shop words to `SHOP_WORDS`. In Khmer a name always shows as typed. `typedCategoryName()` = the Admin's words, `nameOfCategory()` = what the visitor reads.
- **Fonts (owner 2026-12-24):** Latin letters and numbers are **Ubuntu** in every language (400, 500, 700 in `marketplace/fonts/`, own files with the licence; replaces Reem Kufi); Khmer is Kantumruy Pro, Chinese the device's font. It is set once, as `--font-text` in `theme.css`; use that variable when a rule needs its own `font-family`.

## 13.32 Sign-up box and database tables (2026-12-24)

- **Sign-up is for customers only** (13.18): the leftover «អ្នកទិញ / អ្នកលក់» switch and its empty note are deleted from `private-views.js`, `app.js` and `style.css`. Do not bring them back. «ភ្លេចពាក្យសម្ងាត់?» and the line about an existing account show only on «ចូលគណនី» (`setAuthMode()`).
- **No language or theme rows in the sign-in box** (owner; replaces that part of the 2026-12-22 entry in 13.22). Signed-in customers change both on the account page. Guests on phones change the language in the footer: «ភាសា» (icon and text) pushes ខ្មែរ / English / 中文 open below it (`#hsFootLang`, `openFootLang()` in `houtly-signboard.js`).
- **«លក្ខខណ្ឌប្រើប្រាស់»** replaces the marketplace posting rules «ច្បាប់ការប្រើប្រាស់»: eight points about buying from the shop (`SITE_TERMS`, `openRules()` in `app.js`): account, prices, right model, orders, payment, delivery, receiving and warranty, privacy. The owner answers for what they promise; do not add days, fees or refunds he has not stated.
- **Database:** the owner ran `20261202100000_recently_viewed.sql`, `20261207140000_buyer_addresses.sql` and `20261201120000_seller_review_images.sql`; before that «បានមើល», saved addresses and review photos could not be stored. Still not in the database, on purpose, because their features are retired: `saved_listings`, `shop_follows`, `moderation_actions`, `listing_reports`. 2026-12-25 (owner: «houtly គ្មានសៀវភៅទេ», «លុបចេញទៅ»): the site no longer asks for `/api/listing-saves` or, on page load, `/api/library/progress`; no code of the reader, backend or database changed.

## 13.33 Category drawer and loading blocks (owner 2026-12-24)

- **Category drawer:** three pictures a row (`.hc-drawer-list`), «ទំនិញទាំងអស់» on one line above; replaces the two a row of 13.23.
- **Loading blocks have no line under the header, no borders and no surfaces,** in both themes (replaces the thin line of 13.22, 2026-12-21).
- **One product skeleton:** `.pd-sk` in `index.html`, shown on a reload and cloned by `renderProductDetailSkeleton()` in `app.js` while a product opens. Its blocks stand where the real photo, title, price and details will be; on phones the photo is edge to edge and there is no header, like the real page. The old `.product-detail-skeleton*` styles are deleted.

## 13.34 No browser translation offer (owner 2026-12-24)

- `index.html` carries `translate="no"`, `class="notranslate"` and `<meta name="google" content="notranslate">`: the site has its own three languages and the browser's translation box is in the way. Browsers decide for themselves whether they obey; old reports say Edge did not always. Scripts must add and remove classes on `<html>` one by one, never set `className`.

## 13.35 Owner decision — a bot of its own for sign-in (2026-12-24)

«bot ថ្មីសម្រាប់តែការភ្ជាប់»: customers should not see the name «Houtly Upload». Backend change to the Telegram account parts only; no table or SQL change.

- **`LOGIN_BOT_TOKEN`** (optional) is the bot customers meet: the «Log in with Telegram» button, linking, one-time codes, notices and the Admin's chat notice. Without it the upload bot does this as before. With a wrong token the button falls back to the upload bot, but «Connect Bot» answers with an error.
- **Never replace `TELEGRAM_BOT_TOKEN`:** every photo's `file_id` works only for the bot that stored it, so all photos would disappear.
- Accounts stay the same: a person has the same Telegram ID in every bot. Messages go through the login bot first, then the upload bot for people who only ever opened that one (`sendTelegramMessage()`).
- Before the token is set in Render, BotFather needs `/setdomain` → `houtly.com` for the new bot, or the button shows «Bot domain invalid».
- Code: `separateLoginBot()`, `accountTelegram()`, `getTelegramBotUsername()`, `verifyTelegramWidgetPayload()` in `backend/server.js`.

## 13.36 Owner decision — staff, and the orders page (2026-12-24)

The owner named what staff may do: «ផុសតាម bot, កែ ឬលុបទំនិញ, តបឆាត, ដំណើរការទិញ (បញ្ជាក់ ដឹក ទទួល)». Backend change included; no table or SQL change.

- **Staff** post (website and Post Bot), edit and delete products, answer the shop chat and handle orders. Settings, system, brand, the form's lists and the staff list itself stay with the Admin. The server decides (`requireStaff` / `requireAdmin`); hiding buttons (`.hs-owner-only`, `body.is-site-staff`) is only for the eye.
- **Adding:** Admin › ការកំណត់ › បុគ្គលិក, by Telegram ID or e-mail. The person must have signed in to Houtly once. Stored in `site_settings.staff` = `{ people: [{ id, name, account, added_at }] }`, at most 20. Removing works at once here (30 s if the server ever runs twice).
- **One shop:** whatever staff or a second Admin posts belongs to the main shop (`mainShop()`: the oldest approved shop of an Admin). Before, a second Admin would have opened a second shop on the first post.
- **Orders page:** Admin › ការបញ្ជាទិញ, for the Admin and staff. The old orders screen was in the retired shop dashboard and could not be opened. Steps ថ្មី → រៀបចំ → កំពុងដឹក → បានទទួល, with «បោះបង់» until the goods leave, and «បានបង់ / មិនទាន់បង់». Both this page and the Order Bot use `update_vendor_order_fulfillment`, so the buyer's page and the stock agree. Whoever presses second is told that the step is done.
- **Notices:** staff who connect the Order Bot get every new order with its buttons; staff who connected the account bot get the chat notice.

| Location | Purpose |
|---|---|
| `backend/server.js` — `staffList()`, `isStaff()`, `requireStaff()`, `mainShop()`, `workShop()`, `/api/admin/orders`, `/api/admin/staff` | Rights, one shop, orders, the staff list |
| `frontend/public/marketplace/houtly-orders.js` — `HoutlyOrders.open()`, `HoutlyStaff.open()` | The orders page and the staff tab |
| `app.js` — `isStaff()`; `isAdmin()` stays the owner only | Who sees which tools |
| `houtly-signboard.css` — block «Orders and staff», `.or-*` | Styles |

## 13.37 Owner decision — full Admins and rights per person (2026-12-24)

Asked for with «ថែម Admin ពេញ … មានកន្លែងកំណត់ permission». Extends 13.36; where they differ, this section applies. No table or SQL change.

- **Owner:** the account named in the database (`user_roles`, or `profiles.role`). Only the owner sees and changes «បុគ្គលិក» (`isOwner()`, `requireOwner`), so nobody can raise themselves or remove others.
- **Admin ពេញ** (`role: 'admin'` in the list): everything except the team. **បុគ្គលិក** (`role: 'staff'`): only what is ticked in `perms`: `post`, `edit`, `delete`, `orders`, `chat`, `settings`. New staff start with all but `settings`. An older entry without `perms` counts the same way.
- **Server:** `can(userId, perm)` and `requirePerm(...)` guard every route; system, maintenance and retired tools stay `requireAdmin`. Whoever has only `post` can send the photos and details of a new product for one hour (`canFill()`), never touch older ones.
- **Screens:** `can(perm)`, `canOpenPanel(key)` in `app.js`; body classes `no-<perm>` hide `.hs-p-<perm>`. A new Admin tool needs a permission on its route first, then the class.
- **Notices** go only to those with the right: orders to `orders`, chat to `chat`.
- **Adding by username (2026-12-24, «អនុញ្ញាត»):** besides Telegram ID and e-mail, `POST /api/admin/staff` takes `@name`, `name` or a `t.me/name` link. It looks up `profiles.telegram_username`, so the person must have signed in with Telegram once. The rights stay on the account id, never on the username. Two accounts with the same name are refused, and the list shows the Telegram ID beside the name.

## 13.38 Owner decision — checkout form (2026-12-24)

- On phones (≤767px) the checkout form is edge to edge at the bottom of the screen with square corners, no space at the sides. On PC it stays a centred box.
- Its text was made for the old dark design and could not be read on white. The colours now come from the theme; «បញ្ជាក់ការបញ្ជាទិញ» is the one pink main button. Block «Checkout form» in `houtly-signboard.css`; markup in `ensureCheckoutModal()` in `app.js`.
- The form starts with the products being bought (`renderCheckoutItems()`): photo, name, price × number and sum; three at first, the rest behind «មើលទាំងអស់».
- Surfaces and lines are light (owner: «ផ្ទៃនិង border ដិតពេក»): `--co-line`, `--co-pick`, `--co-tint` on `#checkoutModal`. The main button is the only strong surface.
- After a successful order `showOrderDone()` shows the order number and the owner's delivery promise: **in the city 1 day, in the provinces 2 days at most, depending on working hours**. Change the days there and in its translations. A bank transfer also says that the payment waits for verification. Buttons: «មើលការបញ្ជាទិញ», «បន្តទិញទំនិញ».

## 13.39 Owner decision — buyer's order statuses are a plain bar (2026-12-24)

Owner: «គួរតែជា bar ស្អាត». In account › «បញ្ជាទិញ» the statuses (`.hs-order-filter`) have no box or filled pill: one thin line, the chosen status in the accent colour with a line under it, all five visible across a phone.
- Each order there shows its way with small circles (22px), owner: «មាន tick circle តូចល្មម»: បានបញ្ជាទិញ → កំពុងរៀបចំ → កំពុងដឹក → បានទទួល, ✓ when done, a dot in a ring for now. `orderStepsHtml()`. Cancelled orders have no circles. The point reached sends out a soft ring (`hs-step-now`), not for a received order, and not with reduced motion.
- «សួរ» on each order opens the shop chat with that order, see 13.40.
- The account home has no «កំពុងដំណើរការ» section any more (owner, same day); the way of an order is only in «បញ្ជាទិញ». On phones «ការបញ្ជាទិញថ្មីៗ» is hidden there too; PC keeps it. `#accLive` now shows only the message when orders cannot be loaded.

## 13.40 Owner decision — an order in the chat, and one order in full (2026-12-24)

The owner showed the order card and the order page of 1688 as the form he likes; Houtly keeps its own colours and words.

- **In the chat** an order is one card: «សួរអំពីការបញ្ជាទិញ» with its number, the first product's photo and name, the total, how many kinds and pieces. The message text is «ខ្ញុំចង់សួរអំពី៖ #XXXXXXXX», then «• name × n» and the product link for up to five products. The total is read from the order itself, never from the message, which the customer writes.
- **A tap opens the order** (`houtly-order-view.js`, `HoutlyOrder.open()`): status, the way with the circles, name / phone / address, every product with price and number, total, number, date, payment, note, other products, and at the bottom «សួរ» (and «ទិញម្តងទៀត» when received or cancelled). The buyer's list of orders opens the same page. Full screen on phones, a panel on the right on PC; Back returns to the chat or the list.
- **Shop side:** needs the right `orders`; the button is «គ្រប់គ្រងការបញ្ជាទិញ». Without it the card does not open.
- No guarantees or refund promises are shown, because the owner has not decided any.
- No backend change: buyer `GET /api/orders`, shop `GET /api/admin/orders`.

## 13.41 Owner decision — page load shows a skeleton in the shape of the page (2026-12-24)

Last word of the same day («ចង់កែប្រើ skeleton ពេល refresh វិញ», approved on a demo). Replaces the round spinner and the page kept from before; do not bring those back.

- While a page loads (refresh, or a first visit behind the splash) the real header and bottom bar stay and soft blocks stand where the real ones will be: light, no borders, one quiet shine. Home, category, account and product have their own shape on phones, tablets and PC; Admin and stock share a plain one.
- **A product** shows its photo, name and price from the server when it can (13.42), else its blocks (`#productSkeleton`). «ទំនិញស្រដៀងគ្នា» joins when the list arrives (`addRelatedProducts()`).
- The blocks stay until that page itself is ready, 12 s at the latest, so no second skeleton follows: the product alone, the list on home and category (`state.productsLoading`), the profile for account, Admin and stock. Orders, chats, saved items and reading progress are not waited for (the account page waits for its orders).
- A refresh opens the page at the same scroll place, also when refreshed again before it was ready. `pageLeaving` notes how the page stood when it was left: requests stopped by leaving must not open home.
- Code: `#refreshCover`, `.rs*` and the script `shapes` in `index.html`; colours `--hs-sk`, `--hs-sk-shine` in `houtly-signboard.css`; `boot()` ends it with `document-refresh-ready`. The sizes copy the real pages: when a page's layout changes, change its shape too.

## 13.42 Owner decision — the product is in the first page the server sends (2026-12-24)

After comparing a refresh with Khmer24 (its server sends the finished page), approved with «អនុញ្ញាត PR ថ្មី». Product pages only; no `backend/`, table or SQL change. Extends 13.41.

- **First picture:** for `/product/:id` the server writes the product's photos, name and price into the page (`<template id="productPreview">` at `<!-- product:preview -->`), shown in `#refreshCover` until the real page is ready. It cannot be pressed. The splash of a first visit is unchanged.
- **Source:** the shop list `/api/marketplace/listings`, kept in memory by `productPreview()`. Never `/api/products/:id`: that one counts a visit. A price is written only while the list is at most 30 s old; older (up to 1 hour) gives photo and name with a soft block for the price. The page waits at most 0.6 s for the list, then goes out with the soft blocks as before. Sold-out products are not in the list, so they get the soft blocks.
- **Asked at once:** the start script in `index.html` requests the product (and its ratings, when the shop is known) before the app script, settings and account (`window.__houtlyProduct` → `detailPrefetch`), once per visit, with the kept sign-in so the shop's own visits stay uncounted.
- **Nothing waits for the profile:** `refreshSession(onSession)` lets `boot()` open the product as soon as it is known who is signed in. Ratings that come later are added by `redrawProductDetail()`, which keeps the chosen number and tab. Under maintenance the profile still comes first.
- **Scroll place** also survives a second refresh before the page is ready (`saveRouteStateSnapshot()`).
- The sizes in `.pd-now*` (`index.html`) copy the real product page: when that page's photo, title or price moves, change them too.

| Location | Purpose |
|---|---|
| `frontend/src/lib/product-preview.ts` — `productPreview()` | Reads and keeps the list, writes the first picture |
| `frontend/src/app/storefront/[...path]/route.ts` | Puts it into product addresses |
| `frontend/public/marketplace/index.html` — start script, `#refreshCover` script, `.pd-now*` | Early request, first picture and its styles |
| `frontend/public/marketplace/app.js` — `boot()`, `openProduct()`, `refreshSession()`, `redrawProductDetail()` | Product first, the rest after |
| Tests | `npm run check`, `npm run translation:scan`, `npm run build`; production build with a delayed fake API: 390–1920px, both themes, guest / signed in, visit counted once |

## 13.43 Owner decision — phone home header: a small search box, no telephone numbers (2026-12-24)

Approved from live demos («អនុញ្ញាតទាំងពីរ»). Phones (≤767px) only; PC is unchanged. Replaces the header part of the 2026-12-22 entries in 13.22.

- **No telephone numbers in the header:** «លេខគួរដកចេញព្រោះមានខាងក្រោមហើយ». The two numbers and the «ហៅ» icon are deleted; the footer keeps the numbers, for a tap to call.
- **Home:** beside the sign stands a small search box (`.hs-mini-search`): light 1px border, the icon on the right, and names of real products that take turns every 3.2 s (the old one rolls up and fades, the next comes from below). Codes such as «3311ffe» or «002» are left out (`isRealName()`), at most 12 names. Reduced motion: the first name stays. Under 346px wide only the icon shows.
- **A tap** opens the search row in the place and height of the sign: «‹», the box, «ស្វែងរក». The name shown is the placeholder, and an empty search looks for it. «‹», Escape, a chosen product or a search closes the row.
- **Bottom bar:** on home its fifth button is «គណនី» (`.hs-nav-account`, with the unread dot), because search is above. **Every other page keeps the bar as it was, with «ស្វែងរក»** (owner: «ការ search គឺមានតែនៅទំព័រដើមទេ ទំព័រផ្សេងនៅដូចចាស់»); there it opens the search row over the page that is open (13.45; before, it went to the home page). From 640px, where the bottom bar is gone, the account icon stays in the header beside the box.
- Turned down on the demos: a heart in the header or the bar (saved items are on the account page), chat in the header (other phone pages have no header).

| Location | Purpose |
|---|---|
| `index.html` — `.hs-mini-search`, `#hsSearchBack`, `.hs-nav-account` | Markup |
| `houtly-signboard.js` — `syncMiniNames()`, `showMiniName()`, `setSearchOpen()`, `closeSearch()` | Names from `state.products` (called by `syncProducts()`), opening and closing |
| `houtly-signboard.css` — «Home on phones (owner 2026-12-24)» | Styles |
| Tests | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**`: 320–767px, both themes, three languages, guest / signed in |

## 13.44 Too many requests (429) — limits and quiet waiting (owner 2026-12-24)

Reported as «សំណើមិនជោគជ័យ (429)» on refresh; approved with «អនុញ្ញាតទាំងពីរ រួម backend». No table or SQL change.

- **Server (`backend/server.js`):** 300 requests a minute per visitor for `/api` (was 120). Photos (`MEDIA_PATH`) no longer count there; they keep their own 600. `visitorKey()` tells visitors apart by Cloudflare's `CF-Connecting-IP`, because the nearest forwarded address on Render can be a proxy shared by many. Sign-in, code and Telegram limits are unchanged.
- **Site (`app.js`):** a read that gets 429 waits as long as the server asks (`Retry-After`, at most a minute), then asks again by itself (`fetchPatiently()`), the settings included, so a page is never left empty or signed out. A save is not repeated: it shows a plain message in the visitor's language.
- **One request instead of two** while a page starts: `/api/me` (`identityLoad`), orders (`loadOrdersShared()`), highlights (`homeHighlightsLoad`), online count. Do not add a request to every page load without need: signed in, a page takes 13–16.

## 13.45 Owner decision — category page: search stays, one button width, faster refresh (2026-12-25)

Owner: «បញ្ហាកន្លែងប្រភេទ រីករួមពេល refresh … ចុច icon search ហេតុរត់ទៅទំព័រដើម»; approved with «អនុញ្ញាតទាំងអស់». Frontend only; no backend, table or SQL change.

- **Search on phones:** on every page the «ស្វែងរក» button of the bottom bar opens the search row over the page that is open and never leaves it. «‹» and Escape close it where the visitor was; another bottom-bar button or Back (with an empty box) closes it too. Submitting still opens the category page with the results.
- **«ប្រភេទ» in the search box (≥768px):** always 152px; a long name ends with «…». On a refresh the name from before shows at once (`sessionStorage` `houtly.catName`, per address).
- **Category page load:** the start script asks for the product list at once (`window.__houtlyList`, used once by `loadProducts()`), and `boot()` opens the category when the sign-in is known, without waiting for the profile.
- **Home skeleton:** two heads over the newest rows (side by side from 1024px, one under the other below), then the shop heading. The banner height is the one seen last time at this width (`localStorage` `houtly.homeTop`), else 320px from 1024px: it follows the category panel beside it.

| Location | Purpose |
|---|---|
| `houtly-signboard.js` — `setSearchOpen()`, `dropSearch()`, `syncCategoryButton()` | Search row and category button |
| `app.js` — `boot()` `openFirstCategory()`, `loadProducts()` | Early category list |
| `index.html` — start script, `shapes` | Early request, home skeleton |
| Tests | `npm run check`, `npm run translation:scan`, `npm run build`; Playwright with mocked `/api/**`: 320–1920px, both themes, three languages, guest / signed in |
