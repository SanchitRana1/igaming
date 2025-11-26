import React from 'react';
import ReactDOM from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import App from './App';
import './appHandlers';
import { initAudio } from './utils/audioUtils';
import betstopSound from './assets/audio/betstop.mp3';
import logging from './utils/Logging';
import i18n from './translation/index';

if (logging.sportsbookLog) {
  initAudio(betstopSound);
}

// Service worker for PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/service-worker.js')
    .then((registration) => {
      console.log('Service Worker registered with scope:', registration.scope);
    })
    .catch((error) => {
      console.error('Error registering Service Worker:', error);
    });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  <I18nextProvider i18n={i18n}>
    <App />
  </I18nextProvider>
  // </React.StrictMode>
);
