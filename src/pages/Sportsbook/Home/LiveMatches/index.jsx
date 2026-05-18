import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  closeEventsSocket,
  getLiveMatchesStart,
  liveMatchesTabChangeLoadingStart,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import DiamondIcon from '../../../../assets/icons/Diamond';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import GridSingleIcon from '../../../../assets/icons/Grid-Single';
import GridThreeIcon from '../../../../assets/icons/Grid-Three';
import { setGridView } from '../../../../redux-saga/sportsbook/setting/setting.redux';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
// import { setGridView } from '../../../../redux-saga/sportsbook/setting/setting.redux';

const LiveMatches = ({
  matchesRef,
  // , searchText
}) => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const { sportId } = useParams();
  const gridView = useSelector((state) => state.sportsbook.setting.gridView);
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { liveMatches, liveMatchesLoading, liveMatchesCurrentPage, liveMatchesTabChangeLoading, liveMatchesTotalPage } =
    useSelector((state) => state.sportsbook.matches);
  // const gridView = useSelector((state) => state.sportsbook.setting.gridView);
  const { allSports } = useSelector((state) => state.sportsbook.sport);
  const filterAllSports = allSports.filter((sport) => sport.live_match_count > 0);
  const [selectedSport, setSelectedSport] = useState(null);

  useEffect(() => {
    if (filterAllSports.length && !selectedSport) {
      setSelectedSport(filterAllSports[0].sportId);
    }
  }, [filterAllSports, selectedSport]);

  // useEffect(() => {
  //   if (selectedSport) {
  //     dispatch(getLiveMatchesStart({ isLive: true, sportId: Number(selectedSport), page: 1, search: searchText }));
  //     if (matchesRef) {
  //       matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  //     }
  //   }
  //   return () => {
  //     dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
  //   };
  // }, [selectedSport, searchText]);
  useEffect(() => {
    if (selectedSport) {
      dispatch(getLiveMatchesStart({ isLive: true, sportId: Number(selectedSport), page: 1 }));
      if (matchesRef) {
        matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    }
    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [selectedSport]);

  const handleGridView = (viewType) => {
    dispatch(setGridView(viewType));
  };

  const handleSportOnChange = (index, value) => {
    dispatch(liveMatchesTabChangeLoadingStart());
    setSelectedSport(value);
  };
  // const handleGridView = () => {
  // dispatch(setGridView(!gridView));
  // }

  const handleViewAllPage = () => {
    dispatch(getLiveMatchesStart({ isLive: true, sportId: Number(selectedSport), page: liveMatchesCurrentPage + 1 }));
  };

  const linkGamesTab = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        label: cat?.sportName?.[i18n.language] || cat?.sportName?.en,
        value: cat?.sportId,
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="sport icon" /> : <DotCircleIcon />,
        count: cat?.live_match_count,
      })),
    [filterAllSports, i18n.language]
  );

  const linkGamesTabPanel = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        content: <Matches matches={liveMatches} loading={liveMatchesLoading} isLive />,
        value: cat.sportId,
      })),
    [filterAllSports, liveMatches, liveMatchesLoading]
  );
  // useEffect(() => {
  //   if (filterAllSports?.length > 0 && !selectedSport) setSelectedSport(Number(filterAllSports?.[0]?.sportId));
  // }, [filterAllSports, selectedSport]);

  return (
    filterAllSports?.length > 0 && (
      <>
        <Box className="heading-wrap">
          <Box className="heading-text-box">
            <Box className="icon-box">
              <DiamondIcon />
            </Box>
            <Typography variant="h2" className="heading-text">
              {t('live')}
            </Typography>
          </Box>
          <Box className="heading-btn-box">
            <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(!gridView)}>
              {gridView ? <GridSingleIcon /> : <GridThreeIcon />}
            </CustomButtonIcon>
            {/* <CustomButtonIcon buttonType="tertiary" onClick={() => handleGridView(false)}>
              <GridSingleIcon />
            </CustomButtonIcon> */}
            {/* <CustomButtonIcon buttonType="tertiary">
              <PopularFilter menuItems={uniqueMarkets} labelText='' onSelect={handleSelectMarketView} />
            </CustomButtonIcon> */}
          </Box>
        </Box>

        <Box className="games-categories-tabs-wrap">
          <CustomTabs
            tabs={linkGamesTab}
            tabPanels={linkGamesTabPanel}
            defaultValue={selectedSport}
            onChange={handleSportOnChange}
            useButtonTabs
            loading={liveMatchesLoading}
            iconPosition="top"
          />
          {/* <Box className="heading-btn-box">
            <CustomButton buttonType="textButton" onClick={handleGridView}>
              Grid
            </CustomButton>

          </Box> */}
        </Box>

        {!sportId && (
          <Box className="load-more-btn-box">
            {!liveMatchesLoading && !liveMatchesTabChangeLoading ? (
              liveMatchesCurrentPage < liveMatchesTotalPage ? (
                <CustomButton
                  buttonType="tertiary"
                  onClick={handleViewAllPage}
                  disabled={liveMatchesCurrentPage >= liveMatchesTotalPage}
                >
                  {t('loadMore')}
                </CustomButton>
              ) : null
            ) : (
              <ThreeDotLoader />
            )}
          </Box>
        )}
      </>
    )
  );
};

export default LiveMatches;
