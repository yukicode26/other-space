import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.cache/borrowed-weather-layouts-vite',
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', port: 5176, strictPort: true, fs: { allow: ['../..'] } },
});
