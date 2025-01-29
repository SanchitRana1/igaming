import React, { useState } from 'react';
import './SideNavbarStyle.scss';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import sideNavBarContent from './constant';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import EarthIcon from '../../../assets/icons/Earth';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
};

const LanguageAccordion = ({ isSideNavbarOpen, singleExpand = false }) => {
  const [expandedPanels, setExpandedPanels] = useState({});

  const handleChange = (panelId) => {
    setExpandedPanels((prev) => {
      if (singleExpand) {
        return { [panelId]: !prev[panelId] }; // Single expand mode
      }
      return { ...prev, [panelId]: !prev[panelId] }; // Multi-expand mode
    });
  };

  return (
    <CustomAccordion
      panelId="panel_Language"
      /* eslint-disable-next-line dot-notation */
      expanded={expandedPanels['panel_Language'] || false}
      onChange={() => handleChange('panel_Language')}
      singleExpand={singleExpand}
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
            <EarthIcon />
          </Box>
          {isSideNavbarOpen ? (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              Language
            </motion.span>
          ) : null}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          {sideNavBarContent.languageContent.map((languageItem) => (
            <Box component="li" className="list-item" key={languageItem}>
              <Box className="nav-link">
                <Box component="span" className="icon-box">
                  {languageItem.icon}
                </Box>
                {isSideNavbarOpen ? (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {languageItem.text}
                  </motion.span>
                ) : null}
              </Box>
            </Box>
          ))}
        </Box>
      }
    />
  );
};

export default LanguageAccordion;
