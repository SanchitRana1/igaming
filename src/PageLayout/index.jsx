import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { Outlet, useParams } from 'react-router-dom';
// import BetSlip from '../components/layout/BetSlip';
import Chatbox from '../components/layout/Chatbox';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PageLayoutWrapper from './style';
import useHandleChatbox from '../components/layout/Chatbox/hooks/useHandleChatbox';
import CashoutModel from '../pages/Sportsbook/MyBets/CashoutModel';

const PageLayout = ({ className }) => {
  const theme = useTheme();
  const { gameId } = useParams();

  const isSmallScreen = useMediaQuery(theme.breakpoints.down('xl'));
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  const { isChatBoxOpen, handleChatboxClose, handleChatboxOpen } = useHandleChatbox();
  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(!isSmallScreen);

  return (
    <PageLayoutWrapper className="page-layout">
      {/* <BetSlip isBetSlipSidebarOpen={isBetSlipSidebarOpen} setIsBetSlipSidebarOpen={setIsBetSlipSidebarOpen} /> */}

      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />

      <Header
        onBetSlipToggle={() => handleChatboxOpen()}
        handleClickSideNavbarOpen={() => setIsSideNavbarOpen((prev) => !prev)}
        isSideNavbarOpen={isSideNavbarOpen}
        className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isChatBoxOpen ? 'bet-slip-open' : ''} `}
      />

      <Box
        className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isChatBoxOpen ? 'bet-slip-open' : ''} ${className}`}
      >
        <Box className={`page-wrapper-inner ${isMobileScreen && gameId === '179' ? 'page-without-padding' : ''}`}>
          <Box className="page-container">
            <Outlet />
          </Box>
        </Box>
        <Footer />
      </Box>
      <Chatbox isChatBoxOpen={isChatBoxOpen} handleChatboxClose={handleChatboxClose} />
      <CashoutModel />
    </PageLayoutWrapper>
  );
};

export default PageLayout;
