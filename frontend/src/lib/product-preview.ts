/**
 * The first picture of a product page: photo, name and price, written into the page the server sends,
 * so a visitor sees the product before app.js and its requests are done (Note.md 13.42).
 *
 * It reads the shop list, never /api/products/:id, because that one counts a visit.
 */
type Photo = { image_url?: string | null };
type Item = { id: string; title?: string | null; price?: number | string | null; original_price?: number | string | null; vendor_id?: string | null; product_images?: Photo[] | null };

/** A price is shown only while the list is this fresh; after that its place stays a soft block until app.js has the real one. */
const PRICE_MS = 30 * 1000;
/** Name and photos may be older, they rarely change. */
const KEEP_MS = 60 * 60 * 1000;
/** How long a page may wait for the list. Slower than this: the page is sent without it, as before. */
const WAIT_MS = 600;
const PAGE = 50;

let list: { at: number; items: Map<string, Item> } | null = null;
let loading: Promise<void> | null = null;

// The API runs in the same service (backend/server.js).
async function load(): Promise<void> {
  const at = Date.now();
  const items = new Map<string, Item>();
  for (let offset = 0; offset < 5000; offset += PAGE) {
    const response = await fetch(`http://127.0.0.1:${process.env.PORT || 10000}/api/marketplace/listings?limit=${PAGE}&type=product&category=computer_accessories&offset=${offset}`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`listings: ${response.status}`);
    const { data } = await response.json() as { data?: Item[] };
    for (const item of data || []) items.set(String(item.id), item);
    if ((data || []).length < PAGE) break;
  }
  list = { at, items };
}

function refresh(): Promise<void> {
  loading ||= load().catch(error => { console.warn('Product preview list:', String(error)); }).finally(() => { loading = null; });
  return loading;
}

const esc = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);
const money = (value: number) => '$' + value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const skeleton = (name = '') => `<i class="skeleton${name && ` ${name}`}"></i>`;

function priceHtml(item: Item): string {
  const price = Number(item.price), old = Number(item.original_price);
  if (item.price == null || !Number.isFinite(price)) return skeleton('is-price');
  const off = old > price && price >= 0 ? Math.round((1 - price / old) * 100) : 0;
  return `<p class="pd-now-price"><b>${money(price)}</b>${off ? `<s>${money(old)}</s><em>−${off}%</em>` : ''}</p>`;
}

/** `<template id="productPreview">` for this product, or '' when it is not known (in time). */
export async function productPreview(id: string): Promise<string> {
  if (!/^[\w-]{1,64}$/.test(id)) return '';
  if (!list || Date.now() - list.at > PRICE_MS) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([refresh(), new Promise<void>(done => { timer = setTimeout(done, WAIT_MS); })]);
    clearTimeout(timer);
  }
  const age = list ? Date.now() - list.at : Infinity;
  const item = age <= KEEP_MS ? list?.items.get(id) : undefined;
  if (!item?.title) return '';
  const photos = (item.product_images || []).map(photo => String(photo.image_url || '')).filter(url => /^(?:\/(?!\/)|https:\/\/)/.test(url));
  const main = photos[0] ? `<div class="pd-sk-main"><img src="${esc(photos[0])}" alt="" fetchpriority="high"></div>` : '<div class="pd-sk-main skeleton"></div>';
  const thumbs = photos.length > 1 ? photos.slice(0, 7).map(url => `<img src="${esc(url)}" alt="">`).join('') : '';
  return `<template id="productPreview" data-vendor="${esc(item.vendor_id)}"><div class="pd-sk pd-now" aria-hidden="true">
    <div class="pd-sk-photos">${main}<div class="pd-sk-thumbs">${thumbs}</div></div>
    <div class="pd-sk-info">${skeleton('is-crumbs')}<p class="pd-now-title">${esc(item.title)}</p>${skeleton('is-meta')}${age <= PRICE_MS ? priceHtml(item) : skeleton('is-price')}${skeleton('is-stock')}<div class="pd-sk-buy">${skeleton()}${skeleton()}</div></div>
  </div></template>`;
}
