import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '@mui/material';
// import './HeaderStyle.scss';
import { useDispatch, useSelector } from 'react-redux';
import { pusherStart } from '@reduxSaga/notifications/notifications.redux';
import { getAuthToken } from '@utils/tokenOps';
import brandLogoImg from '@stock-images/brand-logo.webp';
import { fetchUserStart } from '@reduxSaga/profile/profile.redux';
import AuthSection from './compoents/AuthSection';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';
import AuthModel from './compoents/AuthModel';
import HeaderWrapper from './style';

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
    }
  }, [dispatch, token, loginData]);
  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchUserStart());
    }
  }, [dispatch, isLoggedIn]);

  return (
    <HeaderWrapper theme={theme} className={`header-section ${className}`}>
      <div className="header-wrap">
        <NavLink to="/">
          <img src={brandLogoImg} alt="Brand Logo" />
        </NavLink>

        {isLoggedIn ? (
          <>
            <HeaderWalletSection />
            <HeaderProfileSection />
          </>
        ) : (
          <AuthSection />
        )}
        <AuthModel />
      </div>
    </HeaderWrapper>
  );
};

export default Header;
