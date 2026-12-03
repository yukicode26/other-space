import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', port: 5175, strictPort: true },
  build: {
    outDir: '../../node_modules/.cache/other-space-preview',
    emptyOutDir: true,
    rolldownOptions: { input: ['index', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'round-one'].map(name => `${import.meta.dirname}/${name}.html`) },
  },
});
