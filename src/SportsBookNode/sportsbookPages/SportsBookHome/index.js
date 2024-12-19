import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  Box,
  Grid,
  useMediaQuery,
  useTheme,
  Tooltip,
  Button,
  Typography,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import TableRowsIcon from '@mui/icons-material/TableRows';
import AppsIcon from '@mui/icons-material/Apps';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { isMobile } from 'react-device-detect';
import { useTranslation } from 'react-i18next';
import LazyLoad from 'react-lazy-load';

import { openErrorToaster } from 'helpers/toaster.helpers';
import useStyles from './SportsBookHome.styles';
import TopBanner from './TopBanner/index';
// import CountryLeagueFilter from '../../components/CountryLeagueFilter';
import {
  getLiveMatchesStart,
  getPreMatchesStart,
  resetLiveMatches,
  resetPreLiveMatches,
  setMatchView,
} from '../../../redux-saga/redux/matches/index';
import SearchBar from '../../components/SearchBar/Index';
import {
  // setSearchEnable,
  setSearchMatchName,
} from '../../../redux-saga/redux/filters/index';
import {
  getTopMatchesStart,
  resetTopMatches,
} from '../../../redux-saga/redux/topMatches/index';
import { SPORTBOOK_ROUTES } from '../../utils/common/routes';
import { pollingTime } from '../../utils/common/constants';
import Matches from '../../components/Matches/index';
import { resetSponseredMatches } from '../../../redux-saga/redux/topSponsoredEvent';
import CountryLeagueMobileFilter from '../../components/CountryLeagueMobileFilter';

