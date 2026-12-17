import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Static multi-page site for GitHub Pages on the custom domain.
// Deployment is NOT done by this config alone: see README "Deployment checklist".
export default defineConfig({
  site: 'https://abmmahi.online',
  integrations: [sitemap()],
  build: { format: 'directory' },
  image: { responsiveStyles: true },
});
