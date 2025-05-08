import React from 'react';
// import '../SideNavbarStyle.scss';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import DotIcon from '../../../../../assets/icons/Dot';
import ChevronDownIcon from '../../../../../assets/icons/Chevron-Down';
import CustomTooltip from '../../../../Common_UI/CustomTooltip';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
};

const TournamentDropdown = (props) => {
  const { sport, isSideNavbarOpen, expanded, onChange, titleText, tournaments } = props;
  // const { t, expandedPanels, handleChange } = useLanguageSelectorHooks();
  const location = useLocation();
  const navigate = useNavigate();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const { i18n } = useTranslation();

  const handleCheckboxChange = (tournament) => {
    if (location.pathname !== '/sportsbook') {
      navigate(isLiveMatches ? '/sportsbook/live' : '/sportsbook');
    }
    navigate(`/sportsbook/tournaments/${tournament?.tournamentId}`);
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
            {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotIcon />}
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
          {tournaments.map((tournament) => (
            <Box
              component="li"
              className="list-item"
              key={tournament.tournamentId}
              onClick={() => handleCheckboxChange(tournament)}
            >
              <NavLink className="nav-link">
                <CustomTooltip placement="right" title={tournament?.tournamentName?.en}>
                  <Box component="span" className="icon-box">
                    {tournament?.iconUrl}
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
                    {tournament.tournamentName?.[i18n.language]}
                  </motion.span>
                ) : null}
              </NavLink>
            </Box>
          ))}
        </Box>
      }
    />
  );
};

export default TournamentDropdown;
