import React from 'react';
// import NavRoutes from './NavRoutes';
import Sports from './Sports';

const SportsBookSidebar = ({ isSideNavbarOpen, setIsSideNavbarOpen, handleOtherClick }) => (
  <Sports
    isSideNavbarOpen={isSideNavbarOpen}
    setIsSideNavbarOpen={setIsSideNavbarOpen}
    handleOtherClick={handleOtherClick}
  />
);

export default SportsBookSidebar;
