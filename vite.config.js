import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

// Every .html file in the root is a page.
const pages = readdirSync(import.meta.dirname).filter((file) => file.endsWith('.html'));

export default defineConfig({
  build: { rolldownOptions: { input: pages } },
});
