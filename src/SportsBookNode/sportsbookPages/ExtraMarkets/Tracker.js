import React, { useEffect } from "react";

import { Grid } from "@mui/material";
import { isMobile } from "react-device-detect";
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { useTranslation } from "react-i18next";

import useStyles from "./ExtraMarkets.styles";
import { useExternalScript } from "../../utils/hooks/useExternalScript";

const SBCallback = (statisticsEventId) => {
  let retryCount = 0;
  const retryTimer = setInterval(() => {
    retryCount++;
    try {
      if (window?.SBWidget && window?.SBWidget?.ltm) {
        window.SBWidget.ltm(
          String(statisticsEventId),
          ".statistics__wrap",
          false
        );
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

const Tracker = ({ matchId = "" }) => {
  const classes = useStyles();
  const { i18n } = useTranslation();
  useExternalScript(i18n.language);

  useEffect(() => {
    if (matchId) {
      SBCallback(matchId);
      return () => {
        if (window?.SBWidget && window?.SBWidget?.ctm) {
          window.SBWidget.ctm();
        }
      };
    }
  }, [matchId, i18n.language]);

  return (
  isMobile ?  <Accordion className={classes.TrakerWrap}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
         />
          <AccordionDetails>
    <Grid className={classes.sportsWizardWrap}>
      <div className={classes.statisticsContent}>
        <div className="statistics__wrap" />
      </div>
    </Grid>
    </AccordionDetails>
    </Accordion>    
    :   
    <Grid className={classes.sportsWizardWrap}>
      <div className={classes.statisticsContent}>
        <div className="statistics__wrap" />
      </div>
    </Grid>
  
  );
};

export default Tracker;
