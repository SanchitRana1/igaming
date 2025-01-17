import React from 'react';
import { Box, Divider, useMediaQuery } from '@mui/material';
import { useLocation } from 'react-router-dom';
import SportsbookNavbarWrapper from './style';
import OddFormat from './OddFormat';
import BetslipTabs from './BetslipTabs';
import SearchField from './SearchField';
// import SearchField from './SearchField';

const SportsbookNavbar = () => {
  const { pathname } = useLocation();
  const isMobile = useMediaQuery('(max-width: 767px)');

  return pathname !== '/sportsbook/mybets' ? (
    <SportsbookNavbarWrapper>
      <Box className="navbar-wrap">
        <BetslipTabs />
        <Box className="odds-filter-wrap">
          {!isMobile ? <SearchField /> : null}
          {/* <Divider orientation="vertical" flexItem />
        <IconButton className="refresh-btn">
          <RecentsIcon />
        </IconButton> */}
          <Divider orientation="vertical" flexItem />
          <Box className="odds-format-dropdown-box">
            <OddFormat />
          </Box>
        </Box>
      </Box>
      {isMobile ? (
        <Box className="navbar-wrap odds-filter-wrap">
          <SearchField />
        </Box>
      ) : null}
    </SportsbookNavbarWrapper>
  ) : null;
};

export default SportsbookNavbar;
