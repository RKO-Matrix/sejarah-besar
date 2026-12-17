import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sejarahbesar.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
