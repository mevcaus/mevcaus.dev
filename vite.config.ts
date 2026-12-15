import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloudflare Pages runs `npm run build` and serves build/, so keep that folder.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
    // scripts/prerender.mjs reads it to link each lazy page's CSS, then deletes it.
    manifest: true,
  },
});
