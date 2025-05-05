import React from 'react';
import { Box } from '@mui/material';
// import NavRoutes from './NavRoutes';
import Sports from './Sports';

const SportsBookSidebar = () => (
  <Box component="ul" className="list-item-box">
    {/* <NavRoutes /> */}
    <Sports />
  </Box>
);

export default SportsBookSidebar;
