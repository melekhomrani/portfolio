import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://melekhomrani.github.io',
  // GitHub Pages serves this repo from /portfolio/. Without `base`, every asset
  // URL points at the domain root and the live page comes up blank.
  base: '/portfolio/',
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
