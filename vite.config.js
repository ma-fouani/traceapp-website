import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// base: './' keeps every built asset path relative so the site works from
// any domain, subpath, or even straight from the file system / USB stick.
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1200,
  },
});
