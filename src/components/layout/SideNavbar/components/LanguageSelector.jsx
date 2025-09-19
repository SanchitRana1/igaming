import React from 'react';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import EarthIcon from '../../../../assets/icons/Earth';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import useLanguageSelectorHooks from '../hooks/useLanguageSelectorHooks';
import { defaultLanguage } from '../../LanguageSelector/constant';
import CustomTooltip from '../../../Common_UI/CustomTooltip';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const LanguageSelector = (props) => {
  const { isSideNavbarOpen } = props;
  const { t, expandedPanels, handleChange, languageOptions, languageChangeHandler, selectedLanguageIndex } =
    useLanguageSelectorHooks();

  return (
    <CustomAccordion
      panelId="panel_Language"
      /* eslint-disable-next-line dot-notation */
      expanded={expandedPanels['panel_Language'] || false}
      onChange={() => handleChange('panel_Language')}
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
            <CustomTooltip placement="right" title={t(`${'language'}`)}>
              <Box component="span" className="icon-box">
                {languageOptions?.[selectedLanguageIndex]?.icon || <EarthIcon />}
              </Box>
            </CustomTooltip>
          ) : (
            <Box component="span" className="icon-box">
              {languageOptions?.[selectedLanguageIndex]?.icon || <EarthIcon />}
            </Box>
          )}
          {isSideNavbarOpen ? (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              {`${t('language')}  (${languageOptions?.[selectedLanguageIndex]?.value?.toUpperCase() || defaultLanguage?.toUpperCase()})`}
            </motion.span>
          ) : null}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          {languageOptions?.map((languageItem, index) => (
            <Box
              component="li"
              className="list-item"
              key={languageItem?.value}
              onClick={() => languageChangeHandler(index)}
            >
              <Box className={`nav-link ${selectedLanguageIndex === index && 'active'}`}>
                <Box component="span" className="icon-box">
                  {languageItem?.icon}
                </Box>
                {isSideNavbarOpen ? (
                  <motion.span
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={slideVariants}
                    className="text"
                  >
                    {languageItem?.text}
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

export default LanguageSelector;
