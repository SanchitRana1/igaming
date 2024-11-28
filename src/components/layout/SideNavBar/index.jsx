/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-no-useless-fragment */

import React, { useEffect, useState } from 'react';
import { useLocation, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { isMobile } from 'react-device-detect';
import { useTranslation } from 'react-i18next';
import { isEmpty, startCase } from 'lodash';
import LanguageIcon from '@mui/icons-material/Language';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Tooltip, Fade, Accordion, AccordionSummary, AccordionDetails, ListItemButton, Typography } from '@mui/material';
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MenuIcon from '@mui/icons-material/Menu';
import {
  setShowChat,
  setShowSearchPopup,
  setShowSideNav,
} from 'redux-thunk/redux/slices/settings.slice';
import { setItem } from 'helpers/localstorage.helpers';
import { ROUTE_PATHS, SHOW_SIDE_NAV } from 'constants/index';
import {
  setProvider,
  setSearchGame,
  setTab,
} from 'redux-thunk/redux/slices/lobby.slice';
import { setGameCategoryId } from 'redux-thunk/redux/slices/games.slice';
// import { CasinoMenuIcon } from 'components/ui-kit/Icons/iconComponents/CasinoMenuIcon';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import SportsBaseballIcon from '@mui/icons-material/SportsBaseball';
import DoNotTouchIcon from '@mui/icons-material/DoNotTouch';
import SportsIcon from '@mui/icons-material/Sports';
import { HeaderSearchIcon } from 'components/ui-kit/Icons/iconComponents/HeaderSearchIcon';
import { ProfileUserIcon } from 'components/ui-kit/Icons/iconComponents/ProfileUserIcon';
import { LongArrowRightIcon } from 'components/ui-kit/Icons/iconComponents/LongArrowRightIcon';
import './sideNavBar.scss';
// import { PromotionsIcon } from 'components/ui-kit/Icons/iconComponents/PromotionsIcon';
// import LocalBarIcon from '@mui/icons-material/LocalBar';
// import { HouseIcon } from 'components/ui-kit/Icons/iconComponents/HouseIcon';
import { FavouriteGreyIcon } from 'components/ui-kit/Icons/iconComponents/FavouriteGreyIcon';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';

import {
  categoryIcons,
  defaultCategoryIcon,
  // defaultSubCategoryIcon,
  defaultSubCategoryIcon
} from 'constants/casinoIcon';
// import { getCategoryData } from 'redux-thunk/thunk/general.thunk';
// import { BasketballBIcon } from 'components/ui-kit/Icons/iconComponents/BasketballBIcon';
// import { TennisBIcon } from 'components/ui-kit/Icons/iconComponents/TennisBIcon';
// import { SPORTS_PROVIDER_ID } from 'SportsBook/BetBalancer/Helper/sports.config';
// import { SB_ROUTE_PATHS } from 'SportsBook/BetBalancer/SportsRoutes/routeConstant';
// import { getSports } from 'SportsBook/BetBalancer/Store/thunk/sports.thunk';
import { SPORTS_ICON } from 'utils/sportsConstants';
import { SPORTBOOK_ROUTES } from 'SportsBookNode/utils/common/routes';
// import Leagues from 'SportsBookNode/sportsbookPages/Layout/TopLeagues/Leagues';
import TopSports from 'SportsBookNode/sportsbookPages/Layout/SideBarTopSports/TopSports';
import { getName } from 'SportsBookNode/utils/common/functions.js';
import FilterVintageIcon from '@mui/icons-material/FilterVintage';
import { CheckCircle } from "@mui/icons-material/index";
import { DefaultImage, oddsFormats } from 'SportsBookNode/utils/common/constants';
import ImageRef from 'SportsBookNode/ImageRef/index';
import { setBetDisplayType } from '../../../redux-saga/redux/betDisplayType/index';
import { getSportsStart } from '../../../redux-saga/redux/filters/index';
import { getCasinoCategoriesStart } from '../../../redux-saga/redux/casino/index';
import mybet from '../../ui-kit/Icons/sports-icon/mybet.svg';
// import { compareInString } from "../../../utils/common/functions";
import useStyles from "../../../SportsBookNode/sportsbookPages/Layout/Layouts.styles"
// import schedule from '../../ui-kit/Icons/sports-icon/upcoming-title.svg';

