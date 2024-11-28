import React, { memo } from "react";

import { Grid, Typography } from "@mui/material";

import useStyles from "../../ExtraMarkets.styles";
import LocationFlag from "../../../../components/LocationFlag";

const { flagsData } = await import("../../../../utils/common/flags.js");

const MatchHeader = ({ location, league }) => {
  const classes = useStyles();

  return (
    <Grid className={classes.LiveSportsCardHeader}>
        <div className={classes.liveMatchLocationImage}>
          <LocationFlag locationId={flagsData[location]} />
        </div>
        <Typography>{location}</Typography>{" "}
        <span>
          <img src="/images/sportsbook/match-right-arrow.svg" alt="Arrow" />
        </span>
        <Typography>{league}</Typography>
      </Grid>
  );
};

export default memo(MatchHeader);
