import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elpolox.github.io',
  base: '/casasolacafe',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: {
    defaultStrategy: 'hover',
  },
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
