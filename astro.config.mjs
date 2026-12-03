import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://edithsi.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [
    sitemap({
      lastmod: new Date('2026-11-05T00:00:00.000Z'),
      filter: (page) => {
        const path = new URL(page).pathname;
        if (path.includes('/go/')) return false;
        if (path.includes('/og/')) return false;
        if (path === '/404' || path === '/404/' || path.endsWith('/404/')) return false;
        if (path.endsWith('/rss.xml') || path.endsWith('/sitemap.xml')) return false;
        return true;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          fi: 'fi',
          sv: 'sv',
          de: 'de',
          fr: 'fr',
          es: 'es',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fi', 'sv', 'de', 'fr', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
