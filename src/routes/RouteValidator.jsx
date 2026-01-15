/* eslint-disable react/prop-types */
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAuthToken } from '@utils/tokenOps';
import { useSelector } from 'react-redux';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import PrivateRoute from './HOC/PrivateRoutes/index';
import PublicRoute from './HOC/PublicRoutes/index';
import { isSportsbookEnabledForUser } from '../helpers/sportsBookHelper';

const RouteValidator = ({
  route: { component: Component, showFooter = false, isPrivate = null, requiresSportsbookAccess = false },
}) => {
  const isAuthenticated = !!getAuthToken();
  const { isWaitlist, loginData } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  const userInfo = userData || loginData;
  const canUseSportsbook = isSportsbookEnabledForUser(environment, userInfo, waitListUserName);

  if (requiresSportsbookAccess && !canUseSportsbook) {
    return <Navigate to="/" replace />;
  }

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
