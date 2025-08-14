import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
// import { Box } from '@mui/material';
import CustomRoutes from '@routes/routes';
import ScrollToTop from '@component/layout/ScrollToTop';
import NavigateToPath from '@component/layout/NavigateToPath';
import ToastWrapper from '@component/layout/ToastWrapper';
import MtsToast from '../components/layout/MTS';

// import Loader from 'components/ui-kit/Loader/index'

const Routes = () => (
  <Router>
    <NavigateToPath />
    <MtsToast />
    <ScrollToTop />
    <ToastWrapper />
    <CustomRoutes />
  </Router>
);

export default Routes;
