import React from 'react';
import './PageLayoutStyle.scss';
import { Outlet } from 'react-router-dom';
import SideNavbar from '../components/layout/SideNavbar';
import Header from '../components/layout/Header';

const PageLayout = () => {
  console.log()

  return (
    <div className="page-layout">
      <SideNavbar />
      <Header />
      <div className="page-wrapper">
        <div className="page-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
