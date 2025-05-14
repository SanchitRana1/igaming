import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { closeEventsSocket, getLiveMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';
import Matches from '../Matches';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import i18n from '../../../../translation';
import DiamondIcon from '../../../../assets/icons/Diamond';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const LiveMatches = ({ matchesRef }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sportId } = useParams();

  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { liveMatches, liveMatchesLoading } = useSelector((state) => state.sportsbook.matches);
  const { allSports } = useSelector((state) => state.sportsbook.sport);
  const filterAllSports = allSports.filter((sport) => sport.live_match_count > 0);
  const [selectedSport, setSelectedSport] = useState(filterAllSports?.[0]?.sportId || 176);

  useEffect(() => {
    dispatch(getLiveMatchesStart({ isLive: true, sportId: Number(selectedSport) }));
    if (matchesRef) {
      matchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }

    return () => {
      dispatch(closeEventsSocket({ topMatches: true, isLive: isLiveMatches }));
    };
  }, [selectedSport]);

  const handleSportOnChange = (index, value) => {
    setSelectedSport(value);
  };

  const handleViewAllPAge = () => {
    navigate(`live/${selectedSport}`);
  };
  const linkGamesTab = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        label: cat?.sportName?.[i18n.language] || cat?.sportName?.en,
        value: Number(cat?.sportId),
        icon: cat?.iconUrl ? <img src={cat?.iconUrl} alt="images" /> : '',
        count: cat?.live_match_count,
      })),
    [filterAllSports, i18n.language]
  );

  const linkGamesTabPanel = useMemo(
    () =>
      filterAllSports.map((cat) => ({
        content:
          Number(cat.sportId) === selectedSport ? <Matches matches={liveMatches} loading={liveMatchesLoading} /> : null,
        value: Number(cat.sportId),
      })),
    [filterAllSports, selectedSport, liveMatches, liveMatchesLoading]
  );
  useEffect(() => {
    if (filterAllSports?.length > 0) setSelectedSport(Number(filterAllSports?.[0]?.sportId));
  }, [filterAllSports]);

  return (
    filterAllSports?.length > 0 && (
      <>
        <Box className="heading-wrap">
          <Box className="heading-text-box">
            <Box className="icon-box">
              <DiamondIcon />
            </Box>
            <Typography variant="h2" className="heading-text">
              Live
            </Typography>
          </Box>

          {/* <Box className="heading-btn-box">
            <CustomButton buttonType="textButton" onClick={handleViewAll}>
              View All
            </CustomButton>

            <Box className="slider-btn-box">
              <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
              <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
            </Box>
          </Box> */}
        </Box>

        <CustomTabs
          tabs={linkGamesTab}
          tabPanels={linkGamesTabPanel}
          defaultValue={selectedSport}
          onChange={handleSportOnChange}
          useButtonTabs
          loading={liveMatchesLoading}
        />
        {!sportId && (
          <Box className="btn-box" display="flex" gap={2}>
            <CustomButton buttonType="tertiary" onClick={handleViewAllPAge}>
              View All
            </CustomButton>
          </Box>
        )}
      </>
    )
  );
};

export default LiveMatches;
