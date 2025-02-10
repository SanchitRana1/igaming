import React from 'react';
import { Navigate } from 'react-router-dom';

import MainLayout from '@component/layout/MainLayout';
import SuspenceWrapper from '../SuspenceWrapper';

const PrivateRoute = ({ Component, isAuthenticated, showFooter }) =>
  isAuthenticated ? (
    <MainLayout showFooter={showFooter}>{SuspenceWrapper(Component)}</MainLayout>
  ) : (
    <Navigate to="/casino" />
  );

export default PrivateRoute;
