import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './appHandlers';
import { initAudio } from './utils/audioUtils';
import betstopSound from './assets/audio/betstop.mp3';
import logging from './utils/Logging';

if (logging.sportsbookLog) {
  initAudio(betstopSound);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  <App />
  // </React.StrictMode>
);
