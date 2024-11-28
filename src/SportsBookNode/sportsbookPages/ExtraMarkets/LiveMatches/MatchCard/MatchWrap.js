import React from "react";

import { useNavigate } from "react-router-dom";
import { Grid, Grow } from "@mui/material";
import { useSelector } from "react-redux";

import MatchHeader from "./MatchHeader";
import MatchContent from "./MatchContent";
import useStyles from "../../ExtraMarkets.styles";
import LiveMatchMarket from "./Live/LiveMatchMarket";
import { getName } from "../../../../utils/common/functions";
import { SPORTBOOK_ROUTES } from "../../../../utils/common/routes";

const MatchWrap = ({ Match, toggleMarkets, openMarkets, Markets }) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyles();
  const navigate = useNavigate();

  return (
    <Grow unmountOnExit in>
      <Grid
        className={classes.sportsCardWrap}
        onClick={() => {
          navigate(
            `${SPORTBOOK_ROUTES.EXTRAMARKET 
              }?matchId=${ 
              Match?.matchId 
              }&sportId=${ 
              Match?.sportId 
              }&isLive=${ 
              Match?.isLive 
              }&providerMatchId=${ 
              Match?.providerMatchId 
              }&feedProvider=${ 
              Match?.feedProvider}`,
            {
              state: {
                data: {
                  ...Match
                }
              }
            }
          );
        }}
      >
        <MatchHeader
          location={getName(Match?.country?.countryName, language)}
          league={getName(Match?.tournament?.tournamentName, language)}
        />
        <MatchContent Match={Match} />

        <LiveMatchMarket
          toggleMarkets={toggleMarkets}
          openMarkets={openMarkets}
          Match={Match}
        />
      </Grid>
    </Grow>
  );
};

export default MatchWrap;
