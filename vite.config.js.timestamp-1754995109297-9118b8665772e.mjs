// vite.config.js
import { defineConfig } from "file:///D:/projects%20git/Betski/frontend/node_modules/vite/dist/node/index.js";
import react from "file:///D:/projects%20git/Betski/frontend/node_modules/@vitejs/plugin-react/dist/index.mjs";
import eslint from "file:///D:/projects%20git/Betski/frontend/node_modules/vite-plugin-eslint/dist/index.mjs";
import svgr from "file:///D:/projects%20git/Betski/frontend/node_modules/@svgr/rollup/dist/index.js";
import path from "path";
import viteImagemin from "file:///D:/projects%20git/Betski/frontend/node_modules/vite-plugin-imagemin/dist/index.mjs";
var __vite_injected_original_dirname = "D:\\projects git\\Betski\\frontend";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    eslint(),
    svgr(),
    viteImagemin({
      gifsicle: { optimizationLevel: 3 },
      mozjpeg: { quality: 75 },
      optipng: { optimizationLevel: 5 },
      svgo: {
        plugins: [
          { name: "removeViewBox", active: false },
          { name: "removeEmptyAttrs", active: false }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src"),
      // Base alias for src
      "@assets": path.resolve(__vite_injected_original_dirname, "./src/assets"),
      "@stock-images": path.resolve(__vite_injected_original_dirname, "./public/assets/images/stock-images"),
      "@component": path.resolve(__vite_injected_original_dirname, "./src/components/"),
      "@config": path.resolve(__vite_injected_original_dirname, "./src/config"),
      "@helpers": path.resolve(__vite_injected_original_dirname, "./src/helpers"),
      "@hooks": path.resolve(__vite_injected_original_dirname, "./src/hooks"),
      "@network": path.resolve(__vite_injected_original_dirname, "./src/network"),
      "@pageLayout": path.resolve(__vite_injected_original_dirname, "./src/PageLayout"),
      "@page": path.resolve(__vite_injected_original_dirname, "./src/pages/"),
      "@reduxSaga": path.resolve(__vite_injected_original_dirname, "./src/redux-saga"),
      "@routes": path.resolve(__vite_injected_original_dirname, "./src/routes"),
      "@store": path.resolve(__vite_injected_original_dirname, "./src/store"),
      "@theme": path.resolve(__vite_injected_original_dirname, "./src/theme"),
      "@translation": path.resolve(__vite_injected_original_dirname, "./src/translation"),
      "@utils": path.resolve(__vite_injected_original_dirname, "./src/utils/")
    }
  },
  server: {
    hmr: {
      overlay: "true"
    },
    watch: {
      usePolling: true
    },
    // https: true,
    host: true,
    // needed for the Docker Container port mapping to work
    strictPort: true,
    port: 3e3,
    allowedHosts: ["dev.betski.com", "localhost"]
  },
  preview: {
    port: 3001
  },
  build: {
    cssCodeSplit: true,
    input: {
      app: "./index.html"
      // default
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
          if (id.includes("node_modules")) {
            return chunk(id.toString().split("node_modules/")[1].split("/")[0].toString());
          }
        }
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxwcm9qZWN0cyBnaXRcXFxcQmV0c2tpXFxcXGZyb250ZW5kXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxwcm9qZWN0cyBnaXRcXFxcQmV0c2tpXFxcXGZyb250ZW5kXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9wcm9qZWN0cyUyMGdpdC9CZXRza2kvZnJvbnRlbmQvdml0ZS5jb25maWcuanNcIjsvKiBlc2xpbnQtZGlzYWJsZSBuby1iaXR3aXNlICovXHJcbi8qIGVzbGludC1kaXNhYmxlIGltcG9ydC9uby1leHRyYW5lb3VzLWRlcGVuZGVuY2llcyAqL1xyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcclxuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0JztcclxuaW1wb3J0IGVzbGludCBmcm9tICd2aXRlLXBsdWdpbi1lc2xpbnQnO1xyXG5pbXBvcnQgc3ZnciBmcm9tICdAc3Znci9yb2xsdXAnO1xyXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJztcclxuaW1wb3J0IHZpdGVJbWFnZW1pbiBmcm9tICd2aXRlLXBsdWdpbi1pbWFnZW1pbic7XHJcblxyXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHBsdWdpbnM6IFtcclxuICAgIHJlYWN0KCksXHJcbiAgICBlc2xpbnQoKSxcclxuICAgIHN2Z3IoKSxcclxuICAgIHZpdGVJbWFnZW1pbih7XHJcbiAgICAgIGdpZnNpY2xlOiB7IG9wdGltaXphdGlvbkxldmVsOiAzIH0sXHJcbiAgICAgIG1vempwZWc6IHsgcXVhbGl0eTogNzUgfSxcclxuICAgICAgb3B0aXBuZzogeyBvcHRpbWl6YXRpb25MZXZlbDogNSB9LFxyXG4gICAgICBzdmdvOiB7XHJcbiAgICAgICAgcGx1Z2luczogW1xyXG4gICAgICAgICAgeyBuYW1lOiAncmVtb3ZlVmlld0JveCcsIGFjdGl2ZTogZmFsc2UgfSxcclxuICAgICAgICAgIHsgbmFtZTogJ3JlbW92ZUVtcHR5QXR0cnMnLCBhY3RpdmU6IGZhbHNlIH0sXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIH0pLFxyXG4gIF0sXHJcbiAgcmVzb2x2ZToge1xyXG4gICAgYWxpYXM6IHtcclxuICAgICAgJ0AnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMnKSwgLy8gQmFzZSBhbGlhcyBmb3Igc3JjXHJcbiAgICAgICdAYXNzZXRzJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjL2Fzc2V0cycpLFxyXG4gICAgICAnQHN0b2NrLWltYWdlcyc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3B1YmxpYy9hc3NldHMvaW1hZ2VzL3N0b2NrLWltYWdlcycpLFxyXG4gICAgICAnQGNvbXBvbmVudCc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy9jb21wb25lbnRzLycpLFxyXG4gICAgICAnQGNvbmZpZyc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy9jb25maWcnKSxcclxuICAgICAgJ0BoZWxwZXJzJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjL2hlbHBlcnMnKSxcclxuICAgICAgJ0Bob29rcyc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy9ob29rcycpLFxyXG4gICAgICAnQG5ldHdvcmsnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvbmV0d29yaycpLFxyXG4gICAgICAnQHBhZ2VMYXlvdXQnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvUGFnZUxheW91dCcpLFxyXG4gICAgICAnQHBhZ2UnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvcGFnZXMvJyksXHJcbiAgICAgICdAcmVkdXhTYWdhJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjL3JlZHV4LXNhZ2EnKSxcclxuICAgICAgJ0Byb3V0ZXMnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvcm91dGVzJyksXHJcbiAgICAgICdAc3RvcmUnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvc3RvcmUnKSxcclxuICAgICAgJ0B0aGVtZSc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL3NyYy90aGVtZScpLFxyXG4gICAgICAnQHRyYW5zbGF0aW9uJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjL3RyYW5zbGF0aW9uJyksXHJcbiAgICAgICdAdXRpbHMnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9zcmMvdXRpbHMvJyksXHJcbiAgICB9LFxyXG4gIH0sXHJcbiAgc2VydmVyOiB7XHJcbiAgICBobXI6IHtcclxuICAgICAgb3ZlcmxheTogJ3RydWUnLFxyXG4gICAgfSxcclxuICAgIHdhdGNoOiB7XHJcbiAgICAgIHVzZVBvbGxpbmc6IHRydWUsXHJcbiAgICB9LFxyXG5cclxuICAgIC8vIGh0dHBzOiB0cnVlLFxyXG4gICAgaG9zdDogdHJ1ZSwgLy8gbmVlZGVkIGZvciB0aGUgRG9ja2VyIENvbnRhaW5lciBwb3J0IG1hcHBpbmcgdG8gd29ya1xyXG4gICAgc3RyaWN0UG9ydDogdHJ1ZSxcclxuICAgIHBvcnQ6IDMwMDAsXHJcbiAgICBhbGxvd2VkSG9zdHM6IFsnZGV2LmJldHNraS5jb20nLCAnbG9jYWxob3N0J10sXHJcbiAgfSxcclxuICBwcmV2aWV3OiB7XHJcbiAgICBwb3J0OiAzMDAxLFxyXG4gIH0sXHJcbiAgYnVpbGQ6IHtcclxuICAgIGNzc0NvZGVTcGxpdDogdHJ1ZSxcclxuICAgIGlucHV0OiB7XHJcbiAgICAgIGFwcDogJy4vaW5kZXguaHRtbCcsIC8vIGRlZmF1bHRcclxuICAgIH0sXHJcbiAgICByb2xsdXBPcHRpb25zOiB7XHJcbiAgICAgIG91dHB1dDoge1xyXG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBjb25zaXN0ZW50LXJldHVyblxyXG4gICAgICAgIG1hbnVhbENodW5rcyhpZCkge1xyXG4gICAgICAgICAgZnVuY3Rpb24gY2h1bmsobikge1xyXG4gICAgICAgICAgICBsZXQgaGFzaCA9IDA7XHJcbiAgICAgICAgICAgIGlmIChuLmxlbmd0aCA9PT0gMCkgcmV0dXJuIGhhc2g7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbi5sZW5ndGg7IGkgKz0gMSkge1xyXG4gICAgICAgICAgICAgIGNvbnN0IGNoYXIgPSBuLmNoYXJDb2RlQXQoaSk7XHJcbiAgICAgICAgICAgICAgaGFzaCA9IChoYXNoIDw8IDUpIC0gaGFzaCArIGNoYXI7XHJcbiAgICAgICAgICAgICAgaGFzaCA9IGhhc2ggfHwgMDtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICByZXR1cm4gaGFzaC50b1N0cmluZygzNikuc3Vic3RyaW5nKDAsIDgpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdub2RlX21vZHVsZXMnKSkge1xyXG4gICAgICAgICAgICByZXR1cm4gY2h1bmsoaWQudG9TdHJpbmcoKS5zcGxpdCgnbm9kZV9tb2R1bGVzLycpWzFdLnNwbGl0KCcvJylbMF0udG9TdHJpbmcoKSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgfSxcclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFFQSxTQUFTLG9CQUFvQjtBQUM3QixPQUFPLFdBQVc7QUFDbEIsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUNqQixPQUFPLFVBQVU7QUFDakIsT0FBTyxrQkFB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
