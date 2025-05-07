import {
  Accordion,
  AccordionSummary,
  Avatar,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Skeleton,
  SvgIcon,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import TournamentList from '../TournamentList';
import {
  getSportsAllStart,
  getSportsStart,
  setSelectedSport,
} from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import SportsbookOddsWrapper from '../../../Common_Sections/SportsbookOddsSection/style';

const Sports = () => {
  const dispatch = useDispatch();
  const { sports, allSports, loading, selectedSport } = useSelector((state) => state.sportsbook.sport);
  const { i18n, t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);

  // Local state to control "AllSportsViewAll" accordion expand/collapse
  const [isAllSportsExpanded, setIsAllSportsExpanded] = useState(false);

  useEffect(() => {
    dispatch(getSportsStart());
    dispatch(getSportsAllStart());
  }, [dispatch]);

  const handleSportOnChange = (sportId) => {
    dispatch(setSelectedSport({ selectedSport: sportId }));
    if (location.pathname !== '/sportsbook') {
      navigate(isLiveMatches ? '/sportsbook/live' : '/sportsbook');
    }
    navigate(`/sportsbook/sports/${sportId}`);
  };

  const handleAllSportsToggle = () => {
    setIsAllSportsExpanded((prev) => !prev);
  };

  const handleTopSportClick = (sportId) => {
    if (sportId === selectedSport) {
      dispatch(setSelectedSport({ selectedSport: null }));
      return null;
    }
    dispatch(setSelectedSport({ selectedSport: sportId }));
    return sportId;
  };

  return (
    <>
      {loading
        ? [...Array(10).keys()].map((item) => (
            <Accordion key={`skeleton-${item}`} disabled>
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
              <SportsbookOddsWrapper key={sport?.sportId} className="sportsbook-odds-wrapper">
                <CustomAccordion
                  expanded={selectedSport === sport?.sportId}
                  onChange={() => handleTopSportClick(sport?.sportId)}
                  titleText={sport?.sportName?.[i18n.language]}
                  accordionContent={<TournamentList tournaments={sport?.tournaments} />}
                />
              </SportsbookOddsWrapper>
            ))
          : null}

      <CustomAccordion
        expanded={isAllSportsExpanded}
        onChange={handleAllSportsToggle}
        titleText={t('AllSportsViewAll')}
        accordionContent={allSports.map((sport) => (
          <ListItem key={sport?.sportId}>
            <ListItemButton onClick={() => handleSportOnChange(sport?.sportId)}>
              <ListItemAvatar>
                <Avatar src="/assets/images/stock-images/country-flags/popular.png" alt="Flag" />
              </ListItemAvatar>
              <ListItemText primary={sport?.sportName?.[i18n.language]} secondary={sport?.count || ''} />
            </ListItemButton>
          </ListItem>
        ))}
      />
    </>
  );
};

export default Sports;
