import type { MetadataRoute } from 'next';
import { categorySlugs, siteUrl } from '../lib/seo';

export const dynamic = 'force-dynamic';

type Product = { id: string; updated_at?: string | null; created_at?: string | null };
type Category = { slug: string; hidden?: boolean; removed?: boolean };

const CATEGORY = '/category/computer_accessories';
const KEEP_MS = 10 * 60 * 1000;
let saved: { at: number; entries: MetadataRoute.Sitemap } | null = null;

// The API runs in the same service (backend/server.js).
async function read<T>(path: string): Promise<T> {
  const response = await fetch(`http://127.0.0.1:${process.env.PORT || 10000}${path}`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json() as Promise<T>;
}

async function categories(): Promise<string[]> {
  const { homeLayout } = await read<{ homeLayout?: { categories?: Category[] } | null }>('/api/config');
  const own = homeLayout?.categories || [];
  const off = new Set(own.filter(item => item.hidden || item.removed).map(item => item.slug));
  return [...new Set([...categorySlugs, ...own.map(item => item.slug)])].filter(slug => !off.has(slug));
}

async function products(): Promise<Product[]> {
  const rows: Product[] = [];
  for (let offset = 0; offset < 5000; offset += 50) {
    const { data } = await read<{ data?: Product[] }>(`/api/marketplace/listings?limit=50&type=product&category=computer_accessories&offset=${offset}`);
    rows.push(...(data || []));
    if ((data || []).length < 50) break;
  }
  return rows;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (saved && Date.now() - saved.at < KEEP_MS) return saved.entries;
  const [shown, goods] = await Promise.allSettled([categories(), products()]);
  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}${CATEGORY}` },
    ...(shown.status === 'fulfilled' ? shown.value : categorySlugs).map(slug => ({ url: `${siteUrl}${CATEGORY}/${slug}` })),
    ...(goods.status === 'fulfilled' ? goods.value : []).map(item => ({
      url: `${siteUrl}/product/${encodeURIComponent(item.id)}`,
      lastModified: item.updated_at || item.created_at || undefined,
    })),
  ];
  if (shown.status === 'fulfilled' && goods.status === 'fulfilled') saved = { at: Date.now(), entries };
  else console.warn('Sitemap is incomplete:', [shown, goods].map(result => (result.status === 'rejected' ? String(result.reason) : 'ok')).join(' | '));
  return entries;
}
