// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://matthieubenjamin.com',
  // Fully static output: `npm run build` produces /dist, deployable on any static host.
  output: 'static',
  // Writes /sitemap-index.xml on every build, listed in public/robots.txt.
  integrations: [sitemap()],
});
