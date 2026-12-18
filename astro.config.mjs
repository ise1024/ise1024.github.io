import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ise1024.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