const SideNavbar = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const classes = useStyles();
  const searchParams = new URLSearchParams(document.location.search);
  const sbPath = searchParams?.get('sbpath');
  const { showSideNav } = useSelector((state) => state?.settings);
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const [isSports, setIsSports] = useState(false);
  // const { showAllFavGames } = useSelector((state) => state.games)
  // const { languageData } = useSelector((state) => state.language)
  // const { gameCategory } = useSelector((state) => state.lobby);
  const { tab } = useSelector((state) => state?.lobby);
  const { categoriesData, settingData } = useSelector((state) => state.general);
  const { selectedBetDisplayType } = useSelector((state) => state?.sportbook?.betDisplayType)
  const sports = useSelector((state) => state?.SBsports?.sports);
  // const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  // const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  // const [showCasinoOptions, setShowCasinoOptions] = useState(true);
  const [selectState, setSelectedState] = useState('');
  const [selectedAllSport, setSelectAllSport] = useState('');
  const [showSportsMenu, setShowSportsMenu] = useState(true);
  const [showSportBookMenu, setShowSportBookMenu] = useState(false);
  const { sports: allSports } = useSelector(
    (state) => state?.sportbook?.filters
  );
  // const [showCasinoCategoryOptions, setShowCasinoCategoryOptions] = useState(2);

  // const setWindowDimensions = () => {
  //   setWindowWidth(window.innerWidth);
  //   setWindowHeight(window.innerHeight);
  // };

  const sidenavExpand = () => {
    setItem(SHOW_SIDE_NAV, !showSideNav);
    dispatch(setShowSideNav(!showSideNav));
    setShowSportsMenu(false);
    document
      .getElementsByClassName('sidebar-wrap')[0]
      ?.classList.toggle('sidebar-close');
    document
      .getElementsByClassName('page-container')[0]
      ?.classList.toggle('sidebar-close');
    document
      .getElementsByClassName('header')[0]
      ?.classList.toggle('sidebar-close');
  };
  // const getSubCategoryGame = (id) => {
  // 	setShowCasinoCategoryOptions(id);
  // 	if (id === showCasinoCategoryOptions) {
  // 		setShowCasinoCategoryOptions('');
  // 	} else {
  // 		setShowCasinoCategoryOptions(id);
  // 	}
  // };
  const getCategoryGames = (item) => {
    dispatch(setGameCategoryId(item?.id));
    dispatch(setTab(item?.name.EN));
    dispatch(setProvider([]));
    dispatch(setSearchGame(''));
    navigate(`/casino/${item?.name.EN}`);
  };

  const getFavoriteGames = () => {
    navigate(`/casino/${t('favorite')}`);
    dispatch(setTab(t('favorite')));
    dispatch(setGameCategoryId(''));
    dispatch(setProvider([]));
    dispatch(setSearchGame(''));
  };

  const getRecentGames = () => {
    navigate(`/casino/${t('recentPlayGame')}`);
    dispatch(setTab(t('recentPlayGame')));
  };
  useEffect(() => {
    dispatch(getCasinoCategoriesStart());
  }, []);

  useEffect(() => {
    if (isEmpty(sports)) {
      dispatch(getSportsStart());
    }
  }, []);

  const {
    casinoCategories
  } = useSelector(state => state.sportbook.casino)

  useEffect(() => {
    if (isMobile) {
      dispatch(setShowSideNav(false));
    } else {
      setItem(SHOW_SIDE_NAV, true);
      dispatch(setShowSideNav(true));
    }
    if (pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`)) {
      setIsSports(true);
    } else {
      setIsSports(false);
    }
  }, [pathname]);

  // useEffect(() => {
  //   if (!showSideNav) {
  // setShowCasinoOptions(false)
  // setShowSportsbookOptions(false)
  // }
  // }, [showSideNav]);

  // useEffect(() => {
  //   dispatch(setShowSideNav(getItem(SHOW_SIDE_NAV)));
  // }, []);

  // useEffect(() => {
  //   window.addEventListener('resize', setWindowDimensions);
  //   return () => {
  //     window.removeEventListener('resize', setWindowDimensions);
  //   };
  // }, []);

  // useEffect(() => {
  //   if (windowWidth <= 768) {
  //     setItem(SHOW_SIDE_NAV, true);
  //     dispatch(setShowSideNav(true));
  //   }
  // }, [windowHeight, windowWidth]);

  return (
    <>
      <div className={`sidebar-wrap ${!showSideNav ? 'sidebar-close' : ''}`}>
        <div className="sidebar-content-wrap">
          {/* <button
            type="button"
            className="sidebar-toggle-btn sidebar-top-toggle"
          // onClick={sidenavExpand}
          >
            <ArrowForwardIcon />
          </button> */}

          <div className="d-flex justify-content-between align-items-center gap-2 top-buttons">
            <button
              type="button"
              // disabled={!settingData?.casino}
              className={`casino-button ${pathname?.includes(`${ROUTE_PATHS.CASINO_RAW}`) && 'active'}`}
              onClick={() => {
                dispatch(setTab('lobby'));
                navigate(ROUTE_PATHS.CASINO)
              }}
            >
              <span>Casino</span>
            </button>

            <button
              type="button"
              // disabled={!settingData?.sportsbook}
              className={`sports-button ${(pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`)) && 'active'}`}
              onClick={() => {
                navigate(SPORTBOOK_ROUTES.HOMEPAGE)
              }}
            >
              <span>{t('mySport')}</span>
            </button>
          </div>

          {isMobile && <button
            type="button"
            className="sidebar-toggle-btn sidebar-middle-toggle"
            onClick={sidenavExpand}
          >
            <span className="menu-text">{t('mainMenu')}</span>
            <ArrowBackIcon style={{ fontSize: 'Medium' }} />
          </button>}

          <div className={`sidebar-menu-list ${!showSideNav && "close-menu"}`}>
            <ul>
              {/* <li>
                <Tooltip
                  title={t('home')}
                  arrow
                  TransitionComponent={Fade}
                  TransitionProps={{ timeout: 600 }}
                  placement="right"
                >
                  <NavLink
                    to={ROUTE_PATHS.HOME}
                    activeClassName={
                      pathname === ROUTE_PATHS.HOME ? 'active' : ''
                    }
                  >
                    <div className="menu-left d-flex align-items-center">
                      <div className="menu-icon">
                        <HouseIcon />
                      </div>
                      <p className="m-0">{t('home')}</p>
                    </div>

                    <span className="menu-arrow">
                      <LongArrowRightIcon fontSize="small" />
                    </span>
                  </NavLink>
                </Tooltip>
              </li> */}

              <li
                className={`position-relative submenu-hover--parent ${pathname.includes(`${ROUTE_PATHS.CASINO_RAW}`)
                  ? 'inner-navigation-selected'
                  : ''
                  }`}
              >
                {
                  // <Tooltip
                  //   title={t('categories')}
                  //   arrow
                  //   TransitionComponent={Fade}
                  //   TransitionProps={{ timeout: 600 }}
                  //   placement="right"
                  // >
                  //   <NavLink
                  //     to={ROUTE_PATHS.CASINO}
                  //     activeClassName={
                  //       pathname === ROUTE_PATHS.CASINO ||
                  //         gameCategory === CASINO_TABS.FAVOURITE ||
                  //         pathname.match(`${ROUTE_PATHS.CASINO}/`)
                  //         ? 'active'
                  //         : ''
                  //     }
                  //     onClick={() => {
                  //       dispatch(setTab('lobby'));
                  //       dispatch(setProvider([]));
                  //       dispatch(setSearchGame(''));
                  //       dispatch(setGameCategory(''));
                  //     }}
                  //   >
                  //     <div className="menu-left d-flex align-items-center">
                  //       <div className="menu-icon">
                  //       </div>
                  //       <p className="m-0">{t('categories')}</p>
                  //     </div>
                  //     <span
                  //       className="down-arrow d-flex justify-content-center  align-items-center"
                  //       onClick={(e) => {
                  //         e.preventDefault();
                  //         e.stopPropagation();
                  //         setShowCasinoOptions((prev) => !prev);
                  //       }}
                  //     >
                  //       <i
                  //         className={`fa fa-caret-${showCasinoOptions ? 'up' : 'down'
                  //           }`}
                  //         aria-hidden="true"
                  //       />

                  //     </span>
                  //     <span className="menu-arrow">
                  //       <LongArrowRightIcon fontSize="small" />
                  //     </span>
                  //   </NavLink>
                  // </Tooltip>
                }
                {pathname?.includes(`${ROUTE_PATHS.CASINO_RAW}`) && (
                  <ul className="submenu-wrap px-1">
                    {/* {isLoggedIn && showCasinoOptions && (
                      <li
                        className={` submenu-wrap ${tab === t('slot') ? 'active' : ''
                          }`}
                      >
                        <Tooltip
                          title={t('slot')}
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink
                            to='/casino/slot'
                            activeClassName={`${tab === t('slot') ? 'active' : ''
                              }`}
                            onClick={() => {
                              dispatch(getFavoriteGames);
                            }}
                          >
                            {defaultSubCategoryIcon}
                            <span>{t('slot')}</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                    )} */}
                    <div className="sidebar-tile">
                      {isLoggedIn && (
                        <li
                          className={` submenu-wrap ${tab === t('favorite') ? 'active' : ''
                            }`}
                        >
                          <Tooltip
                            title={t('favorite')}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={`/casino/${t('favorite')}`}
                              activeClassName={`${tab === t('favorite') ? 'active' : ''
                                }`}
                              onClick={() => {
                                dispatch(getFavoriteGames);
                              }}
                            >
                              <FavouriteGreyIcon />
                              <span>{t('favourite')}</span>
                            </NavLink>
                          </Tooltip>
                        </li>
                      )}
                      {isLoggedIn && (
                        <>
                          <li
                            className={` submenu-wrap ${tab === t('recentPlayGame') ? 'active' : ''
                              }`}
                          >
                            <Tooltip
                              title={t('recentPlayGame')}
                              arrow
                              TransitionComponent={Fade}
                              TransitionProps={{ timeout: 600 }}
                              placement="right"
                            >
                              <NavLink
                                to={`/casino/${t('recentPlayGame')}`}
                                activeClassName={`${tab === t('recentPlayGame') ? 'active' : ''
                                  }`}
                                onClick={() => {
                                  dispatch(getRecentGames);
                                }}
                              >
                                <AccessTimeFilledIcon />
                                <span>{t('recentPlayGame')}</span>
                              </NavLink>
                            </Tooltip>
                          </li>
                          <li
                            className={` submenu-wrap ${tab === t('favorite') ? 'active' : ''
                              }`}
                          >
                            <Tooltip
                              title={t('mybet')}
                              arrow
                              TransitionComponent={Fade}
                              TransitionProps={{ timeout: 600 }}
                              placement="right"
                            >
                              <NavLink
                                to="/account/casino-bet-history"
                                activeClassName={`${tab === t('favorite') ? 'active' : ''
                                  }`}
                                onClick={() => {
                                  dispatch(getFavoriteGames);
                                }}
                              >
                                {pathname === "/account/casino-bet-history" ? <img src="/images/sportsbook/My Bets Yellow.svg" alt="mybet" style={{ transform: "rotate(3deg)" }} /> : <img src="/images/sportsbook/My Bets White.svg" alt="mybet" style={{ transform: "rotate(3deg)" }} />}

                                <span className={pathname === "/account/casino-bet-history" ? 'activesidebar' : ''}>{t('mybet')}</span>
                              </NavLink>
                            </Tooltip>
                          </li>
                        </>
                      )}
                    </div>


                    {/* /////////////Slot////// */}
                    <div className="sidebar-tile">

                      {casinoCategories && casinoCategories.filter(category => category.isActive === true)?.length
                        ? <li>
                          <Accordion
                            disableGutters
                            style={{ background: '#000', boxShadow: 'none', margin: '0 !important' }}
                            expanded
                          >
                            <AccordionSummary
                              expandIcon={null}
                              style={{ fontSize: '14px', fontWeight: '500', padding: "5px 16px", cursor: "auto" }}
                              className={classes.gameAccordianSummary}
                            >
                              Games
                            </AccordionSummary>
                            <AccordionDetails style={{ fontSize: '14px', fontWeight: '500', padding: '0px 0px', margin:'8px 0px' }}>
                              {casinoCategories && casinoCategories?.filter(category => category.isActive === true)?.map((category) =>
                                <ListItemButton
                                  onClick={() => {navigate(`/casino/${category?.name?.en}`)
                                  dispatch(setTab(category?.name?.en));}}
                                  style={{ justifyContent: 'left', gap: "0.5rem" }}
                                  className={pathname.includes(category?.name?.en) && classes.slectedSidebarCard}
                                >

                                  {pathname.includes(category?.name?.en) ? <img src="/images/slotYellow.png" alt="slot" height={20} width={20} /> : <img src="/images/outputSlotImage.png" alt="slot" height={20} width={20} />}

                                  <span className={classes.categoryName}>{category?.name?.en}</span>
                                </ListItemButton>)}
                            </AccordionDetails>
                          </Accordion>
                        </li> :
                        <></>}

                    </div>
                    {/* /////////////Slot////// */}


                    {/* //////My code////////// */}




                    <div className="sidebar-tile" >

                      <li className="submenu-wrap">
                        <Tooltip
                          title="providers"
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink
                            to="/casino/provider"
                            activeClassName={
                              !SPORTBOOK_ROUTES.LIVE === pathname ? 'active' : ''
                            }
                          >
                            {/* <img src='\images\sportsbook\live-white-icon.svg' alt="schedule" /> */}
                            <span className={pathname.includes("provider") ? "activeclass" : "nonActiveClass"}><FilterVintageIcon /> Providers</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                    </div>

                    {/* //////My code////////// */}


                    {categoriesData?.casinoCategories &&
                      categoriesData?.casinoCategories.map((category) => (
                        <li
                          key={`casinoCategoriesList ${category?.name?.EN}`}
                          className={` submenu-wrap ${tab === category?.name?.EN ? 'active' : ''
                            }`}
                        >
                          <Tooltip
                            title={category?.name?.EN}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={`/casino/${category?.name?.EN}`}
                              onClick={() => {
                                getCategoryGames(category);
                                setSelectedState('liveGames');
                              }}
                            >
                              {categoryIcons[category?.id] ||
                                defaultCategoryIcon}
                              {category.name?.EN}
                              <span>
                                {isMobile
                                  ? startCase(category?.gameCategory)
                                  : category?.gameCategory?.length > 14
                                    ? `${startCase(
                                      category?.gameCategory.substring(0, 14)
                                    )}...`
                                    : startCase(category?.gameCategory)}
                              </span>
                            </NavLink>
                          </Tooltip>

                          {/* <ul className="submenu-wrap">
															<li
																className={` submenu-wrap ${
																	tab === t('subCategory') ? 'active' : ''
																}`}
															>
																{showCasinoCategoryOptions === category?.id &&
																	categoriesData?.casinoCategories?.map(
																		(item) => (
																			<ul className="submenu-wrap px-4">
																				<li
																					key={`casinoSubCategoriesList ${item.name?.EN}`}
																					className={` submenu-wrap ${
																						tab === item?.name.EN
																							? 'active'
																							: ''
																					}`}
																				>
																					<Tooltip
																						title={item.name?.EN}
																						arrow
																						TransitionComponent={Fade}
																						TransitionProps={{ timeout: 600 }}
																						placement="right"
																					>
																						<NavLink
																							to={`/casino/${item?.name.EN}`}
																							onClick={() => {
																								getCategoryGames(item);
																							}}
																						>
																							{item?.iconUrl ? (
																								<img
																									height={20}
																									width={20}
																									src={item?.iconUrl}
																									alt="icon"
																								/>
																							) : (
																								defaultSubCategoryIcon
																							)}

																							{item.name?.EN}
																							<span>
																								{isMobile
																									? startCase(
																											item?.gameCategory
																										)
																									: item?.gameCategory?.length >
																										  14
																										? `${startCase(
																												item?.gameCategory.substring(
																													0,
																													14
																												)
																											)}...`
																										: startCase(
																												item?.gameCategory
																											)}
																							</span>
																						</NavLink>
																					</Tooltip>
																				</li>
																			</ul>
																		)
																	)}
															</li>
														</ul> */}
                        </li>
                      ))}
                  </ul>
                )}
              </li>

              <li>
                {/* <Tooltip
                  title={t('sports')}
                  arrow
                  TransitionComponent={Fade}
                  TransitionProps={{ timeout: 600 }}
                  placement="right"
                >
                  <NavLink
                    to={SPORTBOOK_ROUTES?.HOMEPAGE}
                    activeClassName={
                      pathname.includes(`${ROUTE_PATHS.SPORTS}`) ? 'active' : ''
                    }
                  >
                    <div className="menu-left d-flex align-items-center">
                      <div className="menu-icon">
                        <SportsSoccerIcon />
                      </div>
                      <p className="m-0">{t('mySport')}</p>
                    </div>
                    <span
                      className="down-arrow d-flex justify-content-center align-items-center"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowSportsMenu((prev) => !prev);
                      }}
                    >
                      {showSportsMenu ? (
                        <ArrowDropUpIcon fontSize="small" />
                      ) : (
                        <ArrowDropDownIcon fontSize="small" />
                      )}
                    </span>
                    <span className="menu-arrow">
                      <LongArrowRightIcon fontSize="small" />
                    </span>
                  </NavLink>
                </Tooltip> */}
                {(pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) || pathname?.includes(`${ROUTE_PATHS.HOME}`)) && (
                  <ul className="submenu-wrap px-1">
                    {pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) &&
                      <div className="sidebar-tile">
                        <li className="submenu-wrap">
                          <Tooltip
                            title={t('LiveEvents')}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={SPORTBOOK_ROUTES.LIVE}
                              activeClassName={
                                SPORTBOOK_ROUTES.LIVE === pathname ? 'active' : ''
                              }
                            >
                              {SPORTBOOK_ROUTES.LIVE === pathname ? <img src='\images\sportsbook\live-yellow-icon.svg' alt="schedule" /> :

                                <img src='\images\sportsbook\live-white-icon.svg' alt="schedule" />}
                              <span className={`${SPORTBOOK_ROUTES.LIVE === pathname ? 'activesidebar' : ''}`}>{t('LiveEvents')}</span>
                            </NavLink>
                          </Tooltip>
                        </li>
                        <li className="submenu-wrap">
                          <Tooltip
                            title={t('startingsoon')}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={SPORTBOOK_ROUTES.SCHEDULE}
                              activeClassName={
                                SPORTBOOK_ROUTES.SCHEDULE === pathname ? 'active' : ''
                              }
                              onClick={() => setSelectedState('startingSoon')}
                            >
                              {SPORTBOOK_ROUTES.SCHEDULE === pathname ? <img src="/images/sportsbook/clock-outline.svg" alt="schedule" /> : <img src='\images\sportsbook\clock-outline-white.svg' alt="schedule" />}


                              <span className={`${SPORTBOOK_ROUTES.SCHEDULE === pathname ? 'activesidebar' : ''}`}>{t('startingsoon')}</span>
                            </NavLink>
                          </Tooltip>
                        </li>
                        {isLoggedIn && (
                          <>
                            <li className="submenu-wrap">
                              <Tooltip
                                title={t('myBets')}
                                arrow
                                TransitionComponent={Fade}
                                TransitionProps={{ timeout: 600 }}
                                placement="right"
                              >
                                <NavLink
                                  to={SPORTBOOK_ROUTES.MYBETS}
                                  activeClassName={
                                    SPORTBOOK_ROUTES.MYBETS === pathname ? 'active' : ''
                                  }
                                  onClick={() => setSelectedState('mybet')}
                                >

                                  {SPORTBOOK_ROUTES.MYBETS === pathname ? <img src="/images/sportsbook/My Bets Yellow.svg" alt="mybet" style={{ transform: "rotate(3deg)" }} /> : <img src="/images/sportsbook/My Bets White.svg" alt="mybet" style={{ transform: "rotate(3deg)" }} />}

                                  <span className={`${SPORTBOOK_ROUTES.MYBETS === pathname ? 'activesidebar' : ''}`}>{t('myBets')}</span>
                                </NavLink>
                              </Tooltip>
                            </li>
                            <li
                              className={` submenu-wrap ${tab === t('favorite') ? 'active' : ''
                                }`}
                            >
                              <Tooltip
                                title={t('favorite')}
                                arrow
                                TransitionComponent={Fade}
                                TransitionProps={{ timeout: 600 }}
                                placement="right"
                              >
                                <NavLink
                                  to='/sports/Favorites'
                                  activeClassName={`${tab === t('favorite') ? 'active' : ''
                                    }`}
                                  onClick={() => {
                                    dispatch(getFavoriteGames);
                                    if (selectState === 'fav') {
                                      setSelectedState(null);
                                    }
                                    else setSelectedState('fav')
                                  }}
                                >
                                  {pathname.includes("/sports/Favorites") ? <img src="/images/sportsbook/sm-heart-active.svg" alt="heart" /> : <img src="/images/sportsbook/sm-heart.svg" alt='heartActive' />}



                                  <span className={pathname.includes("/sports/Favorites") ? 'activesidebar' : ''}>{t('favourite')}</span>
                                </NavLink>
                              </Tooltip>
                            </li>
                          </>
                        )}
                        <li className="expand-icon-listing">
                          <Accordion
                            disableGutters
                            style={{ background: 'transparent', boxShadow: 'none', margin: '0 !important' }}
                            onClick={() => {
                              if (selectState === 'odds') {
                                setSelectedState(null);
                              } else setSelectedState("odds")
                            }}
                            expanded={selectState === "odds"}
                          >
                            <AccordionSummary
                              className={selectState === 'odds' ? 'selected-all-sport' : 'all-sport'}
                              expandIcon={<ArrowDropDownIcon />}
                              style={{ fontSize: '14px', fontWeight: '500' }}
                            >
                              Odds: {selectedBetDisplayType}
                            </AccordionSummary>
                            <AccordionDetails style={{ fontSize: '14px', fontWeight: '500', padding: '0px 0px', margin:'8px 0px' }}>
                              {oddsFormats.map(type => (
                                <ListItemButton
                                  onClick={() => dispatch(setBetDisplayType(type))}
                                  style={{ justifyContent: 'space-between' }}
                                  key={type}>
                                  {type}
                                  {selectedBetDisplayType === type && <CheckCircle />}
                                </ListItemButton>
                              ))}
                            </AccordionDetails>
                          </Accordion>
                        </li>
                      </div >}
                    {pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) &&
                      <div className="sidebar-tile">
                        <li className="submenu-wrap">
                          <TopSports selectState={selectState} setSelectedState={setSelectedState} />
                        </li>
                      </div>}
                    {pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) && <div className="sidebar-tile">
                      <li className="expand-icon-listing">
                        <Accordion
                          disableGutters
                          style={{ background: 'transparent', boxShadow: 'none', margin: '0 !important' }}
                          expanded={selectState === 'allSports'}
                        >
                          <AccordionSummary
                            className={selectState === 'allSports' ? 'selected-all-sport' : 'all-sport'}
                            expandIcon={<ArrowDropDownIcon />}
                            style={{ fontSize: '14px', fontWeight: '500', }}
                            onClick={() => {
                              if (selectState === 'allSports') {
                                setSelectedState(null);
                              }
                              else {
                                setSelectedState('allSports')
                              }
                            }}
                          >
                            <SportsIcon />      All Sports
                          </AccordionSummary>
                          <AccordionDetails style={{ fontSize: '14px', fontWeight: '500', padding: '0px 0px', margin:'8px 0px' }}>
                            {allSports?.length &&
                              [...allSports]  // Create a shallow copy of the array
                                .sort((a, b) => {
                                  const nameA = getName(a?.sportName, "en").toUpperCase();
                                  const nameB = getName(b?.sportName, "en").toUpperCase();
                                  if (nameA < nameB) return -1;
                                  if (nameA > nameB) return 1;
                                  return 0;
                                })
                                .map((sport, i) => (
                                  sport?.sportName && <ListItemButton

                                    onClick={() => {
                                      navigate(SPORTBOOK_ROUTES.HOME + sport?.sportId)
                                      setSelectedState('allSports')
                                      setSelectAllSport(sport?.sportId)
                                    }}
                                    style={{ justifyContent: 'start', gap: "10px" }}
                                    key={i}>
                                    <ImageRef
                                      className={classes.sportImages}
                                      image={sport?.imageUrl}
                                      DefaultImageProp={DefaultImage}
                                    />
                                    <Typography
                                      className={`${classes.gameNameStyle} ${selectedAllSport === sport?.sportId && selectState === 'allSports'
                                        ? classes.slectedSidebarCard
                                        : null}`
                                      }
                                    >
                                      {getName(sport?.sportName, "en") || getName(sport?.sportName, "BET")}
                                    </Typography>
                                    {/* {selectedBetDisplayType === type && <CheckCircle />} */}
                                  </ListItemButton>
                                ))}
                          </AccordionDetails>
                        </Accordion>
                      </li>
                    </div>}


                    <div className="sidebar-tile">
                      {isLoggedIn &&
                        <li className="submenu-wrap">
                          <Tooltip
                            title={t('responsibleGambling')}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) ? "/sports/limits" : pathname?.includes(ROUTE_PATHS.CASINO_RAW) ? "/casino/limits" : "/account/limits"}
                              className="not-active"
                            >
                              < DoNotTouchIcon /> <span className={pathname.includes("limit") ? "activeclass" : "nonActiveClass"}>{t('responsibleGambling')}</span>
                            </NavLink>
                          </Tooltip>
                        </li>}
                      <li className="submenu-wrap">
                        <Tooltip
                          title={t('commingSoon')}
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink
                            className="not-active"
                          >
                            <span className={pathname.includes("support") ? "nonActiveClass" : "nonActiveClass"}><SupportAgentIcon /> {t('liveSupport')}</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                      <li className="submenu-wrap">
                        <Tooltip
                          title={t('blog')}
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink to={pathname?.includes(`${ROUTE_PATHS.SPORTSBOOKV2}`) ? "/sports/blog" : pathname?.includes(ROUTE_PATHS.CASINO_RAW) ? "/casino/blog" : "/blog"}
                          >
                            <span className={pathname.includes("blog") ? "activeclass" : "nonActiveClass"}><AssignmentIcon /> {t('blog')}</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                      <li className="expand-icon-listing">
                        <Accordion disableGutters style={{ background: 'transparent', boxShadow: 'none', margin: '0 !important' }}>
                          <AccordionSummary
                            expandIcon={<ArrowDropDownIcon />}
                            style={{ fontSize: '14px', fontWeight: '500', padding: "5px 16px", background: "#000" }}
                            onClick={() => {
                              if (selectState === 'lang') {
                                setSelectedState(null);
                              }
                              else {
                                setSelectedState('lang')
                              }
                            }}
                            expanded={selectState === "lang"}
                          >
                            <LanguageIcon />  Languages
                          </AccordionSummary>
                          <AccordionDetails style={{ fontSize: '14px', fontWeight: '500', padding: '0px 0px', margin:'8px 0px' }}>
                            <ListItemButton
                              style={{ justifyContent: 'space-between' }}
                            >
                              English <CheckCircle />
                            </ListItemButton>

                          </AccordionDetails>
                        </Accordion>
                      </li>
                    </div>
                    {sports?.slice(0, 3).map((sport) =>
                      SPORTS_ICON[sport.providerId] ? (
                        <li className="submenu-wrap" key={sport}>
                          <Tooltip
                            title={sport.name}
                            arrow
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                            placement="right"
                          >
                            <NavLink
                              to={`/sports/sport-events/?sportId=${sport.providerId}`}
                              activeClassName={
                                searchParams?.get('sportId') ===
                                  sport.providerId
                                  ? 'active'
                                  : ''
                              }
                            >
                              <img
                                src={SPORTS_ICON[sport.providerId]}
                                alt={sport.name}
                              />
                              <span>{sport.name}</span>
                            </NavLink>
                          </Tooltip>
                        </li>
                      ) : null
                    )}
                  </ul>
                )}
              </li>

              {/* <li>
                <Tooltip
                  title={t('accountMenuPromotions')}
                  arrow
                  TransitionComponent={Fade}
                  TransitionProps={{ timeout: 600 }}
                  placement="right"
                >
                  <NavLink
                    to={ROUTE_PATHS.PROMOTIONS}
                    activeClassName={
                      pathname === ROUTE_PATHS.PROMOTIONS ? 'active' : ''
                    }
                    onClick={() => {
                      // e.preventDefault()
                      // openInfoToaster({ message: 'Coming Soon!' })
                    }}
                  >
              <span className="menu-arrow">
                <LongArrowRightIcon />
              </span>
            </NavLink>
          </Tooltip>
        </li> */}
              {/* tournament */}
              {/* <li>
								<Tooltip
									title={t('accountMenuTournament')}
									arrow
									TransitionComponent={Fade}
									TransitionProps={{ timeout: 600 }}
									placement="right"
								>
									<NavLink
										to={ROUTE_PATHS.TOURNAMENT}
										activeClassName={
											pathname === ROUTE_PATHS.TOURNAMENT ? 'active' : ''
										}
										onClick={() => {
											// e.preventDefault()
											// openInfoToaster({ message: 'Coming Soon!' })
										}}
									>
										<div className="menu-left d-flex align-items-center">
											<div className="menu-icon">
												<LocalBarIcon />
											</div>
											<p className="m-0">{t('accountMenuTournament')}</p>
										</div>
										<span className="menu-arrow">
											<LongArrowRightIcon />
										</span>
									</NavLink>
								</Tooltip>
							</li> */}
              {settingData?.sportsbook && (
                <li>
                  <Tooltip
                    title="SportBook"
                    arrow
                    TransitionComponent={Fade}
                    TransitionProps={{ timeout: 600 }}
                    placement="right"
                  >
                    <NavLink
                      to={`${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/home`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        navigate(
                          `${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/home`
                        );
                        if (
                          window?.sbIframe &&
                          window?.sbIframe?.navigatIframe
                        ) {
                          window?.sbIframe?.navigatIframe({
                            path: '/sportsbook/sports/home',
                          });
                        }
                      }}
                      activeClassName={
                        pathname === `${ROUTE_PATHS.SPORTBOOK}` &&
                          sbPath === '/sportsbook/sports/home'
                          ? 'active'
                          : ''
                      }
                    >
                      <div className="menu-left d-flex align-items-center">
                        <div className="menu-icon">
                          <SportsSoccerIcon />
                        </div>
                        <p className="m-0">{t('sportsThirdParty')}</p>
                      </div>
                      <span
                        className="down-arrow d-flex justify-content-center align-items-center"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowSportBookMenu((prev) => !prev);
                        }}
                      >
                        {showSportBookMenu ? (
                          <ArrowDropUpIcon fontSize="small" />
                        ) : (
                          <ArrowDropDownIcon fontSize="small" />
                        )}
                      </span>
                      <span className="menu-arrow">
                        <LongArrowRightIcon fontSize="small" />
                      </span>
                    </NavLink>
                  </Tooltip>
                  {showSportBookMenu && (
                    <ul className="submenu-wrap px-1">
                      <li className="submenu-wrap">
                        <Tooltip
                          title="Live"
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink
                            exact
                            to={`${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/live`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              navigate(
                                `${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/live`
                              );
                              if (
                                window?.sbIframe &&
                                window?.sbIframe?.navigatIframe
                              ) {
                                window?.sbIframe?.navigatIframe({
                                  path: '/sportsbook/sports/live',
                                });
                              }
                            }}
                            activeClassName={
                              sbPath === '/sportsbook/sports/live'
                                ? 'active'
                                : ''
                            }
                          >
                            <img src={mybet} alt="Live" />
                            <span>Live</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                      <li className="submenu-wrap">
                        <Tooltip
                          title="soccer"
                          arrow
                          TransitionComponent={Fade}
                          TransitionProps={{ timeout: 600 }}
                          placement="right"
                        >
                          <NavLink
                            exact
                            to={`${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/1`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              navigate(
                                `${ROUTE_PATHS.SPORTBOOK}?sbpath=/sportsbook/sports/1`
                              );
                              if (
                                window?.sbIframe &&
                                window?.sbIframe?.navigatIframe
                              ) {
                                window?.sbIframe?.navigatIframe({
                                  path: '/sportsbook/sports/1',
                                });
                              }
                            }}
                            activeClassName={
                              sbPath === '/sportsbook/sports/1' ? 'active' : ''
                            }
                          >
                            <SportsSoccerIcon />
                            <span>Soccer</span>
                          </NavLink>
                        </Tooltip>
                      </li>
                    </ul>
                  )}
                </li>
              )}
            </ul>
          </div >
        </div >
      </div >
      <div className="Mobile-bottom-bar">
        <ul className="list-inline mb-0 d-flex justify-content-between overflow-auto flex-nowrap">
          <li className="list-inline-item">
            <button
              type="button"
              onClick={sidenavExpand}
              className="btn btn-primary"
            >
              <MenuIcon />
            </button>
          </li>
          {isLoggedIn && (
            <li className="list-inline-item">
              <button
                type="button"
                className="btn btn-primary search-btn"
                onClick={() => {
                  navigate(ROUTE_PATHS.PROFILE);
                  dispatch(setShowChat(false));
                }}
              >
                <ProfileUserIcon />
              </button>
            </li>
          )}
          {pathname.includes(ROUTE_PATHS.CASINO_RAW) && (
            <li className="list-inline-item">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => dispatch(setShowSearchPopup(true))}
              >
                <HeaderSearchIcon />
              </button>
            </li>
          )}
        </ul>
      </div>
    </>
  );
};

export default React.memo(SideNavbar);
