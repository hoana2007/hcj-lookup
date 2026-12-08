import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages trả 404.html cho route lạ → copy nội dung index.html sang 404.html
// để React Router vẫn đọc đúng URL gốc khi reload trực tiếp.
const spaFallback = () => ({
  name: 'spa-404-fallback',
  apply: 'build',
  closeBundle() {
    const index = path.resolve('dist/index.html');
    const notFound = path.resolve('dist/404.html');
    if (fs.existsSync(index)) fs.copyFileSync(index, notFound);
  },
});

export default defineConfig({
  plugins: [react(), spaFallback()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
});
