import { defineConfig } from 'tsdown';

import tailwindcss from '@tailwindcss/postcss';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: { tsc: { build: true } },
  outDir: 'dist',
  clean: true,
  sourcemap: true,
  treeshake: true,
  unbundle: true,
  // tsdown owns CSS extraction; a second PostCSS plugin overwrites the
  // emitted stylesheet with a JavaScript placeholder.
  css: {
    transformer: 'postcss',
    splitting: false,
    fileName: 'style.css',
    target: false,
    postcss: { plugins: [tailwindcss()] },
  },
});
