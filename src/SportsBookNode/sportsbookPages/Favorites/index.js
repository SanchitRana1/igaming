import React, { useCallback, useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";

import {
  Grid,
  Box,
  Tooltip,
  Typography,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';

import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { SPORTBOOK_ROUTES } from "SportsBookNode/utils/common/routes";
import { isMobile } from "react-device-detect";
import SearchBar from "SportsBookNode/components/SearchBar/Index";

import useStyles from "./FavouriteList.Styles";
import SportsSelect from "../../components/SportsSelect/index";
import {
  getLiveMatchesStart,
  getPreMatchesStart
} from "../../../redux-saga/redux/matches/index";
import Matches from "../../components/Matches/index";
import { pollingTime } from "../../utils/common/constants";
import TopBanner from "../SportsBookHome/TopBanner/index";
import { setSearchMatchName } from "../../../redux-saga/redux/filters/index";

const Favorites = () => {
  const liveMatchIntervalRef = useRef();
  const preLiveMatchIntervalRef = useRef();
  const classes = useStyles();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { sports } = useSelector((state) => state.sportbook.filters);
  const { isLoggedIn } = useSelector(
    (state) => state?.sportbook?.authentication
  ); const dispatch = useDispatch();
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedSportId, setSelectedSportId] = useState("");
  const [searchName, setSearchName] = useState('');
  const params = useParams();

  const sportId = params?.sportId;


  const selectSport = useCallback(
    (sport) => {
      setSelectedSport(sport);
      setSelectedSportId(sport?.sportId);
    },
    [dispatch]
  );

  const preliveSelector = useCallback(
    (state) => state.sportbook.matches.prelivematches,
    []
  );

  const liveSelector = useCallback(
    (state) => state.sportbook.matches.livematches,
    []
  );


  useEffect(() => () => {
    preLiveMatchIntervalRef.current &&
      clearTimeout(preLiveMatchIntervalRef.current);
    liveMatchIntervalRef.current &&
      clearTimeout(liveMatchIntervalRef.current);
  }, []);

  const IsResultPage = location.pathname === SPORTBOOK_ROUTES.RESULT;
  const IsMybetPage = location.pathname === SPORTBOOK_ROUTES.MYBETS;
  const IsFavouritePage = location.pathname.includes("/sports/Favorites");

  useEffect(() => {
    if (sports?.[0]?.sportId !== sportId) {
      searchName && setSearchName('')
    }
  }, [dispatch, sportId]);




  const isHomeOrLiveOrScheduleOrFav =
    sportId === 'live' ||
    sportId === 'home' ||
    sportId === 'schedule' ||
    location.pathname === SPORTBOOK_ROUTES.FAVOURITES;



  const handleChangeSearch = useCallback((event) => {
    setSearchName(event.target.value);
    dispatch(setSearchMatchName(event.target.value));
    if (
      isHomeOrLiveOrScheduleOrFav ||
      IsResultPage ||
      IsMybetPage ||
      !sportId
    ) {
      navigate(`${SPORTBOOK_ROUTES.FAVOURITES + sports?.[0]?.sportId}?search=1`);
    } else {
      navigate(`${SPORTBOOK_ROUTES.FAVOURITES + sportId}?search=1`);
    }
  });

  const handleCloseSearch = useCallback(() => {
    // dispatch(setSearchEnable(false));
    setSearchName('');
    dispatch(setSearchMatchName(''));
    navigate(`${SPORTBOOK_ROUTES.SPORTS}/home`);
  }, [dispatch]);


  const fetchMatches = useCallback(
    // eslint-disable-next-line no-shadow
    ({ page, startDate, endDate, matchType, selectedSportId, search, FavouritSportId }) => {



      if (matchType !== "top") {
        if (matchType === "live") {
          clearInterval(liveMatchIntervalRef.current);
          dispatch(
            getLiveMatchesStart({
              sportId: selectedSportId || FavouritSportId,
              isLive: matchType === "live",
              page,
              limit: 9,
              fromDate: startDate,
              toDate: endDate,
              search,
              isFavourite: true
            })
          );
          liveMatchIntervalRef.current = setInterval(() => {
            dispatch(
              getLiveMatchesStart({
                sportId: selectedSportId || FavouritSportId,
                isLive: matchType === "live",
                page,
                limit: 9,
                fromDate: startDate,
                toDate: endDate,
                search,
                isFavourite: true,
                loadingFalse: true
              })
            );
          }, pollingTime);
        } else {
          clearInterval(preLiveMatchIntervalRef.current);
          dispatch(
            getPreMatchesStart({
              sportId: selectedSportId || FavouritSportId,
              isLive: matchType === "live",
              page,
              limit: 9,
              fromDate: startDate,
              toDate: endDate,
              search,
              isFavourite: true
            })
          );
          preLiveMatchIntervalRef.current = setInterval(() => {
            dispatch(
              getPreMatchesStart({
                sportId: selectedSportId || FavouritSportId,
                isLive: matchType === "live",
                page,
                limit: 9,
                fromDate: startDate,
                toDate: endDate,
                search,
                isFavourite: true,
                loadingFalse: true
              })
            );
          }, pollingTime);
        }
      }
    },
    [dispatch]
  );

  return (
    <>
      <TopBanner />

      <SearchBar
        handleChangeSearch={handleChangeSearch}
        handleCloseSearch={handleCloseSearch}
        setSearchName={setSearchName}
        searchName={searchName}
      />




      {/* ///////////Favourite Navigation bar starts///////////////////////////////////////////////////////////////// */}

      <Grid className={classes.sportsBookSubHeaderRight}>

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
              <Grid className={classes.activeImg}>
                <HomeIcon />
                <Typography
                  className={`${IsResultPage && classes.activeLink}`}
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
                src="\images\sportsbook\clock-outline-white.svg"
                alt="Sports Icon"
              />
              <Typography
                className={`${IsMybetPage && classes.activeLink}`}
              >
                {t('SUBHEADER.STARTING_SOON')}
              </Typography>
            </Grid>
          </Tooltip>
        </Box>

      </Grid>


      {/* //////////////////Favourite Navigationn bar ends/////////////////////////////////////////////// */}

      <Box className={classes.resultPageWrap}>
        <Grid className={classes.sportsAccordianHeading}>
          <img src="/images/sportsbook/sm-heart-active.svg" alt="heart" />
          <Typography>{t("SUBHEADER.FAVOURITES")}</Typography>
        </Grid>

        <SportsSelect selectedSport={selectedSport} selectSport={selectSport} />


        <Grid className={classes.sportsAccordian}>
          <Matches
            matchTypeHeading="Starting Soon Favorites"
            matchTypeIcon="/images/sportsbook/clock-outline.svg"
            selectorFn={preliveSelector}
            matchType="prelive"
            fetchMatches={fetchMatches}
            searchName={searchName}
            selectedSportId={selectedSportId}
            setSelectedSportId={setSelectedSportId}
            liveMatchIntervalRef={liveMatchIntervalRef}
            preLiveMatchIntervalRef={preLiveMatchIntervalRef}
          />
        </Grid>
        <Grid className={classes.sportsAccordian}>
          <Matches
            matchTypeHeading="Live Events Favorites"
            matchTypeIcon="/images/sportsbook/live-yellow-icon.svg"
            selectorFn={liveSelector}
            matchType="live"
            searchName={searchName}
            fetchMatches={fetchMatches}
            selectedSportId={selectedSportId}
            setSelectedSportId={setSelectedSportId}
            liveMatchIntervalRef={liveMatchIntervalRef}
            preLiveMatchIntervalRef={preLiveMatchIntervalRef}
          />
        </Grid>
      </Box>
    </>
  );
}

export default Favorites;
