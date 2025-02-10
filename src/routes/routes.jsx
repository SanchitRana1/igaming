import React from 'react';
import { Route, Routes } from 'react-router-dom';
import routes, { accountRoutes } from '@routes/routesList';
import RouteValidator from '@routes/RouteValidator';
// eslint-disable-next-line import/no-named-as-default
import NotFound from '@component/layout/NotFound';
// import Account from '../pages/Account';
// import SportsBookLayout from '../components/layout/SportsBookLayout';
import { ROUTE_PATHS } from '@routes/routesPath';
// import SPORTSBOOK_ROUTES from './sportsRouteList';
import PageLayout from '@pageLayout';

const CustomRoutes = () => (
  <Routes>
    <Route element={<PageLayout />}>
      {routes.map((route) => (
        <Route path={route.path} key={route.path} exact element={<RouteValidator route={route} />} />
      ))}
      {/* <Route element={<Account />}> */}
      {accountRoutes?.map((route) => (
        <Route path={route.path} key={route.path} exact element={<RouteValidator route={route} />} />
      ))}
      {/* </Route> */}

      {/* <Route element={<SportsBookLayout />}>
        {SPORTSBOOK_ROUTES.map((route) => (
          <Route path={route.path} key={route.path} exact element={<RouteValidator route={route} />} />
        ))}
      </Route> */}
    </Route>
    <Route path={ROUTE_PATHS.NOT_FOUND} element={<NotFound />} />
  </Routes>
);

export default CustomRoutes;
