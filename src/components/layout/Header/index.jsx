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
import HeaderWrapper from './style';
import useWebSocket from '../../../socket/hooks/useWebSocket';
import MobileBottomNavbar from './compoents/MobileBottomNavbar/MobileBottomNavbar';

const Header = ({ className }) => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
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

  const handlePrivateSocketData = (event, data) => {
    // console.log(data);
    // if (data?.daily_loss_limit !== null && Number(data?.total_todays_net_loss) > Number(data?.daily_loss_limit)) {
    // setLinitMsg("You have reached todays loss limit")
    // setShowConfirm(true)
    // return
    // }
    // if (data?.weekly_loss_limit !== null && Number(data?.total_week_net_loss) > Number(data?.weekly_loss_limit)) {
    // // setLinitMsg("You have reached weekly loss limit")
    // setShowConfirm(true)
    // return
    // }
    // if (data?.monthly_loss_limit !== null && Number(data?.total_month_net_loss) > Number(data?.monthly_loss_limit)) {
    // setLinitMsg("You have reached monthly loss limit");
    // setShowConfirm(true)
    // return
    // }
    // setShowConfirm(true)
    // toast.error('daily loss limit is exceeded')
    switch (event) {
      case 'balance': {
        if (data?.balance || data?.payload?.balance) {
          dispatch(updateUserBalance({ balance: data?.balance || data?.payload?.balance }));
        }
        // dispatch(updateUserBalance({ balance: data || data?.payload }))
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
              <HeaderProfileSection />
            </>
          ) : (
            <AuthSection />
          )}
          <AuthModel />
        </div>
      </HeaderWrapper>

      {isMobileScreen ? <MobileBottomNavbar /> : null}
    </>
  );
};

export default Header;
