import React from 'react';
import { motion } from 'framer-motion';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import ChevronDownIcon from '../../../../../assets/icons/Chevron-Down';
import CustomTooltip from '../../../../Common_UI/CustomTooltip';
import DotCircleIcon from '../../../../../assets/icons/DotCircleIcon';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const TournamentDropdown = (props) => {
  const { sport, isSideNavbarOpen, expanded, onChange, titleText, tournaments, setIsSideNavbarOpen } = props;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { i18n } = useTranslation();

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
        </Box>
      }
    />
  );
};

export default TournamentDropdown;
