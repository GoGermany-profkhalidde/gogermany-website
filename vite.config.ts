import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const pickHttpOrigin = (value?: string): string => {
    const cleaned = (value || '').trim().replace(/\/+$/, '');
    return /^https?:\/\/[^/\s]+/i.test(cleaned) ? cleaned : '';
  };
  const safeApiBase =
    pickHttpOrigin(process.env.VITE_API_BASE_URL) ||
    pickHttpOrigin(env.VITE_API_BASE_URL);
  const rootDir = import.meta.dirname ?? process.cwd();

  return {
    base: '/',
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(safeApiBase),
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const distIndexHtml = path.resolve(distDir, 'index.html');
          const dist404Html = path.resolve(distDir, '404.html');
          if (fs.existsSync(distIndexHtml)) {
            fs.copyFileSync(distIndexHtml, dist404Html);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
