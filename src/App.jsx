import React, { Suspense } from 'react';
import { CssBaseline, LinearProgress, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
// import { MetaMaskUIProvider } from '@metamask/sdk-react-ui';
import theme from './theme';
import ErrorBoundary from './components/layout/ErrorBoundary';
import globalStore from './store/store';
import Routes from './routes';
import i18n from './i18n';
import ToastWrapper from './components/layout/ToastWrapper';
import MainLayoutWrapper from './style';

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <I18nextProvider i18n={i18n}>
      <ErrorBoundary>
        <Provider store={globalStore}>
          <MainLayoutWrapper component="main">
            <Suspense fallback={<LinearProgress />}>
              <Routes />
            </Suspense>
          </MainLayoutWrapper>
        </Provider>
        <ToastWrapper />
      </ErrorBoundary>
    </I18nextProvider>
  </ThemeProvider>
);

export default App;
