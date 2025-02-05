import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '@mui/material';
// import './HeaderStyle.scss';
import { useDispatch, useSelector } from 'react-redux';
import AuthSection from './compoents/AuthSection';
import headerContent from './constant';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';
import HeaderWrapper from './style';
import { getAuthToken } from '../../../utils/tokenOps';
import { pusherStart } from '../../../redux-saga/notifications/notifications.redux';
// import { pusherStart } from '../../../redux-saga/notifications/notifications.redux';

const Header = ({ className }) => {
  const theme = useTheme();
  const { isLoggedIn } = useAuthHooks();
  const dispatch = useDispatch();
  const { loginData } = useSelector((state) => state.auth);
  const authToken = getAuthToken();
  const token = !!authToken;

  useEffect(() => {
    if (token && loginData?.id) {
      dispatch(pusherStart(loginData?.id));
      console.log(loginData, 'userData');
    }
  }, [dispatch, token, loginData]);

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
