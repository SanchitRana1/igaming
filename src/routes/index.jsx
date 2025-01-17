import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Box } from '@mui/material';
import CustomRoutes from './routes';
import ScrollToTop from '../components/layout/ScrollToTop';
import NavigateToPath from '../components/layout/NavigateToPath';
import ToastWrapper from '../components/layout/ToastWrapper';
import CashoutModel from '../pages/Sportsbook/MyBets/CashoutModel';
import PageLayout from '../PageLayout';

// import Loader from 'components/ui-kit/Loader/index'

const Routes = () => (
  <Box className="main-container">
    <Router>
      <NavigateToPath />
      <ScrollToTop />
      <ToastWrapper />
      <PageLayout>
        <CustomRoutes />
      </PageLayout>
      <CashoutModel />
    </Router>
  </Box>
);

export default Routes;
