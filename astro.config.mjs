import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thebsk.github.io',
  integrations: [sitemap()],
});
