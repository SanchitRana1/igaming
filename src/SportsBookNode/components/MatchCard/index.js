import React from "react";

import { useSelector } from "react-redux";
import { Grid, Grow } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import useStyles from "./matchCard.style.js";
import MatchHeader from "./MatchHeader.js";
import { getName } from "../../utils/common/functions.js";
import MatchContent from "./MatchContent.js";
import MatchMarket from "./MatchMarket.js";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";

const MatchCard = ({
  match,
  selectedSportId,
  handleOtherMarketOpen,
  openMarkets,
  matchType
}) => {
  const params = useParams();
  const paramSportId = params?.sportId;
  const navigate = useNavigate();
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  const xl = matchType === "top" && paramSportId === "home" ? 6 : 4;
  const lg = matchType === "top" && paramSportId === "home" ? 12 : 6;
  return (
    <Grow unmountOnExit in>
      <Grid
        item
        xs={12}
        md={12}
        lg={lg}
        xl={xl}
        onClick={(e) => {
          e.stopPropagation();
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
        <Grid
          className={
            match?.isLive && matchType === "top"
              ? classes.sportsCardWarpTopEvent
              : classes.sportsCardWrap
          }
        >
          <MatchHeader
            location={getName(match?.country?.countryName, language)}
            league={getName(match?.tournament?.tournamentName, language)}
            match={match}
          />
          <MatchContent match={match} sportId={selectedSportId} />
          <MatchMarket
            match={match}
            selectedSportId={selectedSportId}
            handleOtherMarketOpen={handleOtherMarketOpen}
            openMarkets={openMarkets}
          />
        </Grid>
      </Grid>
    </Grow>
  );
}

export default React.memo(MatchCard);
