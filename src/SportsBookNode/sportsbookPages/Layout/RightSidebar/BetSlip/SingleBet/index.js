import React, { useEffect, useRef } from "react";

import { Grid, List, ListItem } from "@mui/material";
import { useSelector } from "react-redux";

import useStyles from "../Betslip.styles";
import BetSlipCard from "../BetslipCard/index";

const SingleBet = ({ handleRemoveBet }) => {
  const classes = useStyles();
  const ref = useRef(null);
  const { bets } = useSelector((state) => state.sportbook.betslip);
  const scrollToLastBet = () => {
    const lastChildElement = ref.current?.lastElementChild;
    lastChildElement?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToLastBet();
  }, [bets?.length]);

  return (
    !!bets?.length && (
      <Grid className={classes.betslipListing}>
        <List ref={ref}>
          {bets?.map((bet, index) => (
            <ListItem key={index} disablePadding>
              <BetSlipCard
                index={index}
                betDetails={bet}
                betTypeSingle
                matchDetails={bet.Match}
                handleRemoveBet={handleRemoveBet}
                len={bets?.length}
              />
            </ListItem>
          ))}
        </List>
      </Grid>
    )
  );
}

export default React.memo(SingleBet);
