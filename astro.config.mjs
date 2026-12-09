// @ts-check
import { createHash } from 'node:crypto';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { restoreStill } from './src/scripts/still.ts';

/** @type {[string, ...string[]]} */
const LATIN = [
  'U+0000-00FF',
  'U+0131',
  'U+0152-0153',
  'U+02BB-02BC',
  'U+02C6',
  'U+02DA',
  'U+02DC',
  'U+0304',
  'U+0308',
  'U+0329',
  'U+2000-206F',
  'U+20AC',
  'U+2122',
  'U+2191',
  'U+2193',
  'U+2212',
  'U+2215',
  'U+FEFF',
  'U+FFFD',
];

export default defineConfig({
  site: 'https://nicolas.kim',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
  scopedStyleStrategy: 'class',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-AR' } },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Mochiy Pop One',
      cssVariable: '--font-display',
      fallbacks: ['Arial Rounded MT Bold', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/mochiy-pop-one-400-latin.woff2'],
            weight: '400',
            style: 'normal',
            unicodeRange: LATIN,
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'M PLUS Rounded 1c',
      cssVariable: '--font-body',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/m-plus-rounded-1c-500-latin.woff2'],
            weight: '500',
            style: 'normal',
            unicodeRange: LATIN,
          },
          {
            src: ['./src/assets/fonts/m-plus-rounded-1c-800-latin.woff2'],
            weight: '800',
            style: 'normal',
            unicodeRange: LATIN,
          },
        ],
      },
    },
  ],
  security: {
    csp: {
      directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'"],
      scriptDirective: { hashes: [`sha256-${createHash('sha256').update(restoreStill).digest('base64')}`] },
    },
  },
});
