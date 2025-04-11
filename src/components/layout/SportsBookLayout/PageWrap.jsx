import React from 'react';
import {
  Box,
  // useMediaQuery
} from '@mui/material';
import { Outlet } from 'react-router-dom';
import { PageLayoutWrapper, NavbarWrapper } from './style';
// import SportsBookSidebar from '../SportsBookSidebar';
import Footer from '../Footer';
// import MobileSportsBookSidebar from '../SportsBookSidebar/Sports/MobileSportsBookSidebar';
import SportsBannerSlider from './SportsBannerSlider';
import Settings from './Settings';
// import SportsbookNavbar from '../../../pages/Sportsbook/OldCode/SportsbookNavbar';
import Home from '../../../pages/Sportsbook/Home';

const PagesWrap = () => (
  // const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  <>
    <PageLayoutWrapper>
      <SportsBannerSlider />
      <Settings />

      <Box className="main-content-holder">
        {/* {isDesktop ? <SportsBookSidebar /> : <MobileSportsBookSidebar />} */}
        <NavbarWrapper>
          <Home />
          <Outlet />
        </NavbarWrapper>
      </Box>
    </PageLayoutWrapper>
    <Footer />
  </>
);
export default PagesWrap;
