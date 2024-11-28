import React, { memo } from "react";

import { Grid } from "@mui/material";
import { useSelector } from "react-redux";

import useStyles from "./matchCard.style.js";
import {
  getMarketColumn,
  getMarketName
} from "../../utils/common/functions.js";
import Outcome from "./Outcome.js";

const OtherMarket = ({
  markets,
  betStatus,
  homeTeamName,
  awayTeamName,
  homeTeamId,
  awayTeamId,
  match,
  selectedSportId
}) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  if (!markets || !markets.length) return null;
  return markets?.map((market) => {
    if (!market || !market?.outcomes || !market?.outcomes?.length) return null;
    const column = getMarketColumn(market);
    return (
      <Grid key={market?.matchMarketId} className={classes.sportsMarketWrap}>
        <span>
          {getMarketName(
            homeTeamName,
            awayTeamName,
            market,
            language,
            match?.feedProvider
          ) || ""}
        </span>
        <Grid className={classes.sportsMarketWrap}>
          <Grid className={classes.sportsOddsWrap} container>
            {market?.outcomes.map((outcome, i) => (
                <Outcome
                  key={`${
                    `${outcome?.providerOutcomeId 
                    }${ 
                    outcome?.specialBetValue 
                    }${ 
                    outcome?.variant 
                    }${ 
                    outcome?.feedProvider}`
                  }${i}`}
                  outcome={outcome}
                  homeTeamName={homeTeamName}
                  awayTeamName={awayTeamName}
                  xs={column}
                  market={market}
                  betStatus={betStatus}
                  homeTeamId={homeTeamId}
                  awayTeamId={awayTeamId}
                  match={match}
                  selectedSportId
                  matchCardMarket
                />
              ))}
          </Grid>
        </Grid>
      </Grid>
    );
  });
};

export default memo(OtherMarket);
