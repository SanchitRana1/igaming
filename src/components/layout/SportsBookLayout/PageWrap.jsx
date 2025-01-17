import React from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { PageLayoutWrapper, NavbarWrapper } from './style';
import SportsBookSidebar from '../SportsBookSidebar';
import Footer from '../Footer';
import MobileSportsBookSidebar from '../SportsBookSidebar/Sports/MobileSportsBookSidebar';
import SportsBannerSlider from './SportsBannerSlider';
import Settings from './Settings';
import SportsbookNavbar from '../../../pages/Sportsbook/SportsbookNavbar';

const PagesWrap = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  return (
    <>
      <PageLayoutWrapper>
        <SportsBannerSlider />
        <Settings />

        <Box className="main-content-holder">
          {isDesktop ? <SportsBookSidebar /> : <MobileSportsBookSidebar />}
          <NavbarWrapper>
            <SportsbookNavbar />
            <Outlet />
          </NavbarWrapper>
        </Box>
      </PageLayoutWrapper>
      <Footer />
    </>
  );
};

export default PagesWrap;
