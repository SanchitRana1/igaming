import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useParams } from 'react-router-dom';
import { closeEventsSocket, getTopSportMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import i18n from '../../../../translation';
import DiamondIcon from '../../../../assets/icons/Diamond';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Prematches = ({ matchesRef }) => {
  const dispatch = useDispatch();
  const { sportId } = useParams();

  const [selectedSport, setSelectedSport] = useState(null);

  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { topSportMatches, topSportMatchesLoading, currentPage, totalPage } = useSelector(
    (state) => state.sportsbook.matches
  );
  const { allSports } = useSelector((state) => state.sportsbook.sport);

  const filterAllSports = allSports.filter((sport) => sport.starting_soon_match_count > 0);
  // const totalPages = Math.ceil((totalPage || 0) / 3);

  useEffect(() => {
    if (filterAllSports.length && !selectedSport) {
      setSelectedSport(filterAllSports[0].sportId);
    }
  }, [filterAllSports, selectedSport]);

  useEffect(() => {
    if (selectedSport) {
      dispatch(getTopSportMatchesStart({ isLive: false, sportId: selectedSport, page: 1 }));

      if (matchesRef) {
        matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }

    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [selectedSport]);

  const handleSportOnChange = (index, value) => {
    setSelectedSport(value);
  };

  const handleViewAllPage = () => {
    dispatch(getTopSportMatchesStart({ isLive: false, sportId: selectedSport, page: currentPage + 1 }));
  };

  const linkGamesTab = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        label: cat?.sportName?.[i18n.language] || cat?.sportName?.en,
        value: cat?.sportId,
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="sport icon" /> : '',
        count: cat?.starting_soon_match_count,
      })),
    [filterAllSports, i18n.language]
  );
  const linkGamesTabPanel = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        content: <Matches matches={topSportMatches} loading={topSportMatchesLoading} isLive={false} />,
        value: cat.sportId,
      })),
    [filterAllSports, topSportMatches, topSportMatchesLoading]
  );

  return (
    filterAllSports.length > 0 && (
      <>
        <Box className="heading-wrap">
          <Box className="heading-text-box">
            <Box className="icon-box">
              <DiamondIcon />
            </Box>
            <Typography variant="h2" className="heading-text">
              Pre Matches
            </Typography>
          </Box>
        </Box>

        <CustomTabs
          tabs={linkGamesTab}
          tabPanels={linkGamesTabPanel}
          defaultValue={selectedSport}
          value={selectedSport} // make it a controlled tab
          onChange={handleSportOnChange}
          useButtonTabs
          loading={topSportMatchesLoading}
        />

        {!sportId && (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            {!topSportMatchesLoading ? (
              <Box>
                <Box className="btn-box" display="flex" gap={2}>
                  <CustomButton buttonType="tertiary" onClick={handleViewAllPage} disabled={currentPage >= totalPage}>
                    Load More
                  </CustomButton>
                </Box>
                <Typography component="div" display="flex" className="display-text">
                  {` ${currentPage}/${totalPage} pages`}
                </Typography>
              </Box>
            ) : (
              <Box>
                <CircularProgress />
              </Box>
            )}
          </Box>
        )}
      </>
    )
  );
};

export default Prematches;
