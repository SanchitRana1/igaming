import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid,
  Button,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useLocation, NavLink, useNavigate } from 'react-router-dom';
import {
  setShowChat,
  setShowSearchPopup,
} from 'redux-thunk/redux/slices/settings.slice';
import WalletSetting from 'components/layout/Header/components/CurrencyDropdown/WalletSetting';
import Wallet from 'pages/Wallet';
import Popup from 'components/ui-kit/Popup/index';

// import Metamask from 'pages/MetamaskSignUp/index';
import { HeaderSearchIcon } from 'components/ui-kit/Icons/iconComponents/HeaderSearchIcon';

// import { goldICon } from 'components/ui-kit/Icons/png/index';
import { getAuthToken } from 'helpers/cookie.helpers';
import { ROUTE_PATHS } from 'constants/index';
import { getItem } from 'helpers/localstorage.helpers';
import Signup from 'pages/Signup/index';
import { profileSidebarOptions } from 'constants/profile';
import CustomModal from 'components/ui-kit/Modal/index';
// import { getCasinoProviderList } from 'redux-thunk/thunk/casino.thunk';
// import { currencyCodeList } from 'constants/currencyCodeList';
import moment from 'moment';
// import useWebSocket from 'socket/hooks/useWebSocket';
import config from 'config/app.config';
import {
  setReadMessage,
  setShowNotificationPopup,
} from 'redux-thunk/redux/slices/notification.slice';
import Notification from 'pages/Notifications/index';
import { AccountCircle } from "@mui/icons-material/index";
import useWebSocket from 'socket/hooks/useWebSocket';
import { getCasinoProvidersStart } from '../../../redux-saga/redux/casino/index';
import { getUserInfoStart, updateUserBalance, getUserSettingStart } from '../../../redux-saga/redux/user';
import Login from '../../../pages/Login/index';
import SearchPopup from '../SearchPopup/index';
import SessionAlertDialog from './SessionAlertDialog';
import { HeaderContainer } from './style';
import useStyles from './Header.styles';
import { logoutStart, setUserLoginPopup } from '../../../redux-saga/redux/authentication/index';
import { setShowUserSignupPopup, setShowUserVerifyEmailPopup } from '../../../redux-saga/redux/signup/index';
// eslint-disable-next-line import/order
import { isMobile } from 'react-device-detect';
// import toast from 'helpers/toaster.helpers';

