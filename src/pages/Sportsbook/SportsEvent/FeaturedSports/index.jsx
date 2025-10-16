import React, { useEffect, useMemo } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import StarCheckIcon from '../../../../assets/icons/Star-Check';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import Matches from '../Matches';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import { getSportsEventStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';

const FeaturedSports = ({ sportId = null, handleTournaments = () => {}, initialEvents = null, tab = 1 }) => {
  const dispatch = useDispatch();
  const { sportsEvents, isSportEventLoading, allSports } = useSelector((state) => state.sportsbook.sport || {});
  const { i18n } = useTranslation();

  // If initialEvents is provided (test/dev), use it and skip dispatching the API.
  useEffect(() => {
    if (initialEvents) return;

    const params = { all: false };
    if (sportId) params.sportId = sportId;

    dispatch(getSportsEventStart(params));
  }, [dispatch, sportId, initialEvents]);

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

        const visibleTournaments = ev.Tournaments.filter((t) => !t?.isDisabled);
        return { ...ev, Tournaments: visibleTournaments };
      })
      .filter((ev) => ev?.Tournaments && ev.Tournaments.length > 0);
  }, [filteredEvents]);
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

  return (
    <Box className="parent-accordion-box">
      {sportDisplayName ? (
        <Box className="featured-header" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <StarCheckIcon width="20" height="20" fill="currentColor" style={{ color: '#ffffff' }} aria-hidden />
          <h3 className="featured-title">Featured{` ${sportDisplayName}`}</h3>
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
        <DataNotFound label="No Matches Found" />
      )}
    </Box>
  );
};

export default FeaturedSports;
