import React, { useState } from 'react';
import './PageLayoutStyle.scss';
import { Outlet } from 'react-router-dom';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';

const PageLayout = ({ className }) => {
  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(true);

  return (
    <div className="page-layout">
      <SideNavbar isSideNavbarOpen={isSideNavbarOpen} setIsSideNavbarOpen={setIsSideNavbarOpen} />
      <Header className={`${isSideNavbarOpen ? 'sidenavbar-open' : ''}`} />
      <div className={`page-wrapper ${isSideNavbarOpen ? 'sidenavbar-open' : ''} ${className}`}>
        <div className="page-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
