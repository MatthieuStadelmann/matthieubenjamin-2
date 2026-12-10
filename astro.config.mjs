// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://matthieubenjamin.com',
  // Fully static output: `npm run build` produces /dist, deployable on any static host.
  output: 'static',
});
