import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Matches from './Matches';
import {
  getSportsAllStart,
  getSportsEventStart,
  getTournamentEventStart,
} from '../../../redux-saga/sportsbook/sport/sport.redux';
import CustomTabs from '../../../components/Common_UI/CustomTabs/CustomTabs';
import SportsbookOddsWrapper from '../../../components/Common_Sections/SportsbookOddsSection/style';
import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../assets/icons/Arrow-Left';
import GridSingleIcon from '../../../assets/icons/Grid-Single';
import GridThreeIcon from '../../../assets/icons/Grid-Three';
import PopularFilter from '../../../components/Common_Sections/GamesFilterSection/components/PopularFilter';
import { setGridView, setSelectMarketView } from '../../../redux-saga/sportsbook/setting/setting.redux';
import Tournament from './Tournament';
// import BetsTableSection from '../../Casino/BetsTableSection';
import CustomBreadcrumbs from '../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
import { BackButtonWrapper } from '../../../style';
import DataNotFound from '../../../components/Common_UI/DataNotFound/DataNotFound';
import ScoreCard from '../../../components/Common_Sections/ScoreCardSection';
import FeaturedSports from './FeaturedSports';
import ThreeDotLoader from '../../../components/layout/Loader/ThreeDotLoader';

const SportEvent = () => {
  const dispatch = useDispatch();
  const { sportId, tournamentId, countryId } = useParams();
  const { sportsEvents, isSportEventLoading, allSports } = useSelector((state) => state.sportsbook.sport || {});
  const selectedMarketView = useSelector((state) => state.sportsbook.setting.selectedMarketView);
  const prevMarketViewRef = useRef();
  const prevTournamentIdRef = useRef();
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const sportInfo = (allSports || []).find((sport) => String(sport.sportId) === String(sportId));
  const sportDisplayName =
    sportInfo?.sportName?.[i18n.language] || sportInfo?.sportName?.en || sportInfo?.sportName || '';

  const filterList = useMemo(
    () => [
      { id: 1, name: t('sportsbook.liveAndUpcoming') },
      { id: 2, name: t('sportsbook.outrights') },
      { id: 3, name: `${t('all')} ${sportInfo?.sportName?.[i18n.language] || ''}` },
    ],
    [i18n.language, sportInfo, t]
  );

  useEffect(() => {
    if (!allSports || allSports.length === 0) {
      dispatch(getSportsAllStart());
    }
  }, [allSports, dispatch]);

  const [selectedCategory, setSelectedCategory] = useState(() => {
    const params = new URLSearchParams(location.search);
    const rawTab = params.get('tab');
    const tabParam = rawTab ? Number(rawTab) : null;
    const validTabs = new Set(filterList.map((item) => item.id));
    return validTabs.has(tabParam) ? tabParam : filterList[0].id;
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const rawTab = params.get('tab');
    const tabParam = rawTab ? Number(rawTab) : null;
    const validTabs = new Set(filterList.map((item) => item.id));
    const nextCategory = validTabs.has(tabParam) ? tabParam : filterList[0].id;
    if (nextCategory !== selectedCategory) {
      setSelectedCategory(nextCategory);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, filterList, selectedCategory]);

  useEffect(() => {
    if (sportId) {
      let params = { all: true, sportId, isMatch: true };

      if (selectedCategory === 2) {
        params = { all: false, sportId, isMatch: false };
      } else if (selectedCategory === 3) {
        params = { all: false, sportId };
      }

      dispatch(getSportsEventStart(params));
    }
  }, [dispatch, sportId, selectedCategory]);

  const handleTournaments = useCallback(
    (id) => {
      const payload = { tournamentId: id, isMatch: true };
      if (selectedCategory === 2) {
        payload.isMatch = false;
      }
      if (selectedMarketView) {
        payload.marketId = selectedMarketView;
      }
      dispatch(getTournamentEventStart(payload));
    },
    [dispatch, selectedCategory, selectedMarketView]
  );

  useEffect(() => {
    if (!tournamentId) return;

    const prevMarketId = prevMarketViewRef.current;
    const prevTournamentId = prevTournamentIdRef.current;

    prevMarketViewRef.current = selectedMarketView;
    prevTournamentIdRef.current = tournamentId;

    const sameTournament = prevTournamentId === tournamentId;
    const marketChanged = prevMarketId !== undefined && prevMarketId !== selectedMarketView;

    if (sameTournament && marketChanged) {
      return;
    }

    const payload = { tournamentId, isMatch: true };
    if (selectedCategory === 2) {
      payload.isMatch = false;
    }
    if (selectedMarketView) {
      payload.marketId = selectedMarketView;
    }
    dispatch(getTournamentEventStart(payload));
  }, [dispatch, tournamentId, selectedCategory, selectedMarketView]);

  const gridView = useSelector((state) => state.sportsbook.setting.gridView);

  const handleGridView = (viewType) => {
    dispatch(setGridView(viewType));
  };

  const filteredEvents = useMemo(() => {
    if (!sportsEvents || sportsEvents.length === 0) return [];
    if (selectedCategory === 3) return sportsEvents;
    if (tournamentId) {
      return sportsEvents
        .map((event) => ({
          ...event,
          Tournaments: event.Tournaments?.filter(
            (tournament) => String(tournament.tournamentId) === String(tournamentId)
          ),
        }))
        .filter((event) => event.Tournaments && event.Tournaments.length > 0);
    }

    if (countryId) {
      return sportsEvents.filter((event) => String(event.countryId) === String(countryId));
    }

    return sportsEvents;
  }, [sportsEvents, countryId, tournamentId, selectedCategory]);

  const uniqueMarkets = useMemo(() => {
    if (!filteredEvents || filteredEvents.length === 0) return [{ value: null, title: 'All' }];

    const uniqueMarketMap = new Map();

    filteredEvents.forEach((event) => {
      (event?.Tournaments || []).forEach((tournament) => {
        (tournament?.matches || []).forEach((match) => {
          (match?.matchMarkets || []).forEach((info) => {
            const name = info?.matchMarket?.marketName?.[i18n.language] || info?.matchMarket?.marketName?.en;
            const id = info?.matchMarket?.marketId;
            if (name && !uniqueMarketMap.has(name)) {
              uniqueMarketMap.set(name, { value: id, title: name });
            }
          });
        });
      });
    });

    return [{ value: null, title: 'All' }, ...Array.from(uniqueMarketMap.values())];
  }, [filteredEvents, i18n.language]);

  const handleSelectMarketView = (marketId) => {
    dispatch(setSelectMarketView(marketId));
  };

  const handleCategoryChange = (_, value) => {
    setSelectedCategory(value);
    const params = new URLSearchParams(location.search);
    params.set('tab', value);
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const linkGamesTab = useMemo(
    () =>
      filterList.map((info) => ({
        label: info.name,
        value: info.id,
      })),
    [filterList]
  );

  const linkGamesTabPanel = useMemo(
    () =>
      filterList.map((cat) => ({
        value: cat.id,
        content: (
          <Box className="parent-accordion-box">
            {isSportEventLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                <ThreeDotLoader size={32} />
              </Box>
            ) : filteredEvents.length > 0 ? (
              filteredEvents.map((event, idx) => (
                <Matches
                  key={event.id || idx}
                  matches={event}
                  tab={cat.id}
                  handleTournaments={handleTournaments}
                  sportId={sportId}
                  sportName={sportDisplayName}
                />
              ))
            ) : (
              <DataNotFound label={t('noMatchesFound')} />
            )}
          </Box>
        ),
      })),
    [filterList, filteredEvents, isSportEventLoading, sportId, sportDisplayName, handleTournaments, t]
  );

  const breadcrumbItems = useMemo(() => {
    const items = [
      { label: 'Home', href: '/' },
      { label: 'Sportsbook', href: '/sportsbook' },
      {
        label: sportInfo?.sportName?.[i18n.language] || sportInfo?.sportName?.en || 'Sport',
        href: `/sportsbook/${sportId}`,
      },
    ];

    if (selectedCategory !== 3) {
      if (countryId && filteredEvents[0]?.countryName) {
        items.push({
          label: filteredEvents[0]?.countryName?.[i18n.language] || filteredEvents[0]?.countryName?.en || 'Country',
          href: `/sportsbook/${sportId}/${countryId}`,
        });
      }

      if (tournamentId) {
        const tournamentName =
          sportsEvents
            .flatMap((info) => info?.Tournaments || [])
            .find((tournament) => String(tournament.tournamentId) === String(tournamentId))?.tournamentName?.[
            i18n.language
          ] || 'Tournament';

        items.push({
          label: tournamentName,
          href: `/sportsbook/${sportId}/${countryId}/${tournamentId}`,
        });
      }
    }

    return items;
  }, [sportInfo, sportId, countryId, tournamentId, i18n.language, filteredEvents, sportsEvents, selectedCategory]);

  const handleBackButton = () => {
    if (sportId && countryId && tournamentId) {
      navigate(`/sportsbook/${sportId}/${countryId}`);
    } else if (sportId && countryId) {
      navigate(`/sportsbook/${sportId}`);
    } else {
      navigate(`/sportsbook`);
    }
  };

  const tabsSubContent = (
    <Box className="heading-btn-box">
      <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(!gridView)}>
        {gridView ? <GridSingleIcon /> : <GridThreeIcon />}
      </CustomButtonIcon>
      <PopularFilter menuItems={uniqueMarkets} labelText="" onSelect={handleSelectMarketView} buttonContent="All" />
    </Box>
  );

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            <BackButtonWrapper className="back-btn-wrapper">
              <CustomButtonIcon buttonType="tertiary" onClick={handleBackButton}>
                <ArrowLeftIcon />
              </CustomButtonIcon>
              <CustomBreadcrumbs
                maxItems={isMobile ? 1 : 5}
                mobileOnly={isMobile}
                items={isMobile ? [breadcrumbItems[breadcrumbItems.length - 1]] : breadcrumbItems}
              />
            </BackButtonWrapper>

            {!isMobile && !sportId && <ScoreCard />}
            {(isMobile || sportId) && !tournamentId && !countryId && (
              <FeaturedSports sportId={sportId} handleTournaments={handleTournaments} tab={selectedCategory} />
            )}

            {tournamentId && !countryId ? (
              <Box className="tournaments-accordion-box">
                <Tournament serchId={tournamentId} />
              </Box>
            ) : (
              <CustomTabs
                tabs={linkGamesTab}
                tabPanels={linkGamesTabPanel}
                value={selectedCategory}
                defaultValue={linkGamesTab[0]?.value}
                onChange={handleCategoryChange}
                useButtonTabs
                loading={isSportEventLoading}
                tabsSubContent={tabsSubContent}
              />
            )}
          </Box>
        </Box>
      </Box>
      {/* <BetsTableSection /> */}
    </SportsbookOddsWrapper>
  );
};

export default SportEvent;