const SportsBookHome = () => {
  const theme = useTheme();
  const isLG = useMediaQuery(theme.breakpoints.down('xl'));
  const LargeScreen = useMediaQuery('(min-width:1200px)');
  const topMatchIntervalRef = useRef();
  const liveMatchIntervalRef = useRef();
  const preLiveMatchIntervalRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const sportId = params?.sportId;
  const [searchName, setSearchName] = useState('');
  const [height, setHeight] = useState('700px');
  const classes = useStyles();
  const timeRef = useRef();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { sports } = useSelector((state) => state.sportbook.filters);
  const { toggle } = useSelector((state) => state.sportbook.matches);

  const { isLoggedIn } = useSelector(
    (state) => state?.sportbook?.authentication
  );

    const searchParams = new URLSearchParams(location.search);
  const isSearch = searchParams.get('search');
  const searchEnable = isSearch ? parseInt(isSearch) === 1 : false;

  const leagueId = searchParams.get("leagueId");


  const isHomeOrLiveOrScheduleOrFav =
    sportId === 'live' ||
    sportId === 'home' ||
    sportId === 'schedule' ||
    location.pathname === SPORTBOOK_ROUTES.FAVOURITES;
  const IsResultPage = location.pathname === SPORTBOOK_ROUTES.RESULT;
  const IsMybetPage = location.pathname === SPORTBOOK_ROUTES.MYBETS;
  const IsFavouritePage = location.pathname === SPORTBOOK_ROUTES.FAVOURITES;
   const IsSchedulePage = location.pathname === SPORTBOOK_ROUTES.SCHEDULE

console.log("toggle",toggle)

  useEffect(()=>{
    window.scrollTo(0,0)
  },[leagueId])

  const handleChangeSearch = useCallback((event) => {
    setSearchName(event.target.value);
    if (
      isHomeOrLiveOrScheduleOrFav ||
      IsResultPage ||
      IsMybetPage ||
      !sportId
    ) {
      navigate(`${SPORTBOOK_ROUTES.HOME + sports?.[0]?.sportId}?search=1`);
    } else {
      navigate(`${SPORTBOOK_ROUTES.HOME + sportId}?search=1`);
    }
  });

  const handleCloseSearch = useCallback(() => {
    // dispatch(setSearchEnable(false));
    setSearchName('');
    dispatch(setSearchMatchName(''));
    navigate(`${SPORTBOOK_ROUTES.SPORTS}/home`);
  }, [dispatch]);

  const preliveSelector = useCallback(
    (state) => state.sportbook.matches.prelivematches,
    []
  );

  const liveSelector = useCallback(
    (state) => state.sportbook.matches.livematches,
    []
  );
  // const topSelector = useCallback((state) => state.sportbook.topMatches, []);

  const preEmpty = useSelector(
    (state) => state?.sportbook?.matches?.prelivematches?.isEmpty
  );
  const liveEmpty = useSelector(
    (state) => state?.sportbook?.matches?.livematches?.isEmpty
  );
  const topEmpty = useSelector(
    (state) => state?.sportbook?.topMatches?.isEmpty
  );

  const allEmpty = useMemo(
    () => preEmpty && liveEmpty && topEmpty,
    [liveEmpty, preEmpty, topEmpty]
  );
  const livePreEmpty = useMemo(
    () => preEmpty && liveEmpty,
    [liveEmpty, preEmpty]
  );

  const isHome = sportId === 'home';

  const isHomepage = sportId === 'home';

  const isSchedule = sportId === 'schedule';

  const handleSportClick = (sport) => {
    navigate(SPORTBOOK_ROUTES.HOME + sport?.sportId);
  };

  useEffect(() => {
    document.title = 'Online Sportsbook | Sports Betting | betski';
  }, [])

  useEffect(() => {
    if (location.pathname === SPORTBOOK_ROUTES.SPORTS)
      navigate(`${SPORTBOOK_ROUTES.SPORTS}/home`);
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (sports?.[0]?.sportId !== sportId) {
      searchName && setSearchName('')
    }
  }, [dispatch, sportId]);


  useEffect(() => {
    clearTimeout(timeRef.current);
    timeRef.current = setTimeout(() => {
      dispatch(setSearchMatchName(searchName || ''));
    }, 500);
    return () => {
      timeRef.current && clearTimeout(timeRef.current);
    };
  }, [searchName]);

  useEffect(
    () => () => {
      dispatch(resetLiveMatches());
      dispatch(resetPreLiveMatches());
      dispatch(resetTopMatches());
      dispatch(resetSponseredMatches());
    },
    []
  );
  const fetchMatches = ({
    page,
    startDate,
    endDate,
    matchType,
    selectedSportId,
    search,
    countryId,
    leagueId,
  }) => {
    if (matchType === 'top') {
      topMatchIntervalRef.current && clearInterval(topMatchIntervalRef.current);
      const topMatchObj = {
        isTopEvent: true,
        sportId: isHome ? selectedSportId : sportId,
        page,
        limit: isHome && !isMobile ? (isLG ? 3 : 6) : 9,
        countryId: isHomeOrLiveOrScheduleOrFav ? null : countryId,
        tournamentId: isHomeOrLiveOrScheduleOrFav ? null : leagueId,
      };
      dispatch(
        getTopMatchesStart({
          ...topMatchObj,
        })
      );

      topMatchIntervalRef.current = setInterval(() => {
        dispatch(
          getTopMatchesStart({
            ...topMatchObj,
            loadingFalse: true,
          })
        );
      }, pollingTime);
    } else if (matchType === 'live') {
      liveMatchIntervalRef.current &&
        clearInterval(liveMatchIntervalRef.current);
      const liveMatchObj = {
        sportId: search ? null : isHomeOrLiveOrScheduleOrFav ? selectedSportId : sportId,
        isLive: true,
        page,
        limit: 9,
        fromDate: startDate,
        toDate: endDate,
        search,
        countryId: isHomeOrLiveOrScheduleOrFav ? null : countryId,
        tournamentId: isHomeOrLiveOrScheduleOrFav ? null : leagueId,
      };
      dispatch(getLiveMatchesStart({ ...liveMatchObj }));
      liveMatchIntervalRef.current = setInterval(() => {
        dispatch(
          getLiveMatchesStart({
            ...liveMatchObj,
            loadingFalse: true,
          })
        );
      }, pollingTime);
    } else {
      preLiveMatchIntervalRef.current &&
        clearInterval(preLiveMatchIntervalRef.current);
      const prematchObj = {
        sportId:search ? null : isHomeOrLiveOrScheduleOrFav ? selectedSportId : sportId,
        isLive: false,
        page,
        limit: 9,
        fromDate: startDate,
        toDate: endDate,
        search,
        countryId: isHomeOrLiveOrScheduleOrFav ? null : countryId,
        tournamentId: isHomeOrLiveOrScheduleOrFav ? null : leagueId,
      };
      dispatch(getPreMatchesStart({ ...prematchObj }));
      preLiveMatchIntervalRef.current = setInterval(() => {
        dispatch(
          getPreMatchesStart({
            ...prematchObj,
            loadingFalse: true,
          })
        );
      }, pollingTime);
    }
  };

  // const sportIdNum = parseInt(sportId)

  // console.log("isNumber(sportId)",isNumber(sportIdNum), sportIdNum , sportId)

  return (
    <Box className={classes.sportsContentWrap}>
     
      {/* {(sportId === 'home' || sportId === 'schedule' || searchEnable)  && ( */}
      <TopBanner style={{marginTop:"80px"}} />
      {/* )} */}

    

      {(searchEnable || sportId === 'home' || sportId === 'schedule' || sportId) && (
        <SearchBar
          handleChangeSearch={handleChangeSearch}
          handleCloseSearch={handleCloseSearch}
          setSearchName={setSearchName}
          searchName={searchName}
        />
      )}

      {/* ////////Favourite ,  Mybet , Result Start for Mobile Start////////////// */}

      {/* {isMobile && (
        <Grid className={classes.sportsMegaMenuContent}>
          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                onClick={() => {
                  if (isLoggedIn) {
                    navigate(SPORTBOOK_ROUTES.FAVOURITES);
                  } else {
                    openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
                  }
                }}
                className={classes.sportbtn}
              >
                <img
                  src={`/images/sportsbook/${'Favourite Yellow.svg'}`}
                  alt="Sports Icon"
                />
                <Typography>{t('SUBHEADER.FAVOURITE')}</Typography>
              </Button>
            </Grid>
          )}
          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                onClick={() => {
                  navigate(SPORTBOOK_ROUTES.RESULT);
                }}
                className={classes.sportbtn}
              >
                <img
                  src={`/images/sportsbook/${'yellow-chart.svg'}`}
                  alt="Sports Icon"
                />
                <Typography>{t('SUBHEADER.RESULTS')}</Typography>
              </Button>
            </Grid>
          )}
          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                onClick={() => {
                  if (isLoggedIn) {
                    navigate(SPORTBOOK_ROUTES.MYBETS);
                  } else {
                    openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
                  }
                }}
                className={classes.sportbtn}
              >
                <img
                  src={`/images/sportsbook/${'My Bets Yellow.svg'}`}
                  alt="Sports Icon"
                />
                <Typography>{t('SUBHEADER.MYBETS')}</Typography>
              </Button>
            </Grid>
          )}
        </Grid>
      )} */}

      {/* {isMobile && sportId === 'home' && <CountryLeagueMobileFilter />} */}

      {/* {isMobile && (
        <Grid className={classes.sportsContentTopBtnSection}>
          <Grid className={classes.mobSidebarContent}>
            

            <Button
              className={`${classes.bannerbtn}
              ${isHomepage && classes.bannerBtnActive}`}
              variant="contained"
              onClick={() =>
                handleSportClick({
                  sportId: 'home',
                  selectedSportName: '',
                  selectedSportImg: '',
                })
              }
            >
              <img
                src={`/images/sportsbook/${isHomepage ? 'star-Y.svg' : 'star-W.svg'
                  }`}
                alt="Star Icon"
              />
              <span>{t('SB_HOME.HIGHLITE')}</span>
            </Button>

            <Button
              className={`${classes.bannerbtn} ${isSchedule && classes.bannerBtnActive
                }`}
              variant="contained"
              onClick={() =>
                handleSportClick({
                  sportId: 'schedule',
                  selectedSportName: '',
                  selectedSportImg: '',
                })
              }
            >
              <img
                src={`/images/sportsbook/${isSchedule ? 'date-icon-Y.svg' : 'date-icon-W.svg'
                  }`}
                alt="Star Icon"
              />
              <span>{t('SB_HOME.SCHEDULE')}</span>
            </Button>
          </Grid>
        </Grid>
      )} */}

      {/* ////////Favourite ,  Mybet , Result Start for Mobile Ends////////////// */}

      {/* ////////Favourite ,  Mybet , Result Start for Dekestop Start////////////// */}

<Grid className={classes.navBarWrap}>
     
      {  (sportId === 'home' || sportId === 'schedule' || searchEnable ||  sportId) && (
          <Grid className={`${classes.sportsBookSubHeaderRight} ${isHomeOrLiveOrScheduleOrFav && classes.subheaderHome}`}>
            
              <Box className={classes.activeItem}>
                <Link to={`${SPORTBOOK_ROUTES.HOME}home`}>
                  <Tooltip
                    title={t('SUBHEADER.LOBBY')}
                    placement="top"
                    arrow
                    classes={{
                      tooltip: classes.toolTipWrap,
                      arrow: classes.toolTipArrow,
                    }}
                  >
                    <Grid className={`{${classes.activeImg} ${sportId === "home" && classes.liveGames}` } >
                    <HomeIcon />  
                      <Typography
                        className={`${sportId === "home" && classes.activeLink}`}
                      >
                        {t('SUBHEADER.LOBBY')}
                      </Typography>
                    </Grid>
                  </Tooltip>
                </Link>
              </Box>
           
              <Box className={classes.activeItem}>
                <Tooltip
                  title={t('SUBHEADER.MYBETS')}
                  placement="top"
                  arrow
                  classes={{
                    tooltip: classes.toolTipWrap,
                    arrow: classes.toolTipArrow,
                  }}
                >
                  <Grid
                    className={classes.activeImg}
                    onClick={() => {
                      if (isLoggedIn) {
                        navigate(SPORTBOOK_ROUTES.MYBETS);
                      } else {
                        openErrorToaster({
                          message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE'),
                        });
                      }
                    }}
                  >
                    <img
                      className={classes.mybetImg}
                      src={`/images/sportsbook/${IsMybetPage ? 'My Bets Yellow.svg' : 'My Bets White.svg'
                        }`}
                      alt="Sports Icon"
                    />
                    <Typography
                      className={`${IsMybetPage && classes.activeLink}`}
                    >
                      {t('SUBHEADER.MYBETS')}
                    </Typography>
                  </Grid>
                </Tooltip>
              </Box>
            
              <Box className={classes.activeItem}>
                <Tooltip
                  title={t('SUBHEADER.FAVOURITE')}
                  placement="top"
                  arrow
                  classes={{
                    tooltip: classes.toolTipWrap,
                    arrow: classes.toolTipArrow,
                  }}
                >
                  <Grid
                    className={classes.activeImg}
                    onClick={() => {
                      if (isLoggedIn) {
                        navigate(SPORTBOOK_ROUTES.FAVOURITES);
                      } else {
                        openErrorToaster({
                          message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE'),
                        });
                      }
                    }}
                  >
                    <img
                      className={classes.favouriteImg}
                      src={`/images/sportsbook/${IsFavouritePage
                        ? 'Favourite Yellow.svg'
                        : 'Favourite White.svg'
                        }`}
                      alt="Sports Icon"
                    />
                    <Typography
                      className={`${IsFavouritePage && classes.activeLink}`}
                    >
                      {t('SUBHEADER.FAVOURITE')}
                    </Typography>
                  </Grid>
                </Tooltip>
              </Box>
           
              <Box className={classes.activeItem}>
                <Tooltip
                  title="By country"
                  placement="top"
                  arrow
                  classes={{
                    tooltip: classes.toolTipWrap,
                    arrow: classes.toolTipArrow,
                  }}
                >
                  <Grid
                    className={classes.activeImg}
                    onClick={() => {
                      navigate(SPORTBOOK_ROUTES.SCHEDULE);;
                    }}
                  >

<img
                      className={classes.countryImg}
                      src={`/images/sportsbook/${IsSchedulePage
                        ? 'clock-outline.svg'
                        : 'clock-outline-white.svg'
                        }`}
                      alt="Sports Icon"
                    />
                    <Typography
                      className={`${sportId === "schedule" && classes.activeLink}`}
                    >
                      {t('SUBHEADER.STARTING_SOON')}
                    </Typography>
                  </Grid>
                </Tooltip>
              </Box>
            
          </Grid>
        )
}

{LargeScreen &&
<Button onClick={()=>dispatch(setMatchView(!toggle))} className={classes.toggleButton}>
  {toggle ? <AppsIcon/>
 : < TableRowsIcon/>}
</Button>
}
</Grid>


{/* {!isHomeOrLiveOrScheduleOrFav &&
        searchEnable &&
        location.pathname !== SPORTBOOK_ROUTES.SPORTS && (
          <CountryLeagueFilter />
        )} */}

      {/* ////////Favourite ,  Mybet , Result Start for Dekestop  Ends////////////// */}

      {/* {(sportId === 'home' || sportId === 'schedule') && (
				<Grid className={classes.sportsContentTopBtnWrapWeb}>
					<Grid className={classes.sportsContentTopBtn}>
						<Grid className={classes.sportsContentLeft}>
							<Button
								className={`${classes.bannerbtn} ${
									isHomepage && classes.bannerBtnActive
								}`}
								variant="contained"
								onClick={() =>
									handleSportClick({
										sportId: 'home',
										selectedSportName: '',
										selectedSportImg: '',
									})
								}
							>
								<img
									src={`/images/sportsbook/${
										isHomepage ? 'star-Y.svg' : 'star-W.svg'
									}`}
									alt="Star Icon"
								/>
								<span>{t('SB_HOME.HIGHLITE')}</span>
							</Button>

							<Button
								className={`${classes.bannerbtn} ${
									isSchedule && classes.bannerBtnActive
								}`}
								variant="contained"
								onClick={() =>
									handleSportClick({
										sportId: 'schedule',
										selectedSportName: '',
										selectedSportImg: '',
									})
								}
							>
								<img
									src={`/images/sportsbook/${
										isSchedule ? 'date-icon-Y.svg' : 'date-icon-W.svg'
									}`}
									alt="Star Icon"
								/>
								<span>{t('SB_HOME.SCHEDULE')}</span>
							</Button>
						</Grid>
					</Grid>
				</Grid>
			)} */}

      {/* <Grid
        className={
          sportId !== "home" && topEmpty
            ? classes.hideAccordian
            : classes.sportsAccordian
        }
      >
        {sportId !== "live" && sportId !== "schedule" && !searchEnable && (
          <Matches
            matchTypeHeading={t("SB_HOME.TOPEVENT")}
            matchTypeIcon="/images/sportsbook/events-icon.svg"
            selectorFn={topSelector}
            matchType="top"
            fetchMatches={fetchMatches}
            searchName={searchName}
            topMatchIntervalRef={topMatchIntervalRef}
            liveMatchIntervalRef={liveMatchIntervalRef}
            preLiveMatchIntervalRef={preLiveMatchIntervalRef}
          />
        )}
      </Grid> */}

    
     <Grid
        className={
          classes.sportsAccordian
          // sportId !== 'home' && sportId !== 'live' && liveEmpty
          //   ? classes.hideAccordian
          //   : classes.sportsAccordian
        }
      >
        {sportId !== 'schedule' && (
          <LazyLoad
            height={height}
            threshold={0.1}
            onContentVisible={() => {
              setHeight('auto');
            }}
          >
            <Suspense>
              <Matches
                matchTypeHeading={t('SB_HOME.LIVEEVENT')}
                matchTypeIcon="/images/sportsbook/live-yellow-icon.svg"
                selectorFn={liveSelector}
                matchType="live"
                fetchMatches={fetchMatches}
                searchName={searchName}
                topMatchIntervalRef={topMatchIntervalRef}
                liveMatchIntervalRef={liveMatchIntervalRef}
                preLiveMatchIntervalRef={preLiveMatchIntervalRef}
              />
            </Suspense>
          </LazyLoad>
        )}
      </Grid>

      <Grid
        className={
          classes.sportsAccordian
          // sportId !== "home" && preEmpty && sportId !== "schedule"
          //   ? classes.hideAccordian
          //   : classes.sportsAccordian
        }
      >
        {sportId !== "live" && (
          <LazyLoad
            height={height}
            threshold={0.1}
            onContentVisible={() => {
              setHeight("auto");
            }}
          >
            <Suspense>
              <Matches
                matchTypeHeading={t("SB_HOME.UPCOMINGEVENT")}
                matchTypeIcon="/images/sportsbook/clock-outline.svg"
                selectorFn={preliveSelector}
                matchType="prelive"
                fetchMatches={fetchMatches}
                searchName={searchName}
                topMatchIntervalRef={topMatchIntervalRef}
                liveMatchIntervalRef={liveMatchIntervalRef}
                preLiveMatchIntervalRef={preLiveMatchIntervalRef}
              />
            </Suspense>
          </LazyLoad>
        )}
      </Grid> 
      
     

      {/* {((allEmpty && sportId !== 'home' && !searchEnable) ||
        (livePreEmpty && searchEnable)) && (
          <Grid
            container
            justifyContent="center"
            alignItems="center"
            minHeight="200px"
          >
            {' '}
            {t('SPORTSEVENTS.MATCHES_NOT_AVAILABLE')}
          </Grid>
        )} */}
    </Box>
  );
};

export default React.memo(SportsBookHome);
