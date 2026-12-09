import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { postsFor } from '../lib/blog';
import { withBase } from '../lib/base';

export async function GET(context: APIContext) {
  const posts = await postsFor('es');
  const origin = context.site ?? site.url;
  return rss({
    title: 'Bitácora · Casasola Café & Brunch',
    description: 'Notas sobre café, preparación y brunch desde Cabo San Lucas.',
    site: new URL(import.meta.env.BASE_URL, origin).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: withBase(`/blog/${post.data.slug}/`),
    })),
    customData: '<language>es-mx</language>',
  });
}
