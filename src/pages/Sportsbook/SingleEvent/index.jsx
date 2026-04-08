import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  closeSingleEventSocket,
  getSingleEventMarketStart,
  getSingleEventStart,
  selectMarketCategory,
  // getSingleEventMarketStart,
  // selectMarketCategory,
} from '../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import { getAllSportsBetsStart } from '../../../redux-saga/sportsbook/sportsBets/sportsBets.redux';
import Match from './Match';
import SingleEventWrapper from './style';
import Tracker from './Tracker/Tracker';
import { BackButtonWrapper, TrackerHolderWrapper } from '../../../style';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
// import BetsTableSection from '../BetsTableSection';
import { liveTrackerSports } from '../shared/sportsConfig';
import { getSportsAllStart } from '../../../redux-saga/sportsbook/sport/sport.redux';

const SingleEvent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { t, i18n } = useTranslation();
  const urlParams = new URLSearchParams(window.location.search);
  const marketCategories = useSelector((state) => state.sportsbook.singleEvent.marketCategories);
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;

  const matchId = urlParams.get('matchId');
  const fromTab = urlParams.get('fromTab');
  const isLive = urlParams.get('isLive');
  const singleEventLoading = useSelector((state) => state?.sportsbook?.singleEvent?.loading);
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const sportsBetsLoading = useSelector((state) => state?.sportsbook?.sportsBets?.loading);
  const marketLoading = useSelector((state) => state?.sportsbook?.singleEvent?.marketLoading);
  // const singleEventMarket = useSelector((state) => state?.sportsbook?.singleEvent?.singleEventMarket);
  const allSports = useSelector((state) => state?.sportsbook?.sport?.allSports);

  const isPageFullyLoaded =
    !singleEventLoading &&
    !sportsBetsLoading &&
    // !marketLoading &&
    (marketCategories.length === 0 || !marketLoading);

  const sportInfo = allSports.find((sport) => sport.sportId === singleEvent?.sportId);

  useEffect(() => {
    if (!allSports || allSports.length === 0) {
      dispatch(getSportsAllStart());
    }
  }, [allSports, dispatch]);

  const handleBackButton = () => {
    if (singleEvent?.country?.countryId && singleEvent?.tournaments?.tournamentId) {
      navigate(
        `/sportsbook/${singleEvent.sportId}/${singleEvent.country.countryId}/${singleEvent.tournaments.tournamentId}`
      );
    } else if (singleEvent?.country?.countryId) {
      navigate(`/sportsbook/${singleEvent.sportId}/${singleEvent.country.countryId}`);
    } else if (singleEvent?.sportId) {
      navigate(`/sportsbook/${singleEvent.sportId}`);
    } else {
      navigate('/sportsbook');
    }
  };
  useEffect(() => {
    if (!matchId) {
      navigate('/sportsbook');
    } else {
      dispatch(getSingleEventStart({ matchId, isLive }));
      dispatch(getAllSportsBetsStart({ isPage: 'bets' }));
    }

    return () => {
      dispatch(closeSingleEventSocket());
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);
  // useEffect(() => {
  //   if (singleEvent?.matchId && !marketLoading && environment === 'staging') {
  //     const isLiveMatch = singleEvent.status === '1';
  //     dispatch(
  //       getSingleEventMarketStart({
  //         matchId: singleEvent.matchId,
  //         sportId: singleEvent.sportId,
  //         tournamentId: singleEvent.tournamentId,
  //         isLive: isLiveMatch,
  //         categoryId: 'All',
  //         page: 1,
  //         pageSize: 1000,
  //       })
  //     );
  //     dispatch(selectMarketCategory({ categoryId: 'All', isLive: isLiveMatch }));
  //   }
  // }, [singleEvent]);
  useEffect(() => {
    if (singleEvent?.matchId && !marketLoading && marketCategories.length > 0) {
      const isLiveMatch = singleEvent.status === '1';
      const selectedCategoryId = fromTab === '2' ? 'All' : (marketCategories?.[0]?.marketCategoryId ?? null);

      dispatch(
        getSingleEventMarketStart({
          matchId: singleEvent.matchId,
          sportId: singleEvent.sportId,
          tournamentId: singleEvent.tournamentId,
          isLive: isLiveMatch,
          categoryId: selectedCategoryId,
          page: 1,
          pageSize: 1000,
        })
      );

      // Only select category if not "All"
      if (fromTab !== 2) {
        dispatch(
          selectMarketCategory({
            categoryId: selectedCategoryId,
            isLive: isLiveMatch,
          })
        );
      }
    }
  }, [singleEvent, marketCategories, fromTab]);

  useEffect(() => {
    if (isPageFullyLoaded && isInitialLoad) {
      setIsInitialLoad(false);
    }
  }, [isPageFullyLoaded, isInitialLoad]);

  if (!isPageFullyLoaded && isInitialLoad) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100dvh" flexDirection="column">
        <img
          src="/assets/images/gif/betski-loader.gif"
          alt="Loading..."
          style={{ width: '6.25rem', height: '6.25rem' }}
        />
      </Box>
    );
  }

  return (
    <>
      <BackButtonWrapper className="back-btn-wrapper">
        <CustomButtonIcon buttonType="tertiary" onClick={handleBackButton}>
          <ArrowLeftIcon />
        </CustomButtonIcon>
        <CustomBreadcrumbs
          maxItems={isMobile ? 1 : 6}
          mobileOnly={isMobile}
          items={
            isMobile
              ? [
                  {
                    label:
                      singleEvent?.teams?.length >= 2
                        ? `${singleEvent.teams.find((team) => team.type === 'home')?.team?.teamName?.[i18n.language] || singleEvent.teams.find((team) => team.type === 'home')?.team?.teamName?.en || 'Team 1'} vs ${singleEvent.teams.find((team) => team.type === 'away')?.team?.teamName?.[i18n.language] || singleEvent.teams.find((team) => team.type === 'away')?.team?.teamName?.en || 'Team 2'}`
                        : t('Match'),
                  },
                ]
              : [
                  { label: t('home'), href: '/' },
                  { label: 'Sportsbook', href: '/sportsbook' },
                  {
                    label: sportInfo?.sportName?.[i18n.language] || sportInfo?.sportName?.en || t('sport'),
                    href: `/sportsbook/${singleEvent?.sportId || ''}`,
                  },
                  ...(singleEvent?.country?.countryId
                    ? [
                        {
                          label:
                            singleEvent?.country?.countryName?.[i18n.language] ||
                            singleEvent?.country?.countryName?.en ||
                            t('Country'),
                          href: `/sportsbook/${singleEvent?.sportId || ''}/${singleEvent?.country?.countryId || ''}`,
                        },
                      ]
                    : []),
                  ...(singleEvent?.country?.countryId && singleEvent?.tournaments?.tournamentId
                    ? [
                        {
                          label:
                            singleEvent?.tournaments?.tournamentName?.[i18n.language] ||
                            singleEvent?.tournaments?.tournamentName?.en ||
                            t('Tournament'),
                          href: `/sportsbook/${singleEvent?.sportId || ''}/${singleEvent?.country?.countryId || ''}/${singleEvent?.tournaments?.tournamentId || ''}`,
                        },
                      ]
                    : []),
                  {
                    label:
                      singleEvent?.teams?.length >= 2
                        ? `${singleEvent.teams.find((team) => team.type === 'home')?.team?.teamName?.[i18n.language] || singleEvent.teams.find((team) => team.type === 'home')?.team?.teamName?.en || 'Team 1'} vs ${singleEvent.teams.find((team) => team.type === 'away')?.team?.teamName?.[i18n.language] || singleEvent.teams.find((team) => team.type === 'away')?.team?.teamName?.en || 'Team 2'}`
                        : t('Match'),
                  },
                ]
          }
        />
      </BackButtonWrapper>
      <TrackerHolderWrapper className="tracker-holder-wrapper">
        {liveTrackerSports.includes(singleEvent?.sportId) && <Tracker />}
        <SingleEventWrapper className="single-event-wrapper">
          <Box className="single-event-page-wrap">
            <Box className="single-event-section">
              <Box className="single-event-wrap">
                <Box className="single-event-box">
                  <Match
                    navigate={navigate}
                    hideLoader={isInitialLoad}
                    preventAutoMarketLoad
                    loading={singleEventLoading || marketLoading}
                    isInitialLoad={isInitialLoad}
                    fromTab={fromTab}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </SingleEventWrapper>
      </TrackerHolderWrapper>

      {/* <BetsTableSection preventAutoLoad loading={sportsBetsLoading} isInitialLoad={isInitialLoad} /> */}
    </>
  );
};

export default SingleEvent;
