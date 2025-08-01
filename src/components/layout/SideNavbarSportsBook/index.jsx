import React from 'react';
// import NavRoutes from './NavRoutes';
import Sports from './Sports';

const SportsBookSidebar = ({ isSideNavbarOpen, setIsSideNavbarOpen }) => (
  <Sports isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />
);

export default SportsBookSidebar;
