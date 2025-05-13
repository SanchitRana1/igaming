import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionSummary, Box, Skeleton, SvgIcon } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
// import TournamentList from '../TournamentList';
import {
  getSportsAllStart,
  getSportsStart,
  setSelectedSport,
} from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import TournamentDropdown from './components/TournamentDropdown';
import DotIcon from '../../../../assets/icons/Dot';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
};

const Sports = ({ isSideNavbarOpen }) => {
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
    <Box component="ul" className="list-item-box">
      <Box component="li" className="list-item">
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
                <React.Fragment key={sport?.sportId}>
                  <TournamentDropdown
                    isSideNavbarOpen={isSideNavbarOpen}
                    expanded={selectedSport === sport?.sportId}
                    onChange={() => handleTopSportClick(sport?.sportId)}
                    titleText={sport?.sportName?.[i18n.language]}
                    tournaments={sport?.tournaments}
                    sport={sport}
                  />
                </React.Fragment>
              ))
            : null}
      </Box>

      <Box component="li" className="list-item">
        <CustomAccordion
          expanded={isAllSportsExpanded}
          onChange={handleAllSportsToggle}
          expandIcon={
            isSideNavbarOpen ? (
              <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants}>
                <ChevronDownIcon />
              </motion.span>
            ) : null
          }
          titleText={
            <Box className="nav-link">
              <Box component="span" className="icon-box">
                <DotIcon />
              </Box>
              {isSideNavbarOpen ? (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  {t('AllSportsViewAll')}
                </motion.span>
              ) : null}
            </Box>
          }
          accordionContent={
            <Box component="ul" className="list-item-box">
              {allSports.map((sport) => (
                <Box
                  component="li"
                  className="list-item"
                  key={sport?.sportId}
                  onClick={() => handleSportOnChange(sport?.sportId)}
                >
                  <NavLink className="nav-link">
                    <CustomTooltip
                      placement="right"
                      title={sport?.sportName?.[i18n.language]}
                      secondary={sport?.count || ''}
                    >
                      <Box component="span" className="icon-box">
                        {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotIcon />}
                      </Box>
                    </CustomTooltip>
                    {isSideNavbarOpen ? (
                      <motion.span
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={slideVariants}
                        className="text"
                      >
                        {sport?.sportName?.[i18n.language]}
                      </motion.span>
                    ) : null}
                  </NavLink>
                </Box>
              ))}
            </Box>
          }
        />
      </Box>
    </Box>
  );
};

export default Sports;
