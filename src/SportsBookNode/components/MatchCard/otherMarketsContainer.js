import React from "react";

import { Collapse, Grid } from "@mui/material";

import { compareInString } from "../../utils/common/functions";
import useStyles from "./matchCard.style.js";
import OtherMarket from "./OtherMarket";

const OtherMarketsContainer = ({
  openMarkets,
  markets,
  homeTeamName,
  awayTeamName,
  homeTeamId,
  awayTeamId,
  match
}) => {
  const classes = useStyles();

  return (
    <Grid
      id="mygrid"
      className={`${classes.extraMarketWrap} ${classes.extraMarketWrapActive}`}
      style={{
        display: compareInString(openMarkets, match.providerMatchId)
          ? "block"
          : "none"
      }}
    >
      <Collapse
        className={classes.extraMarketCollapse}
        in={compareInString(openMarkets, match.providerMatchId)}
        timeout={300}
      >
        <Grid className={classes.extraMarketListWrapper}>
          <OtherMarket
            markets={markets}
            betStatus={match?.betStatus}
            homeTeamName={homeTeamName}
            awayTeamName={awayTeamName}
            homeTeamId={homeTeamId}
            awayTeamId={awayTeamId}
            match={match}
          />
        </Grid>
      </Collapse>
    </Grid>
  );
}

export default React.memo(OtherMarketsContainer);
