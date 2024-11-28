import React, { memo } from "react";

import { Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";

import useStyles from "../MatchCard/matchCard.style";
import { getMatchTime } from "../../utils/common/functions";

const MatchCardTime = ({ matchTime, isLive = false }) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  const { matchDate, dayString } = getMatchTime(matchTime, language);

  return (
    <Grid className={classes.sportsLeagueDate}>
      <Typography className={isLive ? "" : classes.prelive}>
        {matchDate && dayString ? `${dayString} , ${matchDate}` : ""}
      </Typography>
    </Grid>
  );
};

export default memo(MatchCardTime);
