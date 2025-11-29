import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/wealthflow-app/', // Ensures assets are linked correctly on GitHub Pages
  define: {
    // Polyfill process.env.API_KEY for the browser environment
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || '')
  },
  build: {
    outDir: 'dist'
  }
});