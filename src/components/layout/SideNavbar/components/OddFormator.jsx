import React from 'react';
import { motion } from 'framer-motion';
import { Box } from '@mui/material';
import CustomAccordion from '../../../Common_UI/CustomAccordion/CustomAccordion';
import EarthIcon from '../../../../assets/icons/Earth';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
// import { defaultLanguage } from '../../LanguageSelector/constant';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import useOddFormatorSelectorHooks from '../hooks/useOddFormatorSelectorHooks ';

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5, delay: 0.4 } },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
};

const OddFormator = (props) => {
  const { isSideNavbarOpen } = props;
  const { t, expandedPanels, handleChange, oddFormatesOptions, formatorChangeHandler, selectedOddFormate } =
    useOddFormatorSelectorHooks();

  return (
    <CustomAccordion
      panelId="panel_Odd"
      /* eslint-disable-next-line dot-notation */
      expanded={expandedPanels['panel_Odd'] || false}
      onChange={() => handleChange('panel_Odd')}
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
            <CustomTooltip placement="right" title={t(`${'Odds Format'}`)}>
              <Box component="span" className="icon-box">
                <EarthIcon />
              </Box>
            </CustomTooltip>
          ) : (
            <Box component="span" className="icon-box">
              <EarthIcon />
            </Box>
          )}
          {isSideNavbarOpen ? (
            <motion.span initial="hidden" animate="visible" exit="hidden" variants={slideVariants} className="text">
              {`${t('Odds')} : ${selectedOddFormate || 'Decimal'}`}
            </motion.span>
          ) : null}
        </Box>
      }
      accordionContent={
        <Box component="ul" className="list-item-box">
          {oddFormatesOptions?.map((languageItem, index) => (
            <Box
              component="li"
              className="list-item"
              key={languageItem?.value}
              onClick={() => formatorChangeHandler(index)}
            >
              <Box className={`nav-link ${selectedOddFormate === languageItem?.value && 'active'}`}>
                <Box component="span" className="icon-box">
                  {/* {languageItem?.icon} */}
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

export default OddFormator;
