import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pages rendered through LegalLayout ship `noindex`, so they stay out of the sitemap.
const noindexPaths = [
  '/license-terms/',
  '/manufacturer-disclaimer/',
  '/privacy/',
  '/refund-policy/',
  '/terms/',
];

export default defineConfig({
  site: 'https://nozzlenote.com',
  integrations: [
    sitemap({
      filter: (page) => !noindexPaths.some((path) => new URL(page).pathname === path),
    }),
  ],
});
