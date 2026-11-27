import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE to your final URL (e.g. https://muqeet.dev or https://<user>.github.io).
// For a GitHub Pages *project* site (https://<user>.github.io/<repo>/) also set BASE to '/<repo>'.
export default defineConfig({
  site: process.env.SITE || 'https://example.com',
  base: process.env.BASE || '/',
  integrations: [sitemap()],
});
