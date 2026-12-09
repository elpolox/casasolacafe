import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '{es,en}/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['es', 'en']),
    slug: z.string(),
    tags: z.array(z.string()),
    translationKey: z.string(),
    cover: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
