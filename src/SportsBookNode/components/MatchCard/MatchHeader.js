import React, { memo } from "react";

import { Grid, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import useStyles from "./matchCard.style.js";
import FavButton from "./FavButton.js";
import LocationFlag from "../LocationFlag/index.js";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";
import { flagsData } from "../../utils/common/flags.js";

const MatchHeader = ({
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
      className={classes.sportsCardHeader}
      onClick={(e) => {
        e.stopPropagation();
        navigate(
          `${SPORTBOOK_ROUTES.SPORTS}/${match?.sportId}/?countryId=${match?.countryId}&leagueId=${match?.tournamentId}`
        );
      }}
    >
      <Grid className={classes.sportsCardHeaderLeft}>
        <LocationFlag locationId={flagsData[location]} />
        <Typography>{location}</Typography>{" "}
        <img
          src="/images/sportsbook/match-right-arrow.svg"
          className={classes.headingArrowImg}
          alt="Arrow"
        />
        <Typography className={classes.leagueStyle}>{league}</Typography>
      </Grid>
      <Grid className={classes.sportsCardHeaderRight}>
        <FavButton match={match} />
      </Grid>
    </Grid>
  );
};

export default memo(MatchHeader);
