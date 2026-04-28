import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Avatar, Badge, Box, CircularProgress, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import CustomMenuDropdown from '@component/Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButtonIcon from '@component/Common_UI/CustomButton/CustomButtonIcon';
import {
  getUpdateNotificationStart,
  getUserNotificationStart,
  setNotificationId,
} from '@reduxSaga/notifications/notifications.redux';
// import profileImg from '@stock-images/profile-img.webp';
import profileImg from '@stock-images/profilePic.png'; // New default image
// commented_sports

import BetIcon from '@assets/icons/Bet';
import BellIcon from '@assets/icons/Bell';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import timezone from 'dayjs/plugin/timezone';
import { useTranslation } from 'react-i18next';
import Lottie from 'lottie-react';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import useAuthHooks from '../hooks/useAuthHooks';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import EmailNotificationIcon from '../../../../assets/icons/Email-Notification';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import RewardDropdown from './RewardDropdown';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import profileAnimation from '../../../../../public/assets/images/json-animation/profile-animation.json';
import { normalizeNotification } from '../../../../helpers/helper';
import { isSportsbookEnabledForUser } from '../../../../helpers/sportsBookHelper';
import FreeBetModal from '../../FreeBetModal';
import FreeSpinModal from '../../../Common_Sections/FreeSpinModal';
import WelcomeBonusActivated from './WelcomeBonusActivated';
import VipLevelUPModal from './VipLevelUPModal';
import CombineModal from './CombineModal';
import RaceWinner from './RaceWinner';
// import FreeBonusModal from '../../../Common_UI/FreeBetsSpinsModal';

