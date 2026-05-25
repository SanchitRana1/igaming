import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import StarCheckIcon from '../../../../assets/icons/Star-Check';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import Matches from '../Matches';
import GridSingleIcon from '../../../../assets/icons/Grid-Single';
import GridThreeIcon from '../../../../assets/icons/Grid-Three';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import { getFeaturedSportsEventStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import { setGridView, setSelectMarketView } from '../../../../redux-saga/sportsbook/setting/setting.redux';
import PopularFilter from '../../../../components/Common_Sections/GamesFilterSection/components/PopularFilter';
import SportsbookHomeWrapper from '../style';

const FeaturedSports = ({ sportId = null, handleTournaments = () => {}, initialEvents = null, tab = 1 }) => {
  const dispatch = useDispatch();
  const {
    featuredSportsEvents: sportsEvents,
    isFeaturedSportEventLoading: isSportEventLoading,
    allSports,
  } = useSelector((state) => state.sportsbook.sport || {});
  const { t, i18n } = useTranslation();
  const gridView = useSelector((state) => state.sportsbook.setting.gridView);
  const [uniqueMarkets, setUniqueMarkets] = useState([{ value: null, title: 'All' }]);

  // If initialEvents is provided (test/dev), use it and skip dispatching the API.
  useEffect(() => {
    if (initialEvents) return;

    const params = { all: false };
    if (sportId) params.sportId = sportId;
    if (Number(tab) === 2) {
      params.isMatch = false;
    }

    dispatch(getFeaturedSportsEventStart(params));
  }, [dispatch, sportId, initialEvents, tab]);

  const handleGridView = (viewType) => {
    dispatch(setGridView(viewType));
  };
  const handleSelectMarketView = (marketId) => {
    dispatch(setSelectMarketView(marketId));
  };

  const sourceEvents = initialEvents || sportsEvents;

  const filteredEvents = useMemo(() => {
    if (!sourceEvents || sourceEvents.length === 0) return [];
    if (sportId) {
      return sourceEvents.filter((ev) => String(ev.sportId) !== String(sportId));
    }
    return sourceEvents;
  }, [sourceEvents, sportId]);
  const visibleEvents = useMemo(() => {
    if (!filteredEvents || filteredEvents.length === 0) return [];

    return filteredEvents
      .map((ev) => {
        if (!ev?.Tournaments || ev.Tournaments.length === 0) return ev;

        const visibleTournaments = ev.Tournaments.filter((tournament) => !tournament?.isDisabled);
        return { ...ev, Tournaments: visibleTournaments };
      })
      .filter((ev) => ev?.Tournaments && ev.Tournaments.length > 0);
  }, [filteredEvents]);
  // Build unique market list for the PopularFilter dropdown from visible events
  useEffect(() => {
    if (!visibleEvents || visibleEvents.length === 0) {
      setUniqueMarkets([{ value: null, title: 'All' }]);
      return;
    }

    const uniqueMarketMap = new Map();

    visibleEvents.forEach((event) => {
      // event can have Tournaments -> matches -> matchMarkets
      (event?.Tournaments || []).forEach((tournament) => {
        (tournament?.matches || []).forEach((match) => {
          (match?.matchMarkets || []).forEach((info) => {
            const name = info?.matchMarket?.marketName?.en;
            const id = info?.matchMarket?.marketId;

            if (name && !uniqueMarketMap.has(name)) {
              uniqueMarketMap.set(name, {
                value: id,
                title: name,
              });
            }
          });
        });
      });
    });

    setUniqueMarkets([{ value: null, title: 'All' }, ...Array.from(uniqueMarketMap.values())]);
  }, [visibleEvents]);
  const sportDisplayName = useMemo(() => {
    if (sportId && allSports && allSports.length > 0) {
      const sportInfo = allSports.find((s) => String(s.sportId) === String(sportId));
      return sportInfo?.sportName?.[i18n.language] || sportInfo?.sportName?.en || '';
    }
    if (visibleEvents && visibleEvents.length > 0) {
      return visibleEvents[0]?.sportName?.[i18n.language] || visibleEvents[0]?.sportName?.en || '';
    }
    return '';
  }, [sportId, allSports, visibleEvents, i18n.language]);

  const isOutrightsTab = Number(tab) === 2;
  const headingText = isOutrightsTab ? 'Featured Outrights' : `Featured ${sportDisplayName}`;

  return (
    <SportsbookHomeWrapper>
      <Box className="sportsbook-home-page-wrap">
        <Box className="sportsbook-home-section">
          <Box className="sportsbook-home-wrap">
            <Box className="parent-accordion-box">
              {sportDisplayName ? (
                <Box className="heading-wrap">
                  <Box className="heading-text-box">
                    <Box className="icon-box">
                      <StarCheckIcon />
                    </Box>
                    <Typography variant="h3" className="heading-text">
                      {headingText}
                    </Typography>
                  </Box>
                  <Box className="heading-btn-box">
                    <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(!gridView)}>
                      {gridView ? <GridSingleIcon /> : <GridThreeIcon />}
                    </CustomButtonIcon>
                    <PopularFilter
                      menuItems={uniqueMarkets}
                      labelText=""
                      onSelect={handleSelectMarketView}
                      buttonContent="All"
                    />
                  </Box>
                </Box>
              ) : null}
              {isSportEventLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                  <ThreeDotLoader size={32} />
                </Box>
              ) : visibleEvents.length > 0 ? (
                visibleEvents.map((event, idx) => (
                  <Matches
                    key={event.id || idx}
                    matches={event}
                    tab={tab}
                    handleTournaments={handleTournaments}
                    sportId={sportId}
                  />
                ))
              ) : (
                <DataNotFound label={t('noMatchesFound')} />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </SportsbookHomeWrapper>
  );
};

export default FeaturedSports;
