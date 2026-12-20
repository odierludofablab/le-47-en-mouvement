import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Rendu hybride : les pages qui lisent la base déclarent `export const prerender = false`
// et tournent en fonction Netlify (lecture Airtable à la requête, cache de 60 s).
export default defineConfig({
  site: 'https://le-vivier-47.netlify.app',
  output: 'hybrid',
  // Anciennes adresses : les formulaires de la v3 mènent au nouveau parcours.
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'vi', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/membres': '/amis',
    '/canaux': '/portes',
    '/api/membres.json': '/api/amis.json',
    '/proposer': '/commencer',
    '/rejoindre': '/commencer',
    '/merci': '/modifier',
    '/offre-recue': '/modifier',
  },
  adapter: netlify(),
});
