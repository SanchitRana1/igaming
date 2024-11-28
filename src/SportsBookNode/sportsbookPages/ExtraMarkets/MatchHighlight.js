import React from "react";

import { Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";

import useStyles from "./ExtraMarkets.styles";
import { getMatchTime, getTeamImage, getTeamName, getName, getProviderTeamId } from "../../utils/common/functions";
import TeamImg from "../../components/TeamImg";
import LocationFlag from "../../components/LocationFlag";

const { flagsData } = await import("../../utils/common/flags");

const MatchHighlight = ({ selectedMatch }) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyles();
  const { matchDate, dayString } = getMatchTime(selectedMatch?.matchDate);

  return (
    <Grid className={classes.liveMatchBanner}>
      <Grid className={classes.liveMatchLeagueName}>
        <Grid className={classes.sportsLeft}>
          <LocationFlag
            locationId={
              flagsData[getName(selectedMatch?.country?.countryName, "en")]
            }
          />
          <Typography>
            {getName(selectedMatch?.country?.countryName, language)}
          </Typography>{" "}
          <span>
            <img
              src="/images/sportsbook/match-right-arrow.svg"
              alt="Events"
            />
          </span>
          <Typography>
            {getName(selectedMatch?.tournament?.tournamentName, language)}
          </Typography>
        </Grid>
      </Grid>
      <Grid container className={classes.prematchTeamDetails}>
        <Grid
          item
          lg={3.5}
          sm={3.5}
          xs={3.5}
          className={classes.liveTeamLeft}
        >
          <TeamImg id={getProviderTeamId(selectedMatch?.teams, "home")} imageUrl={getTeamImage(selectedMatch?.teams, "home")} />

          <Typography variant="h6">
            {getTeamName(selectedMatch?.teams, "home", language)}
          </Typography>
        </Grid>
        <Grid item lg={3} sm={3} xs={3} className={classes.teamCenter}>
          <Typography>
            {!selectedMatch?.isLive
              ? `${dayString}, ${matchDate || ""}`
              : null}
          </Typography>
        </Grid>
        <Grid
          item
          lg={3.5}
          sm={3.5}
          xs={3.5}
          justifyContent="end"
          className={classes.liveTeamRight}
        >
          <TeamImg id={getProviderTeamId(selectedMatch?.teams, "away")} imageUrl={getTeamImage(selectedMatch?.teams, "away")} />
          <Typography variant="h6">
            {getTeamName(selectedMatch?.teams, "away", language)}
          </Typography>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default MatchHighlight;
