import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { pusherStart } from '@reduxSaga/notifications/notifications.redux';
import { getAuthToken } from '@utils/tokenOps';
// import brandLogoImg from '@stock-images/brand-logo.webp';
import brandLogoImg from '@stock-images/brand-logo-white.webp';
import { fetchUserStart } from '@reduxSaga/profile/profile.redux';
import config from '@config/app.config';
import AuthSection from './compoents/AuthSection';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './compoents/HeaderWalletSection';
import HeaderProfileSection from './compoents/HeaderProfileSection';
import AuthModel from './compoents/AuthModel';
import HeaderWrapper from './style';
import useWebSocket from '../../../socket/hooks/useWebSocket';
import MobileBottomNavbar from './compoents/MobileBottomNavbar/MobileBottomNavbar';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { getBannerListStart } from '../../../redux-saga/banner/banner.redux';
import { getUserWalletsStart, updateWalletBalance } from '../../../redux-saga/user/user.redux';
import { customGameId } from './constant';
import { startLiveBetsPoll } from '../../../redux-saga/casino/casinoBets/casinoBets.redux';
import { startLiveSportsBetsPoll } from '../../../redux-saga/sportsbook/sportsBets/sportsBets.redux';
import DepositModal from '../../Common_Sections/DepositModalSection';
import { fetchVipUserStart } from '../../../redux-saga/vip/vip.redux';
import { disableBets } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const Header = ({ className, onBetSlipToggle, handleClickSideNavbarOpen, isSideNavbarOpen }) => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { isLoggedIn } = useAuthHooks();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { gameId } = useParams();
  const gameIdRef = useRef(gameId);
  const authToken = getAuthToken();
  const token = !!authToken;
  const { userWallets } = useSelector((state) => state.user);
  const userWalletsRef = useRef(userWallets);
  const IntercomId = import.meta.env.VITE_APP_INTERCOM_APP_ID;
  const fetchingVipRef = useRef(false);

  const [openDepositModal, setOpenDepositModal] = useState(false);
  const handleOpenDepositModal = () => setOpenDepositModal(true);
  const handleCloseDepositModal = () => setOpenDepositModal(false);

  useEffect(() => {
    if (token && userData?.id) {
      dispatch(pusherStart(userData?.id));
      window.Intercom('boot', {
        app_id: IntercomId,
        name: userData?.username,
        email: userData?.email,
        user_id: userData?.userId,
      });
    } else {
      window.Intercom('shutdown');
      window.Intercom('boot', { app_id: IntercomId });
    }
  }, [dispatch, token, userData]);

  useEffect(() => {
    gameIdRef.current = gameId;
  }, [gameId]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchUserStart());
      dispatch(getUserWalletsStart());
    }
    dispatch(getBannerListStart());
  }, [dispatch, isLoggedIn]);

  // Fetch vip user when logged in OR when vipUser changes
  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchVipUserStart());
    }
  }, [isLoggedIn, dispatch]);

  const handlePrivateSocketData = useCallback(
    (event, data) => {
      const currentGameId = gameIdRef.current;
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
      if (customGameId.includes(currentGameId)) return;

      switch (event) {
        case 'balance':
          if (data?.balance || data?.payload?.balance || data?.payload?.amount || data?.payload?.totalBalance) {
            const walletData = userWalletsRef.current?.filter(
              (info) =>
                info?.Currency?.code === data?.payload?.currencyId ||
                info?.Currency?.id === Number(data?.payload.currencyId)
            );
            if (walletData?.length > 0) {
              dispatch(
                updateWalletBalance({
                  amount: `${data?.payload?.totalBalance || data?.balance}`,
                  currencyId: walletData[0]?.Currency?.id,
                })
              );
            }
          }
          break;
        default:
          break;
      }
    },
    [dispatch]
  );
  const handlePaymentStatus = useCallback(
    (event, data) => {
      if (data?.message !== null) {
        openErrorToaster({ message: data?.message });
      }
    },
    [dispatch]
  );

  useEffect(() => {
    userWalletsRef.current = userWallets;
  }, [userWallets]);

  useEffect(() => {
    const messageHandler = (event) => {
      const { eventName, data } = event.data || {};
      if (eventName === 'BALANCE_UPDATED') {
        const walletData = userWalletsRef.current?.filter((info) => info?.Currency?.code === data?.currency);
        if (walletData?.length) {
          dispatch(updateWalletBalance({ balance: `${data?.balance}`, currencyId: walletData[0]?.Currency?.id }));
        }
        if (!fetchingVipRef.current) {
          fetchingVipRef.current = true;
          dispatch(fetchVipUserStart());
          setTimeout(() => {
            fetchingVipRef.current = false;
          }, 5000);
        }
      }
    };

    window.addEventListener('message', messageHandler);
    dispatch(startLiveBetsPoll());
    dispatch(startLiveSportsBetsPoll());

    return () => {
      window.removeEventListener('message', messageHandler);
    };
  }, [dispatch]);

  const handleFeedStatus = useCallback(
    (event, data) => {
      console.log('Feed Status:', data);
      if (data?.connection !== 'open') {
        dispatch(disableBets());
      }
    },
    [dispatch]
  );

  useWebSocket(
    `${config.SOCKET.BACKEND_SOCKET_URL}/getBalance`,
    (event, data) => handlePrivateSocketData(event, data),
    authToken
  );
  useWebSocket(
    `${config.SOCKET.BACKEND_SOCKET_URL}/paymentStatus`,
    (event, data) => handlePaymentStatus(event, data),
    authToken
  );
  useWebSocket(
    `${config.SOCKET.BACKEND_SOCKET_URL}/feed-status`,
    (event, data) => handleFeedStatus(event, data),
    authToken
  );

  return (
    <>
      <HeaderWrapper theme={theme} className={`header-section ${className}`}>
        <Box className="header-wrap">
          <NavLink to="/" className="brand-logo-box">
            <img src={brandLogoImg} alt="Brand Logo" />
          </NavLink>
          {isLoggedIn ? (
            <>
              <HeaderWalletSection onDepositClick={handleOpenDepositModal} />
              <HeaderProfileSection onBetSlipToggle={onBetSlipToggle} />
            </>
          ) : (
            <AuthSection />
          )}
          <AuthModel />
        </Box>
      </HeaderWrapper>

      {isMobileScreen && (
        <MobileBottomNavbar
          onBetSlipToggle={onBetSlipToggle}
          handleClickSideNavbarOpen={handleClickSideNavbarOpen}
          isSideNavbarOpen={isSideNavbarOpen}
          onWalletClick={handleOpenDepositModal}
        />
      )}

      <DepositModal open={openDepositModal} onClose={handleCloseDepositModal} />
    </>
  );
};

export default Header;