const HeaderProfileSection = ({ onBetSlipToggle, onDepositClick }) => {
  // commented_sports
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { renderProfileMenuList, userData } = useAuthHooks();
  const { isLoggedIn, loginData } = useSelector((state) => state.auth);
  const { vipUser } = useSelector((state) => state?.vip);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const [selectedItem, setSelectedItem] = useState();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { notificationData } = useSelector((state) => state.notifications);
  const location = useLocation();
  // const [showFreeSpinPopup, setShowFreeSpinPopup] = useState(true)
  // const notiArray = (notificationData?.data || []).map((raw, index) =>
  // normalizeNotification(raw, index)
  // );
  // const handledFreeBetIdsRef = useRef(new Set());
  // const lastShownFreeBetIdRef = useRef(null);
  const lastShownRef = useRef({
    FREE_BET_MIN_DEPOSIT_REQUIRED: null,
    FREE_SPINS_MIN_DEPOSIT_REQUIRED: null,
    WELCOME_BONUS_ACTIVATED: null,
    COMBINE_BONUS: null,
    RACE_WINNER: null,
  });

  const [showProfileAnimation, setShowProfileAnimation] = useState(false);
  const prevTierLevelRef = useRef(vipUser?.currentVipTier?.levelRank);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  // || process.env.NODE_ENV;
  const [openFreeBets, setOpenFreeBets] = useState(false);
  const [freeBetNotificationData, setFreeBetNotificationData] = useState(null);
  const [openFreeSpins, setOpenFreeSpins] = useState(false);
  const [freeSpinNotificationData, setFreeSpinNotificationData] = useState(null);
  const [openWelcomeBonus, setOpenWelcomeBonus] = useState(false);
  const [welcomeBonusNotificationData, setWelcomeBonusNotificationData] = useState(null);
  const [openCombineModal, setOpenCombineModal] = useState(false);
  const [combineNotificationData, setCombineNotificationData] = useState(null);
  const [openVipLevelUpModal, setOpenVipLevelUpModal] = useState(false);
  const [VipLevelUpNotificationData, setVipLevelUpNotificationData] = useState(null);
  const [openRaceWinnerModal, setOpenRaceWinnerModal] = useState(false);
  const [raceWinnerNotificationData, setRaceWinnerNotificationData] = useState(null);
  const notiArray = useMemo(
    () => (notificationData?.data || []).map(normalizeNotification),
    [notificationData?.data, t]
  );

  useEffect(() => {
    const prevTierLevel = prevTierLevelRef.current;
    const currentTierLevel = vipUser?.currentVipTier?.levelRank ?? null;
    let timerId = null;

    if (prevTierLevel !== null && currentTierLevel !== null && currentTierLevel > prevTierLevel) {
      setShowProfileAnimation(true);

      timerId = setTimeout(() => {
        setShowProfileAnimation(false);
      }, 5000);
    }
    // update prev for next run
    prevTierLevelRef.current = currentTierLevel;

    return () => {
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [vipUser?.currentVipTier?.levelRank]);

  dayjs.extend(localizedFormat);
  dayjs.extend(utc);
  dayjs.extend(timezone);
  const handleClose = (menuItem) => {
    setAnchorEl(null);
    if (menuItem) {
      // setSelectedItem?.(menuItem);
      // onMenuItemClick?.(menuItem);
    }
  };

  const handleClick = (event) => {
    if (location.pathname === '/notifications') {
      return;
    }
    setAnchorEl(event.currentTarget);
  };

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(
        getUserNotificationStart({
          page: 1,
          limit: 10,
        })
      );
    }
  }, [dispatch, isLoggedIn]);

  const handleNavigate = () => {
    navigate('/notifications');
    handleClose();
  };

  // useEffect(() => {
  //   if (!notiArray?.length) return;
  //   const latestFreeBetNotification = notiArray.find((n) => n.type === 'FREE_BET_MIN_DEPOSIT_REQUIRED' && !n.isRead);
  //   // console.log({ latestFreeBetNotification, data: notificationData?.data });
  //   if (!latestFreeBetNotification) return;
  //   // if it's already being shown, do nothing
  //   if (lastShownFreeBetIdRef.current === latestFreeBetNotification.id) {
  //     return;
  //   }
  //   // mark this as the currently active one
  //   lastShownFreeBetIdRef.current = latestFreeBetNotification.id;
  //   // show modal with latest data
  //   setFreeBetNotificationData(latestFreeBetNotification);
  //   setOpenFreeBets(true);
  //   // mark it read immediately so redux updates
  //   // dispatch(
  //   //   getUpdateNotificationStart({
  //   //     notificationId: latestFreeBetNotification.id,
  //   // // notificationId:"19183",
  //   //     isRead: true,
  //   //   })
  //   // );
  // }, [notiArray, notificationData?.data]);
  useEffect(() => {
    //     // mark it read immediately so redux updates
    // dispatch(
    //   getUpdateNotificationStart({
    //     notificationId: "1612",
    // // notificationId:"19183",
    //     isRead: false,
    //   })
    // );
    if (!notiArray?.length) return;

    const BONUS_CONFIG = {
      FREE_BET_MIN_DEPOSIT_REQUIRED: {
        setter: setOpenFreeBets,
        dataSetter: setFreeBetNotificationData,
      },
      FREE_SPIN_ASSIGNED: {
        setter: setOpenFreeSpins,
        dataSetter: setFreeSpinNotificationData,
      },
      WELCOME_BONUS_ACTIVATED: {
        setter: setOpenWelcomeBonus,
        dataSetter: setWelcomeBonusNotificationData,
      },
      WELCOME_FREESPIN_ACTIVATED: {
        setter: setOpenCombineModal,
        dataSetter: setCombineNotificationData,
      },
      USER_RANKED_UP: {
        setter: setOpenVipLevelUpModal,
        dataSetter: setVipLevelUpNotificationData,
      },
      RACE_WINNER: {
        setter: setOpenRaceWinnerModal,
        dataSetter: setRaceWinnerNotificationData,
      },
      FREE_SPIN_PENDING: {
        setter: setOpenFreeSpins,
        dataSetter: setFreeSpinNotificationData,
      },
    };

    Object.entries(BONUS_CONFIG).forEach(([type, config]) => {
      const notification = notiArray.find((n) => n.type === type && !n.isRead);

      if (!notification) return;

      // prevent duplicate modal
      if (lastShownRef.current[type] === notification.id) return;

      // store last shown
      lastShownRef.current[type] = notification.id;

      // open modal + set data
      config.dataSetter(notification);
      config.setter(true);
    });
  }, [notiArray]);

  return (
    <>
      <Box className="header-profile-wrap">
        <RewardDropdown />
        {isLoggedIn ? (
          <Box className="notification-dropdown-box">
            {isMobileScreen ? null : (
              <CustomTooltip placement="bottom" title={t('Notifications')}>
                <CustomButtonIcon onClick={handleClick}>
                  <Badge variant="dot" invisible={!notiArray?.some((n) => !n.isRead)}>
                    <BellIcon />
                  </Badge>
                </CustomButtonIcon>
              </CustomTooltip>
            )}

            <CustomMenu
              id="common-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={() => setAnchorEl(null)}
              MenuListProps={{
                'aria-labelledby': 'common-menu-button',
              }}
              transformOrigin={{ horizontal: 'left', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
              classCustomMenu="notification-dropdown-menu"
            >
              {notiArray?.length > 0 ? (
                <>
                  {notiArray?.slice(0, 5)?.map((menuItem, index) => (
                    <MenuItem
                      key={menuItem.id || index}
                      onClick={() => {
                        if (!menuItem.isRead && menuItem.id) {
                          dispatch(
                            getUpdateNotificationStart({
                              notificationId: menuItem.id,
                              isRead: true,
                            })
                          );
                        }
                        dispatch(
                          setNotificationId({
                            notificationId: menuItem.id,
                          })
                        );
                        // navigate('/notifications');
                        handleClose();
                      }}
                    >
                      <Box className={`notification-box ${!menuItem.isRead ? 'is-unread' : ''}`}>
                        <Box className="icon-box">
                          <Badge variant="dot" invisible={menuItem?.isRead}>
                            <EmailNotificationIcon
                              fill={
                                menuItem?.isRead
                                  ? `rgba(${theme.palette.white.mainOpacity}, 0.5)`
                                  : theme.palette.secondary.main
                              }
                            />
                          </Badge>
                        </Box>
                        <Box className="text-box">
                          <Typography
                            variant="h5"
                            className="title-text"
                            sx={{
                              color: menuItem?.isRead
                                ? `${theme.palette.brightGray.mainOpacity} !important`
                                : `${theme.palette.secondary.main} !important`,
                            }}
                          >
                            {menuItem.title}
                          </Typography>
                          <Typography
                            variant="h6"
                            className="subtitle-text"
                            dangerouslySetInnerHTML={{ __html: menuItem.description }}
                          />
                          <Typography component="span" className="time-text">
                            {menuItem.createdAt
                              ? dayjs.utc(menuItem.createdAt).local().format('YYYY-MM-DD hh:mm A')
                              : 'Invalid Date'}
                          </Typography>
                        </Box>
                      </Box>
                    </MenuItem>
                  ))}
                  <Box className="bottom-btn-box">
                    <CustomButton buttonType="tertiary" fullWidth onClick={handleNavigate}>
                      {t('viewAll')}
                    </CustomButton>
                  </Box>
                </>
              ) : (
                <MenuItem disabled>
                  <Typography sx={{ textAlign: 'center', width: '100%', minHeight: '50px', paddingTop: '10px' }}>
                    {t('noNotifications')}
                  </Typography>
                </MenuItem>
              )}
            </CustomMenu>
          </Box>
        ) : null}
        {/* commented_sports */}
        {!isSportsbookEnabledForUser(environment, userData || loginData, waitListUserName) || isMobileScreen ? null : (
          <CustomTooltip placement="bottom" title={t('Betslip')}>
            <CustomButtonIcon onClick={onBetSlipToggle}>
              <BetIcon />
            </CustomButtonIcon>
          </CustomTooltip>
        )}
        <Box className="profile-dropdown-box">
          {showProfileAnimation && (
            <Box className="profile-dropdown-animation-box">
              <Lottie animationData={profileAnimation} loop />
            </Box>
          )}
          <CustomMenuDropdown
            buttonMode="customButtonIcon"
            buttonContent={
              <Box className="profile-dropdown-progress-box">
                <Box className="circle-progress-wrap">
                  <Box className={`circle-progress-box ${vipUser?.progress >= 90 ? 'progress-animate' : ''}`}>
                    <CircularProgress variant="determinate" value={vipUser?.progress > 100 ? 100 : vipUser?.progress} />
                  </Box>
                </Box>
                <Avatar src={userData?.profileImage || profileImg} alt="Profile" />
              </Box>
            }
            menuItems={renderProfileMenuList}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          />
        </Box>
      </Box>
      <FreeBetModal
        open={openFreeBets}
        setOpen={setOpenFreeBets}
        onDepositClick={onDepositClick}
        data={freeBetNotificationData}
      />
      <FreeSpinModal
        open={openFreeSpins}
        setOpen={setOpenFreeSpins}
        data={freeSpinNotificationData}
        onDepositClick={onDepositClick}
      />
      <WelcomeBonusActivated
        open={openWelcomeBonus}
        setOpen={setOpenWelcomeBonus}
        data={welcomeBonusNotificationData}
      />
      <CombineModal open={openCombineModal} setOpen={setOpenCombineModal} data={combineNotificationData} />
      <VipLevelUPModal open={openVipLevelUpModal} setOpen={setOpenVipLevelUpModal} data={VipLevelUpNotificationData} />
      <RaceWinner open={openRaceWinnerModal} setOpen={setOpenRaceWinnerModal} data={raceWinnerNotificationData} />
      {/* <FreeBonusModal
        open={showFreeSpinPopup}
        onClose={() => setShowFreeSpinPopup(false)}
        type="freespins"
        bonusData={{
          totalSpins: 50,
          betLevel: 0.4,
          minDeposit: 1,
          games: ['Lucky Clover', 'Sweet Bonanza'],
        }}
        onPrimaryAction={() => navigate('/game/lucky-clover')}
      /> */}
    </>
  );
};

export default HeaderProfileSection;
