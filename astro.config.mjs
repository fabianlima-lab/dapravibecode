import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dapravibecode.com.br',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: { format: 'file' }
});
