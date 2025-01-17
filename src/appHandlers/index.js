/* eslint-disable no-unused-vars */

const handleVitePreloadError = (() => {
  window.addEventListener('vite:preloadError', () => {
    window.location.reload();
  });
})();
