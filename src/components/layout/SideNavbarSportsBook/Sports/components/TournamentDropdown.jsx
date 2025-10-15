import React from 'react';
import { motion } from 'framer-motion';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import ChevronDownIcon from '../../../../../assets/icons/Chevron-Down';
import CustomTooltip from '../../../../Common_UI/CustomTooltip';
import DotCircleIcon from '../../../../../assets/icons/DotCircleIcon';
import LiveIcon from '../../../../../assets/icons/LiveIcon';
import Outrights from '../../../../../assets/icons/Outrights';
import ViewAllIcon from '../../../../../assets/icons/ViewAll';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const TournamentDropdown = (props) => {
  const { sport, isSideNavbarOpen, expanded, onChange, titleText, tournaments, setIsSideNavbarOpen } = props;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { i18n } = useTranslation();
  const location = useLocation();
  const [localActiveTab, setLocalActiveTab] = React.useState(null);

  const firstTournament = tournaments && tournaments.length > 0 ? tournaments[0] : null;
  const firstTournamentPath = firstTournament
    ? `/sportsbook/${sport?.sportId}/${firstTournament?.Country?.countryId}/${firstTournament?.tournamentId}`
    : null;

  const activeTab = location && location.state && location.state.tab ? Number(location.state.tab) : null;
  const isActiveForTab = (tabId, fallbackPathStartsWith) => {
    if (firstTournamentPath) {
      return location.pathname === firstTournamentPath && activeTab === tabId;
    }
    if (fallbackPathStartsWith) {
      return location.pathname.startsWith(fallbackPathStartsWith) && activeTab === tabId;
    }
    return false;
  };

  return (
    <CustomAccordion
      expanded={expanded}
      onChange={onChange}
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
            {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotCircleIcon />}
          </Box>
          {isSideNavbarOpen ? (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              {titleText}
            </motion.span>
          ) : null}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          <Box component="li" className="list-item" key={`live-${sport?.sportId}`}>
            <NavLink
              to={
                tournaments && tournaments.length > 0
                  ? {
                      pathname: firstTournamentPath,
                      search: '?tab=1',
                      state: { tab: 1 },
                    }
                  : `/sportsbook/${sport?.sportId}?tab=1`
              }
              onClick={() => {
                setLocalActiveTab(1);
                if (isMobile) setIsSideNavbarOpen((prev) => !prev);
              }}
              className={() =>
                `nav-link ${
                  localActiveTab === 1 || isActiveForTab(1, `/sportsbook/live/${sport?.sportId}`) ? 'active' : ''
                }`
              }
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title="Live & Upcoming">
                  <Box component="span" className="icon-box">
                    <LiveIcon />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <LiveIcon />
                </Box>
              )}
              {isSideNavbarOpen ? (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  Live & Upcoming
                </motion.span>
              ) : null}
            </NavLink>
          </Box>

          <Box component="li" className="list-item" key={`outrights-${sport?.sportId}`}>
            <NavLink
              to={
                tournaments && tournaments.length > 0
                  ? {
                      pathname: firstTournamentPath,
                      search: '?tab=2',
                      state: { tab: 2 },
                    }
                  : `/sportsbook/${sport?.sportId}?tab=2`
              }
              onClick={() => {
                setLocalActiveTab(2);
                if (isMobile) setIsSideNavbarOpen((prev) => !prev);
              }}
              className={() =>
                `nav-link ${
                  localActiveTab === 2 || isActiveForTab(2, `/sportsbook/prematch/${sport?.sportId}`) ? 'active' : ''
                }`
              }
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title="Outrights">
                  <Box component="span" className="icon-box">
                    <Outrights />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <Outrights />
                </Box>
              )}
              {isSideNavbarOpen ? (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  Outrights
                </motion.span>
              ) : null}
            </NavLink>
          </Box>

          {tournaments.map((tournament) => (
            <Box
              component="li"
              className="list-item"
              key={tournament.tournamentId}
              // onClick={() => handleCheckboxChange(tournament)}
            >
              <NavLink
                to={`/sportsbook/${sport?.sportId}/${tournament?.Country?.countryId}/${tournament?.tournamentId}`}
                onClick={() => isMobile && setIsSideNavbarOpen((prev) => !prev)}
                className="nav-link"
              >
                {!isSideNavbarOpen ? (
                  <CustomTooltip
                    placement="right"
                    title={tournament?.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
                  >
                    <Box component="span" className="icon-box">
                      {tournament?.iconUrl}
                    </Box>
                  </CustomTooltip>
                ) : (
                  <Box component="span" className="icon-box">
                    {tournament?.iconUrl}
                  </Box>
                )}
                {isSideNavbarOpen ? (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {tournament.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
                  </motion.span>
                ) : null}
              </NavLink>
            </Box>
          ))}
          <Box component="li" className="list-item" key={`all-${sport?.sportId}`}>
            <NavLink
              to={
                tournaments && tournaments.length > 0
                  ? {
                      pathname: firstTournamentPath,
                      search: '?tab=3',
                      state: { tab: 3 },
                    }
                  : `/sportsbook/${sport?.sportId}?tab=3`
              }
              onClick={() => {
                setLocalActiveTab(3);
                if (isMobile) setIsSideNavbarOpen((prev) => !prev);
              }}
              className={() =>
                `nav-link ${localActiveTab === 3 || isActiveForTab(3, `/sportsbook/${sport?.sportId}`) ? 'active' : ''}`
              }
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title="View All">
                  <Box component="span" className="icon-box">
                    <ViewAllIcon />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <ViewAllIcon />
                </Box>
              )}
              {isSideNavbarOpen ? (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  View All
                </motion.span>
              ) : null}
            </NavLink>
          </Box>
        </Box>
      }
    />
  );
};

export default TournamentDropdown;
