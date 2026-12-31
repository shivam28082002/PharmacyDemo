import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// https://vitejs.dev/config/
// base is '/PharmacyDemo/' for the production build (GitHub Pages project site)
// and '/' for local dev so http://localhost:5173 still works at the root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/PharmacyDemo/' : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
}));
