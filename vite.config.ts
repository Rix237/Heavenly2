import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';
import {
  injectSeoMetaIntoHtml,
  resolvePageSeoMeta,
  SITE_DEFAULT_ORIGIN,
} from './src/data/seoMeta';

function staticRouteMetaPlugin(): Plugin {
  const staticRoutes = [
    { filename: 'btp.html', pathname: '/services', search: '?pole=btp' },
    { filename: 'services-it.html', pathname: '/services', search: '?pole=it' },
    { filename: 'wifi-zone.html', pathname: '/wifi-zone', search: '' },
    { filename: 'contact.html', pathname: '/contact', search: '' },
  ];

  return {
    name: 'generate-static-route-meta-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf-8');
      for (const route of staticRoutes) {
        const meta = resolvePageSeoMeta(route.pathname, route.search);
        const routeHtml = injectSeoMetaIntoHtml(baseHtml, meta, SITE_DEFAULT_ORIGIN);
        fs.writeFileSync(path.join(distDir, route.filename), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), staticRouteMetaPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
