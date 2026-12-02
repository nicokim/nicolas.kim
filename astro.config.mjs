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
  build: { format: 'file' },
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
  // Scope travels through a component's class prop (Nico.astro), at the same specificity as the default attribute.
  scopedStyleStrategy: 'class',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-AR' } },
    }),
  ],
  fonts: [
    {
      // Lettering: the rounded, heavy pop face matches the ink-outlined titles of the drawings. Latin only (Google
      // files via impeccable font-fetch); Spanish needs nothing past U+00FF.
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
      // Reading: the same rounded terminals at body weights.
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
    // Meta CSP with build-time hashes for script-src/style-src; the rest lives in vercel.json headers.
    csp: {
      directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'"],
      scriptDirective: { hashes: [`sha256-${createHash('sha256').update(restoreStill).digest('base64')}`] },
    },
  },
});
