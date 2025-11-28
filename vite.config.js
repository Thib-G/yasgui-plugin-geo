import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  base: './',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
    // Allow serving files from the yasgui-geo-tg sibling directory
    fs: {
      allow: ['.', '../yasgui-geo-tg'],
    },
  },
});
