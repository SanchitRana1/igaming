import React, { Suspense } from 'react';
import { CssBaseline, LinearProgress, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { Notifications } from 'react-push-notification';
import { I18nextProvider } from 'react-i18next';
// import { MetaMaskUIProvider } from '@metamask/sdk-react-ui';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ErrorBoundary from './components/layout/ErrorBoundary';
import globalStore from './store/store';
import Routes from './routes';
import i18n from './translation';
import ToastWrapper from './components/layout/ToastWrapper';
import './assets/CommonStyle.scss';
import './assets/GlobalStyle.scss';
import './App.scss';
import theme from './theme';
import config from './config/app.config';

const App = () => (
  <ThemeProvider theme={theme}>
      <Notifications />
      <CssBaseline />
    <GoogleOAuthProvider clientId={config.googleKey}>
      <I18nextProvider i18n={i18n}>
        <ErrorBoundary>
          <Provider store={globalStore}>
            <Suspense fallback={<LinearProgress />}>
              <Routes />
            </Suspense>
          </Provider>
          <ToastWrapper />
        </ErrorBoundary>
      </I18nextProvider>
    </GoogleOAuthProvider>
  </ThemeProvider>
);

export default App;
