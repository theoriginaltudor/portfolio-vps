import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const fontFiles =
  './node_modules/@fontsource-variable/albert-sans/files/albert-sans-latin-wght';

export default defineConfig({
  // CI overrides these when the site is served from a different address,
  // for example https://<user>.github.io/<repo>/.
  site: process.env.SITE_URL || 'https://www.tudor-dev.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Albert Sans',
      cssVariable: '--font-albert',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [`${fontFiles}-normal.woff2`],
            weight: '100 900',
            style: 'normal',
          },
          {
            src: [`${fontFiles}-italic.woff2`],
            weight: '100 900',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
