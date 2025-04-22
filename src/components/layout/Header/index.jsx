import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
// import './HeaderStyle.scss';
import { useDispatch, useSelector } from 'react-redux';
import { pusherStart } from '@reduxSaga/notifications/notifications.redux';
import { getAuthToken } from '@utils/tokenOps';
import brandLogoImg from '@stock-images/brand-logo.webp';
import { fetchUserStart, updateUserBalance } from '@reduxSaga/profile/profile.redux';
import config from '@config/app.config';
import AuthSection from './compoents/AuthSection';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';
import AuthModel from './compoents/AuthModel';
import { HeaderWrapper } from './style';
import useWebSocket from '../../../socket/hooks/useWebSocket';
import MobileBottomNavbar from './compoents/MobileBottomNavbar/MobileBottomNavbar';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { getBannerListStart } from '../../../redux-saga/banner/banner.redux';

const Header = ({ className, onBetSlipToggle }) => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { isLoggedIn } = useAuthHooks();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const authToken = getAuthToken();
  const token = !!authToken;

  useEffect(() => {
    if (token && userData?.id) {
      dispatch(pusherStart(userData?.id));
    }
  }, [dispatch, token, userData]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchUserStart());
    }
    dispatch(getBannerListStart());
  }, [dispatch, isLoggedIn]);

  const handlePrivateSocketData = (event, data) => {
    if (data?.daily_loss_limit !== null && Number(data?.total_todays_net_loss) > Number(data?.daily_loss_limit)) {
      openErrorToaster({ message: 'You have reached todays loss limit' });
    }
    if (data?.weekly_loss_limit !== null && Number(data?.total_week_net_loss) > Number(data?.weekly_loss_limit)) {
      openErrorToaster({ message: 'You have reached weekly loss limit' });
    }
    if (data?.monthly_loss_limit !== null && Number(data?.total_month_net_loss) > Number(data?.monthly_loss_limit)) {
      openErrorToaster({ message: 'You have reached monthly loss limit' });
    }
    if (data?.daily_bet_limit !== null && Number(data?.total_todays_place_bet) > Number(data?.daily_bet_limit)) {
      openErrorToaster({ message: 'You have reached the daily bet limit' });
    }
    // openErrorToaster('daily loss limit is exceeded')
    switch (event) {
      case 'balance': {
        if (data?.balance || data?.payload?.balance) {
          dispatch(updateUserBalance({ balance: data?.balance || data?.payload?.balance }));
        }
        break;
      }
      default:
        break;
    }
  };

  useWebSocket(`${config.SOCKET.BACKEND_SOCKET_URL}/getBalance`, handlePrivateSocketData, authToken);

  return (
    <>
      <HeaderWrapper theme={theme} className={`header-section ${className}`}>
        <div className="header-wrap">
          <NavLink to="/" className="brand-logo-box">
            <img src={brandLogoImg} alt="Brand Logo" />
          </NavLink>

          {isLoggedIn ? (
            <>
              <HeaderWalletSection />
              <HeaderProfileSection onBetSlipToggle={onBetSlipToggle} />
            </>
          ) : (
            <AuthSection />
          )}
          <AuthModel />
        </div>
      </HeaderWrapper>

      {isMobileScreen ? <MobileBottomNavbar onBetSlipToggle={onBetSlipToggle} /> : null}
    </>
  );
};

export default Header;
