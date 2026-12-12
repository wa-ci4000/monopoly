import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base "./" damit die App sowohl im Browser als auch in der Capacitor-WebView (Android) lädt.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2020' },
  test: { include: ['src/**/*.test.ts'] },
});
