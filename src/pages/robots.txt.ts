import type { APIContext } from 'astro';
import { site } from '../data/site';

export function GET(context: APIContext) {
  const origin = (context.site ?? site.url).toString().replace(/\/$/, '');
  const sitemap = new URL('sitemap-index.xml', new URL(import.meta.env.BASE_URL, `${origin}/`)).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
