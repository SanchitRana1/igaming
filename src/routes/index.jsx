import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
// import { Box } from '@mui/material';
import CustomRoutes from './routes';
import ScrollToTop from '../components/layout/ScrollToTop';
import NavigateToPath from '../components/layout/NavigateToPath';
import ToastWrapper from '../components/layout/ToastWrapper';

// import Loader from 'components/ui-kit/Loader/index'

const Routes = () => (
  <Router>
    <NavigateToPath />
    <ScrollToTop />
    <ToastWrapper />
    <CustomRoutes />
  </Router>
);

export default Routes;
