import React, { lazy, useEffect, useState } from 'react';
import { Route, Routes , useLocation} from 'react-router-dom';
import BrowserCookies from 'universal-cookie';
// eslint-disable-next-line import/no-cycle
import SideNavBar from 'components/layout/SideNavBar/index';
import Header from 'components/layout/Header/index';
import { useSelector } from 'react-redux';
import { isArray } from 'lodash';
import ChatDrawer from 'components/layout/ChatDrawer/index';
import Layout from 'SportsBookNode/sportsbookPages/Layout/index';
import Cookies from 'components/layout/Cookies/index';
// import BlogContent from 'pages/Blog/blogContent';
import routes from './routesList';
import RouteValidator from './RouteValidator';
import { SPORTS_ROUTE } from './sportsRouteList';

const NotFound = lazy(() => import('components/layout/404/index'));

const CustomRoutes = () => {
  const { settingData } = useSelector((state) => state.general);
  const [showCookies, setShowCookies] = useState(true)
  const browserCookies = new BrowserCookies()
  const location = useLocation()


  // Needed in V6 of react-router-dom
  const createMuliRoute = (allRoutes) => {
    const flattenRoutes = [];
    allRoutes.forEach((route) => {
      if (isArray(route?.path)) {
        flattenRoutes.push(
          ...route.path.map((path) => ({
            path,
            component: route.component,
            isPrivate: route.isPrivate,
            showHeader: route.showHeader,
            showFooter: route.showFooter,
          }))
        );
      } else {
        flattenRoutes.push(route);
      }
    });
    return flattenRoutes;
  };

  // const cookiesState = localStorage.getItem("cookies")

  useEffect(() => {
    if (browserCookies.get('z50')) {
      setShowCookies(false)
    }
  }, [])

  // useEffect(() => {
  //   window.scrollTo(0,0)
   
  // }, [location.key]);

  // const ScrollToTop = ({ children }) => {
  //   const location = useLocation();
  
  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //   }, [location.pathname]);
  
  //   return <>{children}</>;
  // };

  return (
    <>
      {settingData?.maintenance ? null : (
        <div id='content-top'>
          {' '}
          <SideNavBar />  <Header /> <ChatDrawer />


          {showCookies && <Cookies setShowCookies={setShowCookies} browserCookies={browserCookies} />}
          {/* <h1 style={{color:"white" ,position:"absolute" ,  zIndex:"999999999999999999"}}>asdfasdfasdfasdfasdfsadfsdf</h1> */}
        </div>
      )}
  {/* <ScrollToTop> */}
      <Routes>
        {createMuliRoute([...routes]).map((route) => (
          <Route
            path={route.path}
            key={route.path}
            exact
            render={() => <RouteValidator route={route} />}
            element={<RouteValidator route={route} />}
          />
        ))}

        <Route path="/sports" key="sports" element={<Layout />}>

          {SPORTS_ROUTE?.map((route) => (
            <Route
              path={route.path}
              key={route.path}
              render={() => <RouteValidator route={route} />}
              element={<route.component />}
            />
          ))}
        </Route>

        {/* <Route path="/blog/:slug" element={<BlogContent/>} /> */}

        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* </ScrollToTop> */}
    </>
  );
};

export default CustomRoutes;
