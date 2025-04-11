import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { Outlet } from 'react-router-dom';
// import BetSlip from '../components/layout/BetSlip';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PageLayoutWrapper from './style';
import Chatbox from '../components/layout/Chatbox';

const PageLayout = ({ className }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('xl'));

  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(!isSmallScreen);
  const [isBetSlipOpen, setIsBetSlipOpen] = useState(false);

  return (
    <PageLayoutWrapper className="page-layout">
      {/* <BetSlip 
        isBetSlipOpen={isBetSlipOpen} 
        setIsBetSlipOpen={setIsBetSlipOpen} 
      /> */}

      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />

      <Header
        onBetSlipToggle={() => setIsBetSlipOpen(!isBetSlipOpen)}
        className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetSlipOpen ? '' : ''} `}
      />

      <Box
        className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetSlipOpen ? '' : ''} ${className}`}
      >
        <Box className="page-wrapper-inner">
          <Box className="page-container">
            <Outlet />
          </Box>
        </Box>
        <Footer />
      </Box>
      <Chatbox />
    </PageLayoutWrapper>
  );
};

export default PageLayout;
