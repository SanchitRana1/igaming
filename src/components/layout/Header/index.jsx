import React from 'react';
import './HeaderStyle.scss';
import { NavLink } from 'react-router-dom';
import AuthSection from './compoents/AuthSection';
import headerContent from './constant';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';

const Header = ({ className }) => {
  const { isLoggedIn } = useAuthHooks();
  return (
    <header className={`header-section ${className}`}>
      <div className="header-wrap">
        <NavLink to="/">
          <img src={headerContent.brandLogoImg} alt="Brand Logo" />
        </NavLink>

        {isLoggedIn ? (
          <>
            <HeaderWalletSection />
            <HeaderProfileSection />
          </>
        ) : (
          <AuthSection />
        )}
      </div>
    </header>
  );
};

export default Header;
