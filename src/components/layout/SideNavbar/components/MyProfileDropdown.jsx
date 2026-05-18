import React from 'react';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
// import { NavLink } from 'react-router-dom';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import UserIcon from '../../../../assets/icons/User';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import useLanguageSelectorHooks from '../hooks/useLanguageSelectorHooks';
import sideNavBarContent from '../constant';
import CustomTooltip from '../../../Common_UI/CustomTooltip';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const MyProfileDropdown = (props) => {
  const { isSideNavbarOpen, handleRouteClick } = props;
  const { t, expandedPanels, handleChange } = useLanguageSelectorHooks();

  return (
    <CustomAccordion
      panelId="panel_MyProfile"
      /* eslint-disable-next-line dot-notation */
      expanded={expandedPanels['panel_MyProfile'] || false}
      onChange={() => handleChange('panel_MyProfile')}
      expandIcon={
        isSideNavbarOpen ? (
          <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants}>
            <ChevronDownIcon />
          </motion.span>
        ) : null
      }
      titleText={
        <Box className="nav-link">
          {!isSideNavbarOpen ? (
            <CustomTooltip placement="right" title={t(`${'profile'}`)}>
              <Box component="span" className="icon-box">
                <UserIcon />
              </Box>
            </CustomTooltip>
          ) : (
            <Box component="span" className="icon-box">
              <UserIcon />
            </Box>
          )}
          {isSideNavbarOpen ? (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              {t('myProfile')}
            </motion.span>
          ) : null}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          {sideNavBarContent.myProfileLinkContent.map((link) => (
            <Box component="li" className="list-item" key={link}>
              {/* <NavLink to={link.route} className="nav-link"> */}
              <Box
                className="nav-link"
                onClick={() => {
                  handleRouteClick(link.route);
                }}
                sx={{ cursor: 'pointer' }}
              >
                {!isSideNavbarOpen ? (
                  <CustomTooltip placement="right" title={t(link.linkText.toLowerCase())}>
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
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {t(link.linkText.toLowerCase())}
                  </motion.span>
                ) : null}
              </Box>
              {/* </NavLink> */}
            </Box>
          ))}
        </Box>
      }
    />
  );
};

export default MyProfileDropdown;
