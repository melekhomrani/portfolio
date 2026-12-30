import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.melekhomrani.dev',
  // scripts/check-dist.mjs reads this too.
  base: '/',
  build: { inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Overpass',
      cssVariable: '--font-overpass',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: '100 900', style: 'normal', src: ['./src/assets/fonts/overpass-latin.woff2'] },
        ],
      },
    },
  ],
});
