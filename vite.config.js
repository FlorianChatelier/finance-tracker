import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

/* Un template = un pays. Seul le pack choisi entre dans la compilation. */
const country = process.env.VITE_COUNTRY || 'fr';
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@pack': fileURLToPath(new URL('./src/packs/' + country + '.js', import.meta.url)) } },
  build: { outDir: 'dist-' + country, sourcemap: false, minify: 'esbuild', assetsInlineLimit: 0 }
});
