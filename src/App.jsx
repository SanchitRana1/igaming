import React, { Suspense } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { Notifications } from 'react-push-notification';
import { I18nextProvider } from 'react-i18next';
// import { MetaMaskUIProvider } from '@metamask/sdk-react-ui';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ErrorBoundary from '@component/layout/ErrorBoundary';
import ToastWrapper from '@component/layout/ToastWrapper';
import globalStore from '@store/store';
import Routes from '@routes';
import i18n from '@translation';
import './assets/CommonStyle.scss';
import './assets/GlobalStyle.scss';
import config from '@config/app.config';
import theme from '@theme';
import BrandLogoLoaderSection from './components/Common_Sections/BrandLogoLoaderSection';
import './App.scss';

function App() {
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
  return (
    <ThemeProvider theme={theme}>
      <Notifications position="top-right" />
      <CssBaseline />
      <GoogleOAuthProvider clientId={config.googleKey}>
        <I18nextProvider i18n={i18n}>
          <ErrorBoundary>
            <Provider store={globalStore}>
              <Suspense fallback={<BrandLogoLoaderSection />}>
                <Routes />
              </Suspense>
            </Provider>
            <ToastWrapper />
          </ErrorBoundary>
        </I18nextProvider>
      </GoogleOAuthProvider>
    </ThemeProvider>
  );
}

export default App;
