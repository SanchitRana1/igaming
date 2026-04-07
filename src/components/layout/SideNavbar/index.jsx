import React, { useMemo } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Box, Typography, useMediaQuery, useTheme, Tooltip } from '@mui/material';
import CustomButtonIcon from '@component/Common_UI/CustomButton/CustomButtonIcon';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import MenuRightIcon from '@assets/icons/Menu-Right';
import MenuLeftIcon from '@assets/icons/Menu-Left';
import CasinoIcon from '@assets/icons/Casino';
import SportsIcon from '@assets/icons/Sports';
import DiamondIcon from '@assets/icons/Diamond';
import { useSelector } from 'react-redux';
import categoryIcons from '@page/ViewAll/constant';
// import { isSportsbookEnabledForUser } from '@utils/sportsbookAccess';
import sideNavBarContent from './constant';
import LanguageSelector from './components/LanguageSelector';
// import useSideNavbar from './hooks/useSideNavbar';
import CustomTooltip from '../../Common_UI/CustomTooltip';
import MyProfileDropdown from './components/MyProfileDropdown';
import { formatName, formatPrizePool } from '../../../helpers/helper';
import SportsBookSidebar from '../SideNavbarSportsBook';
import RaceSection from '../../Common_Sections/RaceSection';
import useAuthHooks from '../Header/hooks/useAuthHooks';
import PromotionsDropdown from './components/PromotionsDropdown';
// import CustomSearchField from '../../Common_UI/CustomSearchField';
import { SideNavbarWrapper, ResponsiveMenuButtonWrapper } from './style';
import OddFormator from './components/OddFormator';
import { isSportsbookEnabledForUser } from '../../../helpers/sportsBookHelper';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const SideNavbar = ({ isSideNavbarOpen, setIsSideNavbarOpen /* coinValue = '1.23' */ }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;
  // || process.env.NODE_ENV;

  // const { handleCasinoRedirection, handleSportRedirection } = useSideNavbar();
  const { casinoGames } = useSelector((state) => state.casino.allGames);
  const { isLoggedIn, loginData } = useSelector((state) => state.auth);
  const { userData } = useSelector((state) => state.profile);
  const userInfo = userData || loginData;
  const isSportsDisabled = !isSportsbookEnabledForUser(environment, userInfo, waitListUserName);
  const location = useLocation();
  const { activeRacesConfigs } = useSelector((state) => state.races);
  const raceList = useMemo(() => {
    if (!activeRacesConfigs) return [];

    return Object.entries(activeRacesConfigs).map(([type, race]) => ({
      type,
      ...race,
      isActive: race?.raceId && race?.startDate && race?.endDate && race?.status === 'active',
    }));
  }, [activeRacesConfigs]);

  const navigate = useNavigate();
  const { handleOpen } = useAuthHooks();

  const handleClickSideNavbarOpen = () => {
    setIsSideNavbarOpen((prev) => !prev);
  };
  const handleRouteClick = (path) => {
    if (isMobile) {
      handleClickSideNavbarOpen();
    }
    navigate(path);
  };
  const handleOtherClick = (link) => {
    if (link === 'Support') window.Intercom('show');
  };

  const casinoGamesTab = useMemo(
    () => [
      ...(casinoGames?.rows?.reduce((acc, game) => {
        const { gameSubCategoryId, name } = game || {};
        if (!gameSubCategoryId || acc.some((item) => item.gameSubCategoryId === gameSubCategoryId)) return acc;

        acc.push({
          label: formatName(name?.en) || 'Unknown',
          icon: game?.imageUrl ? (
            <img src={game?.imageUrl} alt="img" />
          ) : (
            categoryIcons[gameSubCategoryId] || <DiamondIcon />
          ),
          categoryId: gameSubCategoryId,
        });

        return acc;
      }, []) || []),
    ],
    [casinoGames?.rows]
  );
  // const classNameCoinValue = coinValue < 0 ? 'minus-value' : 'plus-value';

  return (
    <>
      <SideNavbarWrapper theme={theme} className={`sidenavbar-section ${isSideNavbarOpen ? 'sidenavbar-open' : ''}`}>
        <Box className="sidenavbar-wrap">
          <Box className="sidenavbar-header">
            {isMobile ? null : (
              <Box className="menu-btn-box">
                <CustomButtonIcon onClick={handleClickSideNavbarOpen}>
                  {isSideNavbarOpen ? <MenuLeftIcon /> : <MenuRightIcon />}
                </CustomButtonIcon>
              </Box>
            )}

            {isSideNavbarOpen ? (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={slideVariants}
                className="btn-grp-box"
              >
                <CustomButton
                  buttonType={location.pathname.includes('/casino') ? 'primary' : 'tertiary'}
                  // onClick={handleCasinoRedirection}
                  onClick={() => handleRouteClick('/casino')}
                  sx={{
                    backgroundImage: location.pathname.includes('/casino')
                      ? 'url("/assets/images/svg-images/btn-bg-img.svg") !important'
                      : 'none',
                  }}
                >
                  {t('casino')}
                </CustomButton>
                {isSportsDisabled ? (
                  <Tooltip title={t('comingSoon')} arrow>
                    <span>
                      <CustomButton
                        buttonType={location.pathname.includes('/sportsbook') ? 'primary' : 'tertiary'}
                        disabled
                        sx={{
                          backgroundImage: location.pathname.includes('/sportsbook')
                            ? 'url("/assets/images/svg-images/btn-bg-img.svg") !important'
                            : 'none',
                        }}
                      >
                        {t('sports')}
                      </CustomButton>
                    </span>
                  </Tooltip>
                ) : (
                  <CustomButton
                    buttonType={location.pathname.includes('/sportsbook') ? 'primary' : 'tertiary'}
                    // onClick={handleSportRedirection}
                    onClick={() => handleRouteClick('/sportsbook')}
                    sx={{
                      backgroundImage: location.pathname.includes('/sportsbook')
                        ? 'url("/assets/images/svg-images/btn-bg-img.svg") !important'
                        : 'none',
                    }}
                  >
                    {t('sports')}
                  </CustomButton>
                )}
              </motion.div>
            ) : null}
          </Box>

          <Box className="sidenavbar-body">
            <Box className="sidenavbar-body-inner">
              {isSideNavbarOpen ? null : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={slideVariants}
                  component="ul"
                  className="list-item-box"
                >
                  <Box component="li" className="list-item">
                    <NavLink to="/casino" className="nav-link casino-sports-btn">
                      {!isSideNavbarOpen ? (
                        <CustomTooltip placement="right" title={t('casino')}>
                          <Box component="span" className="icon-box">
                            <CasinoIcon />
                          </Box>
                        </CustomTooltip>
                      ) : (
                        <Box component="span" className="icon-box">
                          <CasinoIcon />
                        </Box>
                      )}
                      {isSideNavbarOpen ? (
                        <motion.span
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={slideVariants}
                          className="text"
                        >
                          {t('casino')}
                        </motion.span>
                      ) : null}
                    </NavLink>
                  </Box>

                  <Box component="li" className="list-item">
                    <NavLink
                      to="/sportsbook"
                      className={`nav-link casino-sports-btn${isSportsDisabled ? ' disabled' : ''}`}
                      aria-disabled={isSportsDisabled}
                      onClick={(event) => {
                        if (isSportsDisabled) {
                          event.preventDefault();
                          event.stopPropagation();
                        }
                      }}
                      style={isSportsDisabled ? { cursor: 'not-allowed' } : undefined}
                    >
                      {!isSideNavbarOpen ? (
                        isSportsDisabled ? (
                          <CustomTooltip placement="right" title={t('comingSoon')}>
                            <Box component="span" className="icon-box" disabled>
                              <SportsIcon />
                            </Box>
                          </CustomTooltip>
                        ) : (
                          <CustomTooltip placement="right" title={t('sports')}>
                            <Box component="span" className="icon-box">
                              <SportsIcon />
                            </Box>
                          </CustomTooltip>
                        )
                      ) : (
                        <Box component="span" className="icon-box">
                          <SportsIcon />
                        </Box>
                      )}
                      {isSideNavbarOpen ? (
                        <motion.span
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={slideVariants}
                          className="text"
                        >
                          {t('sports')}
                        </motion.span>
                      ) : null}
                    </NavLink>
                  </Box>
                </motion.div>
              )}

              {/* <CustomSearchField /> */}

              <Box className="coin-status-wrap">
                <Box className="coin-status-box">
                  {isSideNavbarOpen ? (
                    <Box className="img-box">
                      <img src={sideNavBarContent.coinImg} alt="Icon" />
                    </Box>
                  ) : (
                    <CustomTooltip placement="right" title={t('betskiToken')}>
                      <Box className="img-box">
                        <img src={sideNavBarContent.coinImg} alt="Icon" />
                      </Box>
                    </CustomTooltip>
                  )}

                  <Box className="text-box">
                    <Typography variant="h5" className="title-text">
                      {t('betskiToken')}
                    </Typography>
                    <Typography
                      variant="h6"
                      className="subtitle-text"
                      sx={{
                        whiteSpace: 'normal !important',
                        wordWrap: 'break-word !important',
                        overflowWrap: 'break-word !important',
                        wordBreak: 'break-word !important',
                        textAlign: 'center !important',
                        width: '100%',
                      }}
                    >
                      {/* Coming Soon{' '} */}
                      {t('comingSoon')}
                      {/* <Typography component="span" className={classNameCoinValue}>
                        {coinValue}%
                      </Typography> */}
                    </Typography>
                  </Box>
                </Box>

                {/* {isSideNavbarOpen ? (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text-btn-box"
                  >
                    <CustomButton>{t('buySell')}</CustomButton>
                    <CustomButton>{t('dashboard')}</CustomButton>
                  </motion.div>
                ) : null} */}

                {isSideNavbarOpen ? null : (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="icon-btn-box"
                  >
                    <CustomTooltip placement="right" title={t('Leaderboard')}>
                      <CustomButtonIcon onClick={() => handleRouteClick(sideNavBarContent?.leaderboardIcon?.route)}>
                        {/* <img src={sideNavBarContent.buySellImg} alt="Icon" /> */}
                        {sideNavBarContent?.leaderboardIcon?.linkIcon}
                      </CustomButtonIcon>
                    </CustomTooltip>
                    <CustomTooltip title={t('comingSoon')} placement="right">
                      <CustomButtonIcon disabled>
                        {/* <img src={sideNavBarContent.dashboardImg} alt="Icon" /> */}
                        {sideNavBarContent?.racesIcon?.linkIcon}
                      </CustomButtonIcon>
                    </CustomTooltip>
                  </motion.div>
                )}
              </Box>

              {isSideNavbarOpen ? (
                <>
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    onClick={() => handleRouteClick('/leaderboard')}
                    className="race-wrap"
                  >
                    <RaceSection title={t('xpLeaderboard')} buttonText={t('live')} customText="Betski" />
                  </motion.div>
                  {/* <CustomTooltip title={t('comingSoon')} placement="top" bold> */}
                  {raceList?.map((race) => (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={slideVariants}
                      onClick={() =>
                        race?.isActive && handleRouteClick(race?.type === 'monthly' ? '/monthly-races' : 'weekly-races')
                      }
                      // className="disabled race-wrap"
                      className={`${!race?.isActive ? 'disabled' : ''} race-wrap`}
                    >
                      <RaceSection
                        title={race?.type === 'monthly' ? t('monthlyRaces') : t('weeklyRaces')}
                        customText={`$${formatPrizePool(race?.prizePool)}`}
                        type={race?.type}
                        endDate={race.endDate}
                        showTimer
                      />
                    </motion.div>
                  ))}
                  {/* </CustomTooltip> */}
                </>
              ) : null}

              <Box component="ul" className="list-item-box">
                {sideNavBarContent.primaryLinkContent(location).map((link, idx) => (
                  <Box component="li" className="list-item" key={`primaryLinkContent-${link.linkText}-${idx}`}>
                    {/* <NavLink to={link.route} className="nav-link"> */}
                    <Box
                      className="nav-link"
                      onClick={(e) => {
                        if (link.linkText === 'Favorites' && !isLoggedIn) {
                          e.preventDefault();
                          handleOpen('Login');
                        } else {
                          handleRouteClick(link.route);
                        }
                      }}
                      sx={{ cursor: 'pointer' }}
                    >
                      {!isSideNavbarOpen ? (
                        <CustomTooltip placement="right" title={t(link.linkText.toLowerCase().replace(/\s+/g, ''))}>
                          <Box component="span" className="icon-box">
                            {link.linkIcon}
                          </Box>
                        </CustomTooltip>
                      ) : (
                        <Box component="span" className="icon-box">
                          {link.linkIcon}
                        </Box>
                      )}
                      {isSideNavbarOpen ? (
                        <motion.span
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={slideVariants}
                          className="text"
                        >
                          {t(link.linkText.toLowerCase().replace(/\s+/g, ''))}
                        </motion.span>
                      ) : null}
                      {/* </Nav> */}
                    </Box>
                  </Box>
                ))}
              </Box>

              <Box component="ul" className="list-item-box">
                {/* Promotions dropdown */}
                <Box component="li" className="list-item">
                  <PromotionsDropdown isSideNavbarOpen={isSideNavbarOpen} handleRouteClick={handleRouteClick} />
                </Box>
              </Box>

              {location.pathname.includes('/sportsbook') ? (
                <SportsBookSidebar
                  isSideNavbarOpen={isSideNavbarOpen}
                  setIsSideNavbarOpen={setIsSideNavbarOpen}
                  handleOtherClick={handleRouteClick}
                />
              ) : (
                <>
                  {casinoGamesTab.map((category, idx) => (
                    <Box component="ul" className="list-item-box">
                      <Box
                        component="li"
                        className="list-item"
                        key={`sidebar-Casino-${category?.categoryId}-${idx}`}
                        onClick={() => isMobile && handleClickSideNavbarOpen()}
                      >
                        <NavLink to={`/casino/view-all/${category?.categoryId || 1}`} className="nav-link">
                          {!isSideNavbarOpen ? (
                            <CustomTooltip placement="right" title={t(`${category.label}`)}>
                              <Box component="span" className="icon-box">
                                {category.icon}
                              </Box>
                            </CustomTooltip>
                          ) : (
                            <Box component="span" className="icon-box">
                              {category.icon}
                            </Box>
                          )}
                          {isSideNavbarOpen ? (
                            <motion.span
                              initial="hidden"
                              animate="visible"
                              exit="hidden"
                              variants={slideVariants}
                              className="text fsvsdfvdf"
                            >
                              {category.label}
                            </motion.span>
                          ) : null}
                        </NavLink>
                      </Box>
                    </Box>
                  ))}
                </>
              )}
              <Box component="ul" className="list-item-box">
                {/* remove my profile link if not logged in */}
                {isLoggedIn && (
                  <Box component="li" className="list-item">
                    <MyProfileDropdown isSideNavbarOpen={isSideNavbarOpen} handleRouteClick={handleRouteClick} />
                  </Box>
                )}

                {sideNavBarContent?.secondaryLinkContent.map((link, index) => (
                  <Box component="li" className="list-item" key={`{TopLinks-${link}-${index}`}>
                    <Box
                      className="nav-link"
                      onClick={() => {
                        // if (link?.linkText === 'Affiliate' && !isLoggedIn) {
                        //   e.preventDefault();
                        //   handleOpen('Login');
                        // } else {
                        handleRouteClick(link.route);
                        // }
                      }}
                      sx={{ cursor: 'pointer' }}
                    >
                      {!isSideNavbarOpen ? (
                        <CustomTooltip placement="right" title={t(link.linkText.toLowerCase())}>
                          <Box component="span" className="icon-box">
                            {link.linkIcon}
                          </Box>
                        </CustomTooltip>
                      ) : (
                        <Box component="span" className="icon-box">
                          {link.linkIcon}
                        </Box>
                      )}
                      {isSideNavbarOpen ? (
                        <motion.span
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={slideVariants}
                          className="text"
                        >
                          {t(link.linkText.toLowerCase())}
                        </motion.span>
                      ) : null}
                    </Box>

                    {/* <NavLink to={link.route} className="nav-link">
                    </NavLink> */}
                  </Box>
                ))}
              </Box>

              <Box component="ul" className="list-item-box">
                {location.pathname.includes('/sportsbook') && (
                  <Box component="li" className="list-item">
                    <OddFormator isSideNavbarOpen={isSideNavbarOpen} />
                  </Box>
                )}
                {sideNavBarContent.otherLinkContent.map((link, index) => (
                  <Box component="li" className="list-item" key={`primaryLinkContent-${link.linkText}-${index}`}>
                    <Box
                      className="nav-link"
                      key={`{bottomLinks-${link}-${index}`}
                      onClick={() => handleOtherClick(link?.linkText)}
                    >
                      {/* <NavLink className="nav-link"> */}
                      {!isSideNavbarOpen ? (
                        <CustomTooltip placement="right" title={t(link.linkText.toLowerCase())}>
                          <Box component="span" className="icon-box">
                            {link.linkIcon}
                          </Box>
                        </CustomTooltip>
                      ) : (
                        <Box component="span" className="icon-box">
                          {link.linkIcon}
                        </Box>
                      )}
                      {isSideNavbarOpen ? (
                        <motion.span
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={slideVariants}
                          className="text"
                        >
                          {t(link.linkText.toLowerCase())}
                        </motion.span>
                      ) : null}
                      {/* </NavLink> */}
                    </Box>
                  </Box>
                ))}

                <Box component="li" className="list-item">
                  <LanguageSelector isSideNavbarOpen={isSideNavbarOpen} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </SideNavbarWrapper>

      <ResponsiveMenuButtonWrapper className="responsive-menu-btn-wrap">
        <Box className="menu-btn-box">
          <CustomButtonIcon onClick={handleClickSideNavbarOpen}>
            {isSideNavbarOpen ? <MenuLeftIcon /> : <MenuRightIcon />}
          </CustomButtonIcon>
        </Box>
      </ResponsiveMenuButtonWrapper>
    </>
  );
};

export default SideNavbar;
