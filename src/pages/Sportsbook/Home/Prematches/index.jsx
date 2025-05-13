import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { closeEventsSocket, getTopSportMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import i18n from '../../../../translation';
import DiamondIcon from '../../../../assets/icons/Diamond';

const Prematches = ({ matchesRef, location }) => {
  const dispatch = useDispatch();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { topSportMatches, topSportMatchesLoading } = useSelector((state) => state.sportsbook.matches);
  const { allSports } = useSelector((state) => state.sportsbook.sport);
  const filterAllSports = allSports.filter((sport) => sport.starting_soon_match_count > 0);
  const [selectedSport, setSelectedSport] = useState();
  useEffect(() => {
    dispatch(getTopSportMatchesStart({ isLive: false, sportId: Number(selectedSport) }));
    matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });

    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [dispatch, location.pathname, isLiveMatches, selectedSport]);

  useEffect(() => {
    if (filterAllSports?.length > 0) setSelectedSport(Number(filterAllSports?.[0]?.sportId));
  }, [filterAllSports]);

  const handleSportOnChange = (index, value) => {
    setSelectedSport(value);
  };

  const linkGamesTab = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        label: cat?.sportName?.[i18n.language] || cat?.sportName?.en,
        value: Number(cat?.sportId),
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="images" /> : '',
        count: cat?.starting_soon_match_count,
      })),
    [filterAllSports, i18n.language]
  );

  const linkGamesTabPanel = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        content:
          Number(cat.sportId) === selectedSport ? (
            <Matches matches={topSportMatches} loading={topSportMatchesLoading} />
          ) : null,
        value: Number(cat.sportId),
      })),
    [filterAllSports, selectedSport, topSportMatches, topSportMatchesLoading]
  );

  return (
    filterAllSports?.length > 0 && (
      <>
        <DiamondIcon />
        <Typography variant="h6" className="heading-text">
          Pre Matches
        </Typography>
        <CustomTabs
          tabs={linkGamesTab}
          tabPanels={linkGamesTabPanel}
          defaultValue={selectedSport}
          onChange={handleSportOnChange}
          useButtonTabs
          loading={topSportMatchesLoading}
        />
      </>
    )
  );
};

export default Prematches;
