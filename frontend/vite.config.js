import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// PUBLIC_URL keeps the same meaning it had under Create React App
// (e.g. "/Bug-Reporting-System/" for GitHub Pages, "/" for Netlify).
export default defineConfig({
  base: process.env.PUBLIC_URL || '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'pages-entrypoints',
      enforce: 'post',
      generateBundle(_, bundle) {
        if (process.env.PUBLIC_URL !== '/Bug-Reporting-System/') return;
        // Known routes should return HTTP 200 even when opened from a bookmark.
        const paths = ['login', 'register', 'dashboard', 'projects/1/issues', 'projects/2/issues',
          'issues/1', 'issues/2', 'issues/3', 'issues/4'];
        for (const route of paths) {
          this.emitFile({ type: 'asset', fileName: route + '/index.html', source: bundle['index.html'].source });
        }
      },
    },
  ],
  envPrefix: ['VITE_', 'REACT_APP_'],
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: true,
    restoreMocks: true,
    testTimeout: 20000,
  },
});
