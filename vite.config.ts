import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloudflare Pages runs `npm run build` and serves build/, so keep that folder.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
  },
});
