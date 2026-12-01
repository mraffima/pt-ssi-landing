import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://ptsugihsadaya.com',
  integrations: [tailwind()],
  output: 'static',
  vite: {
    build: {
      cssCodeSplit: true
    }
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  }
});
