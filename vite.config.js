/* eslint-disable no-bitwise */
/* eslint-disable import/no-extraneous-dependencies */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint';
import svgr from '@svgr/rollup';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), eslint(), svgr()],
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
    server: {
      allowedHosts: ['dev.betski.com'],
    },
  },
  preview: {
    port: 3000,
  },
  build: {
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
