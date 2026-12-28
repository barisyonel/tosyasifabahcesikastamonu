import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı belli olunca SITE_URL ile verin: SITE_URL=https://ornek.com npm run build
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  integrations: site ? [sitemap()] : [],
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } }, // CSP: satır içi script üretilmez
});
