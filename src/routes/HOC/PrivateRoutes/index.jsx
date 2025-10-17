import React from 'react';
import { Navigate } from 'react-router-dom';

import MainLayout from '@component/layout/MainLayout';
import SuspenceWrapper from '../SuspenceWrapper';

const PrivateRoute = ({ Component, isAuthenticated, showFooter, isWaitlist }) =>
  isAuthenticated && !isWaitlist ? (
    <MainLayout showFooter={showFooter}>{SuspenceWrapper(Component)}</MainLayout>
  ) : (
    <Navigate to="/" />
  );

export default PrivateRoute;
