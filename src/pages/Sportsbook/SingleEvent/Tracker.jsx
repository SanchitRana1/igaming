import React, { useEffect } from 'react';

import { Grid } from '@mui/material';
import { isMobile } from 'react-device-detect';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { useTranslation } from 'react-i18next';
import useExternalScript from './hooks/useExternalScript';
import TrackerWrapper from './ExternalStyle';

const SBCallback = (statisticsEventId) => {
  let retryCount = 0;
  // eslint-disable-next-line consistent-return
  const retryTimer = setInterval(() => {
    // eslint-disable-next-line no-plusplus
    retryCount++;
    try {
      if (window?.SBWidget && window?.SBWidget?.ltm) {
        window.SBWidget.ltm(String(statisticsEventId), '.statistics__wrap', false);
        clearInterval(retryTimer);
      }
      if (retryCount > 30) {
        clearInterval(retryTimer);
      }
    } catch (error) {
      clearInterval(retryTimer);
      return error;
    }
  }, 1000);
};

const Tracker = ({ matchId = '' }) => {
  const { i18n } = useTranslation();
  useExternalScript(i18n.language);

  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (matchId) {
      // eslint-disable-next-line no-debugger
      debugger;
      SBCallback(matchId);
      return () => {
        if (window?.SBWidget && window?.SBWidget?.ctm) {
          window.SBWidget.ctm();
        }
      };
    }
  }, [matchId, i18n.language]);

  return (
    <TrackerWrapper>
      {isMobile ? (
        <Accordion className="tracker-accordion">
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header" />
          <AccordionDetails>
            <Grid className="sports-wizard-wrap">
              <div className="statistics-content">
                <div className="statistics__wrap" />
              </div>
            </Grid>
          </AccordionDetails>
        </Accordion>
      ) : (
        <Grid className="sports-wizard-wrap">
          <div className="statistics-content">
            <div className="statistics__wrap" />
          </div>
        </Grid>
      )}
    </TrackerWrapper>
  );
};

export default Tracker;
