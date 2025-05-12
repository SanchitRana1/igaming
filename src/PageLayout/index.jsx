import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { Outlet } from 'react-router-dom';
// import BetSlip from '../components/layout/BetSlip';
import Chatbox from '../components/layout/Chatbox';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PageLayoutWrapper from './style';

const PageLayout = ({ className }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('xl'));

  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(!isSmallScreen);
  const [isBetSlipSidebarOpen, setIsBetSlipSidebarOpen] = useState(false);

  return (
    <PageLayoutWrapper className="page-layout">
      {/* <BetSlip isBetSlipSidebarOpen={isBetSlipSidebarOpen} setIsBetSlipSidebarOpen={setIsBetSlipSidebarOpen} /> */}

      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />

      <Header
        onBetSlipToggle={() => setIsBetSlipSidebarOpen(!isBetSlipSidebarOpen)}
        className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetSlipSidebarOpen ? 'bet-slip-open' : ''} `}
      />

      <Box
        className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetSlipSidebarOpen ? 'bet-slip-open' : ''} ${className}`}
      >
        <Box className="page-wrapper-inner">
          <Box className="page-container">
            <Outlet />
          </Box>
        </Box>
        <Footer />
      </Box>
      <Chatbox isBetSlipSidebarOpen={isBetSlipSidebarOpen} setIsBetSlipSidebarOpen={setIsBetSlipSidebarOpen} />
    </PageLayoutWrapper>
  );
};

export default PageLayout;
