import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

export async function postsFor(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog');
  return all
    .filter((post) => post.data.lang === lang && !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function relatedPosts(all: Post[], current: Post, limit = 2): Post[] {
  const tags = new Set(current.data.tags);
  return all
    .filter((post) => post.data.slug !== current.data.slug && post.data.tags.some((tag) => tags.has(tag)))
    .slice(0, limit);
}
