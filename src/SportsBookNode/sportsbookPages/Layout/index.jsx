import React, { useEffect, useState } from 'react';

import { Outlet, useLocation, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Grid } from '@mui/material';

// import { isMobile } from "react-device-detect";

import { SPORTBOOK_ROUTES } from 'SportsBookNode/utils/common/routes';
import Footer from 'components/layout/Footer/index';
import { getSportsStart, getTopSportStart } from '../../../redux-saga/redux/filters/index';
import useStyles from './Layouts.styles';
// import SideBarTopSports from './SideBarTopSports';
// import SubHeader from './SubHeader/index';
import RightSidebar from './RightSidebar';
import { getReconnectionStart } from '../../../redux-saga/redux/matches/index';
import { liveSocket, preLiveSocket } from '../../utils/common/socket.config';
// import SbFooter from "../../../../components/Footer/SbFooter";

const Layout = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const location = useLocation()
  const [searchEnable, setSearchEnable] = useState(false);
  const params = useParams();
  const { showSideNav, isChatCollapse, showChat } = useSelector(
    (state) => state?.settings
  );


  const IsResultPage = location.pathname === SPORTBOOK_ROUTES.RESULT;
  const IsMybetPage = location.pathname === SPORTBOOK_ROUTES.MYBETS;
  const IsFavouritePage = location.pathname === SPORTBOOK_ROUTES.FAVOURITES;


  const sportId = params?.sportId;

  const updateSearchParams = () => {
    const searchParams = new URLSearchParams(location.search);
    const isSearch = searchParams.get("search");
    setSearchEnable(isSearch ? parseInt(isSearch) === 1 : false);
  };

  // Call initially to set the state

  useEffect(() => {
    updateSearchParams();

    // Update state on URL change
    const handlePopState = () => {
      updateSearchParams();
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [location.search]);


  const reconnectHandler =
    ({ isLive }) =>
      () => {
        dispatch(
          getReconnectionStart({ isReconnect: true, isReconnectLive: isLive })
        );
      };

  useEffect(() => {
    dispatch(getSportsStart());
    dispatch(getTopSportStart())
    liveSocket.io.on('reconnect', reconnectHandler({ isLive: true }));
    preLiveSocket.io.on('reconnect', reconnectHandler({ isLive: false }));
  }, []);


  return (<>
    <Box 
    // className={classes.sportsBookWrap}
    className={`${classes.sportsBookWrap} ${!showSideNav ? '' : 'sidebar-close-container-page'}`}
    >
      {/* <Grid className={classes.sportsSidebarWrap}>
				<SideBarTopSports />
			</Grid> */}
      <Grid className={classes.sportsMiddile}>
        {/* {((sportId !== "home" && sportId !== "schedule" && !(IsMybetPage || IsResultPage || IsFavouritePage))) && <SubHeader />} */}

        {/* {  (IsMybetPage || IsResultPage || IsFavouritePage) || (sportId && !searchEnable)  && <SubHeader />} */}

        <Grid className={classes.sportsMiddileContent}>
          <Outlet />
          {/* {isMobile && <SbFooter />} */}
        </Grid>
      </Grid>
      <RightSidebar />
    </Box>
    <Footer />
  </>
  );
};

export default React.memo(Layout);
