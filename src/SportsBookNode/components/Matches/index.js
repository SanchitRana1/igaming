import React, { useEffect } from "react";

import { useDispatch } from "react-redux";
import { Grid, Typography } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
// import { useParams } from "react-router-dom";
// import LazyLoad from "react-lazy-load";

import useStyles from "./matches.style.js";
import MatchesWrap from "./MatchesWrap.js";
// import TopSponsoredEvent from "../../pages/SportsBookHome/TopSponsoredEvent";
import { closeChannels } from "../../../redux-saga/redux/common/index.js";

const Matches = ({
  matchTypeHeading,
  matchTypeIcon,
  selectorFn,
  matchType,
  fetchMatches,
  searchName,
  selectedSportId,
  topMatchIntervalRef,
  liveMatchIntervalRef,
  preLiveMatchIntervalRef
}) => {
  //   const params = useParams();
  //   const sportId = params?.sportId;

  const dispatch = useDispatch();
  const classes = useStyles();
  //   const { isEmpty, loading } = useSelector(selectorFn);

  useEffect(() => () => {
      dispatch(closeChannels({ matchType }));
      topMatchIntervalRef?.current &&
        matchType === "top" &&
        clearInterval(topMatchIntervalRef?.current);
      liveMatchIntervalRef?.current &&
        matchType === "live" &&
        clearInterval(liveMatchIntervalRef?.current);
      preLiveMatchIntervalRef?.current &&
        matchType === "prelive" &&
        clearInterval(preLiveMatchIntervalRef?.current);
    }, []);

  return (
    <Grid
      className={
        // isEmpty && parseInt(sportId) && !loading
        //   ? classes.hideSportsAccordian
        //   :
        classes.sportsAccordian
      }
    >
      <Accordion defaultExpanded>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Grid className={classes.sportsAccordianHeading}>
            <img src={matchTypeIcon} alt="Events" />
            <Typography>{matchTypeHeading}</Typography>
          </Grid>
        </AccordionSummary>
        <AccordionDetails>
          <MatchesWrap
            selectorFn={selectorFn}
            matchType={matchType}
            fetchMatches={fetchMatches}
            searchName={searchName}
            selectedSportIdFav={selectedSportId}
          />
        </AccordionDetails>
      </Accordion>
    </Grid>
  );
}

export default React.memo(Matches);
