import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { Outlet } from 'react-router-dom';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PageLayoutWrapper from './style';

const PageLayout = ({ className }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('xl'));

  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(!isSmallScreen);

  return (
    <PageLayoutWrapper className="page-layout">
      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />
      <Header className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''}`} />
      <Box className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${className}`}>
        <Box className="page-wrapper-inner">
          <Box className="page-container">
            <Outlet />
          </Box>
        </Box>
        <Footer />
      </Box>
    </PageLayoutWrapper>
  );
};

export default PageLayout;
