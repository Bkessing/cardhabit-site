// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://cardhabitapp.com',
  // One canonical URL form: no trailing slash. Vercel 308s the variant
  // (see "trailingSlash": false in vercel.json) instead of serving 200 twice.
  trailingSlash: 'never',
  // Astro 7 changed the default to 'jsx', which drops the space between
  // inline elements. true keeps Astro 6's lossless whitespace, so pages
  // render exactly as before the upgrade.
  compressHTML: true,
  integrations: [
    sitemap({
      // Functional endpoints only: /s is a tracked share redirect and /invite
      // is reached from an invite code. Neither is a search result, and both
      // are noindex, so submitting them in the sitemap would ask Google to
      // crawl pages we have told it to ignore.
      filter: (page) =>
        !page.includes('/s/') &&
        !page.endsWith('/s') &&
        !page.includes('/invite'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Astro 7 ships Vite 8, whose defaults lift CSS to newer syntax (media
    // range queries need Safari 16.4) and minify with Lightning CSS. Keep
    // Vite 7's browser target and esbuild so older iPhones get the same CSS.
    build: {
      cssMinify: 'esbuild',
      cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    },
  }
});