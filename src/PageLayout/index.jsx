import React, { useState } from 'react';
import './PageLayoutStyle.scss';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const PageLayout = ({ className }) => {
  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(true);

  return (
    <Box className="page-layout">
      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />
      <Header className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''}`} />
      <Box className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${className}`}>
        <Box className="page-wrapper-inner">
          <Box className="page-container">
            <Outlet />
          </Box>
        </Box>
        <Footer />
      </Box>
    </Box>
  );
};

export default PageLayout;
