import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionSummary, Box, Skeleton, SvgIcon, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
// import TournamentList from '../TournamentList';
import {
  getSportsAllStart,
  getSportsStart,
  setSelectedSport,
} from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import TournamentDropdown from './components/TournamentDropdown';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import sideNavBarContent from '../../SideNavbar/constant';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const Sports = ({ isSideNavbarOpen, setIsSideNavbarOpen, handleOtherClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();
  const { sports, allSidebarSports, allSidebarLoading, loading, selectedSport } = useSelector(
    (state) => state.sportsbook.sport
  );
  const { i18n, t } = useTranslation();

  // Local state to control "AllSportsViewAll" accordion expand/collapse
  const [isAllSportsExpanded, setIsAllSportsExpanded] = useState(false);
  const [isAllESportsExpanded, setIsAllESportsExpanded] = useState(false);

  useEffect(() => {
    if (!sports?.length) {
      dispatch(getSportsStart());
    }
  }, [dispatch]);

  const handleAllSportsToggle = () => {
    if (!isAllSportsExpanded) {
      dispatch(getSportsAllStart({ type: 'non-esport', isSidebar: true }));
      setIsAllESportsExpanded(false);
    }
    setIsAllSportsExpanded((prev) => !prev);
  };
  const handleAllESportsToggle = () => {
    if (!isAllESportsExpanded) {
      dispatch(getSportsAllStart({ type: 'esport', isSidebar: true }));
      setIsAllSportsExpanded(false);
    }
    setIsAllESportsExpanded((prev) => !prev);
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
      <Box component="ul" className="list-item-box">
        {sideNavBarContent.sportsLinkContent.map((link, idx) => (
          <Box
            component="li"
            className="list-item"
            textTransform="capitalize"
            key={`primaryLinkContent-${link.linkText}-${idx}`}
          >
            {/* <NavLink to={link.route} className="nav-link"> */}
            <Box
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleOtherClick(link.route);
              }}
              sx={{ cursor: 'pointer' }}
            >
              {!isSideNavbarOpen ? (
                <CustomTooltip placement="right" title={t(link.linkText.toLowerCase().replace(/\s+/g, ''))}>
                  <Box component="span" className="icon-box">
                    {link.linkIcon}
                  </Box>
                </CustomTooltip>
              ) : (
                <Box component="span" className="icon-box">
                  {link.linkIcon}
                </Box>
              )}
              {isSideNavbarOpen ? (
                <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
                  {t(link.linkText.toLowerCase().replace(/\s+/g, ''))}
                </motion.span>
              ) : null}
              {/* </Nav> */}
            </Box>
          </Box>
        ))}
      </Box>
      <Box component="ul" className="list-item-box">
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
                <Box component="li" className="list-item" key={sport?.sportId}>
                  <TournamentDropdown
                    isSideNavbarOpen={isSideNavbarOpen}
                    expanded={selectedSport === sport?.sportId}
                    onChange={() => handleTopSportClick(sport?.sportId)}
                    titleText={sport?.sportName?.[i18n.language] || sport?.sportName?.en}
                    tournaments={sport?.tournaments}
                    sport={sport}
                    setIsSideNavbarOpen={setIsSideNavbarOpen}
                  />
                </Box>
              ))
            : null}
      </Box>
      <Box component="ul" className="list-item-box">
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
                  <DotCircleIcon />
                </Box>
                {isSideNavbarOpen ? (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {t('AllSportsViewAll')}
                  </motion.span>
                ) : null}
              </Box>
            }
            accordionContent={
              <Box component="ul" className="list-item-box">
                {allSidebarLoading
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
                  : allSidebarSports?.map((sport) => (
                      <Box
                        component="li"
                        className="list-item"
                        key={sport?.sportId}
                        // onClick={() => handleSportOnChange(sport?.sportId)}
                      >
                        <NavLink
                          to={`/sportsbook/${sport?.sportId}`}
                          onClick={() => isMobile && setIsSideNavbarOpen((prev) => !prev)}
                          className="nav-link"
                        >
                          {!isSideNavbarOpen ? (
                            <CustomTooltip
                              placement="right"
                              title={sport?.sportName?.[i18n.language] || sport?.sportName?.en}
                              secondary={sport?.count || ''}
                            >
                              <Box component="span" className="icon-box">
                                {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotCircleIcon />}
                              </Box>
                            </CustomTooltip>
                          ) : (
                            <Box component="span" className="icon-box">
                              {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotCircleIcon />}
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
                              {sport?.sportName?.[i18n.language] || sport?.sportName?.en}
                            </motion.span>
                          ) : null}
                        </NavLink>
                      </Box>
                    ))}
              </Box>
            }
          />
        </Box>
        <Box component="li" className="list-item">
          <CustomAccordion
            expanded={isAllESportsExpanded}
            onChange={handleAllESportsToggle}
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
                  <DotCircleIcon />
                </Box>
                {isSideNavbarOpen ? (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {t('AllESportsViewAll')}
                  </motion.span>
                ) : null}
              </Box>
            }
            accordionContent={
              <Box component="ul" className="list-item-box">
                {allSidebarLoading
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
                  : allSidebarSports?.map((sport) => (
                      <Box
                        component="li"
                        className="list-item"
                        key={sport?.sportId}
                        // onClick={() => handleSportOnChange(sport?.sportId)}
                      >
                        <NavLink
                          to={`/sportsbook/${sport?.sportId}`}
                          className="nav-link"
                          onClick={() => isMobile && setIsSideNavbarOpen((prev) => !prev)}
                        >
                          {!isSideNavbarOpen ? (
                            <CustomTooltip
                              placement="right"
                              title={sport?.sportName?.[i18n.language] || sport?.sportName?.en}
                              secondary={sport?.count || ''}
                            >
                              <Box component="span" className="icon-box">
                                {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotCircleIcon />}
                              </Box>
                            </CustomTooltip>
                          ) : (
                            <Box component="span" className="icon-box">
                              {sport?.iconUrl ? <img src={sport?.iconUrl} alt="sportImg" /> : <DotCircleIcon />}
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
                              {sport?.sportName?.[i18n.language] || sport?.sportName?.en}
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
    </>
  );
};

export default Sports;
