import React, { Suspense } from 'react';
import { CssBaseline, LinearProgress, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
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
  <GoogleOAuthProvider clientId={config.googleKey}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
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
    </ThemeProvider>
  </GoogleOAuthProvider>
);

export default App;
