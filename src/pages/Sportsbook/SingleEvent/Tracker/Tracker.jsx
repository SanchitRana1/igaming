import React from 'react';

import { Box, Grid } from '@mui/material';
import { isMobile } from 'react-device-detect';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import { useTranslation } from 'react-i18next';
// import useExternalScript from '../hooks/useExternalScript';
import TrackerWrapper from './style';
import NewTracker from './index';

// const SBCallback = (statisticsEventId) => {
//   let retryCount = 0;
//   // eslint-disable-next-line consistent-return
//   const retryTimer = setInterval(() => {
//     // eslint-disable-next-line no-plusplus
//     retryCount++;
//     try {
//       if (window?.SBWidget && window?.SBWidget?.ltm) {
//         window.SBWidget.ltm(String(statisticsEventId), '.statistics__wrap', false);
//         clearInterval(retryTimer);
//       }
//       if (retryCount > 30) {
//         clearInterval(retryTimer);
//       }
//     } catch (error) {
//       clearInterval(retryTimer);
//       return error;
//     }
//   }, 1000);
// };

// eslint-disable-next-line no-unused-vars
const Tracker = ({ matchId = '' }) => {
  const urlParams = new URLSearchParams(window.location.search);
  const providerMatchId = urlParams.get('providerMatchId');
  // const { i18n } = useTranslation();
  // useExternalScript(i18n.language);

  // eslint-disable-next-line consistent-return
  // useEffect(() => {
  //   if (matchId) {
  //     // SBCallback(matchId);
  //     return () => {
  //       if (window?.SBWidget && window?.SBWidget?.ctm) {
  //         window.SBWidget.ctm();
  //       }
  //     };
  //   }
  // }, [matchId, i18n.language]);

  return (
    <TrackerWrapper className="tracker-wrapper">
      {isMobile ? (
        <Accordion className="tracker-accordion">
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header" />
          <AccordionDetails>
            <Grid className="sports-wizard-wrap">
              <Box className="statistics-content">
                <Box className="statistics__wrap" />
              </Box>
            </Grid>
          </AccordionDetails>
        </Accordion>
      ) : (
        <Grid className="sports-wizard-wrap">
          <Box className="statistics-content">
            <NewTracker matchId={providerMatchId} />
            <Box className="statistics__wrap" />
          </Box>
        </Grid>
      )}
    </TrackerWrapper>
  );
};

export default Tracker;
