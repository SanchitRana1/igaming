import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeEventsSocket, getTopSportMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';

const TopSportMatches = ({ matchesRef, location }) => {
  const dispatch = useDispatch();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { topSportMatches, topSportMatchesLoading } = useSelector((state) => state.sportsbook.matches);
  useEffect(() => {
    dispatch(getTopSportMatchesStart({ isLive: isLiveMatches }));
    matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [dispatch, location.pathname, matchesRef, isLiveMatches]);
  return <Matches matches={topSportMatches} loading={topSportMatchesLoading} />;
};

export default TopSportMatches;
