import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useParams } from 'react-router-dom';
import {
  closeEventsSocket,
  getTopSportMatchesStart,
  preMatchesTabChangeLoadingStart,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import i18n from '../../../../translation';
import DiamondIcon from '../../../../assets/icons/Diamond';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import GridThreeIcon from '../../../../assets/icons/Grid-Three';
import GridSingleIcon from '../../../../assets/icons/Grid-Single';
// import { setGridView } from '../../../../redux-saga/sportsbook/setting/setting.redux';
// import PopularFilter from '../../../../components/Common_Sections/GamesFilterSection/components/PopularFilter';

const Prematches = ({ matchesRef }) => {
  const dispatch = useDispatch();
  const { sportId } = useParams();

  const [selectedSport, setSelectedSport] = useState(null);
  // const gridView = useSelector((state) => state.sportsbook.setting.gridView);

  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { topSportMatches, topSportMatchesLoading, preMatchesTabChangeLoading, currentPage, totalPage } = useSelector(
    (state) => state.sportsbook.matches
  );
  const { allSports } = useSelector((state) => state.sportsbook.sport);
  const filterAllSports = allSports.filter((sport) => sport.starting_soon_match_count > 0);
  // const filterMarketsOption = topSportMatches.filter(({matches}) => matches.matchMarkets ||matches.matchMarkets[0].matchMarket.name?.env > 0);

  // const totalPages = Math.ceil((totalPage || 0) / 3);
  //  const handleGridView = () => {
  //   dispatch(setGridView(!gridView));
  //   }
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
    dispatch(preMatchesTabChangeLoadingStart());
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
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="sport icon" /> : <DotCircleIcon />,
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
          <Box className="heading-btn-box">
            <CustomButtonIcon buttonType="tertiary">
              <GridThreeIcon />
            </CustomButtonIcon>
            <CustomButtonIcon buttonType="tertiary">
              <GridSingleIcon />
            </CustomButtonIcon>
            {/* <PopularFilter/> */}
          </Box>
        </Box>

        <Box className="games-categories-tabs-wrap">
          <CustomTabs
            tabs={linkGamesTab}
            tabPanels={linkGamesTabPanel}
            defaultValue={selectedSport}
            value={selectedSport} // make it a controlled tab
            onChange={handleSportOnChange}
            useButtonTabs
            loading={topSportMatchesLoading}
            iconPosition="top"
          />
        </Box>

        {!sportId && (
          <Box className="load-more-btn-box">
            {!topSportMatchesLoading && !preMatchesTabChangeLoading ? (
              currentPage < totalPage ? (
                <CustomButton buttonType="tertiary" onClick={handleViewAllPage} disabled={currentPage >= totalPage}>
                  Load More
                </CustomButton>
              ) : null
            ) : (
              <CircularProgress />
            )}
          </Box>
        )}
      </>
    )
  );
};

export default Prematches;
