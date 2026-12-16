import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// A multi-page build: every page has its own HTML file, so each page is its own small bundle and gets its own
// title, description and share preview. scripts/prerender.mjs then fills each page with its rendered markup.
const pages = ['index', 'civio', 'fetchr', 'nestle', 'travello', '404'];

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(import.meta.dirname, `${p}.html`)])),
    },
  },
});
