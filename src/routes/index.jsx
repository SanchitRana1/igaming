import React, { Suspense } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Box, LinearProgress } from '@mui/material';
import CustomRoutes from './routes';
import ScrollToTop from '../components/layout/ScrollToTop';
import NavigateToPath from '../components/layout/NavigateToPath';
import Header from '../components/layout/Header';
import ToastWrapper from '../components/layout/ToastWrapper';
import MtsToast from '../components/layout/MTS';
import CashoutModel from '../pages/Sportsbook/MyBets/CashoutModel';

// import Loader from 'components/ui-kit/Loader/index'

const Routes = () => (
  <Box className="main-container">
    <Router>
      <Header />
      <MtsToast />
      <Suspense fallback={<LinearProgress />}>
        <NavigateToPath />
        <ScrollToTop />
        <ToastWrapper />
        <CustomRoutes />
        <CashoutModel />
      </Suspense>
    </Router>
  </Box>
);

export default Routes;
