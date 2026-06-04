import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  pusherStart,
  getUserNotificationStart,
  prependNotification,
} from '@reduxSaga/notifications/notifications.redux';
import { getAuthToken } from '@utils/tokenOps';
import brandLogoImg from '@stock-images/brand-logo-white-fifa.webp';
import { fetchUserStart } from '@reduxSaga/profile/profile.redux';
import config from '@config/app.config';
import { debounce } from 'lodash';
import i18next from 'i18next';
import GiftBoxIcon from '@assets/icons/Gift-Box';
import AuthSection from './components/AuthSection';
import useAuthHooks from './hooks/useAuthHooks';
import HeaderWalletSection from './components/HeaderWalletSection';
import HeaderProfileSection from './components/HeaderProfileSection';
import AuthModel from './components/AuthModel';
import RefundedModal from './components/RefundedModal';
import BonusClaimModal from './components/BonusClaimModal';
import useWebSocket from '../../../socket/hooks/useWebSocket';
import MobileBottomNavbar from './components/MobileBottomNavbar/MobileBottomNavbar';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { getBannerListStart } from '../../../redux-saga/banner/banner.redux';
import { getUserWalletsStart, updateWalletBalance } from '../../../redux-saga/user/user.redux';
import { customGameId } from './constant';
import { getRecentCasinoWinsStart, startLiveBetsPoll } from '../../../redux-saga/casino/casinoBets/casinoBets.redux';
import { removeNewBetBtWS, startLiveSportsBetsPoll } from '../../../redux-saga/sportsbook/sportsBets/sportsBets.redux';
import { updateRecentBetsFromMts } from '../../../redux-saga/sportsbook/betslip/betslip.redux';
import DepositModal from '../../Common_Sections/DepositModalSection';
import { fetchVipUserStart } from '../../../redux-saga/vip/vip.redux';
import { toggleWithdrawDepositModal } from '../../../redux-saga/UI/UI.redux';
import WaitingListAuthModel from './components/WaitingListAuthModel';
import {
  getWaitlistStart,
  // getWaitlistDetailsStart,
  setChangeWaitlistStatus,
} from '../../../redux-saga/auth/auth.redux';
import { getProviderListStart } from '../../../redux-saga/casino/allGames/allGames.redux';
import { fetchActiveRacesConfigsStart } from '../../../redux-saga/races/races.redux';
import { HeaderWrapper } from './style';

// const brandLogoImg = '/assets/images/stock-images/brand-logo-white-1.webp';
// import FreeSpinModal from '../../Common_Sections/FreeSpinModal';
// import { getUserNotificationStart, prependNotification } from '../../../redux-saga/notifications/notifications.redux';

