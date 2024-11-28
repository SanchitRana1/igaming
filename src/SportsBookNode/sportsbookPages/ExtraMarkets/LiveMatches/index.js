import React from "react";

import { Grid, Typography, Accordion, AccordionSummary } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useSelector } from "react-redux";

import useStyles from "../ExtraMarkets.styles";
import { getName } from "../../../utils/common/functions";
import MatchesWrap from "./MatchesWrap.js";

const LiveMatches = ({ selectedSport, fetchLiveMatches }) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  return (
    <Accordion defaultExpanded className={classes.liveMtchAccordian}>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Grid className={classes.sportsAccordianHeading}>
            <img src="/images/sportsbook/live-yellow-icon.svg" alt="Live" />
            <Typography>
              {getName(selectedSport?.sportName, language)}
            </Typography>
          </Grid>
        </AccordionSummary>
        <MatchesWrap
          selectedSport={selectedSport}
          fetchLiveMatches={fetchLiveMatches}
        />
      </Accordion>
  );
};

export default LiveMatches;
