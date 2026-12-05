// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://3bdelhamed.github.io/elforma/
  site: 'https://3bdelhamed.github.io',
  base: '/elforma',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
