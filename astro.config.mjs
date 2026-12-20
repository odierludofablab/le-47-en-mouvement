import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Rendu hybride : les pages de contenu sont pré-rendues (statiques) ;
// le catalogue frais et les 3 routes API déclarent `export const prerender = false`
// pour tourner en Function serverless (lecture Airtable à la requête, cache 60 s).
export default defineConfig({
  site: 'https://le-vivier-47.netlify.app',
  output: 'hybrid',
  // Anciennes adresses : les formulaires de la v3 mènent au nouveau parcours.
  redirects: {
    '/proposer': '/commencer',
    '/rejoindre': '/commencer',
    '/merci': '/modifier',
    '/offre-recue': '/modifier',
  },
  adapter: netlify(),
});
