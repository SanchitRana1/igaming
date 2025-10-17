/* eslint-disable react/prop-types */
import React from 'react';
import { getAuthToken } from '@utils/tokenOps';
import { useSelector } from 'react-redux';
import PrivateRoute from './HOC/PrivateRoutes/index';
import PublicRoute from './HOC/PublicRoutes/index';

const RouteValidator = ({ route: { component: Component, showFooter = false, isPrivate = null } }) => {
  const isAuthenticated = !!getAuthToken();
  const { isWaitlist } = useSelector((state) => state.auth);

  return isPrivate ? (
    <PrivateRoute
      isAuthenticated={isAuthenticated}
      Component={Component}
      showFooter={showFooter}
      isWaitlist={isWaitlist}
    />
  ) : (
    <PublicRoute isAuthenticated={isAuthenticated} Component={Component} showFooter={showFooter} />
  );
};

export default RouteValidator;
