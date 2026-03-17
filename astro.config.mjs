// ─────────────────────────────────────────────────────────────────────────────
// Astro Configuration – Worldhome SOBO Microsite
// Output: static (Cloudflare Pages compatible, no server runtime needed)
// ─────────────────────────────────────────────────────────────────────────────
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Static site generation – perfect for Cloudflare Pages
  output: 'static',

  // Compress final HTML output for faster delivery
  compressHTML: true,

  integrations: [
    tailwind({
      // Prevents Tailwind from injecting a base reset layer
      // (we handle our own base styles in global.css)
      applyBaseStyles: false,
    }),
  ],

  build: {
    // Inline small stylesheets automatically for fewer HTTP requests
    inlineStylesheets: 'auto',
  },

  // Vite optimisations for production build
  vite: {
    build: {
      // Raise warning threshold – luxury sites use rich assets
      chunkSizeWarningLimit: 1000,
    },
  },
});
