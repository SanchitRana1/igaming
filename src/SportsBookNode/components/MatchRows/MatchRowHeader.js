import React from 'react'
import { Grid, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { flagsData } from 'SportsBookNode/utils/common/flags';
import useStyles from "./MatchRows.style";
import LocationFlag from '../LocationFlag/index';

const MatchRowHeader = ({
    match,
    location,
    league,
    fixtureId,
    isLive,
    locationId
}) => {
    const classes = useStyles();
  const navigate = useNavigate();
  return (
    <Grid 
    className={classes.rowHeaderContainer}
    // onClick={(e) => {
    //     e.stopPropagation();
    //     navigate(
    //       `${SPORTBOOK_ROUTES.SPORTS}/${match?.sportId}/?countryId=${match?.countryId}&leagueId=${match?.tournamentId}`
    //     );
    //   }}
      
      >
        <LocationFlag locationId={flagsData[location]} />
        <Typography>{location}</Typography>{" "}
        <img
          src="/images/sportsbook/match-right-arrow.svg"
          className={classes.headingArrowImg}
          alt="Arrow"
        />
        <Typography className={classes.leagueStyle}>{league}</Typography>
     
    </Grid>
  )
}

export default MatchRowHeader