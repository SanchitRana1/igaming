import React from 'react';
import { Box } from '@mui/material';
import { SportsBookSidebarWrapper } from './style';
import Sports from './Sports';
import NavRoutes from './NavRoutes';

const SportsBookSidebar = () => (
  <SportsBookSidebarWrapper>
    <Box className="sportsbook-sidebar-wrap">
      <Box className="sportsbook-sidenav-box">
        <NavRoutes />
      </Box>
      <Sports />
    </Box>
  </SportsBookSidebarWrapper>
);

export default SportsBookSidebar;
