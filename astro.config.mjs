// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gautham9566.github.io',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'file',
  },
});
