import React, { memo } from "react";

import { Button, Grid } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

import useStyles from "./matchCard.style.js";
import Outcome from "./Outcome.js";
import { getMarketColumn } from "../../utils/common/functions.js";

const FirstMarket = ({
  market,
  betStatus,
  homeTeamName,
  awayTeamName,
  homeTeamId,
  awayTeamId,
  addBetHandler,
  match,
  selectedSportId
}) => {
  const classes = useStyles();
  if (!market || !market?.outcomes || !market?.outcomes?.length) {
    return (
      <>
        <Grid item xs={4} justifySelf="center">
          <Button variant="contained" className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
        </Grid>
        <Grid item xs={4} justifySelf="center">
          <Button variant="contained" className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
        </Grid>
        <Grid item xs={4} justifySelf="center">
          <Button variant="contained" className={classes.btnPrimary}>
            <LockIcon className={classes.lockIcon} />
          </Button>
        </Grid>{" "}
      </>
    );
  }

  return market?.outcomes.map((outcome, i) => {
    if (!market || !market?.outcomes || !market?.outcomes?.length) return null;
    const column = getMarketColumn(market);
    return (
      <Outcome
        outcome={outcome}
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        xs={column}
        market={market}
        betStatus={betStatus}
        homeTeamId={homeTeamId}
        awayTeamId={awayTeamId}
        addBetHandler={addBetHandler}
        key={`${
          `${outcome?.providerOutcomeId 
          }${ 
          outcome?.specialBetValue 
          }${ 
          outcome?.variant 
          }${ 
          outcome?.feedProvider}`
        }${i}`}
        match={match}
        selectedSportId={selectedSportId}
        matchCardMarket
      />
    );
  });
};

export default memo(FirstMarket);
