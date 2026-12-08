import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bighistory.rkomatrix.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
