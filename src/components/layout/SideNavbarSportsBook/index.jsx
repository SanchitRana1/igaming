import React from 'react';
import { Box } from '@mui/material';
// import NavRoutes from './NavRoutes';
import Sports from './Sports';

const SportsBookSidebar = ({ isSideNavbarOpen }) => (
  <Box component="ul" className="list-item-box">
    <Box component="li" className="list-item">
      <Sports isSideNavbarOpen={isSideNavbarOpen} />
    </Box>
  </Box>
);

export default SportsBookSidebar;
