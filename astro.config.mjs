// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Adresse publique (Cloudflare Pages). À remplacer le jour où un nom de domaine est choisi.
  site: 'https://site-du-chat.pages.dev',
  vite: {
    plugins: [tailwindcss()]
  }
});