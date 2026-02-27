import React, { useEffect, useMemo, useState } from 'react';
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
  hidden: { opacity: 0, transition: { duration: 0.3 } },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};
const EARTH_FLAG_SRC = '/assets/images/stock-images/country-flags/earth-icon.svg';

const TournamentDropdown = (props) => {
  const { sport, isSideNavbarOpen, expanded, onChange, titleText, tournaments, setIsSideNavbarOpen } = props;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { i18n, t } = useTranslation();
  const location = useLocation();

  const [localActiveTab, setLocalActiveTab] = useState(null);

  const activeTabFromUrl = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return Number(params.get('tab')) || null;
  }, [location.search]);

  useEffect(() => {
    setLocalActiveTab(activeTabFromUrl);
  }, [activeTabFromUrl]);

  const basePath = `/sportsbook/${sport?.sportId}`;

  const buildLink = (tabId) => ({
    pathname: basePath,
    search: `?tab=${tabId}`,
  });

  const isActiveForTab = (tabId) => localActiveTab === tabId;

  const handleNavClick = (tabId) => {
    setLocalActiveTab(tabId);
    if (isMobile) setIsSideNavbarOpen((prev) => !prev);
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
          {isSideNavbarOpen && (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              {titleText}
            </motion.span>
          )}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          <Box component="li" className="list-item" key={`live-${sport?.sportId}`}>
            <NavLink
              to={buildLink(1)}
              onClick={() => handleNavClick(1)}
              className={() => `nav-link ${isActiveForTab(1) && location.pathname === basePath ? 'active' : ''}`}
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title={t('sportsbook.liveAndUpcoming')}>
                  <Box component="span" className="icon-box">
                    <LiveIcon />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <LiveIcon />
                </Box>
              )}
              {isSideNavbarOpen && (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  {t('sportsbook.liveAndUpcoming')}
                </motion.span>
              )}
            </NavLink>
          </Box>

          <Box component="li" className="list-item" key={`outrights-${sport?.sportId}`}>
            <NavLink
              to={buildLink(2)}
              onClick={() => handleNavClick(2)}
              className={() => `nav-link ${isActiveForTab(2) && location.pathname === basePath ? 'active' : ''}`}
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title={t('sportsbook.outrights')}>
                  <Box component="span" className="icon-box">
                    <Outrights />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <Outrights />
                </Box>
              )}
              {isSideNavbarOpen && (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  {t('sportsbook.outrights')}
                </motion.span>
              )}
            </NavLink>
          </Box>

          {tournaments.map((tournament) => (
            <Box component="li" className="list-item" key={tournament.tournamentId}>
              <NavLink
                to={`${basePath}/${tournament?.Country?.countryId}/${tournament?.tournamentId}`}
                onClick={() => isMobile && setIsSideNavbarOpen((prev) => !prev)}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {!isSideNavbarOpen ? (
                  <CustomTooltip
                    placement="right"
                    title={tournament?.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
                  >
                    <Box component="span" className="icon-box">
                      {tournament?.Country?.flagUrl ? (
                        <img
                          src={tournament?.Country?.flagUrl}
                          alt="flag"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: 'none',
                            // border: '1px solid #fff',
                          }}
                        />
                      ) : (
                        <img
                          src={EARTH_FLAG_SRC}
                          alt="flag"
                          style={{ width: '100%', height: '100%', filter: 'none', objectFit: 'contain' }}
                        />
                      )}
                    </Box>
                  </CustomTooltip>
                ) : (
                  <Box component="span" className="icon-box">
                    {tournament?.Country?.flagUrl ? (
                      <img
                        src={tournament?.Country?.flagUrl}
                        alt="flag"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          filter: 'none',
                          // border: '1px solid #fff',
                        }}
                      />
                    ) : (
                      <img
                        src={EARTH_FLAG_SRC}
                        alt="flag"
                        style={{ width: '100%', height: '100%', filter: 'none', objectFit: 'contain' }}
                      />
                    )}{' '}
                  </Box>
                )}
                {isSideNavbarOpen && (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {tournament?.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
                  </motion.span>
                )}
              </NavLink>
            </Box>
          ))}

          <Box component="li" className="list-item" key={`all-${sport?.sportId}`}>
            <NavLink
              to={buildLink(3)}
              onClick={() => handleNavClick(3)}
              className={() => `nav-link ${isActiveForTab(3) && location.pathname === basePath ? 'active' : ''}`}
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title={t('viewAll')}>
                  <Box component="span" className="icon-box">
                    <ViewAllIcon />
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  <ViewAllIcon />
                </Box>
              )}
              {isSideNavbarOpen && (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  {t('viewAll')}
                </motion.span>
              )}
            </NavLink>
          </Box>
        </Box>
      }
    />
  );
};

export default TournamentDropdown;
