import { Accordion, AccordionDetails, AccordionSummary, Box, Skeleton, SvgIcon, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
// import { BaseballIcon } from '../../../../assets/icons';
import TournamentList from '../TournamentList';
import { getSportsStart, setSelectedSport } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import { getTournamentStart } from '../../../../redux-saga/sportsbook/tournament/tournament.redux';

const Sports = () => {
  const dispatch = useDispatch();
  const { sports, loading, selectedSport } = useSelector((state) => state.sportsbook.sport);
  const { i18n } = useTranslation();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);

  useEffect(() => {
    dispatch(getSportsStart());
  }, [dispatch]);

  const handleSportOnChange = (sportId) => {
    if (sportId === selectedSport) {
      dispatch(setSelectedSport({ selectedSport: 0 }));
      return;
    }
    dispatch(setSelectedSport({ selectedSport: sportId }));
    dispatch(getTournamentStart({ sportId, isLive: isLiveMatches }));
  };

  return loading
    ? [...Array(10).keys()].map((item) => (
        <Accordion key={item} disabled>
          <AccordionSummary>
            <SvgIcon component="div" className="icon-box">
              {/* <BaseballIcon /> */}
            </SvgIcon>
            <Skeleton width="100%" />
          </AccordionSummary>
        </Accordion>
      ))
    : sports.length
      ? sports.map((sport) => (
          <Box component="li" className="list-item">
            <Accordion
              onChange={() => handleSportOnChange(sport?.sportId)}
              expanded={selectedSport === sport?.sportId}
              key={sport?.sportId}
            >
              <AccordionSummary className="nav-link">
                <SvgIcon component="div" className="icon-box">
                  {sport?.imageUrl ? <img src={sport?.imageUrl} alt="" height="24" width="24" /> : ''}
                </SvgIcon>
                <Typography variant="caption" className="text">
                  {sport?.sportName?.[i18n.language]}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>{selectedSport === sport?.sportId && <TournamentList />}</AccordionDetails>
            </Accordion>
          </Box>
        ))
      : null;
};

export default Sports;
