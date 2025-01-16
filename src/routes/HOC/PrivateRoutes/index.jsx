import React from 'react';
import { Navigate } from 'react-router-dom';

import SuspenceWrapper from '../SuspenceWrapper';
import MainLayout from '../../../components/layout/MainLayout';

const PrivateRoute = ({ Component, isAuthenticated, showFooter }) =>
  isAuthenticated ? (
    <MainLayout showFooter={showFooter}>{SuspenceWrapper(Component)}</MainLayout>
  ) : (
    <Navigate to="/casino" />
  );

export default PrivateRoute;
