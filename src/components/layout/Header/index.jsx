import React from 'react';
import './HeaderStyle.scss';
import { NavLink } from 'react-router-dom';
import HeaderWalletSection from './HeaderWalletSection';
import HeaderProfileSection from './HeaderProfileSection';
import headerContent from './constant';
// import AuthSection from "./AuthSection";

const Header = () => {
  console.log();

  return (
    <header className="header-section">
      <div className="header-wrap">
        <NavLink to='/'>
          <img src={headerContent.brandLogoImg} alt="Brand Logo" />
        </NavLink>

        <HeaderWalletSection />
        <HeaderProfileSection />
        {/* <AuthSection /> */}
      </div>
    </header>
  );
};

export default Header;