const Header = () => {
  const navigate = useNavigate()
  const { t } = useTranslation();
  const authToken = getAuthToken();
  const token = !!authToken;
  const [showWalletSetting, setShowWalletSetting] = useState(false);
  const [showReserMailPopup, setShowResetMailPopup] = useState(false);
  const [showSessionAlertDialog, setShowSessionAlertDialog] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [anchorElAccountDropDown, setAnchorElAccount] = useState(null);
  // const { casinoProviders, casinoCategories } = useSelector(state => state.sportbook.casino)
  const openAccountDropDown = Boolean(anchorElAccountDropDown);
  const { pathname } = useLocation();
  const { showUserLoginPopup } = useSelector((state) => state?.sportbook?.authentication)
  const { settingData } = useSelector((state) => state.general);
  const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) || {}
  const { showWalletPopup } = useSelector((state) => state.wallet);
  const [openNotification, setOpenNotification] = useState(null);
  const { showUserSignupPopup, ShowUserVerifyEmailPopup } = useSelector((state) => state.sportbook.signup);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const { showSideNav, showSearchPopup, showChat } = useSelector(
    (state) => state?.settings
  );

  const [limitMsg, setLinitMsg] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  // console.log(userInfo);

  const handlePrivateSocketData = (event, data) => {
    // console.log(data);
    if (data?.daily_loss_limit !== null && Number(data?.total_todays_net_loss) > Number(data?.daily_loss_limit)) {
      setLinitMsg("You have reached todays loss limit")
      setShowConfirm(true)
      return
    }
    if (data?.weekly_loss_limit !== null && Number(data?.total_week_net_loss) > Number(data?.weekly_loss_limit)) {
      setLinitMsg("You have reached weekly loss limit")
      setShowConfirm(true)
      return
    }
    if (data?.monthly_loss_limit !== null && Number(data?.total_month_net_loss) > Number(data?.monthly_loss_limit)) {
      setLinitMsg("You have reached monthly loss limit");
      setShowConfirm(true)
      return
    }
    // setShowConfirm(true)
    // toast.error('daily loss limit is exceeded')
    switch (event) {
      case 'balance': {
        if (data?.balance || data?.payload?.balance) {
          dispatch(updateUserBalance({ balance: data?.balance || data?.payload?.balance }))
        }
        // dispatch(updateUserBalance({ balance: data || data?.payload }))
        break
      }
      default:
        break
    }
  }

  const onCloseClick = () => {
    setShowConfirm(false);
    navigate('/casino/home')
  }

  useWebSocket(
    `${config.SOCKET_URL}/getBalance`,
    handlePrivateSocketData,
    authToken
  );

  const handleClickAccount = (event) => {
    event.stopPropagation();
    setAnchorElAccount(true);
  };
  const handleClickNotification = (event) => {
    event.stopPropagation();
    setOpenNotification(event.currentTarget);
  };
  const handleCloseNotification = (event) => {
    event.stopPropagation();
    setOpenNotification(null);
  };
  const handleCloseAccount = (event) => {
    event.stopPropagation();
    setAnchorElAccount(null);
  };
  const handleReadMessage = (id) => {
    dispatch(setReadMessage(id));
  };

  useEffect(() => {
    window.addEventListener('error', (e) => {
      if (
        e.message ===
        'ResizeObserver loop completed with undelivered notifications.'
      ) {
        const resizeObserverErrDiv = document.getElementById(
          'webpack-dev-server-client-overlay-div'
        );
        const resizeObserverErr = document.getElementById(
          'webpack-dev-server-client-overlay'
        );
        if (resizeObserverErr) {
          resizeObserverErr.setAttribute('style', 'display: none');
        }
        if (resizeObserverErrDiv) {
          resizeObserverErrDiv.setAttribute('style', 'display: none');
        }
      }
    });
  }, []);

  useEffect(() => {
    dispatch(getCasinoProvidersStart());
  }, []);

  useEffect(() => {
    if (token) {
      dispatch(getUserInfoStart())
      dispatch(getUserSettingStart())

    }
  }, [token]);

  useEffect(() => {
    if (window.location.pathname === ROUTE_PATHS.SIGNUP) {
      dispatch(setShowUserSignupPopup(true));
    } else if (window.location.pathname === ROUTE_PATHS.LOGIN) {
      dispatch(setUserLoginPopup(true));
    } else if (window.location.pathname === ROUTE_PATHS.NOTIFICATION) {
      dispatch(setShowNotificationPopup(true));
    }
  }, []);

  useEffect(() => {
    const sessionLimit = user?.user?.sessionLimit;
    const sessionDate = getItem('sessionLimit') || user?.user?.loggedInAt;
    let sessionTimer;
    if (sessionLimit) {
      sessionTimer = setInterval(() => {
        if (moment(sessionDate).add(sessionLimit, 'hours').isBefore(moment())) {
          setShowSessionAlertDialog(true);
          clearInterval(sessionTimer);
        }
      }, 60 * 1000);
    }
    return () => clearInterval(sessionTimer);
  }, [user, toggle]);

  const handleLogOut = () => {
    if (window?.sbIframe) window?.sbIframe?.killIframeSession();
    dispatch(logoutStart());
    navigate('/');
    // window.location.href = '/'
  };

  const classes = useStyles();

  const formattedAmount = useMemo(() => new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(userInfo?.Wallet?.amount), [userInfo]);

  return (
    <HeaderContainer>
      <Grid
        className={`header ${!showSideNav ? 'header-close-container' : 'header-open-container'} ${!showChat ? 'chat-close' : 'chat-open'}`}
      >
        <Grid
          display="flex"
          alignItem="center"
          justifyContent="space-between"
          className="header-content"
        >
          <div onClick={() => navigate("/")} className='cursor-pointer'>
            <img
              className="brand-logo-size"
              height={100}
              width={100}
              src={
                settingData?.siteInformation?.logo
                  ? settingData.siteInformation.logo
                  : '/images/z50logo.png'
              }
              alt="Brand Logo"

            />
          </div>

          {token ? (
            <Grid className="header-right" display="flex" alignItems="center">
              {userInfo &&
                <Grid className="account-btn-wrap">
                  <Grid className="wallet-dropdown">
                    <Typography style={{ color: 'white', fontWeight: 'bold', background: "var(--socialLinksBg)", padding: ".5rem", borderRadius: "4px", fontSize: "14px" }}>
                      {/* CA$ {userInfo?.Wallet?.amount || 0} */}
                      CA$  {formattedAmount || 0}
                    </Typography>
                  </Grid>
                </Grid>
              }
              {/* <------------------------------------------------------Account Menu Starts---------------------------------------------------> */}

              <Grid className="account-btn-wrap">
                <Grid
                  onClick={handleClickAccount}
                  variant="outlined"
                  className={classes['balance-btn']}
                  display=" flex"
                >
                  {/* <img
                    src="/assets/images/homePage/account-status.png"
                    alt="Badge"
                    className="account-btn-img"
                  /> */}
                  <AccountCircle />
                  <Grid className={`dropdown-icon ${openAccountDropDown ? 'upicon' : ''}`}>
                    <ArrowDropDownIcon />
                  </Grid>
                </Grid>
                <Menu
                  anchorEl={anchorElAccountDropDown}
                  open={openAccountDropDown}
                  onClose={handleCloseAccount}
                  onClick={handleCloseAccount}
                  PaperProps={{ elevation: 0 }}
                  disableScrollLock
                  className={`${classes['header-user-menu']} ${showChat && 'd-none d-md-block'}`}
                  MenuListProps={{ className: classes['user-section-list'] }}
                  style={{
                    marginRight: showChat
                      ? 'calc(100vh - (var(--chatDrawerWidth)) - 100px)'
                      : '15px',
                  }}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                >
                  <MenuItem className="" m={0}>
                    <div className="user-name">
                      <h4 className="m-0">
                        {t('hello')}, {userInfo?.username || t('user')}
                      </h4>
                    </div>
                  </MenuItem>

                  {profileSidebarOptions.map(
                    ({ path, Icon, name, isLogout = false, isActive }) =>
                      !isLogout ? (
                        isActive && (
                          <MenuItem key={name}>
                            <NavLink to={path[0]} className="dropdown-item">
                              <Icon /> {t(name)}
                            </NavLink>
                          </MenuItem>
                        )
                      ) : (
                        <MenuItem onClick={handleLogOut} key={name}>
                          <NavLink to="#" activeClassName="dropdown-item">
                            <Icon />
                            {t(name)}
                          </NavLink>
                        </MenuItem>
                      )
                  )}
                </Menu>
              </Grid>

              {/* <------------------------------------------------------Account Menu Ends---------------------------------------------------> */}



              {/* <---------------------------------LoggedIn =>  search  , Notification ,  Chat starts-------------------------------------------> */}


              {/* {!pathname.includes(ROUTE_PATHS.SPORTS) && (
                <Button
                  type="button"
                  aria-label="search"
                  className="auth-btn default-btn"
                  onClick={() => dispatch(setShowSearchPopup(true))}
                >
                  <HeaderSearchIcon />
                </Button>
              )} */}
              <Grid
                onClick={() => dispatch(setShowChat(!showChat))}
                variant="outlined"
                // className={`${classes['balance-btn']} d-none d-xl-flex align-items-center`}
                display=" flex"
              >
                {/* <ChatIcon /> */}
              </Grid>

              {/* <---------------------------------LoggedIn => search  , Notification ,  Chat Ends-------------------------------------------> */}

            </Grid>

          ) : (
            <Grid className="header-right">
              <Button
                color="primary"
                className="auth-btn btn-primary"
                onClick={() => dispatch(setUserLoginPopup(true))}
              >
                Login
              </Button>
              <Button
                className="auth-btn btn-secondary"
                onClick={() => dispatch(setShowUserSignupPopup(true))}
              >
                Register
              </Button>

              {/* <---------------------------------LoggedOut => search  , Notification ,  Chat Starts-------------------------------------------> */}

              {pathname.includes(ROUTE_PATHS.CASINO_RAW) && !isMobile && (
                <Button
                  type="button"
                  aria-label="searchIcon"
                  className="auth-btn default-btn"
                  onClick={() => dispatch(setShowSearchPopup(true))}
                >
                  <HeaderSearchIcon />
                </Button>
              )}

              {/* <---------------------------------LoggedOut => search  , Notification ,  Chat Ends-------------------------------------------> */}
            </Grid>
          )}
        </Grid>
      </Grid>



      {/* <----------------------------------------------Popup Modal Start--------------------------------------------------------------> */}

      {showSessionAlertDialog && (
        <SessionAlertDialog
          openModal={showSessionAlertDialog}
          onCloseModal={() => setShowSessionAlertDialog(false)}
          sessionLimit={user?.user?.sessionLimit}
          handleLogout={handleLogOut}
          setToggle={setToggle}
        />
      )}

      {ShowUserVerifyEmailPopup && (
        <Popup
          handleClose={() => {
            dispatch(setShowUserVerifyEmailPopup(false));
          }}
          content={t('signupRegisterEmailPopupContent')}
        />
      )}

      {showUserSignupPopup && (
        <Signup
          showUserSignupPopup={showUserSignupPopup}
        />
      )}


      {showUserLoginPopup && (
        <Login />
      )}
      <Notification
        setOpenNotification={setOpenNotification}
        handleClickNotification={handleClickNotification}
        handleCloseNotification={handleCloseNotification}
        openNotification={openNotification}
        handleReadMessage={handleReadMessage}
      />

      {showReserMailPopup && (
        <Popup
          handleClose={() => {
            setShowResetMailPopup(false);
          }}
          content={t('signinResetMailSentSuccessContent')}
        />
      )}

      {showWalletSetting && (
        <WalletSetting onClose={() => setShowWalletSetting(false)} />
      )}

      {showWalletPopup && <Wallet />}

      {showSearchPopup && (
        <SearchPopup setShowSearchPopup={setShowSearchPopup} />
      )}

      <CustomModal
        open={showConfirm}
        handleClose={() => null}
        title={`${limitMsg}`}
      >
        <Grid sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Grid sx={4} md={4} lg={4}>
            <Button
              type="button"
              className="btn btn-secondary text-uppercase w-100"
              onClick={() => onCloseClick()}
            >
              OK
            </Button>
          </Grid>
        </Grid>
      </CustomModal>

      {/* <----------------------------------------------Popup Modal Ends--------------------------------------------------------------> */}


    </HeaderContainer>
  );
};

export default React.memo(Header);
