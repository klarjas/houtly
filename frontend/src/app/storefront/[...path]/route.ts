import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { productPreview } from '../../../lib/product-preview';
import { privateRoutes, siteUrl } from '../../../lib/seo';

/**
 * Category, product, shop and account addresses all show public/marketplace/index.html.
 * That file carries the home page's head, so here the address gets its own canonical (or noindex when private);
 * otherwise search engines would take every product for a copy of the home page.
 * A product address also carries the product's photo, name and price for the first moment (lib/product-preview.ts).
 */
export const dynamic = 'force-dynamic';

let page: Promise<string> | null = null;
function readPage(): Promise<string> {
  const file = path.join('public', 'marketplace', 'index.html');
  // The service starts in the repository root (backend/server.js); «next start» starts in frontend.
  const load = () => readFile(path.join(process.cwd(), 'frontend', file), 'utf8').catch(() => readFile(path.join(process.cwd(), file), 'utf8'));
  if (process.env.NODE_ENV !== 'production') return load();
  page ||= load().catch(error => { page = null; throw error; });
  return page;
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path.map(part => { try { return decodeURIComponent(part); } catch { return part; } });
  const isPrivate = privateRoutes.includes(parts[0]);
  const url = `${siteUrl}/${parts.map(encodeURIComponent).join('/')}`;
  const preview = parts[0] === 'product' && parts.length === 2 ? await productPreview(parts[1]).catch(() => '') : '';
  const html = (await readPage()).replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, head => isPrivate
    ? '<title>Houtly</title>\n  <meta name="description" content="Houtly" />\n  <meta name="robots" content="noindex, nofollow" />'
    : head
      .replace(/(<link rel="canonical" href=")[^"]*/, (_all, start) => start + url)
      .replace(/(<meta property="og:url" content=")[^"]*/, (_all, start) => start + url)).replace('<!-- product:preview -->', () => preview);
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache, must-revalidate',
      ...(isPrivate ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
    },
  });
}
