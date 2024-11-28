import React from "react";

import { Button, Grid } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import useStyles from "./MatchRows.style";
import {
  getMarketName,
  getMarketsByOrder,
  getTeamId,
  getTeamName
} from "../../utils/common/functions";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes";
import FirstMarketRow from "./FirstMarketRow";

const MatchMarketRow = ({ openMarkets, match, selectedSportId }) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);

  const markets = getMarketsByOrder(match);
  const homeTeamName = getTeamName(match?.teams, "home", language);
  const awayTeamName = getTeamName(match?.teams, "away", language);
  const homeTeamId = getTeamId(match?.teams, "home");
  const awayTeamId = getTeamId(match?.teams, "away");
  const navigate = useNavigate();

  return (
    <Grid
      className={classes.sportsMarketWrap}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <span>
        {getMarketName(
          homeTeamName,
          awayTeamName,
          markets?.[0],
          language,
          match?.feedProvider
        ) || ""}
      </span>
      <Grid className={classes.sportsOddsWrap}>
        <Grid container spacing={2}>
          <FirstMarketRow
            market={markets?.[0]}
            betStatus={match?.betStatus}
            homeTeamName={homeTeamName}
            awayTeamName={awayTeamName}
            openMarkets={openMarkets}
            homeTeamId={homeTeamId}
            awayTeamId={awayTeamId}
            match={match}
            selectedSportId
          />
        </Grid>
        <Button
          variant="contained"
          className={`${classes.extraMarketBtn}`}
          sx={{minWidth: "auto", margin: "0 10px"}}
          onClick={(e) => {
            navigate(
              `${SPORTBOOK_ROUTES.EXTRAMARKET 
                }?matchId=${ 
                match?.matchId 
                }&sportId=${ 
                match?.sportId 
                }&isLive=${ 
                match?.isLive 
                }&providerMatchId=${ 
                match?.providerMatchId 
                }&feedProvider=${ 
                match?.feedProvider}`,
              {
                state: {
                  data: {
                    ...match
                  }
                }
              }
            );
          }}
        >
          <span className={classes.addButton}>+</span>
        </Button>
      </Grid>
    </Grid>
  );
};

export default React.memo(MatchMarketRow);
