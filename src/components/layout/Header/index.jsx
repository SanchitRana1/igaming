import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '@mui/material';
import AuthSection from './compoents/AuthSection';
import headerContent from './constant';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';
import HeaderWrapper from './style';

const Header = ({ className }) => {
  const theme = useTheme();
  const { isLoggedIn } = useAuthHooks();

  return (
    <HeaderWrapper theme={theme} className={`header-section ${className}`}>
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
    </HeaderWrapper>
  );
};

export default Header;
