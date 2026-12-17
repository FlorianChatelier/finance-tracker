import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

/* The language (and its pack) is chosen inside the app; see src/i18n.js. */
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@pack': fileURLToPath(new URL('./src/packs/index.js', import.meta.url)) } },
  build: { outDir: 'dist-fr', sourcemap: false, minify: 'esbuild', assetsInlineLimit: 0 }
});
