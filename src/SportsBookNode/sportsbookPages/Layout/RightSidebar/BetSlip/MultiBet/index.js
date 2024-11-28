import React, { useEffect, useRef, useState } from "react";

import { Grid, List, ListItem, TextField, Typography } from "@mui/material";
import { isMobile } from "react-device-detect";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import useStyles from "../Betslip.styles";
import BetSlipCard from "../BetslipCard";
import { updateStake } from "../../../../../../redux-saga/redux/betslip/index";
import { PREVENT_SYMBOLS } from "../../../../../../utils/constant";

const MultiBet = ({ handleRemoveBet }) => {
  const [inputError , setInputError] = useState(null)

  const { bets, totalOdds, possibleWinAmount, stake } = useSelector(
    (state) => state.sportbook.betslip
  );
  const parsedStake = parseFloat(stake) || 0.0;

  const { t } = useTranslation();
  const ref = useRef(null);

  const classes = useStyles();

  const dispatch = useDispatch();

  useEffect(() => {
    scrollToLastBet();
  }, [bets?.length]);

  const scrollToLastBet = () => {
    const lastChildElement = ref.current?.lastElementChild;
    lastChildElement?.scrollIntoView({ behavior: "smooth" });
  };
  const handleBetAmountFieldKeyDown = (e) => {
    if (PREVENT_SYMBOLS.includes(e.key)) {
      e.preventDefault();
    }
  };


  const formattedAmount = new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(possibleWinAmount);



  return (
    <>
      {" "}
      <Grid
        className={`${classes.betslipListing} ${!isMobile ? classes.multiBetWrap : null
          }`}
      >
        <List ref={ref}>
          {bets &&
            bets?.map((bet, index) => (
                <ListItem key={index} disablePadding>
                  <BetSlipCard
                    index={index}
                    betDetails={bet}
                    matchDetails={bet.Match}
                    handleRemoveBet={handleRemoveBet}
                    betTypeSingle={false}
                    len={bets?.length}
                  />
                </ListItem>
              ))}
        </List>
      </Grid>
      <Grid className={classes.betTotalWrap}>
        {bets?.length > 0 && (
          <Grid className={classes.betslipBottomInput}>
            <Typography onClick={() => dispatch(updateStake(parsedStake + 1))}>
              <img src="/images/sportsbook/betslip-up-arrow.svg" alt="Arrow" />
            </Typography>
            <Typography
              onClick={() =>
                dispatch(updateStake(parsedStake <= 0 ? 0 : parsedStake - 1))
              }
            >
              <img
                src="/images/sportsbook/betslip-down-arrow.svg"
                alt="Arrow"
              />
            </Typography>
            <TextField
              id="outlined-basic"
              onKeyDown={handleBetAmountFieldKeyDown}
              tabIndex="0"
              type="number"
              value={stake}
              onChange={(event) => {
                if (event.target.value.split(".")[1]?.length > 2) {
                  
                } else if(event.target.value.length > 8){
                  setInputError("Input cannot exceed 8 digits")
                }                
                else {
                  setInputError(null)
                  dispatch(
                    updateStake(event.target.value < 0 ? 0 : event.target.value)
                  );
                }
              }}
              variant="outlined"
              autoComplete="off"
            />
          </Grid>
        )}
        <Grid className={classes.betTotal}>
          {bets?.length > 0 && (
            <>
              <Typography>{t("SB_RIGHT_SIDEBAR.TOTAL BET")} </Typography>
              <Typography>{totalOdds} </Typography>
            </>
          )}
        </Grid>

        {!!inputError && (
            <Typography className={classes.error}>
             {inputError}
            </Typography>
          )}
      </Grid>
      <Grid className={classes.betslipBottomSection}>
        {bets?.length > 0 && (
          <Grid className={classes.betWin}>
            <Grid className={classes.betWinLeft}>
              <Typography>{t("SB_RIGHT_SIDEBAR.POTENTIAL WIN")}</Typography>
            </Grid>
            <Grid className={classes.betWinRight}>
              <Typography>CA$ {formattedAmount}</Typography>
            </Grid>
          </Grid>
        )}
      </Grid>
    </>
  );
}
export default MultiBet;
