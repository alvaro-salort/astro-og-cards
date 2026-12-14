import { defineConfig } from 'astro/config';
import { astroOgCards } from 'astro-og-cards';

export default defineConfig({
  site: 'https://astrogcards.example',
  integrations: [
    astroOgCards({
      theme: process.env.OG_THEME ?? 'terminal',
      mode: process.env.OG_MODE ?? 'dark',
      siteLabel: 'astrogcards.example',
    }),
  ],
});
