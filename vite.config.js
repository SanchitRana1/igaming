/* eslint-disable no-bitwise */
/* eslint-disable import/no-extraneous-dependencies */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint';
import svgr from '@svgr/rollup';
import path from 'path';
import viteImagemin from 'vite-plugin-imagemin';
// import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint(),
    svgr(),
    //  PWA Plugin Added
    // VitePWA({
    //   registerType: 'autoUpdate',
    //   manifest: {
    //     name: 'Betski',
    //     short_name: 'Betski',
    //     start_url: '/',
    //     display: 'standalone',
    //     theme_color: '#000000',
    //     background_color: '#000000',
    //     orientation: 'portrait',
    //     icons: [
    //       {
    //         src: '/icons/icon-192x192.png',
    //         sizes: '192x192',
    //         type: 'image/png'
    //       },
    //       {
    //         src: '/icons/icon-512x512.png',
    //         sizes: '512x512',
    //         type: 'image/png'
    //       }
    //     ]
    //   },
    //   includeAssets: [
    //     'LogoSign.webp',
    //     'icons/icon-192x192.png',
    //     'icons/icon-512x512.png'
    //   ]
    // }),
    viteImagemin({
      gifsicle: { optimizationLevel: 3 },
      mozjpeg: { quality: 75 },
      optipng: { optimizationLevel: 5 },
      svgo: {
        plugins: [
          { name: 'removeViewBox', active: false },
          { name: 'removeEmptyAttrs', active: false },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Base alias for src
      '@assets': path.resolve(__dirname, './src/assets'),
      '@stock-images': path.resolve(__dirname, './public/assets/images/stock-images'),
      '@component': path.resolve(__dirname, './src/components/'),
      '@config': path.resolve(__dirname, './src/config'),
      '@helpers': path.resolve(__dirname, './src/helpers'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@network': path.resolve(__dirname, './src/network'),
      '@pageLayout': path.resolve(__dirname, './src/PageLayout'),
      '@page': path.resolve(__dirname, './src/pages/'),
      '@reduxSaga': path.resolve(__dirname, './src/redux-saga'),
      '@routes': path.resolve(__dirname, './src/routes'),
      '@store': path.resolve(__dirname, './src/store'),
      '@theme': path.resolve(__dirname, './src/theme'),
      '@translation': path.resolve(__dirname, './src/translation'),
      '@utils': path.resolve(__dirname, './src/utils/'),
    },
  },
  server: {
    hmr: {
      overlay: 'true',
    },
    watch: {
      usePolling: true,
    },

    // https: true,
    host: true, // needed for the Docker Container port mapping to work
    strictPort: true,
    port: 3000,
    allowedHosts: ['dev.betski.com', 'localhost'],
  },
  preview: {
    port: 3001,
  },
  build: {
    cssCodeSplit: true,
    input: {
      app: './index.html', // default
    },
    rollupOptions: {
      output: {
        // eslint-disable-next-line consistent-return
        manualChunks(id) {
          function chunk(n) {
            let hash = 0;
            if (n.length === 0) return hash;
            for (let i = 0; i < n.length; i += 1) {
              const char = n.charCodeAt(i);
              hash = (hash << 5) - hash + char;
              hash = hash || 0;
            }
            return hash.toString(36).substring(0, 8);
          }
          if (id.includes('node_modules')) {
            return chunk(id.toString().split('node_modules/')[1].split('/')[0].toString());
          }
        },
      },
    },
  },
});
