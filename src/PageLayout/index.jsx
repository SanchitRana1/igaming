import React, { useMemo, useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { Outlet, useLocation, useParams } from 'react-router-dom';
// import BetSlip from '../components/layout/BetSlip';
import { useSelector } from 'react-redux';
import SideNavbar from '../components/layout/SideNavbar';
import BetslipSidebar from '../components/layout/BetslipSidebar';
import ChatboxSidebar from '../components/layout/ChatboxSidebar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PageLayoutWrapper from './style';
import useHandleBetslipSidebar from '../components/layout/BetslipSidebar/hooks/useHandleBetslipSidebar';
import useHandleChatboxSidebar from '../components/layout/ChatboxSidebar/hooks/useHandleChatboxSidebar';
// import CashoutModel from '../pages/Sportsbook/MyBets/CashoutModel';
import BetsTableSection from '../pages/Casino/BetsTableSection';
import BetsTableSSportSection from '../pages/Sportsbook/BetsTableSection';

const PageLayout = ({ className }) => {
  const theme = useTheme();
  const { gameId } = useParams();
  const location = useLocation();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('xl'));
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  const { isBetslipSidebarOpen, handleBetslipSidebarClose, handleBetslipSidebarOpen } = useHandleBetslipSidebar();
  const { isChatboxSidebarOpen, handleChatboxSidebarClose, handleChatboxSidebarOpen } = useHandleChatboxSidebar();
  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(!isSmallScreen);
  const { currentPage } = useSelector((state) => state.sportsbook.myBets || {});
  const lowerPath = useMemo(() => location.pathname.toLowerCase(), [location.pathname]);
  const isSportsbookMyBets = useMemo(() => lowerPath.includes('/sportsbook/mybets'), [lowerPath]);
  const isSportsbookPath = useMemo(() => lowerPath.includes('/sportsbook'), [lowerPath]);
  const tableToShow = useMemo(() => {
    if (isSportsbookMyBets) {
      if (currentPage === 1) return <BetsTableSection />;
      if (currentPage === 2) return <BetsTableSSportSection />;
    }
    return isSportsbookPath ? <BetsTableSSportSection /> : <BetsTableSection />;
  }, [currentPage, isSportsbookMyBets, isSportsbookPath]);

  return (
    <PageLayoutWrapper className="page-layout">
      {/* <BetSlip isBetSlipSidebarOpen={isBetSlipSidebarOpen} setIsBetSlipSidebarOpen={setIsBetSlipSidebarOpen} /> */}

      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />

      <Header
        onBetSlipToggle={() => handleBetslipSidebarOpen()}
        onChatboxToggle={() => handleChatboxSidebarOpen()}
        handleClickSideNavbarOpen={() => setIsSideNavbarOpen((prev) => !prev)}
        isSideNavbarOpen={isSideNavbarOpen}
        className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetslipSidebarOpen ? 'bet-slip-open' : ''} ${isChatboxSidebarOpen ? 'chatbox-open' : ''}`}
      />

      <Box
        className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${isBetslipSidebarOpen ? 'bet-slip-open' : ''} ${isChatboxSidebarOpen ? 'chatbox-open' : ''} ${className}`}
      >
        <Box className={`page-wrapper-inner ${isMobileScreen && gameId === '179' ? '' : ''}`}>
          <Box className="page-container">
            <Outlet />

            {tableToShow}
          </Box>
        </Box>

        <Footer />
      </Box>

      <BetslipSidebar
        isBetslipSidebarOpen={isBetslipSidebarOpen}
        handleBetslipSidebarClose={handleBetslipSidebarClose}
      />
      <ChatboxSidebar
        isChatboxSidebarOpen={isChatboxSidebarOpen}
        handleChatboxSidebarClose={handleChatboxSidebarClose}
      />
      {/* <CashoutModel /> */}
    </PageLayoutWrapper>
  );
};

export default PageLayout;