const Header = ({ className, onBetSlipToggle, handleClickSideNavbarOpen, isSideNavbarOpen }) => {
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { isLoggedIn } = useAuthHooks();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.profile);
  const { gameId } = useParams();
  const navigate = useNavigate();
  const gameIdRef = useRef(gameId);
  const authToken = getAuthToken();
  const token = !!authToken;

  const { userWallets } = useSelector((state) => state.user);
  const { isWaitlist } = useSelector((state) => state.auth);
  const userWalletsRef = useRef(userWallets);
  const { providerList } = useSelector((state) => state.casino.allGames);
  const IntercomId = import.meta.env.VITE_APP_INTERCOM_APP_ID;

  const { isWithdrawDepositModalOpen } = useSelector((state) => state.UI);
  const openDepositModal = isWithdrawDepositModalOpen;
  const handleOpenDepositModal = () => dispatch(toggleWithdrawDepositModal(true));
  const handleCloseDepositModal = () => dispatch(toggleWithdrawDepositModal(false));

  const [openRefundedModal, setOpenRefundedModal] = useState(false);
  const handleOpenRefundedModal = () => setOpenRefundedModal(true);
  const handleCloseRefundedModal = () => setOpenRefundedModal(false);

  const [openBonusClaimModal, setOpenBonusClaimModal] = useState(false);
  const handleOpenBonusClaimModal = () => setOpenBonusClaimModal(true);

  const handleBrandLogoClick = useCallback(
    (event) => {
      event.preventDefault();

      if (isMobileScreen && isSideNavbarOpen) {
        handleClickSideNavbarOpen();
      }

      navigate('/');
    },
    [handleClickSideNavbarOpen, isMobileScreen, isSideNavbarOpen, navigate]
  );

  const handleNotificationSocket = useCallback(
    (event, data) => {
      if (event !== 'notification' || !data) return;
      // console.log('handleNotificationSocket: ',data)
      dispatch(prependNotification(data));
      setTimeout(() => {
        dispatch(getUserNotificationStart({ page: 1, limit: 10, pusher: true }));
      }, 1000);
    },
    [dispatch]
  );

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
  }, [dispatch, token, userData, IntercomId]);

  useEffect(() => {
    gameIdRef.current = gameId;
  }, [gameId]);

  useEffect(() => {
    if (providerList?.length === 0) {
      dispatch(getProviderListStart());
    }
  }, [dispatch, providerList?.length]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchUserStart());
      dispatch(getUserWalletsStart());
    }
    dispatch(getBannerListStart());
    dispatch(getWaitlistStart());
    dispatch(getRecentCasinoWinsStart());
    dispatch(fetchActiveRacesConfigsStart());
  }, [dispatch, isLoggedIn]);

  useEffect(() => {
    if (userData && isLoggedIn) {
      if (userData?.username === waitListUserName || userData?.userName === waitListUserName) {
        dispatch(setChangeWaitlistStatus(false));
      }
    }
  }, [dispatch, userData, isLoggedIn, waitListUserName]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchVipUserStart());
    }
  }, [isLoggedIn, dispatch]);

  const debouncedFetchVipUser = useMemo(
    () =>
      debounce(() => {
        dispatch(fetchVipUserStart());
      }, 500),
    [dispatch]
  );

  useEffect(
    () => () => {
      debouncedFetchVipUser.cancel();
    },
    [debouncedFetchVipUser]
  );

  const handlePrivateSocketData = useCallback(
    (event, data) => {
      const currentGameId = gameIdRef.current;
      if (data?.daily_loss_limit !== null && Number(data?.total_todays_net_loss) > Number(data?.daily_loss_limit)) {
        openErrorToaster({ message: t('dailyLossLimitReached') });
      }
      if (data?.weekly_loss_limit !== null && Number(data?.total_week_net_loss) > Number(data?.weekly_loss_limit)) {
        openErrorToaster({ message: t('weeklyLossLimitReached') });
      }
      if (data?.monthly_loss_limit !== null && Number(data?.total_month_net_loss) > Number(data?.monthly_loss_limit)) {
        openErrorToaster({ message: t('monthlyLossLimitReached') });
      }
      if (data?.daily_bet_limit !== null && Number(data?.total_todays_place_bet) > Number(data?.daily_bet_limit)) {
        openErrorToaster({ message: t('dailyBetLimitReached') });
      }
      if (customGameId.includes(currentGameId)) return;

      switch (event) {
        case 'balance':
          if (
            data?.balance >= 0 ||
            data?.payload?.balance >= 0 ||
            data?.payload?.amount >= 0 ||
            data?.payload?.totalBalance >= 0
          ) {
            const walletData = userWalletsRef.current?.filter(
              (info) =>
                info?.Currency?.code === data?.payload?.currencyId ||
                info?.Currency?.id === Number(data?.payload.currencyId)
            );
            if (walletData?.length > 0) {
              dispatch(
                updateWalletBalance({
                  amount: `${data?.payload?.totalBalance || data?.balance || data?.payload?.balance || data?.payload?.amount}`,
                  currencyId: walletData[0]?.Currency?.id,
                })
              );
            }
            debouncedFetchVipUser();
          }
          break;
        default:
          break;
      }
    },
    [dispatch, t, debouncedFetchVipUser]
  );

  const handlePaymentStatus = useCallback((data) => {
    if (data.message !== null) {
      openErrorToaster({ message: data?.message });
    }
  }, []);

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
        debouncedFetchVipUser();
      }
    };
    window.addEventListener('message', messageHandler);
    return () => {
      window.removeEventListener('message', messageHandler);
    };
  }, [dispatch, debouncedFetchVipUser]);

  useEffect(() => {
    dispatch(startLiveBetsPoll());
    dispatch(startLiveSportsBetsPoll());
  }, [dispatch]);

  // ---------------- SUBSCRIPTIONS ----------------
  const { socket: privateSocket } = useWebSocket(
    authToken && userData?.id ? `${config.SOCKET.BACKEND_SOCKET_URL}/private` : null,
    () => {},
    authToken
  );

  useWebSocket(
    authToken && userData?.id ? `${config.SOCKET.BACKEND_SOCKET_URL}/getBalance` : null,
    handlePrivateSocketData,
    authToken
  );

  useWebSocket(
    authToken && userData?.id ? `${config.SOCKET.BACKEND_SOCKET_URL}/paymentStatus` : null,
    handlePaymentStatus,
    authToken
  );

  useWebSocket(
    authToken && userData?.id ? `${config.SOCKET.BACKEND_SOCKET_URL}/private-notification` : null,
    handleNotificationSocket,
    authToken
  );
  //   useWebSocket(
  //   authToken && userData?.id
  //     ? `${config.SOCKET.BACKEND_SOCKET_URL}/private-notification`
  //     : null,
  //   (event, data) => {
  //     console.log('📩 Notification socket event:', event, data);
  //     handleNotificationSocket(event, data);
  //   },
  //   authToken
  // );

  const cashouthandler = (data) => {
    try {
      if (data) {
        const { betSlipId, mtsStatus } = data;
        if (mtsStatus === 'rejected') {
          openErrorToaster({ message: `Cashout not successful, BetslipId - ${betSlipId}` });
        } else {
          openSuccessToaster({ message: `Cashout successful, BetslipId - ${betSlipId}` });
        }
      }
    } catch (err) {
      // console.log(err, 'errorrrr');
    }
  };
  // ---------------- JOIN MTS ROOM ----------------
  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (privateSocket?.current && userData?.id) {
      const socket = privateSocket.current;
      const room = `mts_status:${userData.id}`;
      privateSocket.current.emit('joinroom', room);
      privateSocket.current.emit('joinroom', `mts_cashout_msg:${userData.id}`, {}, () => {});
      privateSocket.current.on(`mts_cashout_msg`, cashouthandler);
      privateSocket.current.on('mts_status', (data) => {
        if (data.mtsStatus === 'accepted') {
          openSuccessToaster({ message: data?.message?.[i18next.language] });
          dispatch(updateRecentBetsFromMts(data));
        } else {
          setOpenRefundedModal(true);
          // openErrorToaster({ message: data?.message?.[i18next.language] });
          dispatch(removeNewBetBtWS(data));
        }
      });

      return () => {
        socket.emit('leaveroom', room);
        socket.off(room);
        socket.emit('leaveroom', `mts_cashout_msg:${userData.id}`);
        socket.off(`mts_cashout_msg:${userData.id}`);
      };
    }
  }, [privateSocket, userData, dispatch]);

  return (
    <>
      <HeaderWrapper theme={theme} className={`header-section ${className}`}>
        <Box className="header-wrap">
          <NavLink to="/" className="brand-logo-box" onClick={handleBrandLogoClick}>
            <img src={brandLogoImg} alt="Brand Logo" />
          </NavLink>

          {isLoggedIn ? (
            <>
              <Box className="header-btn-box">
                <CustomButton buttonType="primary" onClick={handleOpenBonusClaimModal} startIcon={<GiftBoxIcon />}>
                  {t('Bonus')}
                </CustomButton>
                <HeaderWalletSection
                  onDepositClick={handleOpenDepositModal}
                  handleRefundClick={handleOpenRefundedModal}
                />
              </Box>
              <HeaderProfileSection onBetSlipToggle={onBetSlipToggle} onDepositClick={handleOpenDepositModal} />
            </>
          ) : (
            <AuthSection />
          )}

          {!isWaitlist ? <AuthModel /> : <WaitingListAuthModel />}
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
      <RefundedModal open={openRefundedModal} onClose={handleCloseRefundedModal} />
      <BonusClaimModal open={openBonusClaimModal} setOpen={setOpenBonusClaimModal} />
    </>
  );
};

export default Header;
